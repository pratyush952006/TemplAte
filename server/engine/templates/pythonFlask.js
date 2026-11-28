/**
 * Python Flask REST API Generator
 * Generates Demonstration Application 2 with modular blueprint & service architecture
 */

function generatePythonFlaskProject(options = {}) {
  const {
    projectName = 'flask-rest-api',
    database = 'mongodb',
    components = []
  } = options;

  const hasComp = (id) => components.includes(id);
  const files = [];

  // requirements.txt
  let reqs = ['Flask==3.0.3', 'Flask-Cors==4.0.1', 'python-dotenv==1.0.1', 'gunicorn==22.0.0'];
  if (hasComp('auth-controller') || hasComp('jwt-middleware') || hasComp('user-model')) {
    reqs.push('Flask-JWT-Extended==4.6.0', 'bcrypt==4.1.3');
  }
  if (database === 'mongodb' || hasComp('database-connection')) {
    reqs.push('pymongo==4.7.2');
  } else if (database === 'postgresql' || database === 'sqlite') {
    reqs.push('Flask-SQLAlchemy==3.1.1', 'psycopg2-binary==2.9.9');
  }
  if (hasComp('cloudinary-service')) {
    reqs.push('cloudinary==1.40.0');
  }

  files.push({
    path: 'requirements.txt',
    language: 'plaintext',
    content: reqs.join('\n') + '\n'
  });

  // .env.example
  let envContent = `FLASK_APP=run.py\nFLASK_ENV=development\nSECRET_KEY=super_flask_secret_change_in_prod\nJWT_SECRET_KEY=super_jwt_secret_change_in_prod\n`;
  if (database === 'mongodb') {
    envContent += `MONGO_URI=mongodb://localhost:27017/${projectName}\n`;
  }
  if (hasComp('cloudinary-service')) {
    envContent += `CLOUDINARY_CLOUD_NAME=your_cloud_name\nCLOUDINARY_API_KEY=your_api_key\nCLOUDINARY_API_SECRET=your_api_secret\n`;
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
    content: `__pycache__/\n*.pyc\nvenv/\n.env\n*.log\ninstance/\n.pytest_cache/\n`
  });

  // app/config.py
  files.push({
    path: 'app/config.py',
    language: 'python',
    content: `import os
from datetime import timedelta
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key-1234")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "dev-jwt-key-5678")
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(days=7)
    MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/${projectName}")
    CLOUDINARY_CLOUD_NAME = os.getenv("CLOUDINARY_CLOUD_NAME", "")
    CLOUDINARY_API_KEY = os.getenv("CLOUDINARY_API_KEY", "")
    CLOUDINARY_API_SECRET = os.getenv("CLOUDINARY_API_SECRET", "")
`
  });

  // app/extensions.py
  files.push({
    path: 'app/extensions.py',
    language: 'python',
    content: `from flask_cors import CORS
from flask_jwt_extended import JWTManager
from pymongo import MongoClient
import os

cors = CORS()
jwt = JWTManager()

class Database:
    client = None
    db = None

    @classmethod
    def init_app(cls, app):
        mongo_uri = app.config.get("MONGO_URI", "mongodb://localhost:27017/${projectName}")
        try:
            cls.client = MongoClient(mongo_uri, serverSelectionTimeoutMS=2000)
            cls.db = cls.client.get_database()
            print(" Connected to MongoDB")
        except Exception as e:
            print(f" MongoDB Connection Warning: {e}")

db = Database()
`
  });

  // app/models/user.py
  if (hasComp('user-model')) {
    files.push({
      path: 'app/models/user.py',
      language: 'python',
      content: `from datetime import datetime
import bcrypt
from app.extensions import db

class UserModel:
    @staticmethod
    def get_collection():
        if db.db is not None:
            return db.db["users"]
        return None

    @classmethod
    def create(cls, name, email, password):
        salt = bcrypt.gensalt()
        hashed = bcrypt.hashpw(password.encode("utf-8"), salt).decode("utf-8")
        user_doc = {
            "name": name,
            "email": email.lower(),
            "password": hashed,
            "role": "user",
            "created_at": datetime.utcnow()
        }
        col = cls.get_collection()
        if col is not None:
            res = col.insert_one(user_doc)
            user_doc["_id"] = str(res.inserted_id)
        return user_doc

    @classmethod
    def find_by_email(cls, email):
        col = cls.get_collection()
        if col is not None:
            return col.find_one({"email": email.lower()})
        return None

    @staticmethod
    def verify_password(plain_password, hashed_password):
        return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))
`
    });
  }

  // app/middleware/error_handlers.py
  if (hasComp('error-handler')) {
    files.push({
      path: 'app/middleware/error_handlers.py',
      language: 'python',
      content: `from flask import jsonify

def register_error_handlers(app):
    @app.errorhandler(400)
    def bad_request(error):
        return jsonify({"success": False, "error": "Bad Request", "details": str(error)}), 400

    @app.errorhandler(401)
    def unauthorized(error):
        return jsonify({"success": False, "error": "Unauthorized"}), 401

    @app.errorhandler(404)
    def not_found(error):
        return jsonify({"success": False, "error": "Resource Not Found"}), 404

    @app.errorhandler(500)
    def internal_server_error(error):
        return jsonify({"success": False, "error": "Internal Server Error"}), 500
`
    });
  }

  // app/services/cloudinary_service.py
  if (hasComp('cloudinary-service')) {
    files.push({
      path: 'app/services/cloudinary_service.py',
      language: 'python',
      content: `import cloudinary
import cloudinary.uploader
from app.config import Config

cloudinary.config(
    cloud_name=Config.CLOUDINARY_CLOUD_NAME,
    api_key=Config.CLOUDINARY_API_KEY,
    api_secret=Config.CLOUDINARY_API_SECRET
)

def upload_file(file_path, folder="uploads"):
    try:
        response = cloudinary.uploader.upload(file_path, folder=folder)
        return {"url": response.get("secure_url"), "public_id": response.get("public_id")}
    except Exception as e:
        raise RuntimeError(f"Cloudinary Upload Failed: {str(e)}")
`
    });
  }

  // app/routes/auth_routes.py
  if (hasComp('auth-controller') || hasComp('api-routes')) {
    files.push({
      path: 'app/routes/auth_routes.py',
      language: 'python',
      content: `from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from app.models.user import UserModel

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json() or {}
    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not name or not email or not password:
        return jsonify({"success": False, "error": "Missing name, email, or password"}), 400

    existing = UserModel.find_by_email(email)
    if existing:
        return jsonify({"success": False, "error": "Email is already registered"}), 409

    user = UserModel.create(name, email, password)
    token = create_access_token(identity=str(user["_id"]))

    return jsonify({
        "success": True,
        "message": "User registered successfully",
        "token": token,
        "user": {"name": user["name"], "email": user["email"]}
    }), 201

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json() or {}
    email = data.get("email")
    password = data.get("password")

    user = UserModel.find_by_email(email)
    if not user or not UserModel.verify_password(password, user["password"]):
        return jsonify({"success": False, "error": "Invalid credentials"}), 401

    token = create_access_token(identity=str(user["_id"]))
    return jsonify({
        "success": True,
        "message": "Login successful",
        "token": token,
        "user": {"name": user["name"], "email": user["email"]}
    }), 200

@auth_bp.route("/me", methods=["GET"])
@jwt_required()
def get_me():
    identity = get_jwt_identity()
    return jsonify({"success": True, "userId": identity}), 200
`
    });
  }

  // app/__init__.py
  files.push({
    path: 'app/__init__.py',
    language: 'python',
    content: `from flask import Flask, jsonify
from app.config import Config
from app.extensions import cors, jwt, db
${hasComp('error-handler') ? 'from app.middleware.error_handlers import register_error_handlers' : ''}
${hasComp('auth-controller') || hasComp('api-routes') ? 'from app.routes.auth_routes import auth_bp' : ''}

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Initialize extensions
    cors.init_app(app)
    jwt.init_app(app)
    db.init_app(app)

    ${hasComp('error-handler') ? 'register_error_handlers(app)' : ''}

    # Register blueprints
    ${hasComp('auth-controller') || hasComp('api-routes') ? 'app.register_blueprint(auth_bp)' : ''}

    @app.route("/health", methods=["GET"])
    def health_check():
        return jsonify({"status": "healthy", "framework": "Flask 3.0", "service": "${projectName}"}), 200

    return app
`
  });

  // run.py
  files.push({
    path: 'run.py',
    language: 'python',
    content: `import os
from app import create_app

app = create_app()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
`
  });

  // Dockerfile
  if (hasComp('docker-setup')) {
    files.push({
      path: 'Dockerfile',
      language: 'dockerfile',
      content: `FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "run:app"]
`
    });
  }

  // README.md
  files.push({
    path: 'README.md',
    language: 'markdown',
    content: `# ${projectName}

Modular Python Flask REST API scaffolded via **templAte**.

## Architectural Highlights
- Application factory pattern (\`create_app\`)
- Modular Blueprints for API routes
- Database configuration (PyMongo / MongoDB)
- JWT Authentication & BCrypt hashing
${hasComp('cloudinary-service') ? '- Cloudinary image storage integration\n' : ''}- Centralized exception and HTTP error handling

## Quick Setup

### 1. Create Virtual Environment
\`\`\`bash
python -m venv venv
# On Windows:
venv\\Scripts\\activate
# On Linux / macOS:
source venv/bin/activate
\`\`\`

### 2. Install Dependencies
\`\`\`bash
pip install -r requirements.txt
\`\`\`

### 3. Launch API
\`\`\`bash
python run.py
\`\`\`
`
  });

  return files;
}

module.exports = { generatePythonFlaskProject };
