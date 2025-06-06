FROM python:3.12
WORKDIR /app

COPY ../backend/ ./
COPY /.env .
RUN pip install -r ./requirements.txt

EXPOSE 8000
CMD sh -c "alembic upgrade head && fastapi run"