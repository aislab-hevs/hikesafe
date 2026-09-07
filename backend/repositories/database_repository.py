from abc import ABC, abstractmethod


class DatabaseRepository(ABC):
    @abstractmethod
    def commit(self):
        """
        Commits changes to the database.
        :raises IntegrityException: if the commit violates a database constraint
        :raises DatabaseException: if the commit fails for any other database error
        """
        pass

    @abstractmethod
    def rollback(self):
        """
        Rolls back the changes to the database.
        """
        pass
