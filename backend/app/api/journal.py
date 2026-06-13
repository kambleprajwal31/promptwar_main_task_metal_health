from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.journal import JournalCreate, JournalUpdate, JournalResponse
from app.services.journal_service import create_journal, get_journals_by_user, get_journal_by_id, update_journal, delete_journal

router = APIRouter(prefix="/journals", tags=["Journals"])


@router.post("", response_model=JournalResponse, status_code=status.HTTP_201_CREATED)
def create_new_journal(journal: JournalCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return create_journal(db=db, journal=journal, user_id=current_user.id)


@router.get("", response_model=List[JournalResponse])
def read_journals(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return get_journals_by_user(db=db, user_id=current_user.id, skip=skip, limit=limit)


@router.get("/{journal_id}", response_model=JournalResponse)
def read_journal(journal_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    journal = get_journal_by_id(db=db, journal_id=journal_id, user_id=current_user.id)
    if not journal:
        raise HTTPException(status_code=404, detail="Journal not found")
    return journal


@router.put("/{journal_id}", response_model=JournalResponse)
def update_existing_journal(journal_id: int, journal_update: JournalUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    journal = update_journal(db=db, journal_id=journal_id, user_id=current_user.id, journal_update=journal_update)
    if not journal:
        raise HTTPException(status_code=404, detail="Journal not found")
    return journal


@router.delete("/{journal_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_existing_journal(journal_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    success = delete_journal(db=db, journal_id=journal_id, user_id=current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Journal not found")
