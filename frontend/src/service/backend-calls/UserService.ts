import type { User } from '@/types/api-types'
import type ROLE from '@/lib/role.ts'
import HikeSafeInstance from '@/service/backend-calls/instances/ProtectedInstance.ts'

async function getAllUsers(): Promise<User[]> {
  const response = await HikeSafeInstance.get('users/')
  return response.data
}

async function getUserRole(): Promise<ROLE> {
  const response = await HikeSafeInstance.get('users/role/')
  return response.data.role
}

const UserService = {
  getAllUsers,
  getUserRole,
}

export default UserService
