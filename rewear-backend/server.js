// Import necessary modules
const express = require('express');
const cors = require('cors');
const connectDB = require('./db'); // Import the database connection function
const { ObjectId } = require('mongodb'); // Import ObjectId for MongoDB _id
const bcrypt = require('bcryptjs'); // Import bcrypt for password hashing
const jwt = require('jsonwebtoken'); // Import jsonwebtoken for JWTs

// Initialize Express app
const app = express();
const port = 5000;

// Middleware
app.use(express.json()); // Enable JSON body parsing
app.use(cors()); // Enable Cross-Origin Resource Sharing for all origins

// Database instance variable
let db;

// JWT Secret (should be in environment variables in production)
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey';

// --- Middleware to verify JWT and get user ---
const authMiddleware = (req, res, next) => {
  const token = req.header('x-auth-token');

  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded.user; // Attach user payload to request
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// --- Routes ---

// Root endpoint
app.get('/', (req, res) => {
  res.send('ReWear Backend is running!');
});

// User Registration
app.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    const usersCollection = db.collection('users');
    // Check if user already exists
    const existingUser = await usersCollection.findOne({ username });
    if (existingUser) {
      return res.status(409).json({ message: 'Username already taken' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = { username, password: hashedPassword, isAdmin: false };
    const result = await usersCollection.insertOne(newUser);
    console.log(`New user registered: ${username} with ID: ${result.insertedId}`);

    // Generate JWT for immediate login after registration
    const payload = {
      user: {
        id: result.insertedId.toString(),
        username: newUser.username,
        isAdmin: newUser.isAdmin
      }
    };
    jwt.sign(
      payload,
      JWT_SECRET,
      { expiresIn: '1h' },
      (err, token) => {
        if (err) throw err;
        res.status(201).json({ message: 'User registered successfully', user: payload.user, token });
      }
    );

  } catch (error) {
    console.error('Error during registration:', error);
    res.status(500).json({ message: 'Internal server error during registration' });
  }
});

// User Login
app.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    const usersCollection = db.collection('users');
    const user = await usersCollection.findOne({ username });

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT
    const payload = {
      user: {
        id: user._id.toString(),
        username: user.username,
        isAdmin: user.isAdmin || false
      }
    };

    jwt.sign(
      payload,
      JWT_SECRET,
      { expiresIn: '1h' },
      (err, token) => {
        if (err) throw err;
        res.status(200).json({ message: 'Login successful', user: payload.user, token });
      }
    );

  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ message: 'Internal server error during login' });
  }
});

// User Logout (Placeholder - JWTs are client-side invalidated)
app.post('/logout', (req, res) => {
  res.status(200).json({ message: 'Logged out successfully' });
});

// Get current authenticated user's profile
app.get('/users/me', authMiddleware, async (req, res) => {
  try {
    const usersCollection = db.collection('users');
    const user = await usersCollection.findOne({ _id: new ObjectId(req.user.id) });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ id: user._id.toString(), username: user.username, isAdmin: user.isAdmin || false });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ message: 'Internal server error fetching user profile' });
  }
});

// Update user profile
app.put('/users/:id', authMiddleware, async (req, res) => {
  const userId = req.params.id;
  const { username, password } = req.body;

  // Ensure authenticated user is updating their own profile
  if (req.user.id !== userId) {
    return res.status(403).json({ message: 'Forbidden: You can only update your own profile' });
  }

  try {
    const usersCollection = db.collection('users');
    const updateFields = {};
    if (username) updateFields.username = username;
    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateFields.password = await bcrypt.hash(password, salt);
    }

    const result = await usersCollection.updateOne(
      { _id: new ObjectId(userId) },
      { $set: updateFields }
    );

    if (result.modifiedCount === 1) {
      res.status(200).json({ message: 'Profile updated successfully' });
    } else {
      res.status(500).json({ message: 'Failed to update profile' });
    }
  } catch (error) {
    console.error('Error updating user profile:', error);
    res.status(500).json({ message: 'Internal server error updating profile' });
  }
});

// --- Item Management Routes ---

// Get all items
app.get('/items', async (req, res) => {
  try {
    const itemsCollection = db.collection('items');
    const allItems = await itemsCollection.find({}).toArray();
    res.status(200).json(allItems);
  } catch (error) {
    console.error('Error fetching all items:', error);
    res.status(500).json({ message: 'Internal server error fetching items' });
  }
});

