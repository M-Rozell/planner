from sqlalchemy.orm import Session
from fastapi import HTTPException
from app import models, schemas

# ------------------------
# JOBS
# ------------------------
# Allowed status values
ALLOWED_STATUSES = {"upcoming", "in_progress", "completed"}


# --- Create Job ---
def create_job(db: Session, job: schemas.JobCreate):
    db_job = models.Job(**job.dict())
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    return db_job


# --- Get Jobs (optionally filter by status, exclude deleted) ---
def get_jobs(db: Session, status: str | None = None):
    query = db.query(models.Job).filter(models.Job.is_deleted == False)

    if status:
        if status not in ALLOWED_STATUSES:
            raise HTTPException(status_code=400, detail="Invalid status")
        query = query.filter(models.Job.status == status)

    return query.all()


# --- Get Single Job ---
def get_job(db: Session, job_id: int):
    db_job = db.query(models.Job).filter(models.Job.id == job_id, models.Job.is_deleted == False).first()
    if not db_job:
        raise HTTPException(status_code=404, detail="Job not found")
    return db_job


# --- Update Job Status ---
def update_job_status(db: Session, job_id: int, status: str):
    if status not in ALLOWED_STATUSES:
        raise HTTPException(status_code=400, detail="Invalid status")

    job = get_job(db, job_id)
    job.status = status
    db.commit()
    db.refresh(job)
    return job


# --- Soft Delete Job ---
def delete_job(db: Session, job_id: int):
    job = get_job(db, job_id)
    job.is_deleted = True
    db.commit()
    return job





# ------------------------
# CREW
# ------------------------
def create_crew(db: Session, crew: schemas.CrewCreate):
    db_crew = models.Crew(**crew.dict())
    db.add(db_crew)
    db.commit()
    db.refresh(db_crew)
    return db_crew

def get_crew(db: Session):
    return db.query(models.Crew).all()

def get_crew_member(db: Session, crew_id: int):
    db_crew = db.query(models.Crew).filter(models.Crew.id == crew_id).first()
    if not db_crew:
        raise HTTPException(status_code=404, detail="Crew member not found")
    return db_crew

# ------------------------
# EQUIPMENT
# ------------------------
def create_equipment(db: Session, equipment: schemas.EquipmentCreate):
    db_equipment = models.Equipment(**equipment.dict())
    db.add(db_equipment)
    db.commit()
    db.refresh(db_equipment)
    return db_equipment

def get_equipment(db: Session):
    return db.query(models.Equipment).all()

def get_equipment_item(db: Session, equipment_id: int):
    db_item = db.query(models.Equipment).filter(models.Equipment.id == equipment_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Equipment not found")
    return db_item

# ------------------------
# ASSIGNMENTS
# ------------------------
def create_assignment(db: Session, assignment: schemas.AssignmentCreate):
    db_assignment = models.Assignment(**assignment.dict())
    db.add(db_assignment)
    db.commit()
    db.refresh(db_assignment)
    return db_assignment

def get_assignments(db: Session):
    return db.query(models.Assignment).all()

def get_assignment(db: Session, assignment_id: int):
    db_assignment = db.query(models.Assignment).filter(models.Assignment.id == assignment_id).first()
    if not db_assignment:
        raise HTTPException(status_code=404, detail="Assignment not found")
    return db_assignment
