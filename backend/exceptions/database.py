class DatabaseException(Exception):
    pass


class IntegrityException(DatabaseException):
    pass


class ItemNotFoundException(Exception):
    pass


class ItemOwnershipException(Exception):
    pass


class ItemModificationForbiddenException(Exception):
    pass
