from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.user import User
from app.schemas.user_schema import UserCreate
from app.schemas.user_schema import LoginRequest
from app.services.security import verify_password
from app.services.auth_service import create_access_token
from app.services.security import hash_password
from app.services.dependencies import get_current_user

router=APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)

@router.post("/register")
def register_user(
    user:UserCreate,
    db:Session=Depends(get_db)
):
    existing_user=db.query(User).filter(User.email==user.email).first()
    if existing_user:
        raise HTTPException(status_code=400,detail="Email already exists..")
    new_user=User(
        name=user.name,
        email=user.email,
        password=hash_password(user.password),
        role=user.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {
        "message":"User Registered Successfully",
        "role":new_user.role
    }

@router.post("/login")
def login_user(
    user_data:LoginRequest,db:Session=Depends(get_db)
    
):
    user=db.query(User).filter(User.email==user_data.email).first()
    if not user:
        raise HTTPException(status_code=401,detail="Invalid credentials")
    if not verify_password(user_data.password,user.password):
        raise HTTPException(status_code=401,detail="Invalid Credentials")
    token=create_access_token({
        "user_id":user.id,
        "email":user.email
    })
    print("Logged in User Id=",user.id)
    return {
        "access_token":token,
        "token_type":"bearer"
    }

@router.get("/users")
def get_users(db:Session=Depends(get_db),current_user:dict=Depends(get_current_user)):
    admin=db.query(User).filter(User.id==current_user["user_id"]).first()
    if admin.role!="admin":
        raise HTTPException(status_code=403,detail="Only admin can view users")
    users=db.query(User).filter(User.role=="user").all()
    return users
