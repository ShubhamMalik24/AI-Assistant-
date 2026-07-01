from fastapi import FastAPI
from app.database.connection import engine
from app.database.connection import Base
from app.models.user import User
from app.models.task import Task
from app.models.submission import Submission
from app.models.ai_review import AIReview
from app.routes.auth import router as auth_router
from app.routes.user import router as user_router
from app.models.document import Document
from app.routes.document import router as document_router
from app.routes.chat import router as chat_router
from app.models.document_chunk import DocumentChunk
from fastapi.middleware.cors import CORSMiddleware
from app.routes.task import router as task_router
from app.models.task_submission import TaskSubmission
from app.routes import submission
from app.routes import dashboard
Base.metadata.create_all(bind=engine)
app=FastAPI(
    title="AI Knowledge Assistant"
)
app.add_middleware(
    CORSMiddleware,allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth_router)
app.include_router(user_router)
app.include_router(document_router)
app.include_router(chat_router)
app.include_router(task_router)
app.include_router(submission.router)
app.include_router(dashboard.router)
@app.get("/")
def home():
    return {
        "message":"Backend running ......"
    }