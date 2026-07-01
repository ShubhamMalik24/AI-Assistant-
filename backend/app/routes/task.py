from fastapi import APIRouter,Depends,HTTPException
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.task import Task
from app.models.user import User
from app.schemas.task_schema import TaskCreate
from app.services.dependencies import get_current_user

router=APIRouter(
    prefix="/tasks",
    tags=["Tasks"]
)

@router.post("/create")
def create_task(task_data:TaskCreate,db:Session=Depends(get_db),current_user:dict=Depends(get_current_user)):
    user=db.query(User).filter(User.id==current_user["user_id"]).first()
    if not user or user.role !="admin":
        raise HTTPException(status_code=403,detail="Only admin can create tasks")
    assigned_user=db.query(User).filter(User.id==task_data.assigned_to).first()
    if not assigned_user:
        raise HTTPException(status_code=404,detail="Assigned user not found")
    new_task= Task(
        title=task_data.title,
        description=task_data.description,
        deadline=task_data.deadline,
        created_by=user.id,
        assigned_to=task_data.assigned_to,
        status="pending"
    )
    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    return{
        "message":"Task created successfully",
        "task":{
            "id":new_task.id,
            "title":new_task.title,
            "description":new_task.description,
            "deadline":new_task.deadline,
            "status":new_task.status,
            "created_by":new_task.created_by,
            "assigned_to":new_task.assigned_to
        }
    }

@router.post("/all")
def get_all_tasks(db:Session=Depends(get_db),current_user:dict=Depends(get_current_user)):
    user=db.query(User).filter(User.id==current_user["user_id"]).first()
    if not user or user.role!="admin":
        raise HTTPException(status_code=403,detail="Only admin can create tasks")
    tasks=db.query(Task).all()
    result=[]
    for task in tasks:
        result.append({
            "id":task.id,
            "title":task.title,
            "description":task.description,
            "deadline":task.deadline,
            "status":task.status,
            "created_by":task.created_by,
            "assigned_to":task.assigned_to
        })
    return result

@router.get("/my-tasks")
def get_my_tasks(db:Session=Depends(get_db),current_user:dict=Depends(get_current_user)):
    tasks=db.query(Task).filter(Task.assigned_to==current_user["user_id"]).all()
    result =[]
    for task in tasks:
        result.append({
            "id":task.id,
            "title":task.title,
            "description":task.description,
            "deadline":task.deadline,
            "status":task.status,
            "created_by":task.created_by,
            "assigned_to":task.assigned_to
        })
    return result

@router.get("/{task_id}")
def get_task(task_id:int,current_user=Depends(get_current_user),db:Session=Depends(get_db)):
    task=db.query(Task).filter(Task.id==task_id).first()
    if not task:
        raise HTTPException(status_code=404,detail="Task not found")
    return task

    