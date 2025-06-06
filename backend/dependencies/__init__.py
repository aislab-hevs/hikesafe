from typing import Annotated

from fastapi import Depends
from starlette.datastructures import FormData

from dependencies.form_body_with_large_limits import form_body_with_large_limits

FormBodyWithLargeLimits = Annotated[FormData, Depends(form_body_with_large_limits)]
