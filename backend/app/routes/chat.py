from fastapi import APIRouter
from app.schemas.chat_schema import ChatRequest
from app.services.embedding_service import create_embedding
from app.services.chroma_service import search_chunks
from app.services.gemini_service import answer_question
router=APIRouter(
    prefix="/chat",
    tags=["chat"]
)
@router.post("/")
def ask_question(data: ChatRequest):
    query_embedding=create_embedding(data.question)
    chunks=search_chunks(query_embedding,document_id=data.document_id)
    context="\n".join(chunks)
    answer=answer_question(data.question,context)
    return{
        "document_id":data.document_id,
        "question":data.question,
        "answer":answer
    }