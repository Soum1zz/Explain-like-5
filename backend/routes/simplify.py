from fastapi import APIRouter
from services.ollama_service import simplify_text

router= APIRouter()

@router.post("/simplify")
async def simplify(data:dict):
    text = data["text"]
    result = simplify_text(text)
    return{
        "response": result
    }