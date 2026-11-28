const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// In-memory cache synced with disk
let localDb = {
  users: [],
  history: [],
  savedTemplates: []
};

// Load existing data if file exists
function loadDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      localDb = JSON.parse(raw);
      if (!localDb.users) localDb.users = [];
      if (!localDb.history) localDb.history = [];
      if (!localDb.savedTemplates) localDb.savedTemplates = [];
    } else {
      saveDb();
    }
  } catch (err) {
    console.error('Error loading db.json, resetting to empty cache:', err.message);
    localDb = { users: [], history: [], savedTemplates: [] };
  }
}

function saveDb() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(localDb, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing to db.json:', err.message);
  }
}

loadDb();

let isMongoConnected = false;

async function initDatabase() {
  const mongoUri = process.env.MONGODB_URI;
  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 });
      isMongoConnected = true;
      console.log(' Successfully connected to MongoDB at', mongoUri);
      return;
    } catch (err) {
      console.warn('⚠️ MongoDB connection failed. Falling back to local persistent JSON database.');
    }
  } else {
    console.log('ℹ️ MONGODB_URI not provided. Running in persistent local store mode (data/db.json).');
  }
}

// Models interface compatible with async/await
const db = {
  isMongo: () => isMongoConnected,
  
  users: {
    async findOne(query) {
      loadDb();
      return localDb.users.find(u => {
        if (query.email && u.email.toLowerCase() === query.email.toLowerCase()) return true;
        if (query.id && u.id === query.id) return true;
        if (query._id && u._id === query._id) return true;
        if (query.resetToken && u.resetToken === query.resetToken) return true;
        return false;
      }) || null;
    },
    async findById(id) {
      loadDb();
      return localDb.users.find(u => u.id === id || u._id === id) || null;
    },
    async create(data) {
      loadDb();
      const id = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
      const newUser = {
        _id: id,
        id: id,
        ...data,
        createdAt: new Date().toISOString()
      };
      localDb.users.push(newUser);
      saveDb();
      return newUser;
    },
    async update(id, updates) {
      loadDb();
      const idx = localDb.users.findIndex(u => u.id === id || u._id === id);
      if (idx === -1) return null;
      localDb.users[idx] = { ...localDb.users[idx], ...updates, updatedAt: new Date().toISOString() };
      saveDb();
      return localDb.users[idx];
    }
  },

  history: {
    async findByUser(userId) {
      loadDb();
      return localDb.history
        .filter(h => h.userId === userId)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    async create(data) {
      loadDb();
      const id = 'gen_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
      const record = {
        _id: id,
        id: id,
        ...data,
        createdAt: new Date().toISOString()
      };
      localDb.history.unshift(record);
      if (localDb.history.length > 200) localDb.history.pop();
      saveDb();
      return record;
    },
    async findById(id) {
      loadDb();
      return localDb.history.find(h => h.id === id || h._id === id) || null;
    },
    async delete(id, userId) {
      loadDb();
      const initialLen = localDb.history.length;
      localDb.history = localDb.history.filter(h => !( (h.id === id || h._id === id) && h.userId === userId ));
      saveDb();
      return localDb.history.length < initialLen;
    }
  },

  savedTemplates: {
    async findByUser(userId) {
      loadDb();
      return localDb.savedTemplates
        .filter(s => s.userId === userId)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    async create(data) {
      loadDb();
      const id = 'saved_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
      const record = {
        _id: id,
        id: id,
        ...data,
        createdAt: new Date().toISOString()
      };
      localDb.savedTemplates.unshift(record);
      saveDb();
      return record;
    },
    async delete(id, userId) {
      loadDb();
      const initialLen = localDb.savedTemplates.length;
      localDb.savedTemplates = localDb.savedTemplates.filter(s => !( (s.id === id || s._id === id) && s.userId === userId ));
      saveDb();
      return localDb.savedTemplates.length < initialLen;
    }
  }
};

module.exports = {
  initDatabase,
  db
};
