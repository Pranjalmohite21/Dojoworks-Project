import sqlite3
import os

BASE_DIR=os.path.dirname(os.path.dirname(__file__))
DATABASE=os.path.join(BASE_DIR,"instance","projects.db")

def db_connection():
    conn=sqlite3.connect(DATABASE)
    conn.row_factory=sqlite3.Row
    return conn

def create_table():
    conn=db_connection()
    cur=conn.cursor()
    cur.execute("""
    CREATE TABLE IF NOT EXISTS Projects(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    url TEXT NOT NULL,
    status STRING(20) NOT NULL DEFAULT 'Pending',
    feedback TEXT NOT NULL DEFAULT ''
    )
 """)

    conn.commit()
    conn.close()