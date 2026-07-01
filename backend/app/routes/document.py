from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File
from fastapi import Depends
import shutil
import os
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.document import Document
from app.services.pdf_service import extract_text
from app.services.dependencies import get_current_user
from app.services.gemini_service import analyze_document
from app.services.embedding_service import create_embedding
from app.services.chroma_service import store_embedding
from app.services.chunk_service import chunk_text
from app.models.document_chunk import DocumentChunk
router=APIRouter(
    prefix="/documents",
    tags=["Documents"]
)
@router.post("/upload")
async def upload_document(
    file:UploadFile=File(...),current_user=Depends(get_current_user),db:Session=Depends(get_db)
):
    file_path=f"uploads/{file.filename}"
    with open(file_path,"wb") as buffer:
        shutil.copyfileobj(file.file,buffer)
    content=extract_text(file_path)
    chunks=chunk_text(content)
    analysis=analyze_document(content)
    document=Document(filename=file.filename,filepath=file_path,content=content,summary=analysis["summary"],topics=", ".join(analysis["topics"]),keywords=",".join(analysis["keywords"]),important_points="\n".join(analysis["important_points"]),user_id=current_user["user_id"])
    db.add(document)
    db.commit()
    db.refresh(document)
    for chunk in chunks:
        chunk_record=DocumentChunk(chunk_text=chunk,document_id=document.id)
        db.add(chunk_record)
        db.flush()
        embedding=create_embedding(chunk)
        store_embedding(chunk_record.id,document.id,chunk,embedding)   
    db.commit()
    return {
        "message":"Pdf Uploaded successfully","filename":file.filename,"characters":len(content),"summary":analysis["summary"]
    }

@router.get("/")
def get_my_documnets(
    current_user=Depends(get_current_user),db:Session=Depends(get_db)
):
    documents=db.query(Document).filter(Document.user_id==current_user["user_id"]).all()
    return documents
@router.get("/{documnet_id}")
def get_document(document_id:int,current_user=Depends(get_current_user),db:Session=Depends(get_db)):
    document=db.query(Document).filter(Document.id==document_id,Document.user_id==current_user["user_id"]).first()
    if not document:
        return{
            "message":"Document not found"
        }
    return document

@router.delete("/{document_id}")
def delete_document(document_id:int,current_user=Depends(get_current_user),db:Session=Depends(get_db)):
    document=db.query(Document).filter(Document.id==document_id,Document.user_id==current_user["user_id"]).first()
    if not document:
        return {
            "message":"Document not found"
        }
    if os.path.exists(document.filepath):
        os.remove(document.filepath)
    db.delete(document)
    db.commit()
    return{
        "message":"Document deleted successfully."
    }
