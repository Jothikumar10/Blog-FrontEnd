# BlogSphere – Frontend

**Stories That Inspire.**

BlogSphere is a modern and responsive blog management platform built with React.js and Tailwind CSS. It provides an elegant reading experience with animated UI elements, smooth transitions, and an intuitive interface for creating and managing blog posts.

The frontend communicates with a separate Node.js and Express.js backend through REST APIs.

## ✨ Features

- **Modern UI/UX:** Clean, professional, editorial-style interface.
- **Responsive Design:** Optimized for mobile, tablet, laptop, and desktop.
- **3D Animations:** Interactive hover effects and smooth transitions.
- **User Authentication:** Login and registration with JWT integration.
- **Blog Management:** Create, view, edit, and delete blog posts.
- **Image Upload:** Upload and preview featured blog images.
- **Live Blog Preview:** Preview article content while creating a post.
- **Blog Details:** Dedicated page for reading individual articles.
- **Search:** Search blog posts (when enabled).
- **Protected Routes:** Restrict access to blog management pages.
- **Reusable Components:** Organized React component architecture.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend library |
| Vite | Development and build tool |
| Tailwind CSS | Styling |
| React Router DOM | Client-side routing |
| Axios | API communication |
| Framer Motion | Animations and 3D interactions |
| Lucide React | Icons |
| JavaScript | Application logic |

## 📁 Project Structure

```text
BlogSphere-Frontend/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── api/
│   │   ├── axios.js
│   │   ├── authService.js
│   │   └── blogService.js
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── BlogCard.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── DeleteModal.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── CreateBlog.jsx
│   │   ├── EditBlog.jsx
│   │   └── BlogDetails.jsx
│   │
│   ├── assets/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

*The structure above is illustrative. Adjust filenames and folders to match your actual project.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_FRONTEND_GITHUB_REPOSITORY_URL
cd BlogSphere-Frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Backend API

The frontend connects to the BlogSphere backend running on port `5000`.

Configure `src/api/axios.js`:

```javascript
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export default API;
```

Make sure the backend server and MySQL database are running.

### 4. Start the Development Server

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

## 📄 Available Pages

| Page | Route | Description |
|---|---|---|
| Home | `/` | Browse published blog posts |
| Blog Details | `/blog/:id` | Read a complete blog article |
| About | `/about` | Learn about BlogSphere |
| Login | `/login` | Sign in to your account |
| Register | `/register` | Create an account |
| Create Blog | `/create` | Publish a new article |
| Edit Blog | `/edit/:id` | Update an existing article |

## 🔗 Backend API Integration

The frontend uses Axios to communicate with the backend REST API.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/me` | Get authenticated user |

### Blog Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/blogs` | Fetch all blogs |
| GET | `/api/blogs/:id` | Fetch a blog |
| POST | `/api/blogs` | Create a blog |
| PUT | `/api/blogs/:id` | Update a blog |
| DELETE | `/api/blogs/:id` | Delete a blog |

## 🎨 UI/UX Highlights

- Animated hero section.
- Floating blog preview cards.
- Interactive 3D hover effects.
- Smooth page transitions.
- Modern glassmorphism elements.
- Professional typography and spacing.
- Animated buttons and navigation.
- Responsive footer and navigation menu.

## 🔐 Authentication

- User registration and login.
- JWT token integration.
- Token storage in browser local storage.
- Protected frontend routes.
- Login and logout state updates.

Backend authorization is also required to secure protected API operations.

## 📦 Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The production files are generated inside the `dist/` directory.

## 🌐 Project Repositories

- **Frontend Repository:** YOUR_FRONTEND_GITHUB_REPOSITORY_URL
- **Backend Repository:** YOUR_BACKEND_GITHUB_REPOSITORY_URL

## 🚀 Future Enhancements

- User profile management.
- Blog comments and likes.
- Rich text editor.
- Advanced search and filtering.
- Blog categories.
- Pagination.
- Dark mode.
- Deployment and cloud image hosting.

## 👨‍💻 Author

**Jothikumar R**

Aspiring Full Stack Developer

- GitHub: https://github.com/https://github.com/Jothikumar10
- LinkedIn: https://www.linkedin.com/in/jothikumar-r-437b67259 

## 📄 License

This project is developed for educational, internship assessment, and portfolio purposes.

---

**BlogSphere – Every Great Story Deserves to Be Shared.**
