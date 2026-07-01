from sqlalchemy import Column,String,Integer,Text,ForeignKey
from sqlalchemy.orm import relationship
from app.database.connection import Base

class Submission(Base):
    __tablename__="submissions"
    id=Column(Integer,primary_key=True,index=True)
    task_id=Column(Integer,ForeignKey("tasks.id"))
    user_id=Column(Integer,ForeignKey("users.id"))
    filename=Column(String,nullable=False)
    content=Column(Text,nullable=True)
    task=relationship("Task",back_populates="submissions")
    user=relationship("User",back_populates="submissions")
    review=relationship("AIReview",back_populates="submission",uselist=False)