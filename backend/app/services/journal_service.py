from sqlalchemy.orm import Session
from sqlalchemy import desc
from typing import List, Optional
from datetime import datetime, timedelta
from app.models.journal import Journal
from app.schemas.journal import JournalCreate, JournalUpdate


def create_journal(db: Session, journal: JournalCreate, user_id: int) -> Journal:
    db_journal = Journal(
        content=journal.content,
        user_id=user_id
    )
    db.add(db_journal)
    db.commit()
    db.refresh(db_journal)
    return db_journal


def get_journals_by_user(db: Session, user_id: int, skip: int = 0, limit: int = 100) -> List[Journal]:
    return db.query(Journal).filter(Journal.user_id == user_id).order_by(desc(Journal.created_at)).offset(skip).limit(limit).all()


def get_journal_by_id(db: Session, journal_id: int, user_id: int) -> Optional[Journal]:
    return db.query(Journal).filter(Journal.id == journal_id, Journal.user_id == user_id).first()


def update_journal(db: Session, journal_id: int, user_id: int, journal_update: JournalUpdate) -> Optional[Journal]:
    db_journal = get_journal_by_id(db, journal_id, user_id)
    if not db_journal:
        return None
    
    update_data = journal_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_journal, field, value)
    
    db.commit()
    db.refresh(db_journal)
    return db_journal


def delete_journal(db: Session, journal_id: int, user_id: int) -> bool:
    db_journal = get_journal_by_id(db, journal_id, user_id)
    if not db_journal:
        return False
    
    db.delete(db_journal)
    db.commit()
    return True
