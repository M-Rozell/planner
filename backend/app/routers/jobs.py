from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/jobs", tags=["Jobs"])

# -----------------------------
# Create a new job
# -----------------------------
@router.post("/", response_model=schemas.Job)
def create_job(job: schemas.JobCreate, db: Session = Depends(get_db)):
    return crud.create_job(db, job)


# -----------------------------
# List all jobs (optionally filter by status)
# -----------------------------
@router.get("/", response_model=list[schemas.Job])
def list_jobs(status: str | None = None, db: Session = Depends(get_db)):
    return crud.get_jobs(db, status)


# -----------------------------
# Get a single job by ID
# -----------------------------
@router.get("/{job_id}", response_model=schemas.Job)
def get_job(job_id: int, db: Session = Depends(get_db)):
    return crud.get_job(db, job_id)


# -----------------------------
# Update job status (upcoming, in_progress, completed)
# -----------------------------
@router.put("/{job_id}/status", response_model=schemas.Job)
def update_job_status(job_id: int, payload: schemas.JobStatusUpdate, db: Session = Depends(get_db)):
    return crud.update_job_status(db, job_id, payload.status)


# -----------------------------
# Soft delete a job
# -----------------------------
@router.delete("/{job_id}")
def delete_job(job_id: int, db: Session = Depends(get_db)):
    crud.delete_job(db, job_id)
    return {"message": "Job deleted successfully"}



