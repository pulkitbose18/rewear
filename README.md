# ReWear – Community Clothing Exchange

## Project Overview

ReWear is a web-based platform designed to promote sustainable fashion by enabling users to exchange unused clothing through direct swaps or a point-based redemption system. The goal is to reduce textile waste and encourage the reuse of wearable garments.

## Features

### User Management
*   **User Registration:** Create a new account with a username and password.
*   **User Login:** Authenticate with existing credentials.
*   **User Logout:** Clear session and redirect to login.
*   **Protected Routes:** Access to core application features is restricted to authenticated users.
*   **Edit Profile (Placeholder):** Basic form to view/edit profile information.

### Item Management
*   **List New Item:** Users can add new clothing items with details like title, description, category, size, condition, and an image URL.
*   **Browse Items:** View all available clothing items.
*   **View Your Items:** Filter and view only the items you have uploaded.
*   **Item Detail Page:** View comprehensive details of a single item.
*   **Edit Item:** Modify details of an existing item (only by the owner).
*   **Delete Item:** Remove an item (only by the owner).

### Swaps (Placeholder)
*   **Your Swaps Page:** Placeholder for displaying ongoing and completed swap transactions.

## Technologies Used

### Frontend
*   **React.js:** A JavaScript library for building user interfaces.
*   **React Router DOM:** For declarative routing in React applications.
*   **React-Bootstrap:** Bootstrap components built with React.
*   **Bootstrap 5:** A popular CSS framework for responsive and mobile-first design.
*   **CSS:** Custom styling for a modern, futuristic aesthetic.

### Backend
*   **Node.js:** A JavaScript runtime built on Chrome's V8 JavaScript engine.
*   **Express.js:** A fast, unopinionated, minimalist web framework for Node.js.
*   **CORS:** Middleware to enable Cross-Origin Resource Sharing.
*   **In-memory Data Store:** For demonstration purposes, user and item data are stored in memory (not persistent across server restarts).

## Setup and Installation

To set up and run the ReWear project on your local machine, follow these steps:

1.  **Clone the repository (if applicable):**
    If this project were in a Git repository, you would clone it first. Since it's being built interactively, ensure you have the project structure as created by the agent.

2.  **Navigate to the project root directory:**
    Open your terminal or command prompt and go to `C:\Users\Lenovo\Desktop\`

3.  **Install Backend Dependencies:**
    ```bash
    cd rewear-backend
    npm install
    ```

4.  **Install Frontend Dependencies:**
    ```bash
    cd ..
    cd rewear-frontend
    npm install
    ```

## How to Run the Application

To run both the frontend and backend of the ReWear application:

1.  **Start the Backend Server:**
    Open a new terminal or command prompt and navigate to the backend directory:
    ```bash
    cd C:\Users\Lenovo\Desktop\rewear-backend
    node server.js
    ```
    You should see a message indicating the server is running on `http://localhost:5000`.

2.  **Start the Frontend Development Server:**
    Open *another* new terminal or command prompt (keep the backend server running) and navigate to the frontend directory:
    ```bash
    cd C:\Users\Lenovo\Desktop\rewear-rewear-frontend
    npm start
    ```
    This will open the React application in your web browser, usually at `http://localhost:3000`.

## Testing

*   **Registration:** You can register new users. The data is stored in memory on the backend.
*   **Login:** Use `username: test` and `password: password` to log in, or use credentials of a newly registered user.
*   **Item Management:** List new items, browse all items, view your uploaded items, view item details, edit, and delete items.
*   **Navigation:** Test all links in the Navbar and buttons on the dashboard.

## Future Enhancements

*   **Persistent Database:** Integrate a real database (e.g., MongoDB, PostgreSQL) for persistent storage of users and items.
*   **Image Uploads:** Implement actual image upload functionality instead of just image URLs.
*   **Advanced User Management:** Implement password hashing, JWT-based authentication, and user profile updates on the backend.
*   **Swap Logic:** Develop the full functionality for initiating, accepting, and managing swaps.
*   **Points System:** Implement the point-based redemption system.
*   **Search and Filtering:** Add robust search and filtering capabilities for items.
*   **User Profiles:** More detailed user profiles with past activity, ratings, etc.
*   **Notifications:** Implement notifications for swap requests, updates, etc.
*   **Admin Panel:** Develop a comprehensive admin interface for content moderation and user management.
*   **Unit and Integration Tests:** Write automated tests for both frontend and backend components.
