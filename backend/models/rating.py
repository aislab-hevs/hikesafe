from datetime import datetime
from typing import Optional, TYPE_CHECKING

from sqlalchemy import Integer, ForeignKey, String, DateTime, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from configuration.database import Base

if TYPE_CHECKING:
    from models.route import Route
    from models.user import User


class Rating(Base):
    __tablename__ = 'ratings'
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False)
    route_id: Mapped[int] = mapped_column(Integer, ForeignKey("routes.id"), nullable=False)

    rating: Mapped[int] = mapped_column(Integer, nullable=False)
    comment: Mapped[Optional[str]] = mapped_column(String(1000), nullable=True)
    date: Mapped[datetime] = mapped_column(DateTime, default=func.now(), nullable=False)

    user: Mapped["User"] = relationship()
    route: Mapped["Route"] = relationship(back_populates="ratings")

    def to_json(self) -> dict:
        return {
            "id": self.id,
            "user_id": self.user_id,
            "route_id": self.route_id,
            "rating": self.rating,
            "comment": self.comment,
            "date": self.date,
            "user": f"{self.user.firstname} {self.user.lastname}"
        }
