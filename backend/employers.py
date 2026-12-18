from fastapi import APIRouter
from database import connect
from pydantic import BaseModel, Field

router = APIRouter()

class AddRequest(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    rate: int = Field(ge=1, le=5)
    status: int = 0
    post: str
    user_id: int

#Manager adds an employer
@router.post("/employer")
def add_employer(employer: AddRequest):
    connection = connect()
    cursor = connection.cursor()

    try:
        cursor.execute(
            """
            INSERT INTO employers (name, rate, post, user_id) 
            VALUES (%s, %s, %s, %s)
            RETURNING id, name, rate, status, post, user_id
            """,
            (employer.name, employer.rate, employer.post, employer.user_id)
        )
        new_employer = cursor.fetchone()
        connection.commit()
        return {
            "message": "Employer added",
            "id": new_employer[0],
            "name": new_employer[1],
            "rate": new_employer[2],
            "status": new_employer[3],
            "post": new_employer[4],
            "user_id": new_employer[5]
        }

    except Exception:
        connection.rollback()
        raise

    finally:
        cursor.close()
        connection.close()