from pydantic import BaseModel


class IdNameSchema(BaseModel):
    id: int
    name: str
