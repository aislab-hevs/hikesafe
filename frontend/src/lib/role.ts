enum ROLE {
  USER = 'USER',
  ADMIN = 'ADMIN',
  BEGINNER = 'BEGINNER',
  ADVANCED = 'ADVANCED',
  EXPERT = 'EXPERT',
}

function getTranslationKey(role: ROLE): string {
  switch (role) {
    case ROLE.USER:
      return 'role.user'
    case ROLE.ADMIN:
      return 'role.admin'
    case ROLE.BEGINNER:
      return 'role.beginner'
    case ROLE.ADVANCED:
      return 'role.advanced'
    case ROLE.EXPERT:
      return 'role.expert'
  }
}

function getColor(role: ROLE): string {
  switch (role) {
    case ROLE.USER:
      return 'primary'
    case ROLE.ADMIN:
      return 'error'
    case ROLE.BEGINNER:
      return 'success'
    case ROLE.ADVANCED:
      return 'secondary'
    case ROLE.EXPERT:
      return 'warning'
  }
}

export const RoleUtils = { getTranslationKey, getColor }

export default ROLE
