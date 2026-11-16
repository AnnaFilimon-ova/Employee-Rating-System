from fastapi import HTTPException, APIRouter
from database import connect
from pydantic import BaseModel, Field
import bcrypt

router = APIRouter()

class RegisterRequest(BaseModel):
    name: str = Field(min_length=1, max_length=50)
    password: str = Field(min_length=9, max_length=50)

class LoginRequest(BaseModel):
    name: str
    password: str

class AddRequest(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    rate: int = Field(ge=1, le=5)
    status: int = 0
    post: str = Field(min_length=1, max_length=100)

#Manager sign up
@router.post("/manager")
def register_manager(user: RegisterRequest):
    connection = connect()
    cursor = connection.cursor()

    try:
        hashed_password = bcrypt.hashpw(
            user.password.encode("utf-8"),
            bcrypt.gensalt()
        ).decode("utf-8")

        cursor.execute(
            """
            INSERT INTO users (name, password)
            VALUES (%s, %s)
            returning id, name, status
            """,
            (user.name, hashed_password)
        )

        manager = cursor.fetchone()
        connection.commit()
        return {
            "message": "Registration is successfully",
            "id": manager[0],
            "name": manager[1],
            "status": manager[2]
        }

    except Exception:
        connection.rollback()
        raise

    finally:
        cursor.close()
        connection.close()

#Manager sign in
@router.post("/login")
def login_manager(user: LoginRequest):
    connection = connect()
    cursor = connection.cursor()

    try:
        cursor.execute(
            """
            select id, name, password, status from users
            where name = %s 
            """,
            (user.name,)
        )

        manager = cursor.fetchone()

        if manager is None:
            raise HTTPException(
                status_code=401,
                detail="Invalid username or password"
            )

        password_correct = bcrypt.checkpw(
            user.password.encode("utf-8"),
            manager[2].encode("utf-8")
        )

        if not password_correct:
            raise HTTPException(
                status_code=401,
                detail="Invalid username or password"
            )

        return {
            "message": "Logged in successfully",
            "id": manager[0],
            "name": manager[1],
            "status": manager[3]
        }

    finally:
        cursor.close()
        connection.close()

#Manager adds a user
@router.post("/employer")
def add_employer(employer: AddRequest):
    connection = connect()
    cursor = connection.cursor()

    try:
        cursor.execute(
            """
            INSERT INTO employers (name, rate, post)
            VALUES (%s, %s, %s)
            RETURNING id, name, rate, status, post
            """,
            (employer.name, employer.rate, employer.post)
        )
        new_employer = cursor.fetchone()
        connection.commit()
        return {
            "message": "Employer added",
            "id": new_employer[0],
            "name": new_employer[1],
            "rate": new_employer[2],
            "status": new_employer[3],
            "post": new_employer[4]
        }

    except Exception:
        connection.rollback()
        raise

    finally:
        cursor.close()
        connection.close()






"""
@router.get("/users")
def get_users():
    return {"message": "Users endpoint"}
"""