from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError, IntegrityError
from sqlalchemy.orm import Session

from exceptions import DatabaseException, IntegrityException
from models import User
from repositories.user.abstract_user_repository import AbstractUserRepository
from schemas.user import Role


class UserRepository(AbstractUserRepository):
    session: Session

    def __init__(self, session: Session):
        self.session = session

    def get_all_users(self) -> list[User]:
        try:
            return list(self.session.scalars(select(User).order_by(User.id)).all())
        except SQLAlchemyError:
            raise DatabaseException()

    def get_user_by_id(self, user_id: int) -> User | None:
        try:
            return self.session.scalars(select(User).filter_by(id=user_id)).one_or_none()
        except SQLAlchemyError:
            raise DatabaseException()

    def update_user(self, user: User, firstname: str | None = None, lastname: str | None = None,
                    email: str | None = None, role: Role | None = None) -> None:
        try:
            if firstname is not None: user.firstname = firstname
            if lastname is not None: user.lastname = lastname
            if email is not None: user.email = email
            if role is not None: user.role = role
        except SQLAlchemyError:
            raise DatabaseException()

    def commit(self):
        try:
            self.session.commit()
        except IntegrityError:
            raise IntegrityException()
        except SQLAlchemyError:
            raise DatabaseException()

    def rollback(self):
        self.session.rollback()
