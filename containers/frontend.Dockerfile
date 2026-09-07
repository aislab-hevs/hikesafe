FROM node:22.23.1 AS build
WORKDIR /app

COPY /frontend/package.json package.json
COPY /frontend/yarn.lock yarn.lock

RUN yarn install --production=true

COPY /frontend/. .
COPY /.env .

RUN yarn build

FROM nginx:latest
COPY --from=build /app/dist /usr/share/nginx/html
COPY /nginx/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]