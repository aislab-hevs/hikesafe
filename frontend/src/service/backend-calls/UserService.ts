import type { User } from '@/types/api-types'
import type ROLE from '@/lib/role.ts'
import HikeSafeInstance from '@/service/backend-calls/instances/ProtectedInstance.ts'

async function getAllUsers(): Promise<User[]> {
  const response = await HikeSafeInstance.get('users/')
  return response.data
}

async function getUser(): Promise<User> {
  const response = await HikeSafeInstance.get('users/role/')
  return response.data
}

async function assignUserRole(userId: number, role: ROLE): Promise<boolean> {
  const response = await HikeSafeInstance.put('users/manage/role/', { userId, role })
  return response.status === 204
}

const UserService = {
  getAllUsers,
  getUser,
  assignUserRole,
}

export default UserService
