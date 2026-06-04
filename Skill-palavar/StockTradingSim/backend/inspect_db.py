import sqlite3
import pandas as pd
import os

# Path to the database
db_path = os.path.join(os.path.dirname(__file__), '..', 'database', 'stock_sim.db')

def inspect_db():
    if not os.path.exists(db_path):
        print(f"Database file not found at: {db_path}")
        return

    print(f"Connecting to database: {db_path}\n")
    conn = sqlite3.connect(db_path)

    try:
        # Get all table names
        cursor = conn.cursor()
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
        tables = cursor.fetchall()
        
        if not tables:
            print("No tables found in the database.")
            return

        for table in tables:
            table_name = table[0]
            if table_name == 'alembic_version': continue # Skip migration table
            
            print(f"--- Table: {table_name} ---")
            try:
                # Read table into a pandas DataFrame for pretty printing
                df = pd.read_sql_query(f"SELECT * FROM {table_name}", conn)
                if df.empty:
                    print("(Empty)")
                else:
                    print(df.to_string(index=False))
            except Exception as e:
                print(f"Error reading table {table_name}: {e}")
            print("\n")
            
    finally:
        conn.close()

if __name__ == "__main__":
    inspect_db()
