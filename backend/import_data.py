import json
import os
from datetime import datetime

from sqlalchemy.orm import Session

from configuration.database import SessionLocal
from models.pod import POD, PodImage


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

            data['name'] = str(data['name'])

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


def import_data():
    db = SessionLocal()
    try:
        images = _import_images(db)
        _import_pods(db, images)

        db.commit()
    finally:
        db.close()
