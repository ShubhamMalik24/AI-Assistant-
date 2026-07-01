from pydantic import BaseModel
class DocumentResponse(BaseModel):
    id:int
    filename:str
    class config:
        from_attributes=True