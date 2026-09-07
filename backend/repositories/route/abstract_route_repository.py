from abc import abstractmethod

from models import Route, SavedRoute, Rating
from repositories.database_repository import DatabaseRepository


class AbstractRouteRepository(DatabaseRepository):
    @abstractmethod
    def get_all_routes(self) -> list[Route]:
        """
        Get all routes from the database.
        :return: List of routes
        """
        pass

    @abstractmethod
    def get_route_by_id(self, route_id: int) -> Route | None:
        """
        Get a route by id from the database.
        :param route_id: Route id
        :return: Route model if found, otherwise None
        """
        pass

    @abstractmethod
    def add_route(self, route: Route) -> None:
        """
        Add a new route to the database.
        You need to call commit separately, to save the changes.
        :param route: Route to add
        """
        pass

    @abstractmethod
    def get_rating_by_user_and_route(self, user_id: int, route_id: int) -> Rating | None:
        """
        Get a rating by the user_id and route_id from the database.
        :param user_id: User id
        :param route_id: Route id
        :return: Rating model if found, otherwise None
        """
        pass

    @abstractmethod
    def add_rating(self, rating: Rating) -> None:
        """
        Add a new rating to the database.
        You need to call commit separately, to save the changes.
        :param rating: Rating to add
        """
        pass

    @abstractmethod
    def update_rating(self, rating_id: int, rating: int, comment: str | None) -> None:
        """
        Update a rating in the database.
        The date will get set to the current date automatically.
        You need to call commit separately, to save the changes.
        :param rating_id: Rating id
        :param rating: New rating
        :param comment: New comment
        """
        pass

    @abstractmethod
    def delete_rating(self, rating: Rating) -> None:
        """
        Delete a rating from the database.
        You need to call commit separately, to save the changes.
        :param rating: Rating to be deleted
        """
        pass

    @abstractmethod
    def get_all_saved_routes(self, user_id: int) -> list[SavedRoute]:
        """
        Get all saved routes for a specific user from the database.
        :param user_id: User id
        :return: List of all saved routes for the user.
        """
        pass

    @abstractmethod
    def get_saved_route_by_id(self, route_id: int, user_id: int) -> SavedRoute | None:
        """
        Get a saved route by route id and user id from the database.
        :param route_id: Route id
        :param user_id: User id
        :return: SavedRoute model if found, otherwise None
        """
        pass

    @abstractmethod
    def add_saved_route(self, route: SavedRoute) -> None:
        """
        Add a new saved route to the database.
        You need to call commit separately, to save the changes.
        :param route: SavedRoute to add
        """
        pass

    @abstractmethod
    def update_saved_route_date(self, route: SavedRoute) -> None:
        """
        Update the date of a saved route in the database.
        You need to call commit separately, to save the changes.
        :param route: SavedRoute to update
        """
        pass

    @abstractmethod
    def delete_saved_route(self, route: SavedRoute) -> None:
        """
        Delete a saved route from the database if it exists.
        You need to call commit separately, to save the changes.
        :param route: SavedRoute to delete
        """
        pass
