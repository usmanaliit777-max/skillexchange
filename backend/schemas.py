from pydantic import BaseModel
from typing import Optional

class UserRegister(BaseModel):
    name: str
    email: str
    password: str
    city: Optional[str] = None

class UserLogin(BaseModel):
    email: str
    password: str

class SkillAdd(BaseModel):
    skill_name: str
    skill_type: str

class UserUpdate(BaseModel):
    bio: Optional[str] = None
    city: Optional[str] = None