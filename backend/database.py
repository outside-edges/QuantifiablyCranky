import os

from dotenv import load_dotenv
from sqlalchemy import create_engine, URL, text

print("Running database.py")

load_dotenv()

database_url = URL.create(
    drivername="postgresql+psycopg",
    username=os.environ["DB_USER"],
    password=os.environ["DB_PASSWORD"],
    host=os.environ["DB_HOST"],
    port=int(os.environ["DB_PORT"]),
    database=os.environ["DB_NAME"]
)

engine = create_engine(database_url)

if __name__ == "__main__":
    with engine.connect() as connection:
        result = connection.execute(text("SELECT current_database()"))
        print(f"Connected to: {result.scalar()}")
