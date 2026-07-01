from sqlalchemy import Column,String,Integer
from app.database.connection import Base
from sqlalchemy.orm import relationship

class User(Base):
    __tablename__="users"
    id=Column(Integer,primary_key=True,index=True)
    name=Column(String,nullable=False)
    email=Column(String,unique=True,nullable=False)
    password=Column(String,nullable=False)
    role=Column(String ,default="user")
    tasks_created=relationship("Task",back_populates="creator",foreign_keys="Task.created_by")
    tasks_assigned=relationship("Task",back_populates="assignee",foreign_keys="Task.assigned_to")
    submissions=relationship("Submission",back_populates="user")

    documents=relationship("Document",back_populates="owner",cascade="all, delete")