from sqlalchemy import Boolean, Column, Integer, String, Date, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base  # <- absolute import

class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True)
    job_number = Column(String, unique=True, nullable=True)
    name = Column(String, nullable=False)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=True)
    footage = Column(Integer, nullable=True)  # new column for footage (optional)
    status = Column(String, default="upcoming")   # upcoming | in_progress | completed
    is_deleted = Column(Boolean, default=False)


    assignments = relationship(
        "Assignment", back_populates="job", cascade="all, delete"
    )

class Crew(Base):
    __tablename__ = "crew"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    role = Column(String)

class Equipment(Base):
    __tablename__ = "equipment"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    type = Column(String)

class Assignment(Base):
    __tablename__ = "assignments"

    id = Column(Integer, primary_key=True)
    job_id = Column(Integer, ForeignKey("jobs.id"), nullable=False)
    crew_id = Column(Integer, ForeignKey("crew.id"), nullable=True)
    equipment_id = Column(Integer, ForeignKey("equipment.id"), nullable=True)

    job = relationship("Job", back_populates="assignments")
    crew = relationship("Crew")
    equipment = relationship("Equipment")

