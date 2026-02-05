from fastapi import HTTPException
from sqlalchemy import select, func
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from models import Route, User, SavedRoute


class RouteService:
    @staticmethod
    def get_all_routes(session: Session) -> list[Route]:
        """
        Get all routes from the database.
        :param session: Database session
        :return: All routes
        """
        try:
            return list(session.scalars(select(Route)).all())
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail='Something went wrong while retrieving routes')

    @staticmethod
    def get_route_by_id(route_id: int, session: Session) -> Route:
        """
        Get a specific route by id.
        :param route_id: The route id
        :param session: Database session
        :return: The route with the specified id
        """
        try:
            route: Route | None = session.scalars(select(Route).filter_by(id=route_id)).one_or_none()

            if route is None:
                raise HTTPException(status_code=404, detail='Route not found')

            return route
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail='Something went wrong while retrieving the route')

    @staticmethod
    def get_all_saved_routes(session: Session, user: User) -> list[SavedRoute]:
        """
        Get all saved routes for one user from the database.
        :param session: Database session
        :param user: User object
        :return: List of all saved routes for the speicified user
        """
        try:
            return list(session.scalars(select(SavedRoute).filter_by(user_id=user.id)).all())
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail="There was an error while getting saved routes")

    @staticmethod
    def get_saved_route_by_id(route_id: int, session: Session, user: User) -> SavedRoute | None:
        """
        Get a saved route by the route id for one user or null if the user did not save the route.
        :param route_id: The route id
        :param session: Database session
        :param user: User object
        :return: The saved route or null if it does not exist
        """
        try:
            return session.scalars(select(SavedRoute).filter_by(route_id=route_id, user_id=user.id)).one_or_none()
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail="Something went wrong while retrieving the saved route")

    @staticmethod
    def save_route(route_id: int, session: Session, user: User):
        """
        Saves one route to the list of saved routes of a user.
        :param route_id: The route id
        :param session: Database session
        :param user: User object
        """
        route: Route = RouteService.get_route_by_id(route_id, session)
        saved_route: SavedRoute | None = RouteService.get_saved_route_by_id(route_id, session, user)

        if saved_route:
            saved_route.date = func.now()
        else:
            saved_route = SavedRoute(route=route, user_id=user.id)
            session.add(saved_route)

        session.commit()

    @staticmethod
    def delete_saved_route(route_id: int, session: Session, user: User):
        """
        Deletes a saved route from the list of one user.
        :param route_id: Route id
        :param session: Database session
        :param user: User object
        """
        try:
            saved_route: SavedRoute | None = RouteService.get_saved_route_by_id(route_id, session, user)

            if not saved_route:
                raise HTTPException(status_code=404, detail="Route not found")

            session.delete(saved_route)
            session.commit()
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail="There was an error while deleting route.")
