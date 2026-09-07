from abc import abstractmethod

from models import User
from repositories.database_repository import DatabaseRepository
from schemas.user import Role


class AbstractUserRepository(DatabaseRepository):
    @abstractmethod
    def get_all_users(self) -> list[User]:
        """
        Get all users from the database.
        :return: List of users
        """
        pass

    @abstractmethod
    def get_user_by_id(self, user_id: int) -> User | None:
        """
        Get a user by id from the database.
        :param user_id: User id
        :return: User model if found, otherwise None
        """
        pass

    @abstractmethod
    def update_user(self, user: User, firstname: str | None = None, lastname: str | None = None,
                    email: str | None = None, role: Role | None = None) -> None:
        """
        Update a user in the database, based on the provided parameters.
        :param user: User to update
        :param firstname: Optional first name
        :param lastname: Optional last name
        :param email: Optional email
        :param role: Optional role
        """
        pass
