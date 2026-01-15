from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/crew", tags=["Crew"])

@router.post("/", response_model=schemas.Crew)
def create_crew(crew: schemas.CrewCreate, db: Session = Depends(get_db)):
    return crud.create_crew(db, crew)

@router.get("/", response_model=list[schemas.Crew])
def list_crew(db: Session = Depends(get_db)):
    return crud.get_crew(db)

@router.get("/{crew_id}", response_model=schemas.Crew)
def get_crew_member(crew_id: int, db: Session = Depends(get_db)):
    return crud.get_crew_member(db, crew_id)
