from sqlalchemy import Column,String,Integer,ForeignKey,Text
from app.database.connection import Base
class DocumentChunk(Base):
    __tablename__="document_chunks"
    id=Column(Integer,primary_key=True)
    chunk_text=Column(Text)
    document_id=Column(Integer,ForeignKey("documents.id",ondelete="CASCADE"))

    