from flask import Flask
from flask_cors import CORS
from .database import create_table
from .routes import routes
import os

def create_app():
    app=Flask(__name__)

    CORS(app)

    os.makedirs(os.path.join(app.root_path,"..","instance"),exist_ok=True)

    create_table()

    app.register_blueprint(routes)

    return app
