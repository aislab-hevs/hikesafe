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
