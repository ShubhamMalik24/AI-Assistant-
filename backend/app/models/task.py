from sqlalchemy import Column,Integer,String,Text,ForeignKey
from sqlalchemy.orm import relationship
from app.database.connection import Base

class Task(Base):
    __tablename__="tasks"
    id=Column(Integer,primary_key=True,index=True)
    title=Column(String,nullable=False)
    description=Column(Text,nullable=False)
    deadline=Column(String,nullable=True)
    status=Column(String,default="pending")
    created_by=Column(Integer,ForeignKey("users.id"))
    assigned_to=Column(Integer,ForeignKey("users.id"))
    creator=relationship("User",foreign_keys=[created_by],back_populates="tasks_created")
    assignee=relationship("User",foreign_keys=[assigned_to],back_populates="tasks_assigned")
    submissions=relationship("Submission",back_populates="task")