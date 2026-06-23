# E-Commerce Marketplace

## Project Objective

The objective of this project is to develop a full-stack E-Commerce Marketplace that allows users to register, log in securely, browse products, add products to their cart, place orders, and track order status through a web-based platform.

## Technologies Used

Frontend:

* React.js
* Vite
* Axios
* React Router DOM

Backend:

* Node.js
* Express.js

Database:

* MongoDB
* Mongoose

Authentication:

* JWT (JSON Web Token)
* Bcrypt.js

Version Control:

* Git
* GitHub

## Modules Implemented

### 1. User Authentication Module

Features:

* User Registration
* User Login
* Password Encryption using Bcrypt
* JWT Token Generation
* Protected Routes

Files Used:

* User Model
* Auth Controller
* Auth Routes
* Authentication Middleware

### 2. Vendor Management Module

Features:

* Vendor Registration
* Store Information Management
* Vendor Approval Status

Files Used:

* Vendor Model
* Vendor Controller
* Vendor Routes

### 3. Product Management Module

Features:

* Create Products
* Update Products
* Delete Products
* Retrieve Available Products
* Product Categorization

Files Used:

* Product Model
* Product Controller
* Product Routes

### 4. Cart Management Module

Features:

* Add Products to Cart
* View Cart Items
* Update Product Quantity
* Cart Validation

Files Used:

* Cart Model
* Cart Controller
* Cart Routes

### 5. Order Management Module

Features:

* Place Orders
* View Order History
* Retrieve Order Details
* Update Order Status

Files Used:

* Order Model
* Order Controller
* Order Routes

### 6. Frontend Module

Pages Developed:

* Home Page
* Login Page
* Register Page
* Cart Page
* Orders Page

Frontend Features:

* User Authentication Forms
* Product Listing
* Add To Cart Functionality
* Order Placement
* Order Tracking
* Navigation using React Router
* API Integration using Axios

## API Endpoints Developed

Authentication APIs:

* POST /api/auth/register
* POST /api/auth/login

Vendor APIs:

* POST /api/vendors
* GET /api/vendors

Product APIs:

* POST /api/products
* GET /api/products
* PUT /api/products/:id
* DELETE /api/products/:id

Cart APIs:

* POST /api/cart
* GET /api/cart
* PUT /api/cart/:id

Order APIs:

* POST /api/orders
* GET /api/orders/my-orders
* GET /api/orders/:id
* PUT /api/orders/:id

## Database Collections

Users Collection:

* Name
* Email
* Password
* Role

Vendors Collection:

* Store Name
* Store Description
* Owner
* Approval Status

Products Collection:

* Product Name
* Description
* Price
* Stock
* Category
* Vendor

Cart Collection:

* User
* Product
* Quantity

Orders Collection:

* User
* Items
* Total Amount
* Status

## Workflow

User Registration
↓
User Login
↓
JWT Token Generation
↓
Browse Products
↓
Add Products to Cart
↓
View Cart
↓
Place Order
↓
Track Orders

## Learning Outcomes

* REST API Development
* MongoDB Integration
* Authentication & Authorization
* Frontend-Backend Communication
* State Management using React Hooks
* Cart & Order Management
* Git & GitHub Version Control
* Full Stack MERN Development Workflow

## Future Enhancements

* Product Search & Filtering
* Wishlist Functionality
* Online Payment Gateway Integration
* Product Reviews & Ratings
* Admin Dashboard
* Inventory Management
* Email Notifications
* Multi-Vendor Marketplace Features

## Internship Details

Company: CodTech IT Solutions

Domain: Full Stack Web Development

Project: E-Commerce Marketplace

Intern ID: CITS909
