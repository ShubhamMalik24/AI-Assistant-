from fastapi import APIRouter,UploadFile,File,Depends
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.services.chunk_service import chunk_text
from app.models.document_chunk import DocumentChunk
from app.services.gemini_service import analyze_document
from app.services.embedding_service import create_embedding
from app.services.dependencies import get_current_user
from app.models.document import Document
from app.services.pdf_service import extract_text
from app.services.chroma_service import store_embedding
from app.models.task_submission import TaskSubmission
from app.models.task import Task 
from app.services.gemini_service import evaluate_submission
import shutil
router=APIRouter(
    prefix="/submissions",
    tags=["Task Submissions"]
)

@router.post("/upload/{task_id}")
async def upload_submission(
    task_id:int,
    file:UploadFile=File(...),
    current_user=Depends(get_current_user),
    db:Session=Depends(get_db)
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
    submission=TaskSubmission(task_id=task_id,user_id=current_user["user_id"],document_id=document.id,status="submitted")
    db.add(submission)
    db.commit()
    db.refresh(submission)
    task=db.query(Task).filter(Task.id==task_id).first()
    if not task:
        return{
            "message":"Task not found"
        }
    # ai_result=evaluate_submission(task.description,content)
    # print(ai_result)

    ai_result=evaluate_submission(task.description,content)
    print(ai_result)
    submission.ai_score=ai_result["score"]
    submission.strengths="\n".join(ai_result["strengths"])
    submission.weaknesses="\n".join(ai_result["weaknesses"])
    submission.feedback=ai_result["feedback"]
    db.commit()

    for chunk in chunks:
        chunk_record=DocumentChunk(chunk_text=chunk,document_id=document.id)
        db.add(chunk_record)
        db.flush()
        embedding=create_embedding(chunk)
        store_embedding(chunk_record.id,document.id,chunk,embedding)   
    db.commit()
    return{
        "message":"Task submitted successfully",
        "submission_id":submission.id,
        "task_id":task_id,
        "document_id":document.id,
        "filename":file.filename
       
    }

@router.get("/{submission_id}")
def get_submission(submission_id:int,current_user=Depends(get_current_user),db:Session=Depends(get_db)):
    submission=(
        db.query(TaskSubmission).filter(TaskSubmission.id==submission_id,TaskSubmission.user_id==current_user["user_id"]).first()
    )
    if not submission:
        return{
            "message":"Submission not found"
        }
    return submission   