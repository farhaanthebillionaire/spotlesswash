# Spotless Wash

A modern laundry service platform that connects customers with local laundry vendors through an intuitive web application.

## 🌟 Overview

**Spotless Wash** is a comprehensive laundry management platform built with React that serves three distinct user types:

1. **Customers** can browse shops, compare prices, and order in a few clicks
2. **Transparency**: Clear pricing, detailed service menus, and real-time order tracking
3. **Flexibility**: Choose between *Pickup & Delivery* or *Self Service* options
4. **Efficiency**: Vendors get a dedicated dashboard to manage their business, while Admins oversee the entire platform

---

## Tech Stack & Decision Rationale

This project uses a carefully selected stack to ensure performance, scalability, and developer experience.

### 1. **React (Vite)**
- **Why?** React offers a component-based architecture for reusable UI elements. Vite provides lightning-fast build times and instant HMR (Hot Module Replacement), making development smooth and efficient.

### 2. **Vanilla CSS (Modern Features)**
- **Why?** We chose pure CSS over libraries to demonstrate deep understanding of styling fundamentals. It allows for absolute control over the design system, utilizing modern features like CSS Variables, Grid, Flexbox, and Media Queries for a pixel-perfect, mobile-first responsive design.

### 3. **React Router DOM**
- **Why?** Essential for handling client-side routing. It enables seamless navigation between Customer, Vendor, Admin, and Shop Detail pages without page reloads, providing a Single Page Application (SPA) feel.

### 4. **Lucide React**
- **Why?** A lightweight, consistent icon library that enhances UI/UX. Icons are used for intuitive navigation, visual cues (like status badges), and enriching the overall aesthetic.

---

## Key Features

### 🛒 Customer Interface
- **Shop Discovery**: View a list of "approved" laundry vendors with ratings and details
- **Shop Detail Page**: Dynamic page for each shop showing location, hours, and status
- **Service Menu**: Browse detailed service lists with prices
- **Smart Cart**: Add/remove items with a dynamic summary bar showing total cost
- **Service Toggle**: Switch between "Pickup & Delivery" (Free) and "Self Service" modes
- **Order Experience**: Smooth "Place Order" flow with animations and a dedicated Success Page

### 🏪 Vendor Dashboard
- **Overview**: Track active orders and earnings
- **Menu Management**: (Mock) Interface to update services

### 🛡️ Admin Dashboard
- **Platform Overview**: Analytics on total users, active orders, and revenue
- **Vendor Management**: Approve or Reject pending vendor applications
- **Revenue Breakdown**: Visual breakdown of income streams
- **Mobile Optimized**: Fully responsive layout for managing the platform on the go

---

## Installation & Setup

If you want to run this project locally, follow these simple steps:

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Steps

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd spotless-wash
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Visit `http://localhost:5173` (or the URL shown in your terminal).

---

## 🛠️ How to Customize Data

We know that every project needs to be adaptable. That's why we've centralized all the application's data in one easy-to-edit file: `src/data.js`. You don't need to dive into complex database schemas to change the content—just edit this JavaScript file!

### 1. Where is the data?
The file is located at `src/data.js`. Open it in your code editor.

### 2. How to Add a New Vendor?
In `data.js`, look for the `export const vendors = [...]` array. To add a new shop:
1. Copy one of the existing vendor objects (everything between `{` and `},`)
2. Paste it at the end of the array
3. **Important**: Change the `id` to a unique number (e.g., if the last one was `4`, make yours `5`)
4. Update the fields:
   - `name`: The name of the laundry shop
   - `location`: Address string
   - `status`: Set to `"approved"` to show it on the Customer Page, or `"pending"` to make it appear in the Admin approval queue
   - `badges`: An array of strings like `["Top Rated", "Express"]`

### 3. How to Update Menu Items?
Inside each vendor object, there is a `menu` array. This controls what services are sold on their Shop Page.
- **Add an Item**: Add a new object like `{ id: 101, name: "Shirt", price: 50, unit: "pc", category: "Men" }`
- **Change Prices**: Just update the `price` number
- **Categories**: You can create new categories just by typing a new string in the `category` field

### 4. How do Admin Stats work?
The Admin Dashboard automatically calculates totals based on this data!
- **Active Users**: It counts the total number of items in the `vendors` array
- **Pending Requests**: It counts how many vendors have `status: "pending"`
- **Revenue**: This is currently a mocked static calculation for demonstration, but you can easily connect it to a real backend in the future

By keeping data separated from the UI code, **Spotless Wash** ensures that non-developers can easily update the content without breaking the application logic.

---

## How to Use

1. **Landing Page**: Choose your role
   - **I'm a Customer**: Browse shops and place orders
   - **I'm a Vendor**: Access the vendor dashboard
   - **I'm an Admin**: Manage the platform

2. **Customer Flow**:
   - Click "I'm a Customer"
   - Find a shop (e.g., "SparkleClean Laundry") and click "View Prices & Order"
   - Select your service type (Pickup or Self Service)
   - Add items to your cart
   - Click "Place Order" to see the success animation

3. **Admin Flow**:
   - Click "I'm an Admin"
   - Switch between "Approved" and "Pending" tabs to manage vendors
   - View key metrics and recent orders

---

## Project Structure

```
src/
├── components/          # Reusable UI Components
│   ├── AdminPage.jsx    # Admin Dashboard logic & UI
│   ├── CustomerPage.jsx # Customer browsing interface
│   ├── ShopPage.jsx     # Individual Shop Details & Cart
│   ├── OrderSuccessPage.jsx # Success confirmation screen
│   ├── VendorPage.jsx   # Vendor Dashboard
│   └── ... (Header, Hero, etc.)
├── data.js              # Centralized mock data source
├── App.jsx              # Main application routing
└── index.css            # Global variables and resets
```

---

<p align="center">
  Made with ❤️ by <strong>Farhaan</strong>
</p>
