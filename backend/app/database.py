
import os
from typing import Generator
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase, Session

# Load database URL from environment variable, fallback to default
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://planner:planner@localhost:5432/planner"
)

# Create the SQLAlchemy engine
engine = create_engine(DATABASE_URL, future=True)

# Create a configured "Session" class
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)

# Base class for all models
class Base(DeclarativeBase):
    pass

# Dependency for FastAPI routes
def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

