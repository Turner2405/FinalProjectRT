from fastapi import APIRouter
from database import get_connection

router = APIRouter()

@router.get("/food")
def get_food():
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("SELECT * FROM food_items")
        food = cursor.fetchall()

        print(food)
        
        return food
    finally:
        cursor.close()
        connection.close()

        