from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/equipment", tags=["Equipment"])

@router.post("/", response_model=schemas.Equipment)
def create_equipment(equipment: schemas.EquipmentCreate, db: Session = Depends(get_db)):
    return crud.create_equipment(db, equipment)

@router.get("/", response_model=list[schemas.Equipment])
def list_equipment(db: Session = Depends(get_db)):
    return crud.get_equipment(db)

@router.get("/{equipment_id}", response_model=schemas.Equipment)
def get_equipment_item(equipment_id: int, db: Session = Depends(get_db)):
    return crud.get_equipment_item(db, equipment_id)

