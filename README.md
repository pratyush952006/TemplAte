# templAte
### Universal Customizable Code Template Generator
> *"Your Code. Your Structure. Your Foundation."*

---

## 1. Project Overview

**templAte** is a modern, professional, developer-first code template generator platform. It allows engineers to generate customized, reusable, and cleanly organized starter codebases tailored to their language, framework, database, and service requirements.

The platform eliminates tedious boilerplate configuration by assembling production-grade code skeletons according to proven software architecture patterns (such as MVC, Clean Architecture, and REST API Blueprints).

In **Phase 1**, templAte functions completely autonomously using a **rule-based, deterministic template generation engine without requiring external AI APIs**, ensuring speed, predictability, zero recurring cost, and 100% offline reliability. The architecture is modular and pre-engineered for Phase 2 AI assistant integration.

---

## 2. Key Capabilities & Features

### 🔐 Authentication & Access Control
- **Full Backend Authentication**: Implemented with `bcryptjs` salted password hashing and JSON Web Tokens (JWT).
- **Three Authentication Views**:
  - **Login**: Credential verification, session token issuance.
  - **Sign Up**: Account registration with name, email validation, and minimum password length constraints.
  - **Forgot / Reset Password**: Secure verification code generation and password update flow.
- **Session Persistence**: JWT session is safely stored and validated on page refresh via `GET /api/auth/me`.
- **Protected Routing**: Unauthenticated visitors are automatically guarded and redirected to the login view.
- **1-Click Demo Credentials**: Instant testing helper (`Quick Fill Demo Credentials`) for evaluation.

### 📊 Developer Dashboard
- **Welcome Overview**: Live engine status and personalized developer greeting.
- **Global Search**: Filter templates, languages, and frameworks.
- **Featured Demonstration Presets**: 1-click launch for Demonstration Applications 1 & 2.
- **Supported Languages Grid**: 10 programming languages (JavaScript, TypeScript, Python, C, C++, Java, Go, Rust, PHP, Kotlin).
- **Popular Frameworks Grid**: Express, Flask, FastAPI, React + Vite, Spring Boot, Gin, C++ CP CMake.
- **Recently Generated Codebases**: Timeline of generated templates with quick re-generate actions.
- **Saved Templates**: Favorited custom configurations.

### ⚙️ Template Generator & Intent Parser
- **Rule-Based Intent Parser**: Enter natural language requests like:
  - *"Create a Node.js backend using MVC architecture with Cloudinary and MongoDB"*
  - *"Create a Python Flask REST API with User management and PyMongo"*
  - *"Generate a C++ competitive programming template"*
  The parser extracts target language, framework, database, and components with visible rule matches.
- **Multi-Select Stack Controls**: Choose language, framework, database (MongoDB, PostgreSQL, MySQL, SQLite, Firebase, None).
- **Modular Component Library**: Select or deselect components across Backend Core, Services, Frontend, and DevOps.
- **Compatibility Matrix Guard**: Components are strictly verified against the chosen framework; incompatible components are disabled with clear warnings.

### 📁 Code Preview & Project Explorer
- **Interactive File Explorer**: Hierarchical folder tree with expand/collapse and file-type icons (`.js`, `.py`, `.json`, `.md`, `.env`, `.yml`, etc.).
- **Syntax-Highlighted Code Viewer**: Line numbers, file breadcrumbs, line counts, and byte sizes.
- **Copy Code & Download**: 1-click clipboard copy with feedback and single-file download.
- **Full Project ZIP Export**: Uses JSZip to package the entire project directory tree into a standard `.zip` archive.
- **README & Environment Previews**: Direct shortcuts to `.env.example` and setup instructions.

---

## 3. Two Demonstration Applications

templAte proves the universality of its modular foundation through two distinctly different applications:

### 🟢 Application 1: Node.js Backend Starter
- **Stack**: Node.js, Express.js, MongoDB (Mongoose), MVC Architecture.
- **Included Modules**:
  - `src/server.js` & `src/app.js` (Express application bootstrapping)
  - `src/config/database.js` & `src/config/env.js` (Mongoose connection & environment config)
  - `src/models/userModel.js` (User schema with bcrypt password hashing)
  - `src/controllers/authController.js` (Registration, login, JWT token issue)
  - `src/controllers/userController.js` (Profile viewing & updates)
  - `src/middleware/authMiddleware.js` (Bearer token JWT guard)
  - `src/middleware/errorHandler.js` (Custom `AppError` class & centralized error middleware)
  - `src/routes/authRoutes.js` & `src/routes/userRoutes.js`
  - `src/services/cloudinaryService.js` (Cloudinary upload & deletion)
  - `Dockerfile` & `docker-compose.yml`
  - `.env.example`, `.gitignore`, `package.json`, and `README.md`

