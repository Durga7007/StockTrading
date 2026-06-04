from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

import os

db = SQLAlchemy()

def create_app():
    app = Flask(__name__)
    
    # Construct absolute path to the database file
    base_dir = os.path.abspath(os.path.dirname(__file__))
    db_path = os.path.join(base_dir, '..', '..', 'database', 'stock_sim.db')
    app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{os.path.normpath(db_path)}'
    
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['SECRET_KEY'] = 'dev_secret_key'

    CORS(app)
    db.init_app(app)

    from .api import main_bp
    app.register_blueprint(main_bp, url_prefix='/api')

    return app
