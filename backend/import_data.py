import argparse
import json
import os
from datetime import datetime

from sqlalchemy.orm import Session

from configuration.database import SessionLocal
from models import Language, POD, PodImage, User
from schemas.pod import PodStatus, PodType
from schemas.user import Role


def _import_pods(session: Session):
    names = os.listdir("./import")
    # Remove .gitignore from list
    if ".gitignore" in names:
        names.remove(".gitignore")

    for name in names:
        with open(f"./import/{name}", "r", encoding="UTF-8") as file:
            data = json.load(file)

            data["date"] = datetime.fromisoformat(data["date"])
            data["status"] = PodStatus(data["status"])
            data["language"] = Language(data["language"])
            data["type"] = PodType(data["type"])

            if data["modification_date"]:
                data["modification_date"] = datetime.fromisoformat(data["modification_date"])

            pod_images = []
            for image in data["img_names"]:
                pod_images.append(PodImage(name=image))
            del data["img_names"]

            del data["fk_user_id"]
            del data["id"]
            del data["mission_id"]
            del data["pod_id"]

            session.add(POD(images=pod_images, **data))


def _set_admin_user(session: Session, uuid: str, firstname: str = "", lastname: str = "", email: str = ""):
    user = session.query(User).filter_by(uuid=uuid).one_or_none()
    if not user:
        user = User(uuid=uuid, firstname=firstname or "", lastname=lastname or "", email=email or "", role=Role.ADMIN)
        session.add(user)
    else:
        if firstname: user.firstname = firstname
        if lastname: user.lastname = lastname
        if email: user.email = email
        user.role = Role.ADMIN


if __name__ == "__main__":
    parser = argparse.ArgumentParser()

    parser.add_argument("mode", choices=["pods", "user"])
    parser.add_argument("-uuid", help="Keycloak user UUID")
    parser.add_argument("-fn", "--firstname", help="First name of the user")
    parser.add_argument("-ln", "--lastname", help="Last name of the user")
    parser.add_argument("-e", "--email", help="Email of the user")

    args = parser.parse_args()

    db_session = SessionLocal()

    if args.mode == "pods":
        _import_pods(db_session)
    else:
        if not args.uuid:
            print("-uuid is required when using mode \"user\"")
            exit(1)
        _set_admin_user(db_session, args.uuid, args.firstname, args.lastname, args.email)

    db_session.commit()
