from sqlalchemy import Column,String,Integer,ForeignKey,Text
from app.database.connection import Base
from sqlalchemy.orm import relationship
class Document(Base):
    __tablename__="documents"
    id=Column(Integer,primary_key=True)
    filename=Column(String)
    filepath=Column(String)
    content=Column(Text)
    summary=Column(Text)
    topics=Column(Text)
    keywords=Column(Text)
    important_points=Column(Text)

    user_id=Column(Integer,ForeignKey("users.id"))
    owner=relationship("User",back_populates="documents")

    chunks=relationship(
        "DocumentChunk",
        backref="document",
        cascade="all, delete-orphan"
    )