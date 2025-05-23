from sqlalchemy import Integer, String, DateTime, func, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from configuration.database import Base
from models.route import Route


class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    uuid: Mapped[str] = mapped_column(String(36), nullable=False)
    firstname: Mapped[str] = mapped_column(String(50), nullable=False)
    lastname: Mapped[str] = mapped_column(String(50), nullable=False)
    email: Mapped[str] = mapped_column(String(50), nullable=False)
    role_id: Mapped[int] = mapped_column(ForeignKey("roles.id"), default=1)
    role: Mapped["Role"] = relationship(foreign_keys=[role_id])


class Role(Base):
    __tablename__ = "roles"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(20), nullable=False)

    def to_json(self):
        return {
            "id": self.id,
            "name": self.name,
        }


class SavedRoute(Base):
    __tablename__ = "saved_routes"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    date: Mapped[DateTime] = mapped_column(DateTime, default=func.now())
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"))
    route_id: Mapped[int] = mapped_column(Integer, ForeignKey("routes.id"))
    route: Mapped[Route] = relationship()

    def to_json(self):
        return {
            'id': self.id,
            'date': self.date,
            'user_id': self.user_id,
            'route_id': self.route_id,
            'route': self.route.to_json()
        }