### 🔵 Application 2: Python Flask REST API
- **Stack**: Python 3.11, Flask 3.0, PyMongo/MongoDB, Blueprints, Service Layer.
- **Included Modules**:
  - `run.py` (Application entrypoint)
  - `app/__init__.py` (`create_app` application factory pattern)
  - `app/config.py` (Environment & configuration objects)
  - `app/extensions.py` (Flask-CORS, Flask-JWT-Extended, PyMongo connection)
  - `app/models/user.py` (User model with bcrypt verification)
  - `app/routes/auth_routes.py` (Blueprint for `/api/auth/register`, `/api/auth/login`, `/api/auth/me`)
  - `app/middleware/error_handlers.py` (HTTP 400, 401, 404, 500 handlers)
  - `app/services/cloudinary_service.py` (Python Cloudinary integration)
  - `requirements.txt`, `.env.example`, `Dockerfile`, and `README.md`

---

## 4. Phase 2: Personal AI Assistant Architecture

templAte keeps Phase 1 (100% deterministic rule-based generation) completely separate from Phase 2. The roadmap and simulated preview showcase:
- **AST-Aware Modeler**: Instead of rewriting whole files, Phase 2 will parse Abstract Syntax Trees to make targeted code injections (e.g. injecting Google OAuth routes into an existing `authRoutes.js`).
- **Non-Destructive Modifications**: Preserves existing logic while adding requested features (such as Redis caching or payment webhooks).
- **Interactive UI Preview**: Available inside the app via the **Phase 2 AI** button in the navigation bar.

---

## 5. Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide Icons, JSZip.
- **Backend**: Node.js, Express.js, JWT, bcryptjs, JSZip.
- **Database**:
  - **Dual-Mode Adapter**: Supports MongoDB via Mongoose if `MONGODB_URI` is provided.
  - **Zero-Setup Fallback**: Automatically initializes an embedded, persistent JSON database (`server/data/db.json`), allowing instant local execution without installing MongoDB.

---

## 6. Getting Started & Running Locally

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation
From the root directory (`c:\templAte`):

```bash
# 1. Install server dependencies
cd server
npm install

# 2. Install client dependencies
cd ../client
npm install

# 3. Build the frontend production bundle
npm run build
```

### Launching the Application
Run from the root directory:

```bash
npm start
```
Or:
```bash
node server/server.js
```

Open your browser at:
**[http://localhost:5000](http://localhost:5000)**

*(Alternatively, for frontend hot-reload development, run `cd client && npm run dev` to start Vite on port 5173 with proxy to port 5000).*

---

## 7. Project Structure

```
templAte/
├── package.json              # Monorepo scripts (start, build, dev)
├── README.md                 # Complete documentation
├── server/
│   ├── server.js             # Express application & static server
│   ├── config/
│   │   └── db.js             # Dual-mode database manager (MongoDB + Local fallback)
│   ├── controllers/
│   │   ├── authController.js # Register, login, forgot/reset password
│   │   ├── templateController.js
│   │   └── historyController.js
│   ├── middleware/
│   │   └── auth.js           # JWT verification guard
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── templateRoutes.js
│   │   └── historyRoutes.js
│   ├── engine/
│   │   ├── catalog.js        # Supported languages, frameworks, components, presets
│   │   ├── rules.js          # Natural language rule intent parser & compatibility guard
│   │   ├── generator.js      # Tree builder & code generation orchestrator
│   │   ├── zipGenerator.js   # JSZip archive compiler
│   │   └── templates/
│   │       ├── nodeExpress.js      # Demonstration App 1 Generator
│   │       ├── pythonFlask.js      # Demonstration App 2 Generator
│   │       ├── reactVite.js        # React Frontend Generator
│   │       └── generalStarters.js  # Go, C++, Spring Boot Generators
│   └── data/
│       └── db.json           # Persistent store for users, history & saved templates
└── client/
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── context/
        │   └── AuthContext.jsx
        ├── services/
        │   └── api.js
        ├── components/
        │   ├── Navbar.jsx
        │   ├── FileTree.jsx
        │   ├── CodeViewer.jsx
        │   ├── ComponentSelector.jsx
        │   ├── ProfileModal.jsx
        │   └── AIRoadmapModal.jsx
        └── pages/
            ├── AuthPage.jsx
            ├── DashboardPage.jsx
            ├── GeneratorPage.jsx
            ├── PreviewPage.jsx
            ├── SavedTemplatesPage.jsx
            └── HistoryPage.jsx
```

---

## 8. Verification & Test Coverage

The platform has been validated against all 15 core functional requirements:
- ✅ Authentication (Registration, Login, Forgot Password, Reset Password, Session persistence)
- ✅ Route protection & unauthenticated redirects
- ✅ Natural language rule parser
- ✅ Compatibility validation matrix
- ✅ Demonstration Application 1 (Node.js MVC Backend with Cloudinary)
- ✅ Demonstration Application 2 (Python Flask REST API with PyMongo)
- ✅ Dynamic tree builder & file explorer preview
- ✅ Single-file code copy & individual file download
- ✅ Complete project ZIP export
- ✅ User history audit trail & saved templates persistence
- ✅ Offline-ready, zero-AI dependency in Phase 1
