from fastapi import APIRouter
from geoalchemy2.shape import to_shape

from configuration.database import DbDependency
from configuration.keycloak import UserDependency
from models import POD, Route, SavedRoute
from schemas.route import RouteSchemaOut, SavedRouteSchema
from services.pod_service import PodService
from services.route_service import RouteService

route_router = APIRouter()


@route_router.get("/save/", response_model=list[SavedRouteSchema])
async def get_saved_routes(session: DbDependency, user: UserDependency):
    """
    Get all saved routes based on the user from the database.
    """
    routes: list[SavedRoute] = RouteService.get_all_saved_routes(session, user)
    return list(map(lambda saved: {**saved.route.to_json(), "date": saved.date}, routes))


@route_router.get('/', response_model=list[RouteSchemaOut])
async def get_all_routes(session: DbDependency, detailed: bool = False):
    """
    Get all routes from the database.
    Users can specify, if they want to include the route coordinates in the request.
    """
    routes: list[Route] = RouteService.get_all_routes(session)
    return [route.to_json(detailed=detailed) for route in routes]


@route_router.get('/{route_id}/', response_model=RouteSchemaOut)
async def get_route_by_id(route_id: int, session: DbDependency, detailed: bool = False):
    """
    Get a specific route from the database.
    Users can specify, if they want to include the route coordinates and PODs in the request.
    """
    route: Route = RouteService.get_route_by_id(route_id, session)
    route_dict = route.to_json(detailed=detailed)

    if detailed:
        line_string = to_shape(route.points)
        pods: list[POD] = PodService.find_pods_on_line_string(line_string, session)
        route_dict['pods'] = [pod.to_json() for pod in pods]

    return route_dict


@route_router.post("/save/{route_id}/", status_code=201)
async def add_saved_route(route_id: int, session: DbDependency, user: UserDependency):
    """
    Add a route to the users saved routes.
    If the route was already in the list, the save date is updated to the current date.
    """
    RouteService.save_route(route_id, session, user)


@route_router.delete("/save/{route_id}/", status_code=204)
async def remove_saved_route(route_id: int, session: DbDependency, user: UserDependency):
    """
    Remove a route from the users saved routes.
    """
    RouteService.delete_saved_route(route_id, session, user)
