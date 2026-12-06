# Student Result Management System

A React application to **Add, View, Edit, and Delete** student results (`Name`, `Section`, `Marks`, `Grade`) using `useState`, Fetch API, and `json-server`.

## Features
- Manual data fetching via **Load Students** button (no `useEffect`)
- Full CRUD operations (`GET`, `POST`, `PUT`, `DELETE`) via `studentService.js`
- Add & Edit student form with validation and auto-grade helper
- Read-only **View Details** screen
- Search, section filter, sorting, pagination, and loading indicators

## How to Run

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start JSON Server (Port 5000):**
   ```bash
   npm run server
   ```

3. **Start the React app (in a separate terminal):**
   ```bash
   npm start
   ```
