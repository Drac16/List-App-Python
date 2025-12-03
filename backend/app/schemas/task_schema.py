from pydantic import BaseModel
from app.schemas.task_schema import TaskCreate, TaskResponse


class TaskBase(BaseModel):
    title: str

class TaskCreate(TaskBase):
    pass

class Task(TaskBase):
    id: int
    completed: bool

    class Config:
        orm_mode = True
