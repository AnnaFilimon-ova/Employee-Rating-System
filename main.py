from fastapi import FastAPI, HTTPException
from database import connect
import users

app = FastAPI()
app.include_router(users.router)

#We see a list of managers.
@app.get("/")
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



#uvicorn main:app --reload