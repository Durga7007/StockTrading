try:
    import flask
    import flask_sqlalchemy
    import flask_migrate
    import yfinance
    print("Imports successful")
except ImportError as e:
    print(f"Import failed: {e}")
