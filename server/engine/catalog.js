// Master catalog of supported languages, frameworks, and modular components

const LANGUAGES = [
  { id: 'javascript', name: 'JavaScript', icon: 'FileCode2', defaultFramework: 'express' },
  { id: 'typescript', name: 'TypeScript', icon: 'FileCode2', defaultFramework: 'express-ts' },
  { id: 'python', name: 'Python', icon: 'Terminal', defaultFramework: 'flask' },
  { id: 'go', name: 'Go', icon: 'Cpu', defaultFramework: 'gin' },
  { id: 'java', name: 'Java', icon: 'Coffee', defaultFramework: 'spring-boot' },
  { id: 'cpp', name: 'C++', icon: 'Binary', defaultFramework: 'cmake' },
  { id: 'c', name: 'C', icon: 'Binary', defaultFramework: 'c-standard' },
  { id: 'rust', name: 'Rust', icon: 'Shield', defaultFramework: 'actix' },
  { id: 'php', name: 'PHP', icon: 'Server', defaultFramework: 'laravel' },
  { id: 'kotlin', name: 'Kotlin', icon: 'Layers', defaultFramework: 'ktor' }
];

const FRAMEWORKS = [
  {
    id: 'express',
    name: 'Node.js Express MVC',
    language: 'javascript',
    description: 'Scalable Node.js MVC architecture with Express, MongoDB, and modular services',
    category: 'backend',
    tags: ['MVC', 'REST API', 'JavaScript', 'Node.js']
  },
  {
    id: 'flask',
    name: 'Python Flask REST API',
    language: 'python',
    description: 'Clean Flask application factory pattern with SQLAlchemy/PyMongo and blueprint routing',
    category: 'backend',
    tags: ['REST API', 'Python', 'Flask', 'Blueprints']
  },
  {
    id: 'fastapi',
    name: 'Python FastAPI Async API',
    language: 'python',
    description: 'High-performance async REST API with Pydantic typing and OpenAPI docs',
    category: 'backend',
    tags: ['FastAPI', 'Async', 'Pydantic']
  },
  {
    id: 'react-vite',
    name: 'React + Vite Modern SPA',
    language: 'javascript',
    description: 'Lightning-fast React frontend with Tailwind CSS, Lucide icons, and Auth Context',
    category: 'frontend',
    tags: ['React', 'Vite', 'Frontend', 'SPA']
  },
  {
    id: 'gin',
    name: 'Go Gin High-Performance API',
    language: 'go',
    description: 'Idiomatic Go REST API with Gin-gonic, structured logging, and clean package layout',
    category: 'backend',
    tags: ['Go', 'Gin', 'High Performance']
  },
  {
    id: 'spring-boot',
    name: 'Java Spring Boot 3 REST',
    language: 'java',
    description: 'Enterprise Spring Boot starter with Spring Data JPA and layered service architecture',
    category: 'backend',
    tags: ['Java', 'Spring Boot', 'Enterprise']
  },
  {
    id: 'cpp-cp',
    name: 'C++ Competitive & Modern Setup',
    language: 'cpp',
    description: 'Modern C++20 project with CMake, fast I/O templates, modular headers, and tests',
    category: 'utility',
    tags: ['C++', 'Competitive Programming', 'CMake']
  }
];

const DATABASES = [
  { id: 'mongodb', name: 'MongoDB (Mongoose / PyMongo)', icon: 'Database' },
  { id: 'postgresql', name: 'PostgreSQL (Prisma / SQLAlchemy)', icon: 'Database' },
  { id: 'mysql', name: 'MySQL', icon: 'Database' },
  { id: 'sqlite', name: 'SQLite', icon: 'Database' },
  { id: 'firebase', name: 'Firebase Firestore', icon: 'Cloud' },
  { id: 'none', name: 'None / In-Memory', icon: 'MinusCircle' }
];

