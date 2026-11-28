const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const { initDatabase } = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging in development
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    if (req.originalUrl.startsWith('/api')) {
      console.log(`[${req.method}] ${req.originalUrl} - ${res.statusCode} (${duration}ms)`);
    }
  });
  next();
});

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/templates', require('./routes/templateRoutes'));
app.use('/api/history', require('./routes/historyRoutes'));
app.use('/api/compiler', require('./routes/compilerRoutes'));

// Health Probe
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'templAte API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Serve frontend static build if available
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(clientDistPath));

app.get('*', (req, res, next) => {
  if (req.originalUrl.startsWith('/api')) {
    return next();
  }
  const indexPath = path.join(clientDistPath, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      // If frontend hasn't been built yet, show a developer notice
      res.status(200).send(`
        <!DOCTYPE html>
        <html>
          <head><title>templAte API Server</title></head>
          <body style="font-family: sans-serif; background: #0f172a; color: #f8fafc; padding: 40px; text-align: center;">
            <h1>templAte Backend Running</h1>
            <p>API is active on port ${PORT}. Client Vite dev server is on port 5173.</p>
            <p><a href="http://localhost:5173" style="color: #10b981;">Open Frontend (http://localhost:5173)</a></p>
          </body>
        </html>
      `);
    }
  });
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error'
  });
});

// Start Server
async function start() {
  await initDatabase();
  app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`  templAte Server listening on http://localhost:${PORT}`);
    console.log(`  Tagline: "Your Code. Your Structure. Your Foundation."`);
    console.log(`======================================================\n`);
  });
}

start();
