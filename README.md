
# Mini CRM - Client Lead Management System

A Mini CRM application designed to manage client leads efficiently. Users can add, view, search, update, and delete leads with MongoDB database integration.

## Features

- Add new client leads
- View all leads
- Search leads by name or email
- Update lead status (New, Contacted, Converted)
- Add and update client notes
- Set follow-up dates
- Delete leads
- Dashboard with lead statistics
- MongoDB database integration

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
FUTURE_FS_02/
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── models/
│   │   └── Lead.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ayeeshapinjari/FUTURE_FS_02.git
cd FUTURE_FS_02
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open in browser:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/leads | Get all leads |
| POST | /api/leads | Add a new lead |
| PATCH | /api/leads/:id | Update lead |
| DELETE | /api/leads/:id | Delete lead |

## Database

MongoDB is used to store client lead information, including name, email, source, status, notes, and follow-up date.

## Author

**Ayeesha Pinjari**

GitHub: https://github.com/ayeeshapinjari

---

Developed as part of the Future Interns Full Stack Web Development Internship.
