"""images

Revision ID: 652b2664e7a6
Revises: a93ea5b8c2c2
Create Date: 2026-09-02 08:15:23.204886

"""
import os
import shutil
from typing import Sequence, Union
from uuid import uuid4

import sqlalchemy as sa
from alembic import op
from sqlalchemy import text
from sqlalchemy.orm import Session

# revision identifiers, used by Alembic.
revision: str = '652b2664e7a6'
down_revision: Union[str, Sequence[str], None] = 'a93ea5b8c2c2'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.add_column('images', sa.Column('pod_id', sa.Integer(), nullable=True))
    op.create_foreign_key('images_pod_id_fkey', 'images', 'pods', ['pod_id'], ['id'])

    session = Session(bind=op.get_bind())
    pod_images = session.execute(text(
        "SELECT pod_images.pod_id, name FROM pod_images LEFT JOIN images img ON img.id = pod_images.image_id ORDER BY pod_id;"))
    values = []

    for pod_image in pod_images:
        pod_id, name = pod_image

        new_name = f"{uuid4()}.jpg"
        shutil.copy(f"./data/{name}", f"./data/{new_name}")
        values.append(f"({pod_id}, '{new_name}')")

    op.drop_table('pod_images')

    joined_values = ', '.join(values)
    session.execute(text(f"INSERT INTO images (pod_id, name) VALUES {joined_values};"))
    session.execute(text("DELETE FROM images WHERE pod_id IS NULL;"))

    op.alter_column('images', 'pod_id', nullable=False)
    session.commit()

    db_names = session.execute(text("SELECT name FROM images"))
    db_names = list(map(lambda row: row[0], db_names))
    dir_names = os.listdir('./data')
    dir_names.remove('.gitignore')

    for dir_name in dir_names:
        if dir_name not in db_names:
            os.remove(f"./data/{dir_name}")


def downgrade() -> None:
    """Downgrade schema."""
    op.create_table('pod_images',
                    sa.Column('pod_id', sa.INTEGER(), autoincrement=False, nullable=True),
                    sa.Column('image_id', sa.INTEGER(), autoincrement=False, nullable=True),
                    sa.ForeignKeyConstraint(['image_id'], ['images.id'], name=op.f('pod_images_image_id_fkey')),
                    sa.ForeignKeyConstraint(['pod_id'], ['pods.id'], name=op.f('pod_images_pod_id_fkey'))
                    )

    session = Session(bind=op.get_bind())
    pod_images = session.execute(text("SELECT pod_id, id FROM images;"))
    values = []

    for pod_image in pod_images:
        pod_id, image_id = pod_image
        values.append(f"({pod_id}, {image_id})")

    joined_values = ', '.join(values)
    session.execute(text(f"INSERT INTO pod_images (pod_id, image_id) VALUES {joined_values};"))
    session.commit()

    op.drop_constraint("images_pod_id_fkey", 'images', type_='foreignkey')
    op.drop_column('images', 'pod_id')
