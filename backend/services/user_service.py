from exceptions import DatabaseException, ItemNotFoundException
from models import User
from repositories.user import AbstractUserRepository
from schemas.user import Role


class UserService:
    repository: AbstractUserRepository

    def __init__(self, repository: AbstractUserRepository):
        self.repository = repository

    def get_all_users(self) -> list[User]:
        """
        Get a list of all users from the database.
        :return: List of users
        """
        return self.repository.get_all_users()

    def update_user(self, user, firstname: str | None = None, lastname: str | None = None,
                    email: str | None = None) -> None:
        """
        Update a user in the database, based on the provided parameters.
        :param user: User to update
        :param firstname: Optional first name
        :param lastname: Optional last name
        :param email: Optional email
        """
        try:
            self.repository.update_user(user, firstname, lastname, email)
            self.repository.commit()
        except DatabaseException as exception:
            self.repository.rollback()
            raise exception

    def assign_role(self, user_id: int, role: Role) -> None:
        """
        Assigns a role to the given user, if it exists.
        :param user_id: User id
        :param role: Role
        :raises ItemNotFoundException: If the user is not found
        """
        user: User | None = self.repository.get_user_by_id(user_id)

        if user is None:
            raise ItemNotFoundException()

        try:
            self.repository.update_user(user, role=role)
            self.repository.commit()
        except DatabaseException as exception:
            self.repository.rollback()
            raise exception
