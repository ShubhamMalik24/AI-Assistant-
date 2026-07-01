from pydantic import BaseModel
from pydantic import EmailStr
from typing import Optional

class UserCreate(BaseModel):
    name:str
    email:EmailStr
    password:str
    role:Optional[str]="user"
class UserResponse(BaseModel):
    id:int
    name:str
    email:EmailStr
    role:str

    class Config:
        from_attributes=True

class LoginRequest(BaseModel):
    email:EmailStr
    password:str