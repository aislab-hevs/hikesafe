FROM node:22.11.0 as build
WORKDIR /app

COPY /frontend/. .
COPY /.env .

RUN yarn install --production=true
RUN yarn build

FROM nginx:latest
COPY --from=build /app/build /usr/share/nginx/html
COPY /nginx/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]