const COMPONENTS = [
  // Backend Core
  {
    id: 'user-model',
    name: 'User Model & Schema',
    category: 'Backend',
    description: 'Data model with password hashing, email validation, and role attributes',
    supportedFrameworks: ['express', 'flask', 'fastapi', 'spring-boot', 'gin'],
    defaultSelected: true
  },
  {
    id: 'auth-controller',
    name: 'Authentication Controller',
    category: 'Backend',
    description: 'Endpoints for registration, login, token refresh, and session status',
    supportedFrameworks: ['express', 'flask', 'fastapi', 'spring-boot', 'gin'],
    defaultSelected: true
  },
  {
    id: 'jwt-middleware',
    name: 'JWT Authentication Middleware',
    category: 'Backend',
    description: 'Bearer token verification and route protection guard',
    supportedFrameworks: ['express', 'flask', 'fastapi', 'spring-boot', 'gin'],
    defaultSelected: true
  },
  {
    id: 'user-controller',
    name: 'User Management Controller',
    category: 'Backend',
    description: 'Profile viewing, updating, user listing, and account status',
    supportedFrameworks: ['express', 'flask', 'fastapi', 'spring-boot', 'gin'],
    defaultSelected: true
  },
  {
    id: 'error-handler',
    name: 'Centralized Error Handler',
    category: 'Backend',
    description: 'Custom AppError hierarchy and unified error formatting middleware',
    supportedFrameworks: ['express', 'flask', 'fastapi', 'spring-boot', 'gin'],
    defaultSelected: true
  },
  {
    id: 'database-connection',
    name: 'Database Connection Module',
    category: 'Backend',
    description: 'Robust database connector with auto-reconnect and pooling',
    supportedFrameworks: ['express', 'flask', 'fastapi', 'spring-boot', 'gin'],
    defaultSelected: true
  },
  {
    id: 'api-routes',
    name: 'Modular API Routes',
    category: 'Backend',
    description: 'Decoupled route registrations with RESTful URI conventions',
    supportedFrameworks: ['express', 'flask', 'fastapi', 'spring-boot', 'gin'],
    defaultSelected: true
  },
  {
    id: 'request-validator',
    name: 'Request Schema Validator',
    category: 'Backend',
    description: 'Input validation and sanitization for request payloads',
    supportedFrameworks: ['express', 'flask', 'fastapi', 'spring-boot', 'gin'],
    defaultSelected: false
  },

  // Services
  {
    id: 'cloudinary-service',
    name: 'Cloudinary Image Upload Service',
    category: 'Services',
    description: 'Image upload, transformation, preset optimization, and secure deletion',
    supportedFrameworks: ['express', 'flask', 'fastapi'],
    defaultSelected: true
  },
  {
    id: 'email-service',
    name: 'Email Delivery Service',
    category: 'Services',
    description: 'Transactional email sender with HTML templating support (Nodemailer / smtplib)',
    supportedFrameworks: ['express', 'flask', 'fastapi', 'spring-boot'],
    defaultSelected: false
  },
  {
    id: 'payment-service',
    name: 'Payment Integration (Stripe)',
    category: 'Services',
    description: 'Stripe checkout session creation and secure webhook event handling',
    supportedFrameworks: ['express', 'flask', 'fastapi'],
    defaultSelected: false
  },
  {
    id: 'file-upload',
    name: 'Local & Cloud File Upload Handler',
    category: 'Services',
    description: 'Multipart form-data processor with file size and MIME-type restrictions',
    supportedFrameworks: ['express', 'flask', 'fastapi', 'spring-boot', 'gin'],
    defaultSelected: false
  },
  {
    id: 'notification-service',
    name: 'In-App Notification Service',
    category: 'Services',
    description: 'Internal event-driven notifications dispatcher',
    supportedFrameworks: ['express', 'flask', 'fastapi'],
    defaultSelected: false
  },
  {
    id: 'security-headers',
    name: 'Security Headers & CORS (Helmet)',
    category: 'Services',
    description: 'Production security headers, CORS policies, and rate-limiting',
    supportedFrameworks: ['express', 'flask', 'fastapi', 'gin'],
    defaultSelected: true
  },
  {
    id: 'docker-setup',
    name: 'Docker & Docker Compose',
    category: 'Services',
    description: 'Production multi-stage Dockerfile and docker-compose.yml configuration',
    supportedFrameworks: ['express', 'flask', 'fastapi', 'spring-boot', 'gin', 'cpp-cp'],
    defaultSelected: true
  },

  // Frontend Components
  {
    id: 'fe-auth-pages',
    name: 'Login & Signup Pages',
    category: 'Frontend',
    description: 'Responsive authentication forms with client-side validation',
    supportedFrameworks: ['react-vite'],
    defaultSelected: true
  },
  {
    id: 'fe-navbar',
    name: 'Responsive Navbar & Header',
    category: 'Frontend',
    description: 'Navigation bar with user avatar, logout dropdown, and links',
    supportedFrameworks: ['react-vite'],
    defaultSelected: true
  },
  {
    id: 'fe-dashboard',
    name: 'Dashboard UI Layout',
    category: 'Frontend',
    description: 'Clean metrics overview, cards, and activity feed layout',
    supportedFrameworks: ['react-vite'],
    defaultSelected: true
  },
  {
    id: 'fe-api-client',
    name: 'Axios / Fetch API Client',
    category: 'Frontend',
    description: 'Preconfigured HTTP client with auto-attached JWT authorization headers',
    supportedFrameworks: ['react-vite'],
    defaultSelected: true
  },
  {
    id: 'fe-protected-route',
    name: 'Protected Route Guard',
    category: 'Frontend',
    description: 'Authentication guard redirecting unauthenticated visitors to login',
    supportedFrameworks: ['react-vite'],
    defaultSelected: true
  }
];

