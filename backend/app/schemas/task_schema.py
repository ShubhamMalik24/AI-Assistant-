from pydantic import BaseModel
from typing import Optional
class TaskCreate(BaseModel):
    title:str
    description:str
    deadline:Optional[str]=None
    assigned_to:int

class TaskResponse(BaseModel):
    id:int
    title:str
    description:str
    deadline:Optional[str]
    status:str
    created_by:int
    assigned_to:int

    class Config:
        from_attributes=True
