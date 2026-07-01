from sqlalchemy import Column, String,Integer,ForeignKey,DateTime,Text,Float
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.database.connection import Base

class TaskSubmission(Base):
    __tablename__="task_submissions"
    id=Column(Integer,index=True,primary_key=True)
    task_id=Column(Integer,ForeignKey("tasks.id"))
    user_id=Column(Integer,ForeignKey("users.id"))
    document_id=Column(Integer,ForeignKey("documents.id"))
    status=Column(String,default="submitted")
    created_at=Column(DateTime(timezone=True),server_default=func.now())
    ai_score=Column(Float,nullable=True)
    strengths=Column(Text,nullable=True)
    weaknesses=Column(Text,nullable=True)
    feedback=Column(Text,nullable=True)  