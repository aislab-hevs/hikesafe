# Setup Guide

## Dependencies

- [Python](https://www.python.org/downloads/) 3.12 or newer
- [Node](https://nodejs.org/en/download) 22 or newer
- [Yarn](https://yarnpkg.com/getting-started/install)

## Docker Compose

To set up the application locally, you will first need to build the containers using docker compose.
Start by renaming/copying the [.env.example](../../.env.example) file to `.env`. For the moment you don't need to change
anything in the env file.

Once this was done, you can run the docker compose build command:

```shell
docker compose -f docker-compose.dev.yaml up -d --build
```

## Keycloak setup

### Open the Keycloak UI

The Keycloak UI is accessible over [localhost](http://localhost:8081/) using port 8081. You will be asked for some
login credentials, if you haven't changed anything in the env file, you can use `temp_admin` as the username and
`admin` as the password. You can create a new admin account if desired, but this won't be shown in this guide.

### Get client secret

The complete Keycloak configuration should be imported during the container creation. The only thing that needs to be
done, is to regenerate a client secret and copy it to the env file. To do this, follow these steps:

1. Select the **hikesafe** realm in the top left corner.
2. Click on **Clients** and select the **hikesafe-backend** client.
3. Go to the **Credentials** tab.
4. Click on the **Regenerate** button in the **Client Secret** section. You will be asked if you really want to
   regenerate the secret. Accept this warning.
5. Copy the secret and paste it in the env file for the key **KEYCLOAK_CLIENT_SECRET**.

### Admin user creation

This project uses Keycloak only for Authentication, not Authorization. Because of that a first admin user needs to be
created manually. To do this. follow these steps:

1. Select the **hikesafe** realm in the top left corner.
2. Click on **Users** and select **Create new user**.
3. Fill out all fields and click on **Create**. (If you don't fill them out now, you will be prompted to do so, once you
   log in.)
4. Copy the ID of the new user.
5. Go to the **Credentials** tab.
6. Click on **Set password**. You can leave it temporary, or disable it. If it is temporary, you will be prompted to
   change it, once you log in.
7. Past the user ID in the env file for the key **KEYCLOAK_ADMIN_USER**.

## Application setup

### Env file

Once the client secret has been added, the env file needs to be copied to both the backend and frontend folder.
Simply copy past it into both folder. You don't need to change anything inside the file.

### Data import

The application can import PODs using JSON files, as well as the associated images. To do this, place the JSON files
in the [import folder](../../backend/import) and the images in the [data folder](../../backend/data).

### Start the backend

The backend was built using FastAPI, to run it, you need to have Python installed. If you have it installed already,
run the following commands (Windows CMD) in the backend directory to start the application:

```shell
python -m venv .venv
call .venv/Scripts/activate.bat
pip install -r requirements.txt
fastapi dev
```

### Start the frontend

The backend was built using Vue, to run it, you need to have Node and preferably Yarn installed. If you have it
installed already, run the following commands in the frontend directory to start the application:

```shell
yarn
yarn dev
```

Once this has been done, the application can be accessed in the [browser](http://127.0.0.1:5173/).

> Due to Keycloak you have to use the IP 127.0.0.1, there can be issues, when using localhost.
