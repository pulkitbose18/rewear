# ReWear User Manual

Welcome to ReWear, your community clothing exchange platform! This manual will guide you through all the functionalities of the application.

## 1. Introduction

ReWear is a web-based platform designed to promote sustainable fashion by enabling users to exchange unused clothing. You can swap items directly or use a point-based redemption system. The goal is to reduce textile waste and encourage the reuse of wearable garments.

## 2. Getting Started

To use ReWear, you need to have the application set up and running on your local machine. Please refer to the `README.md` file in the project root for detailed instructions on **Prerequisites**, **Installation**, and **Running the Application**.

Once both the backend and frontend servers are running, you can access the application in your web browser, typically at `http://localhost:3000`.

## 3. Authentication

ReWear requires user authentication to access most features.

### 3.1. Registration

1.  Open your web browser and go to `http://localhost:3000/` (this is the default registration page).
2.  Fill in your desired **Username** and **Password**.
3.  Click the **"Register"** button.
4.  Upon successful registration, you will be automatically logged in and redirected to the homepage.

### 3.2. Login

1.  If you are on the registration page, click the **"Already have an account? Login"** link.
2.  If you are on any other page and logged out, you will be redirected to the login page.
3.  Enter your registered **Username** and **Password**.
    *   **Default Admin User:** You can log in with `Username: admin` and `Password: admin` to access the admin panel.
4.  Click the **"Login"** button.
5.  Upon successful login, you will be redirected to the homepage (your dashboard).

### 3.3. Logout

1.  From your dashboard (homepage), locate the **"Logout"** button in the top right corner of the navigation bar.
2.  Click the **"Logout"** button. You will be logged out and redirected to the login page.

## 4. Dashboard Overview

After logging in, you will land on your personal dashboard. Here's what you'll find:

*   **Profile Details:** Displays your username and a placeholder for your points balance. You can click **"Edit Profile"** to update your information.
*   **Quick Actions:** Provides quick access buttons to **"List New Item"** and **"Browse All Items"**.
*   **Your Uploaded Items:** Shows a preview of the items you have listed. You can click on any item to view its details.
*   **Your Swaps:** A placeholder section for displaying your ongoing and completed swap requests.

## 5. Item Management

### 5.1. Listing an Item

1.  From the dashboard, click the **"List an Item"** link in the navigation bar or the **"List New Item"** button in the Quick Actions section.
2.  Fill in the item details:
    *   **Title:** A short, descriptive name for your item.
    *   **Description:** Detailed information about the item (e.g., condition, brand, style).
    *   **Category:** (e.g., Outerwear, Tops, Bottoms)
    *   **Type:** (e.g., Jacket, T-Shirt, Jeans)
    *   **Size:** (e.g., S, M, L, XL)
    *   **Condition:** (e.g., New, Excellent, Good, Fair)
    *   **Tags:** Comma-separated keywords (e.g., vintage, casual, summer).
    *   **Image:** Click **"Choose File"** to upload an image of your item. (Only one image per item is supported currently).
3.  Click the **"List Item"** button.
4.  You will receive a confirmation message upon successful listing.

### 5.2. Browsing Items

1.  From the dashboard, click the **"Browse Items"** link in the navigation bar or the **"Browse All Items"** button in the Quick Actions section.
2.  This page displays all items available on the platform.
3.  Click on any item card to view its detailed information.

### 5.3. Viewing Your Items

1.  From the dashboard, in the "Your Uploaded Items" section, click the **"View All Your Items"** button.
2.  This will take you to the browse page, filtered to show only the items you have listed.

### 5.4. Viewing Item Details

1.  From the "Browse Items" page or "Your Uploaded Items" section, click on any item card.
2.  This will open the Item Detail Page, showing all information about the selected item, including its image.

### 5.5. Editing an Item

1.  Navigate to the Item Detail Page of an item you own (listed by you).
2.  Click the **"Edit Item"** button.
3.  Modify the item details in the form.
4.  Click **"Update Item"** to save your changes.

### 5.6. Deleting an Item

1.  Navigate to the Item Detail Page of an item you own.
2.  Click the **"Delete Item"** button.
3.  Confirm the deletion when prompted.

## 6. Profile Management

### 6.1. Editing Your Profile

1.  From the dashboard, in the "Profile Details" section, click the **"Edit Profile"** button.
2.  This page currently allows you to view and modify your username. (Password change functionality is a future enhancement).
3.  Click **"Save Changes"** to apply any modifications.

## 7. Swaps (Placeholder)

1.  From the dashboard, in the "Your Swaps" section, click the **"View All Swaps"** button.
2.  This page currently displays placeholder content for ongoing and completed swap requests. Full swap functionality is a future enhancement.

## 8. Admin Panel

Only users with administrator privileges can access the Admin Panel.

1.  Log in using the admin credentials: `Username: admin`, `Password: admin`.
2.  From the dashboard, click the **"Admin Panel"** link in the navigation bar.
3.  The Admin Panel currently provides a view of all items in the system. Future enhancements will include moderation tools.
