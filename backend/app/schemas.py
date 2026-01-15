from pydantic import BaseModel
from typing import Optional
from datetime import date
from enum import Enum

# -----------------------
# Job Schemas
# -----------------------
class JobStatus(str, Enum):
    upcoming = "upcoming"
    in_progress = "in_progress"
    completed = "completed"

class JobBase(BaseModel):
    job_number: Optional[str] = None  # <-- optional
    name: str
    start_date: date
    end_date: Optional[date] = None
    footage: Optional[int] = None
    status: Optional[JobStatus] = JobStatus.upcoming  # <-- use Enum
    is_deleted: Optional[bool] = False

class JobCreate(JobBase):
    pass

class JobStatusUpdate(BaseModel):
    status: JobStatus  # <-- use enum

class Job(JobBase):
    id: int
    is_deleted: bool

    class Config:
        orm_mode = True

# -----------------------
# Crew Schemas
# -----------------------
class CrewBase(BaseModel):
    name: str
    role: Optional[str] = None

class CrewCreate(CrewBase):
    pass

class Crew(CrewBase):
    id: int

    class Config:
        orm_mode = True

# -----------------------
# Equipment Schemas
# -----------------------
class EquipmentBase(BaseModel):
    name: str
    type: Optional[str] = None

class EquipmentCreate(EquipmentBase):
    pass

class Equipment(EquipmentBase):
    id: int

    class Config:
        orm_mode = True

# -----------------------
# Assignment Schemas
# -----------------------
class AssignmentBase(BaseModel):
    job_id: int
    crew_id: Optional[int] = None
    equipment_id: Optional[int] = None

class AssignmentCreate(AssignmentBase):
    pass

class Assignment(AssignmentBase):
    id: int

    class Config:
        orm_mode = True

