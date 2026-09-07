import os

from aiofiles import open
from fastapi import UploadFile

from repositories.file_image import AbstractFileImageRepository


class FileImageRepository(AbstractFileImageRepository):
    def get_image_path(self, filename: str) -> str:
        return f"./data/{filename}"

    async def save_image(self, image: UploadFile, filename: str) -> None:
        async with open(f"./data/{filename}", "wb") as out_file:
            content = await image.read()
            await out_file.write(content)

    def delete_image(self, filename: str) -> None:
        try:
            os.remove(f"./data/{filename}")
        except:
            pass
