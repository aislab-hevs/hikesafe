from enum import IntEnum

from pydantic import BaseModel


class RoleEnum(IntEnum):
    User = 1
    Admin = 2
    Beginner = 3
    Advanced = 4
    Expert = 5


class RoleAssignment(BaseModel):
    role_id: RoleEnum
    user_id: int