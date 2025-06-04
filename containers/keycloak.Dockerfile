FROM quay.io/keycloak/keycloak:26.1.4

ARG REALM_IMPORT_FILE
COPY ./keycloak/$REALM_IMPORT_FILE /opt/keycloak/data/import/$REALM_IMPORT_FILE