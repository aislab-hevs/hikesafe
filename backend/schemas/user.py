from enum import StrEnum

from pydantic import BaseModel


class Role(StrEnum):
    USER = "USER"
    ADMIN = "ADMIN"
    BEGINNER = "BEGINNER"
    ADVANCED = "ADVANCED"
    EXPERT = "EXPERT"


class RoleAssignment(BaseModel):
    role: Role
    user_id: int


class UserOut(BaseModel):
    id: int
    firstname: str
    lastname: str
    email: str
    role: Role
