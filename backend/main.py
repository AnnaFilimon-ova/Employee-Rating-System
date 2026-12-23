from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.database import connect
import backend.users as users
import backend.employers as employers
from fastapi.middleware.cors import CORSMiddleware



app = FastAPI()
app.include_router(users.router)
app.include_router(employers.router)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://employee-rating-system.netlify.app/"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/")
async def root():
    return {"message": "RateWork API is running"}

#We see a list of managers.
@app.get("/managers")
def get_managers():
    connection = connect()
    cursor = connection.cursor()

    try:
        cursor.execute("SELECT id, name, status FROM users")
        users = cursor.fetchall()


        return [
             {
                 "id": user[0],
                 "name": user[1],
                 "status": user[2]
             }
             for user in users
         ]

    finally:
        cursor.close()
        connection.close()

#We see a list of employers.
@app.get("/employers")
def get_employers(user_id: int):
    connection = connect()
    cursor = connection.cursor()

    try:
        cursor.execute("""SELECT id, name, rate, status, post FROM employees where user_id = %s""", (user_id,))
        employees = cursor.fetchall()

        return [ {
            "id": employee[0],
            "name": employee[1],
            "rate": employee[2],
            "status": employee[3],
            "post": employee[4]
        }
            for employee in employees
        ]
    finally:
        cursor.close()
        connection.close()


#uvicorn main:app --reload