/**
 * Node.js Express MVC Generator
 * Generates Demonstration Application 1 with modular components
 */

function generateNodeExpressProject(options = {}) {
  const {
    projectName = 'node-express-backend',
    database = 'mongodb',
    components = []
  } = options;

  const hasComp = (id) => components.includes(id);
  const files = [];

  // package.json
  const pkgDependencies = {
    express: '^4.21.2',
    dotenv: '^16.4.7',
    cors: '^2.8.5'
  };

  if (database === 'mongodb' || hasComp('database-connection') || hasComp('user-model')) {
    pkgDependencies.mongoose = '^8.9.5';
  }
  if (hasComp('auth-controller') || hasComp('jwt-middleware') || hasComp('user-model')) {
    pkgDependencies.jsonwebtoken = '^9.0.2';
    pkgDependencies.bcryptjs = '^2.4.3';
  }
  if (hasComp('cloudinary-service')) {
    pkgDependencies.cloudinary = '^2.5.1';
    pkgDependencies.multer = '^1.4.5-lts.1';
  }
  if (hasComp('email-service')) {
    pkgDependencies.nodemailer = '^6.9.16';
  }
  if (hasComp('payment-service')) {
    pkgDependencies.stripe = '^17.5.0';
  }
  if (hasComp('security-headers')) {
    pkgDependencies.helmet = '^8.0.0';
    pkgDependencies['express-rate-limit'] = '^7.5.0';
  }

  files.push({
    path: 'package.json',
    language: 'json',
    content: JSON.stringify(
      {
        name: projectName.toLowerCase().replace(/[^a-z0-9-_]/g, '-'),
        version: '1.0.0',
        description: 'Modular Node.js Express MVC Backend generated via templAte',
        main: 'src/server.js',
        scripts: {
          start: 'node src/server.js',
          dev: 'node --watch src/server.js'
        },
        dependencies: pkgDependencies,
        devDependencies: {
          morgan: '^1.10.0'
        }
      },
      null,
      2
    )
  });

  // .env.example
  let envContent = `PORT=5000\nNODE_ENV=development\n`;
  if (database === 'mongodb' || hasComp('database-connection')) {
    envContent += `MONGODB_URI=mongodb://localhost:27017/${projectName}\n`;
  }
  if (hasComp('jwt-middleware') || hasComp('auth-controller')) {
    envContent += `JWT_SECRET=super_secret_jwt_key_replace_in_prod\nJWT_EXPIRES_IN=7d\n`;
  }
  if (hasComp('cloudinary-service')) {
    envContent += `CLOUDINARY_CLOUD_NAME=your_cloud_name\nCLOUDINARY_API_KEY=your_api_key\nCLOUDINARY_API_SECRET=your_api_secret\n`;
  }
  if (hasComp('email-service')) {
    envContent += `SMTP_HOST=smtp.mailtrap.io\nSMTP_PORT=2525\nSMTP_USER=your_user\nSMTP_PASS=your_pass\nEMAIL_FROM=noreply@example.com\n`;
  }
  if (hasComp('payment-service')) {
    envContent += `STRIPE_SECRET_KEY=sk_test_replace_me\nSTRIPE_WEBHOOK_SECRET=whsec_replace_me\n`;
  }

  files.push({
    path: '.env.example',
    language: 'bash',
    content: envContent
  });

  // .gitignore
  files.push({
    path: '.gitignore',
    language: 'plaintext',
    content: `node_modules/\n.env\nuploads/\n*.log\n.DS_Store\ncoverage/\n`
  });

  // src/config/env.js
  files.push({
    path: 'src/config/env.js',
    language: 'javascript',
    content: `require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/${projectName}',
  JWT_SECRET: process.env.JWT_SECRET || 'dev_secret_key',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  CLOUDINARY: {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  }
};
`
  });

  // src/config/database.js
  if (database === 'mongodb' || hasComp('database-connection')) {
    files.push({
      path: 'src/config/database.js',
      language: 'javascript',
      content: `const mongoose = require('mongoose');
const { MONGODB_URI } = require('./env');

const connectDatabase = async () => {
  try {
    const conn = await mongoose.connect(MONGODB_URI);
    console.log(\`✅ MongoDB Connected: \${conn.connection.host}\`);
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDatabase;
`
    });
  }

  // src/middleware/errorHandler.js
  if (hasComp('error-handler')) {
    files.push({
      path: 'src/middleware/errorHandler.js',
      language: 'javascript',
      content: `class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = \`\${statusCode}\`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const status = err.status || 'error';

  res.status(statusCode).json({
    status,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = { AppError, errorHandler };
`
    });
  }

  // src/models/userModel.js
  if (hasComp('user-model')) {
    files.push({
      path: 'src/models/userModel.js',
      language: 'javascript',
      content: `const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide your full name'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Please provide an email address'],
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6,
      select: false
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user'
    },
    avatarUrl: {
      type: String,
      default: ''
    }
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare candidate password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
`
    });
  }

  // src/middleware/authMiddleware.js
  if (hasComp('jwt-middleware')) {
    files.push({
      path: 'src/middleware/authMiddleware.js',
      language: 'javascript',
      content: `const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');
const User = require('../models/userModel');

const protect = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ success: false, message: 'Not authorized, token missing' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User belonging to token no longer exists' });
    }

    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Token invalid or expired' });
  }
};

module.exports = { protect };
`
    });
  }

  // src/controllers/authController.js
  if (hasComp('auth-controller')) {
    files.push({
      path: 'src/controllers/authController.js',
      language: 'javascript',
      content: `const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/env');

const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email is already registered' });
    }

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      data: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = generateToken(user._id);
    res.status(200).json({
      success: true,
      token,
      data: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    next(error);
  }
};

exports.getMe = async (req, res) => {
  res.status(200).json({ success: true, user: req.user });
};
`
    });
  }

  // src/controllers/userController.js
  if (hasComp('user-controller')) {
    files.push({
      path: 'src/controllers/userController.js',
      language: 'javascript',
      content: `const User = require('../models/userModel');

exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, avatarUrl } = req.body;
    const updated = await User.findByIdAndUpdate(
      req.user.id,
      { name, avatarUrl },
      { new: true, runValidators: true }
    );
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
};
`
    });
  }

  // src/routes/authRoutes.js
  if (hasComp('api-routes') || hasComp('auth-controller')) {
    files.push({
      path: 'src/routes/authRoutes.js',
      language: 'javascript',
      content: `const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/me', protect, authController.getMe);

module.exports = router;
`
    });

    files.push({
      path: 'src/routes/userRoutes.js',
      language: 'javascript',
      content: `const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/profile', protect, userController.getProfile);
router.put('/profile', protect, userController.updateProfile);

module.exports = router;
`
    });
  }

  // src/services/cloudinaryService.js
  if (hasComp('cloudinary-service')) {
    files.push({
      path: 'src/services/cloudinaryService.js',
      language: 'javascript',
      content: `const cloudinary = require('cloudinary').v2;
const { CLOUDINARY } = require('../config/env');

cloudinary.config({
  cloud_name: CLOUDINARY.cloud_name,
  api_key: CLOUDINARY.api_key,
  api_secret: CLOUDINARY.api_secret
});

const uploadImage = async (filePath, folder = 'uploads') => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      resource_type: 'auto'
    });
    return {
      url: result.secure_url,
      publicId: result.public_id
    };
  } catch (error) {
    throw new Error(\`Cloudinary Upload Error: \${error.message}\`);
  }
};

const deleteImage = async (publicId) => {
  try {
    return await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    throw new Error(\`Cloudinary Delete Error: \${error.message}\`);
  }
};

module.exports = { uploadImage, deleteImage };
`
    });
  }

  // src/services/emailService.js
  if (hasComp('email-service')) {
    files.push({
      path: 'src/services/emailService.js',
      language: 'javascript',
      content: `const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
  port: process.env.SMTP_PORT || 2525,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

const sendMail = async ({ to, subject, html }) => {
  return transporter.sendMail({
    from: process.env.EMAIL_FROM || 'support@template.dev',
    to,
    subject,
    html
  });
};

module.exports = { sendMail };
`
    });
  }

  // src/app.js
  files.push({
    path: 'src/app.js',
    language: 'javascript',
    content: `const express = require('express');
const cors = require('cors');
${hasComp('security-headers') ? "const helmet = require('helmet');\nconst rateLimit = require('express-rate-limit');" : ''}
${hasComp('error-handler') ? "const { errorHandler } = require('./middleware/errorHandler');" : ''}
${hasComp('api-routes') ? "const authRoutes = require('./routes/authRoutes');\nconst userRoutes = require('./routes/userRoutes');" : ''}

const app = express();

// Middlewares
app.use(cors());
${hasComp('security-headers') ? 'app.use(helmet());\napp.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));' : ''}
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Probe
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: '${projectName}', timestamp: new Date() });
});

// Routes
${hasComp('api-routes') ? "app.use('/api/auth', authRoutes);\napp.use('/api/users', userRoutes);" : ''}

${hasComp('error-handler') ? 'app.use(errorHandler);' : ''}

module.exports = app;
`
  });

  // src/server.js
  files.push({
    path: 'src/server.js',
    language: 'javascript',
    content: `const app = require('./app');
const { PORT } = require('./config/env');
${database === 'mongodb' || hasComp('database-connection') ? "const connectDatabase = require('./config/database');" : ''}

const startServer = async () => {
  ${database === 'mongodb' || hasComp('database-connection') ? 'await connectDatabase();' : ''}

  app.listen(PORT, () => {
    console.log(\`🚀 Server running on port \${PORT} in \${process.env.NODE_ENV || 'development'} mode\`);
  });
};

startServer();
`
  });

  // Dockerfile & docker-compose.yml
  if (hasComp('docker-setup')) {
    files.push({
      path: 'Dockerfile',
      language: 'dockerfile',
      content: `FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
`
    });

    files.push({
      path: 'docker-compose.yml',
      language: 'yaml',
      content: `version: '3.8'
services:
  api:
    build: .
    ports:
      - "5000:5000"
    environment:
      - PORT=5000
      - MONGODB_URI=mongodb://mongo:27017/${projectName}
    depends_on:
      - mongo
  mongo:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db
volumes:
  mongo-data:
`
    });
  }

  // README.md
  files.push({
    path: 'README.md',
    language: 'markdown',
    content: `# ${projectName}

Universal Node.js Express MVC Starter generated by **templAte**.

## Features Included
- Node.js & Express RESTful architecture
- MongoDB / Mongoose connection with configuration lifecycle
- User Model with bcrypt password encryption
- Authentication Controller with JWT token issuance
- Centralized Error Handling middleware with AppError class
${hasComp('cloudinary-service') ? '- Cloudinary Image Upload Service with media helpers\n' : ''}${hasComp('docker-setup') ? '- Docker & Docker Compose setup\n' : ''}

## Quick Start

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Configure Environment
Copy \`.env.example\` to \`.env\` and configure your settings:
\`\`\`bash
cp .env.example .env
\`\`\`

### 3. Run Development Server
\`\`\`bash
npm run dev
\`\`\`

Server will start on \`http://localhost:5000\`.
`
  });

  return files;
}

module.exports = { generateNodeExpressProject };