// Predefined Demonstration Presets
const DEMO_PRESETS = [
  {
    id: 'demo-node-mvc',
    name: 'Node.js Backend Starter',
    badge: 'Demonstration App 1',
    description: 'Production-ready Node.js & Express.js backend with MongoDB, MVC architecture, JWT auth, User models, Cloudinary service, and centralized error handling.',
    language: 'javascript',
    framework: 'express',
    database: 'mongodb',
    components: [
      'user-model',
      'auth-controller',
      'jwt-middleware',
      'user-controller',
      'error-handler',
      'database-connection',
      'api-routes',
      'cloudinary-service',
      'security-headers',
      'docker-setup'
    ]
  },
  {
    id: 'demo-python-flask',
    name: 'Python Flask REST API',
    badge: 'Demonstration App 2',
    description: 'Clean Python Flask REST API with application factory pattern, database configuration, user management, JWT auth, modular blueprints, services, and error handlers.',
    language: 'python',
    framework: 'flask',
    database: 'mongodb',
    components: [
      'user-model',
      'auth-controller',
      'jwt-middleware',
      'user-controller',
      'error-handler',
      'database-connection',
      'api-routes',
      'cloudinary-service',
      'security-headers',
      'docker-setup'
    ]
  },
  {
    id: 'demo-react-vite',
    name: 'React + Vite Modern Frontend',
    badge: 'Frontend Preset',
    description: 'Modern React 18 SPA with Tailwind CSS, Lucide icons, Auth Context, Protected Route guards, and Axios API client.',
    language: 'javascript',
    framework: 'react-vite',
    database: 'none',
    components: [
      'fe-auth-pages',
      'fe-navbar',
      'fe-dashboard',
      'fe-api-client',
      'fe-protected-route'
    ]
  },
  {
    id: 'demo-cpp-cp',
    name: 'C++ Competitive Programming Template',
    badge: 'Algorithmic Preset',
    description: 'Ultra-fast C++20 template with precomputed headers, fast I/O macros, modular math helpers, and CMake configuration.',
    language: 'cpp',
    framework: 'cpp-cp',
    database: 'none',
    components: [
      'docker-setup'
    ]
  },
  {
    id: 'demo-go-gin',
    name: 'Go Gin Microservice API',
    badge: 'Microservice Preset',
    description: 'Idiomatic high-speed Go REST service with Gin, structured middleware, health probes, and clean directory layout.',
    language: 'go',
    framework: 'gin',
    database: 'postgresql',
    components: [
      'user-model',
      'auth-controller',
      'jwt-middleware',
      'error-handler',
      'database-connection',
      'api-routes',
      'docker-setup'
    ]
  },
  {
    id: 'demo-spring-boot',
    name: 'Java Spring Boot 3 Enterprise API',
    badge: 'Enterprise Preset',
    description: 'Robust Spring Boot 3 REST starter with Maven pom.xml, Spring Data JPA, controller, service, repository, and DTO structure.',
    language: 'java',
    framework: 'spring-boot',
    database: 'postgresql',
    components: [
      'user-model',
      'auth-controller',
      'jwt-middleware',
      'user-controller',
      'error-handler',
      'database-connection',
      'api-routes',
      'docker-setup'
    ]
  }
];

module.exports = {
  LANGUAGES,
  FRAMEWORKS,
  DATABASES,
  COMPONENTS,
  DEMO_PRESETS
};
