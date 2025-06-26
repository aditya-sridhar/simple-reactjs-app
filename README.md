# 🛒 Shop – Shopping Management System

![Shop Logo](src/assets/logo.svg)

## Table of Contents
- [Project Overview](#project-overview)
- [Architecture Diagram](#architecture-diagram)
- [Main Technologies](#main-technologies)
- [Project Structure](#project-structure)
- [Setup & Run Instructions](#setup--run-instructions)
- [Environment and Config Files](#environment-and-config-files)
- [Workflow – Main Screens](#workflow--main-screens)
- [Visual Demo](#visual-demo)
- [Contact](#contact)

---

## Project Overview

A smart shopping and order management system with a modern UI, ASP.NET server for categories, and Node.js server for orders. The system demonstrates Redux, Entity Framework, MongoDB, and a complete order workflow.

---

## Architecture Diagram

```mermaid
graph TD
    A[User] -->|Browser| B[Client - React + Redux]
    B -->|API| C[Categories Server - ASP.NET 8]
    B -->|API| D[Orders Server - Node.js Express]
    C -->|Entity Framework| E[(SQL Server)]
    D -->|Mongoose| F[(MongoDB)]
```

---

## Main Technologies

- **Frontend:** React, Redux Toolkit, Vite
- **Backend:** ASP.NET 8 (C#) + Entity Framework Core, Node.js + Express, MongoDB (Mongoose)
- **Other Tools:** Axios, dotenv, JSON config

---

## Project Structure

```
.
├── src/                # React client code
├── dotnet-server/      # ASP.NET server (categories)
├── server/             # Node.js server (orders)
├── public/             # Static files
├── screenshots/        # Screenshots for documentation
├── README.md           # This file
└── ...
```

---

## Setup & Run Instructions

1. **Set Environment Variables:**
   - Update `env.default.json` in `public/` (client) and `appsettings.json` / `appsettings.Development.json` in `dotnet-server/` with your SQL Server credentials.
   - In the Node server (`server/config/database.js`), update the MongoDB URI, username, and password.

2. **Install Dependencies:**
   - Client:
     ```bash
     cd src
     npm install
     ```
   - Node Server:
     ```bash
     cd server
     npm install
     ```
   - Dotnet Server:
     ```bash
     cd dotnet-server
     dotnet restore
     ```

3. **Run the Applications:**
   - Client:
     ```bash
     npm run dev
     ```
   - Node Server:
     ```bash
     node server.js
     ```
   - Dotnet Server:
     ```bash
     dotnet run
     ```

---

## Environment and Config Files

- **env.default.json** (`public/`):  Client-side environment variables (API URLs)
- **appsettings.json / appsettings.Development.json** (`dotnet-server/`):  SQL Server connection settings
- **server/config/database.js**:  MongoDB connection settings

---

## Workflow – Main Screens

### 1. Shopping List Screen
- Loads categories from the ASP.NET server on page load.
- User selects a category, product, and quantity.
- Clicking "Add to Cart" adds the product to the shopping cart.

![Shopping List Example](screenshots/shopping-list.png)

### 2. Order Summary Screen
- Proceed to order summary, fill in customer details (name, address, email).
- Displays all selected products.
- Clicking "Confirm Order" sends the order to the Node.js server (saved in MongoDB).

![Order Summary Example](screenshots/order-summary.png)

### 3. Order Success Screen
- Shows a success message and confirmation details.
- Option to start a new order.

![Order Success Example](screenshots/order-success.png)

---

## Visual Demo

> **Add up-to-date screenshots to the `screenshots/` folder**

- ![Shopping List Example](screenshots/shopping-list.png)
- ![Order Summary Example](screenshots/order-summary.png)
- ![Order Success Example](screenshots/order-success.png)

---

## Contact

For questions or feedback:
[Insert your email or link here]

---

Good luck!
**Shop** 🚀

---

*Feel free to add code snippets, configuration examples, or update with images/links as needed.*
