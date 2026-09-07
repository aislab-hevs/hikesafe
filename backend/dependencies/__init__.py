from typing import Annotated

from fastapi import Depends
from starlette.datastructures import FormData

from dependencies.form_body_with_large_limits import form_body_with_large_limits
from dependencies.services import mission_service_factory, pod_service_factory, route_service_factory, \
    user_service_factory
from services.mission_service import MissionService
from services.pod_service import PodService
from services.route_service import RouteService
from services.user_service import UserService

FormBodyWithLargeLimits = Annotated[FormData, Depends(form_body_with_large_limits)]

# Services
MissionServiceDependency = Annotated[MissionService, Depends(mission_service_factory)]
PodServiceDependency = Annotated[PodService, Depends(pod_service_factory)]
RouteServiceDependency = Annotated[RouteService, Depends(route_service_factory)]
UserServiceDependency = Annotated[UserService, Depends(user_service_factory)]
