from email.policy import HTTP
from http.client import HTTPException
from fastapi import APIRouter
from backend.database import connect
from pydantic import BaseModel, Field

router = APIRouter()

class AddRequest(BaseModel):
    id: int | None = None
    name: str = Field(min_length=1, max_length=100)
    rate: int = Field(ge=0)
    status: int = 0
    post: str
    user_id: int

#Manager adds an employer
@router.post("/employer")
def add_employer(employee: AddRequest):
    connection = connect()
    cursor = connection.cursor()

    try:
        if employee.id is not None:

            cursor.execute(
                """
                UPDATE employees
                SET rate = rate + %s
                WHERE id = %s AND user_id = %s
                RETURNING id, name, rate, status, post, user_id
                """,
                (employee.rate, employee.id, employee.user_id)

            )

            result = cursor.fetchone()

            if not result:
                raise HTTPException(
                    status_code=404,
                    detail="Employee rating updated"
                )

            message = "Employee rating updated"

        else:
            cursor.execute(
                """
                INSERT INTO employees (name, rate, post, user_id) 
                VALUES (%s, %s, %s, %s)
                RETURNING id, name, rate, status, post, user_id
                """,
                (employee.name, employee.rate, employee.post, employee.user_id)
            )
            result = cursor.fetchone()
            message = f"Employee added"

        connection.commit()

        return {
            "message": message,
            "id": result[0],
            "name": result[1],
            "rate": result[2],
            "status": result[3],
            "post": result[4],
            "user_id": result[5]
        }

    except Exception:
        connection.rollback()
        raise

    finally:
        cursor.close()
        connection.close()