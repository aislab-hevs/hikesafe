from starlette.datastructures import FormData
from starlette.formparsers import MultiPartParser
from starlette.requests import Request


async def form_body_with_large_limits(request: Request) -> FormData:
    try:
        parser = MultiPartParser(
            headers=request.headers,
            stream=request.stream(),
            max_part_size=10485760, # 10MB
        )
        form_data = await parser.parse()
        return form_data
    except Exception as exception:
        raise exception
