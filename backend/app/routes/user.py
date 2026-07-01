from fastapi import APIRouter
from fastapi import Depends
from app.services.dependencies import get_current_user
router=APIRouter(prefix="/user",tags=["User"])
@router.get("/profile")
def get_profile(current_user=Depends(get_current_user)):
    return{"message":"Access Granted","user":current_user}