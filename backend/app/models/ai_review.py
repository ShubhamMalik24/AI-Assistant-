from sqlalchemy import Column,Integer,Text,ForeignKey
from sqlalchemy.orm import relationship
from app.database.connection import Base

class AIReview(Base):
    __tablename__="ai_reviews"
    id=Column(Integer,primary_key=True,index=True)
    submission_id=Column(Integer,ForeignKey("submissions.id"))
    summary=Column(Text,nullable=True)
    strengths=Column(Text,nullable=True)
    missing_points=Column(Text,nullable=True)
    feedback=Column(Text,nullable=True)
    score=Column(Integer,nullable=True)
    submission=relationship("Submission",back_populates="review")