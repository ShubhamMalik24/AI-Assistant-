from fastapi import APIRouter,Depends
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.services.dependencies import get_current_user
from app.models.user import User
from app.models.task import Task
from app.models.task_submission import TaskSubmission

router=APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

@router.get("/admin")
def admin_dashboard(current_user=Depends(get_current_user),db:Session=Depends(get_db)):
    admin=db.query(User).filter(User.id==current_user["user_id"]).first()
    if admin.role!="admin":
        return{
            "message":"Only admin van access the dashboard"
        }
    total_users=db.query(User).filter(User.role=="user").count()
    total_tasks=db.query(Task).count()
    pending_tasks=db.query(TaskSubmission).filter(TaskSubmission.status!="completed").count()
    completed_tasks=db.query(TaskSubmission).filter(TaskSubmission.status=="completed").count()
    return{
        "total_users":total_users,
        "total_tasks":total_tasks,
        "pending_tasks":pending_tasks,
        "completed_tasks":completed_tasks
    }

@router.get("/recent-submission")
def recent_submissions(current_user=Depends(get_current_user),db:Session=Depends(get_db)):
    admin=db.query(User).filter(User.id==current_user["user_id"]).first()
    if admin.role!="admin":
        return {"message":"Unauthoried"}
    submissions = (
    db.query(TaskSubmission)
    .order_by(TaskSubmission.id.desc())
    .limit(10)
    .all()
)
    result=[]
    for submission in submissions:
        task=db.query(Task).filter(Task.id==submission.task_id).first()
        user=db.query(User).filter(User.id==submission.user_id).first()
        result.append({
            "submission_id":submission.id,
            "user":user.name,
            "task":task.title,
            "score":submission.ai_score,
            "status":submission.status
        })
        return result
