FROM quay.io/keycloak/keycloak:26.1.4

COPY ./keycloak/dev-realm.json /opt/keycloak/data/import/dev-realm.json