import argparse
import json
import os
from datetime import datetime
from typing import Type

from sqlalchemy import text
from sqlalchemy.orm import Session

from configuration.database import SessionLocal, Base
from models import Language, POD, PodImage, PodType, User, Role
from schemas.pod import PodStatus


def _update_pg_sequence(session, table: Type[Base]):
    table_name = table.__tablename__
    restart_number = session.execute(text(f"SELECT COALESCE(MAX(id), 0) + 1 FROM {table_name};")).scalar()
    session.execute(text(f"ALTER SEQUENCE {table_name}_id_seq RESTART WITH {restart_number};"))


def _import_images(session: Session):
    images = {}
    image_names = os.listdir('./data')
    # Remove .gitignore from list
    if '.gitignore' in image_names:
        image_names.remove('.gitignore')

    for image_name in image_names:
        image_id = image_name.split('.')[0]
        image = PodImage(id=int(image_id), name=image_name)
        images[image_name] = image
        session.add(image)

    _update_pg_sequence(session, PodImage)
    return images


def _import_pod_types(session: Session):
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
    _update_pg_sequence(session, PodType)
    session.add_all(types)


def _import_pods(session: Session, images: dict):
    names = os.listdir('./import')
    # Remove .gitignore from list
    if '.gitignore' in names:
        names.remove('.gitignore')

    for name in names:
        with open(f'./import/{name}', 'r') as file:
            data = json.load(file)

            data['date'] = datetime.fromisoformat(data['date'])
            data['status'] = PodStatus(data['status'])
            data['language'] = Language(data['language'])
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
            session.add(pod)


def _import_roles(session: Session):
    roles = [
        Role(id=1, name="User"),
        Role(id=2, name="Admin"),
        Role(id=3, name="Beginner"),
        Role(id=4, name="Advanced"),
        Role(id=5, name="Expert"),
    ]
    _update_pg_sequence(session, Role)
    session.add_all(roles)


def _set_admin_user(session: Session, uuid: str, firstname: str = "", lastname: str = "", email: str = ""):
    user = session.query(User).filter_by(uuid=uuid).one_or_none()
    if not user:
        user = User(uuid=uuid, firstname=firstname or "", lastname=lastname or "", email=email or "", role_id=2)
        session.add(user)
    else:
        if firstname: user.firstname = firstname
        if lastname: user.lastname = lastname
        if email: user.email = email
        user.role_id = 2


def import_base_data(session: Session):
    _import_roles(session)
    _import_pod_types(session)
    session.commit()


def import_pods(session: Session):
    images = _import_images(session)
    _import_pods(session, images)
    session.commit()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()

    parser.add_argument('mode', choices=['pods', 'user'])
    parser.add_argument('-uuid', help="Keycloak user UUID")
    parser.add_argument('-fn', '--firstname', help="First name of the user")
    parser.add_argument('-ln', '--lastname', help="Last name of the user")
    parser.add_argument('-e', '--email', help="Email of the user")

    args = parser.parse_args()

    db_session = SessionLocal()

    if args.mode == 'pods':
        import_pods(db_session)
    else:
        if not args.uuid:
            print("-uuid is required when using mode \"user\"")
            exit(1)
        _set_admin_user(db_session, args.uuid, args.firstname, args.lastname, args.email)

    db_session.commit()
