import json
import os
from datetime import datetime

from sqlalchemy.orm import Session

from configuration.database import SessionLocal
from configuration.settings import settings
from models.pod import POD, PodImage, PodType
from models.user import User, Role


def _import_images(db: Session):
    images = {}
    image_names = os.listdir('./data')
    # Remove .gitignore from list
    image_names.pop(0)

    for image_name in image_names:
        image_id = image_name.split('.')[0]
        image = PodImage(id=int(image_id), name=image_name)
        images[image_name] = image
        db.add(image)

    return images


def _import_pod_types(db: Session):
    types = [
        PodType(id=1, name="Other"),
        PodType(id=2, name="Path"),
        PodType(id=3, name="Stream"),
        PodType(id=4, name="Crest"),
        PodType(id=5, name="Ladders"),
        PodType(id=6, name="Stairs"),
        PodType(id=7, name="Obstacle"),
        PodType(id=8, name="Temporary Obstacle"),
        PodType(id=9, name="Slope"),
        PodType(id=10, name="Stones"),
        PodType(id=11, name="Bridge"),
        PodType(id=12, name="Roots"),
    ]

    db.add_all(types)


def _import_pods(db: Session, images: dict):
    names = os.listdir('./import')
    # Remove .gitignore from list
    names.pop(0)

    for name in names:
        with open(f'./import/{name}', 'r') as file:
            data = json.load(file)

            data['date'] = datetime.fromisoformat(data['date'])
            if data['modification_date']:
                data['modification_date'] = datetime.fromisoformat(data['modification_date'])

            if data['name']:
                pod_type = int(data['name']) - 45
                if pod_type <= 12: data['type_id'] = pod_type
            del data['name']

            pod_images = []
            for image in data['img_names']:
                pod_images.append(images[image])
            del data['img_names']

            del data['fk_user_id']
            del data['id']
            del data['mission_id']
            del data['pod_id']

            pod = POD(images=pod_images, **data)
            db.add(pod)


def _import_roles(db: Session):
    roles = [
        Role(id=1, name="User"),
        Role(id=2, name="Admin"),
        Role(id=3, name="Beginner"),
        Role(id=4, name="Advanced"),
        Role(id=5, name="Expert"),
    ]

    db.add_all(roles)


def _set_admin_user(db: Session):
    user = db.query(User).filter_by(uuid=settings.KEYCLOAK_ADMIN_USER).one_or_none()
    if not user:
        user = User(
            uuid=settings.KEYCLOAK_ADMIN_USER,
            firstname="",
            lastname="",
            email="",
            role_id=2
        )
        db.add(user)
    else:
        user.role_id = 2


def import_data():
    db = SessionLocal()
    try:
        _import_pod_types(db)
        images = _import_images(db)
        _import_pods(db, images)
        _import_roles(db)
        _set_admin_user(db)

        db.commit()
    finally:
        db.close()
