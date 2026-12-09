# BlogSphere – Stories That Inspire

A modern, responsive, full-stack blog management application built with React.js, Node.js, Express.js, and MySQL. BlogSphere allows users to explore articles, create blog posts, upload images, and manage content through an intuitive interface.

## 🌟 Features

- **Modern UI:** Professional, responsive design with animations and 3D hover effects.
- **Authentication:** User registration and login with JWT authentication.
- **Blog Management:** Create, view, edit, and delete blog posts.
- **Image Upload:** Upload and preview featured blog images.
- **Live Preview:** Preview blog content while creating an article.
- **Search:** Find blog posts by title or content (if enabled in the frontend).
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **REST API:** Backend API built using Express.js.
- **Database:** MySQL integration for persistent data storage.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Framer Motion
- Lucide React

### Backend
- Node.js
- Express.js
- MySQL
- MySQL2
- JWT (JSON Web Token)
- bcryptjs
- Multer
- dotenv
- CORS

## 📁 Project Structure

```text
BlogSphere/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
└── backend/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── routes/
    ├── uploads/
    ├── .env.example
    ├── server.js
    └── package.json
```

*The structure above is illustrative. Adjust folder names to match your actual repository.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd BlogSphere
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

### 3. Backend Setup

Open another terminal:

```bash
cd backend
npm install
```

Create a `.env` file in the backend root directory and configure:

```env
PORT=5000
CLIENT_URL=http://localhost:5173

DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=blogsphere
DB_PORT=4000

JWT_SECRET=your_strong_random_secret
JWT_EXPIRES_IN=1d
```

Use your actual MySQL or TiDB connection details. Never upload your real `.env` file to GitHub.

Start the backend:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

## 🗄️ Database Setup

Create a database named `blogsphere`.

### Blogs Table

```sql
CREATE TABLE blogs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) DEFAULT 'General',
    image VARCHAR(500),
    author VARCHAR(100) DEFAULT 'Admin',
    publish_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);
```

### Users Table

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |
| GET | `/api/auth/me` | Get logged-in user |

### Blog Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/blogs` | Get all blogs |
| GET | `/api/blogs/:id` | Get blog by ID |
| POST | `/api/blogs` | Create a blog |
| PUT | `/api/blogs/:id` | Update a blog |
| DELETE | `/api/blogs/:id` | Delete a blog |

**Note:** Apply JWT authentication middleware to protected endpoints on the backend.

## 🔐 Security

- Password hashing using bcryptjs.
- JWT-based authentication.
- Environment variables for database credentials and JWT secrets.
- File upload validation for supported image formats and file sizes.
- CORS configuration for frontend/backend communication.

## 🚀 Future Enhancements

- Blog categories and filtering.
- User profile management.
- Comments and likes.
- Rich text editor.
- Pagination and advanced search.
- Cloud image storage.
- Admin dashboard.

## 👨‍💻 Author

**Jothikumar R**

Aspiring Full Stack Developer

- GitHub: https://github.com/YOUR_GITHUB_USERNAME
- LinkedIn: Add your LinkedIn profile URL

## 📄 License

This project is developed for educational and portfolio purposes.

---

**BlogSphere – Every Great Story Deserves to Be Shared.**