// Add a new item
app.post('/items', authMiddleware, async (req, res) => {
  const { title, description, category, type, size, condition, tags, imageUrl } = req.body;

  // Basic validation
  if (!title || !description) {
    return res.status(400).json({ message: 'Title and description are required' });
  }

  try {
    const itemsCollection = db.collection('items');
    const newItem = { 
      title, 
      description, 
      category, 
      type, 
      size, 
      condition, 
      tags, 
      imageUrl: imageUrl || 'https://via.placeholder.com/150', 
      userId: new ObjectId(req.user.id) // Use authenticated user's ID
    };
    const result = await itemsCollection.insertOne(newItem);
    console.log(`New item added: ${newItem.title} by user ${req.user.username} with ID: ${result.insertedId}`);
    res.status(201).json({ message: 'Item added successfully', item: { _id: result.insertedId, ...newItem } });
  } catch (error) {
    console.error('Error adding item:', error);
    res.status(500).json({ message: 'Internal server error adding item' });
  }
});

// Get items by user ID
app.get('/items/user/:userId', async (req, res) => {
  const userId = req.params.userId;
  try {
    const itemsCollection = db.collection('items');
    const userItems = await itemsCollection.find({ userId: new ObjectId(userId) }).toArray();
    res.status(200).json(userItems);
  } catch (error) {
    console.error('Error fetching user items:', error);
    res.status(500).json({ message: 'Internal server error fetching user items' });
  }
});

// Get a single item by ID
app.get('/items/:id', async (req, res) => {
  const itemId = req.params.id;
  try {
    const itemsCollection = db.collection('items');
    const item = await itemsCollection.findOne({ _id: new ObjectId(itemId) });
    if (item) {
      res.status(200).json(item);
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    console.error('Error fetching single item:', error);
    res.status(500).json({ message: 'Internal server error fetching item' });
  }
});

// Update an item by ID
app.put('/items/:id', authMiddleware, async (req, res) => {
  const itemId = req.params.id;
  const { ...updateData } = req.body; 

  try {
    const itemsCollection = db.collection('items');
    const item = await itemsCollection.findOne({ _id: new ObjectId(itemId) });

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check if the authenticated user owns this item
    if (item.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden: You do not own this item' });
    }

    const result = await itemsCollection.updateOne(
      { _id: new ObjectId(itemId) },
      { $set: updateData }
    );

    if (result.modifiedCount === 1) {
      const updatedItem = await itemsCollection.findOne({ _id: new ObjectId(itemId) });
      res.status(200).json({ message: 'Item updated successfully', item: updatedItem });
    } else {
      res.status(500).json({ message: 'Failed to update item' });
    }
  } catch (error) {
    console.error('Error updating item:', error);
    res.status(500).json({ message: 'Internal server error updating item' });
  }
});

// Delete an item by ID
app.delete('/items/:id', authMiddleware, async (req, res) => {
  const itemId = req.params.id;

  try {
    const itemsCollection = db.collection('items');
    const item = await itemsCollection.findOne({ _id: new ObjectId(itemId) });

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check if the authenticated user owns this item
    if (item.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden: You do not own this item' });
    }

    const result = await itemsCollection.deleteOne({ _id: new ObjectId(itemId) });

    if (result.deletedCount === 1) {
      res.status(200).json({ message: 'Item deleted successfully' });
    } else {
      res.status(500).json({ message: 'Failed to delete item' });
    }
  } catch (error) {
    console.error('Error deleting item:', error);
    res.status(500).json({ message: 'Internal server error deleting item' });
  }
});

// --- Admin Routes (Placeholder) ---
// In a real application, these would be protected by an admin-specific middleware
app.get('/admin/items', authMiddleware, async (req, res) => {
  // Ensure only admins can access this route
  if (!req.user.isAdmin) {
    return res.status(403).json({ message: 'Forbidden: Admin access required' });
  }
  try {
    const itemsCollection = db.collection('items');
    const allItems = await itemsCollection.find({}).toArray();
    res.status(200).json({ message: 'Admin view of all items (placeholder)', items: allItems });
  } catch (error) {
    console.error('Error fetching admin items:', error);
    res.status(500).json({ message: 'Internal server error fetching admin items' });
  }
});

// Connect to MongoDB and then start the server
connectDB().then(database => {
  db = database;
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}).catch(error => {
  console.error('Failed to connect to database, server not started:', error);
  process.exit(1);
});