from fastapi import APIRouter, HTTPException

from configuration.keycloak import UserDependency
from dependencies import RouteServiceDependency
from exceptions import DatabaseException, ItemNotFoundException, ItemModificationForbiddenException
from models import POD, Route, SavedRoute
from schemas.route import RouteSchemaOut, SavedRouteSchema, RatingIn, RatingOut

route_router = APIRouter()


@route_router.get("/save/", response_model=list[SavedRouteSchema])
async def get_saved_routes(service: RouteServiceDependency, user: UserDependency):
    """
    Get all saved routes based on the user from the database.
    """
    try:
        saved_routes: list[SavedRoute] = service.get_all_saved_routes(user)
        return [saved_route.to_json() for saved_route in saved_routes]
    except DatabaseException:
        raise HTTPException(status_code=500, detail="There was an error while getting saved routes")


@route_router.get('/', response_model=list[RouteSchemaOut])
async def get_all_routes(service: RouteServiceDependency, detailed: bool = False):
    """
    Get all routes from the database.
    Users can specify, if they want to include the route coordinates in the request.
    """
    try:
        routes: list[Route] = service.get_all_routes()
        return [route.to_json(detailed=detailed) for route in routes]
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while retrieving routes")


@route_router.get('/{route_id}/', response_model=RouteSchemaOut)
async def get_route_by_id(route_id: int, service: RouteServiceDependency, detailed: bool = False):
    """
    Get a specific route from the database.
    Users can specify, if they want to include the route coordinates and PODs in the request.
    """
    try:
        route: Route = service.get_route_by_id(route_id)
        route_dict = route.to_json(detailed=detailed)

        if detailed:
            pods: list[POD] = service.find_pods_on_route(route)
            route_dict['pods'] = [pod.to_json() for pod in pods]

        return route_dict
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="Route not found")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while retrieving the route")


@route_router.post("/rating/{route_id}/", status_code=201, response_model=RatingOut)
async def add_route_rating(route_id: int, rating_in: RatingIn, service: RouteServiceDependency, user: UserDependency):
    """
    Add a rating for the route.
    Each user can only have one rating per route.
    """
    try:
        rating = service.add_rating(route_id, user, rating_in)
        return rating.to_json()
    except ItemModificationForbiddenException:
        raise HTTPException(status_code=400, detail="Rating already exists")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while saving the rating")


@route_router.put("/rating/{route_id}/", status_code=204)
async def update_route_rating(route_id: int, rating_in: RatingIn, service: RouteServiceDependency,
                              user: UserDependency):
    """
    Update the user rating for the route.
    Each user can only have one rating per route.
    """
    try:
        service.update_rating(route_id, user, rating_in)
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="No user rating found for route")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while updating the rating")


@route_router.delete("/rating/{route_id}/", status_code=204)
async def delete_route_rating(route_id: int, service: RouteServiceDependency, user: UserDependency):
    """
    Delete the user rating for the route.
    """
    try:
        service.delete_rating(route_id, user)
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="No user rating found for route")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while deleting the rating")


@route_router.post("/save/{route_id}/", status_code=201)
async def add_saved_route(route_id: int, service: RouteServiceDependency, user: UserDependency):
    """
    Add a route to the users saved routes.
    If the route was already in the list, the save date is updated to the current date.
    """
    try:
        service.save_route(route_id, user)
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while saving the route")


@route_router.delete("/save/{route_id}/", status_code=204)
async def remove_saved_route(route_id: int, service: RouteServiceDependency, user: UserDependency):
    """
    Remove a route from the users saved routes.
    """
    try:
        service.delete_saved_route(route_id, user)
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="Route not found")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while deleting the saved route")
