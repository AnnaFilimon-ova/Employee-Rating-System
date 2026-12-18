from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import connect
import users
import employers

app = FastAPI()
app.include_router(users.router)
app.include_router(employers.router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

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
        cursor.execute("""SELECT id, name, rate, status, post FROM employers where user_id = %s""", (user_id,))
        employers = cursor.fetchall()

        return [ {
            "id": employer[0],
            "name": employer[1],
            "rate": employer[2],
            "status": employer[3],
            "post": employer[4]
        }
            for employer in employers
        ]
    finally:
        cursor.close()
        connection.close()


#uvicorn main:app --reload