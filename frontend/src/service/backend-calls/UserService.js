import HikeSafeInstance from '@/service/backend-calls/instances/ProtectedInstance.js'

const getAllUsers = async () => {
  const response = await HikeSafeInstance.get('users/')
  return response.data
}

const getUserRole = async () => {
  const response = await HikeSafeInstance.get('users/role/')
  return response.data
}

const UserService = {
  getAllUsers,
  getUserRole,
}

export default UserService
