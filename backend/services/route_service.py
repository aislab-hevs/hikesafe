from geoalchemy2.shape import to_shape

from exceptions import DatabaseException, ItemNotFoundException, ItemModificationForbiddenException
from models import Route, User, SavedRoute, POD, Rating
from repositories.pod import AbstractPodRepository
from repositories.route import AbstractRouteRepository
from schemas.route import RatingIn


class RouteService:
    route_repository: AbstractRouteRepository
    pod_repository: AbstractPodRepository

    def __init__(self, route_repository: AbstractRouteRepository, pod_repository: AbstractPodRepository):
        self.route_repository = route_repository
        self.pod_repository = pod_repository

    def get_all_routes(self) -> list[Route]:
        """
        Get all routes from the database.
        :return: All routes
        """
        return self.route_repository.get_all_routes()

    def get_route_by_id(self, route_id: int) -> Route:
        """
        Get a route by id from the database.
        :param route_id: Route id
        :return: Route
        :raises ItemNotFoundException: If the route is not found
        """
        route: Route | None = self.route_repository.get_route_by_id(route_id)

        if route is None:
            raise ItemNotFoundException()

        return route

    def find_pods_on_route(self, route: Route) -> list[POD]:
        """
        Find all pods that are close to or on the route (approximately 10m).
        :param route: Route
        :return: List of Pods
        """
        line_string = to_shape(route.points)
        return self.pod_repository.find_pods_on_line_string(line_string)

    def add_route(self, route: Route) -> None:
        """
        Adds a route to the database.
        :param route: Route
        """
        try:
            self.route_repository.add_route(route)
            self.route_repository.commit()
        except DatabaseException as exception:
            self.route_repository.rollback()
            raise exception

    def get_user_rating(self, route_id: int, user: User) -> Rating:
        """
        Get a user rating for a route.
        :param route_id: Route id
        :param user: User object
        :return: User rating
        :raises ItemNotFoundException: If the rating is not found
        """
        rating: Rating | None = self.route_repository.get_rating_by_user_and_route(user.id, route_id)

        if not rating:
            raise ItemNotFoundException()

        return rating

    def add_rating(self, route_id: int, user: User, rating_in: RatingIn) -> Rating:
        """
        Add a rating to the database.
        Each user can only have one rating per route.
        :param route_id: Route id
        :param user: User object
        :param rating_in: Rating data
        :return: Newly created rating
        :raises ItemModificationForbiddenException: If the user already has a rating for the route
        """
        rating: Rating | None = self.route_repository.get_rating_by_user_and_route(user.id, route_id)

        if rating:
            raise ItemModificationForbiddenException()

        rating: Rating = Rating(route_id=route_id, user_id=user.id, rating=rating_in.rating,
                                comment=rating_in.comment)

        try:
            self.route_repository.add_rating(rating)
            self.route_repository.commit()
            return rating
        except DatabaseException as exception:
            self.route_repository.rollback()
            raise exception

    def update_rating(self, route_id: int, user: User, rating_in: RatingIn) -> None:
        """
        Updates an existing user rating.
        :param route_id: Route id
        :param user: User object
        :param rating_in: Rating data
        :raises ItemNotFoundException: If the rating is not found
        """
        rating: Rating = self.get_user_rating(route_id, user)

        try:
            self.route_repository.update_rating(rating.id, rating_in.rating, rating_in.comment)
            self.route_repository.commit()
        except DatabaseException as exception:
            self.route_repository.rollback()
            raise exception

    def delete_rating(self, route_id: int, user: User) -> None:
        """
        Deletes an existing rating from the database.
        :param route_id: Route id
        :param user: User object
        :raises ItemNotFoundException: If the rating is not found
        """
        rating: Rating = self.get_user_rating(route_id, user)

        try:
            self.route_repository.delete_rating(rating)
            self.route_repository.commit()
        except DatabaseException as exception:
            self.route_repository.rollback()
            raise exception

    def get_all_saved_routes(self, user: User) -> list[SavedRoute]:
        """
        Get all saved routes for one user from the database.
        :param user: User object
        :return: List of all saved routes for the specified user
        """
        return self.route_repository.get_all_saved_routes(user.id)

    def save_route(self, route_id: int, user: User) -> None:
        """
        Saves one route to the list of saved routes of a user.
        If the route is already in the list of the user, the date is updated to today.
        :param route_id: Route id
        :param user: User object
        """
        route: Route = self.get_route_by_id(route_id)
        saved_route: SavedRoute | None = self.route_repository.get_saved_route_by_id(route_id, user.id)

        try:
            if saved_route:
                self.route_repository.update_saved_route_date(saved_route)
            else:
                self.route_repository.add_saved_route(SavedRoute(route=route, user_id=user.id))

            self.route_repository.commit()
        except DatabaseException as exception:
            self.route_repository.rollback()
            raise exception

    def delete_saved_route(self, route_id: int, user: User):
        """
        Deletes a saved route from the list of one user.
        :param route_id: Route id
        :param user: User object
        :raises ItemNotFoundException: If the saved route is not found
        """
        saved_route: SavedRoute | None = self.route_repository.get_saved_route_by_id(route_id, user.id)

        if not saved_route:
            raise ItemNotFoundException()

        try:
            self.route_repository.delete_saved_route(saved_route)
            self.route_repository.commit()
        except DatabaseException as exception:
            self.route_repository.rollback()
            raise exception
