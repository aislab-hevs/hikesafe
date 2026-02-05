FROM python:3.12
WORKDIR /app

COPY /backend/requirements.txt requirements.txt
RUN pip install -r ./requirements.txt

COPY /.env .
COPY ../backend/ ./

EXPOSE 8000
CMD sh -c "alembic upgrade head && fastapi run"