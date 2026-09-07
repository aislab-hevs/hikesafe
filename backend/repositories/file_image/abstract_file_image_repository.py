from abc import ABC, abstractmethod

from fastapi import UploadFile


class AbstractFileImageRepository(ABC):
    @abstractmethod
    def get_image_path(self, filename: str) -> str:
        """
        Gets the relative path of an image file with the provided filename.
        :param filename: Filename
        :return: Relative path
        """
        pass

    @abstractmethod
    async def save_image(self, image: UploadFile, filename: str) -> None:
        """
        Saves an image to the file system in the data folder.
        :param image: File to save
        :param filename: Filename
        """
        pass

    @abstractmethod
    def delete_image(self, filename: str) -> None:
        """
        Deletes an image from the file system if it exists.
        :param filename: Filename
        """
        pass
