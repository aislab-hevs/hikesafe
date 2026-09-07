from datetime import datetime, timezone

from sqlalchemy import select, update
from sqlalchemy.exc import SQLAlchemyError, IntegrityError
from sqlalchemy.orm import Session

from exceptions import DatabaseException, IntegrityException
from models import Route, SavedRoute, Rating
from repositories.route.abstract_route_repository import AbstractRouteRepository


class RouteRepository(AbstractRouteRepository):
    session: Session

    def __init__(self, session: Session):
        self.session = session

    def get_all_routes(self) -> list[Route]:
        try:
            return list(self.session.scalars(select(Route)).all())
        except SQLAlchemyError:
            raise DatabaseException()

    def get_route_by_id(self, route_id: int) -> Route | None:
        try:
            return self.session.scalars(select(Route).filter_by(id=route_id)).one_or_none()
        except SQLAlchemyError:
            raise DatabaseException()

    def add_route(self, route: Route) -> None:
        try:
            self.session.add(route)
        except SQLAlchemyError:
            raise DatabaseException()

    def get_rating_by_user_and_route(self, user_id: int, route_id: int) -> Rating | None:
        try:
            return self.session.scalars(select(Rating).filter_by(user_id=user_id, route_id=route_id)).one_or_none()
        except SQLAlchemyError:
            raise DatabaseException()

    def add_rating(self, rating: Rating) -> None:
        try:
            self.session.add(rating)
        except SQLAlchemyError:
            raise DatabaseException()

    def update_rating(self, rating_id: int, rating: int, comment: str | None) -> None:
        try:
            self.session.execute(
                update(Rating).filter_by(id=rating_id).values(rating=rating, comment=comment, date=datetime.now()))
        except SQLAlchemyError:
            raise DatabaseException()

    def delete_rating(self, rating: Rating) -> None:
        try:
            self.session.delete(rating)
        except SQLAlchemyError:
            raise DatabaseException()

    def get_all_saved_routes(self, user_id: int) -> list[SavedRoute]:
        try:
            return list(self.session.scalars(select(SavedRoute).filter_by(user_id=user_id)).all())
        except SQLAlchemyError:
            raise DatabaseException()

    def get_saved_route_by_id(self, route_id: int, user_id: int) -> SavedRoute | None:
        try:
            return self.session.scalars(select(SavedRoute).filter_by(route_id=route_id, user_id=user_id)).one_or_none()
        except SQLAlchemyError:
            raise DatabaseException()

    def add_saved_route(self, route: SavedRoute) -> None:
        try:
            self.session.add(route)
        except SQLAlchemyError:
            raise DatabaseException()

    def update_saved_route_date(self, route: SavedRoute) -> None:
        try:
            route.date = datetime.now(timezone.utc)
        except SQLAlchemyError:
            raise DatabaseException()

    def delete_saved_route(self, route: SavedRoute) -> None:
        try:
            self.session.delete(route)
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
