import MISSION_STATUS from '@/lib/mission/mission-status.js'

export default function mapStatusName(status) {
  switch (status) {
    case MISSION_STATUS.ToDo:
      return 'To Do'
    case MISSION_STATUS.Started:
      return 'Started'
    case MISSION_STATUS.Stopped:
      return 'Stopped'
    case MISSION_STATUS.ToValidate:
      return 'To Validate'
    case MISSION_STATUS.Validated:
      return 'Validated'
    case MISSION_STATUS.Training:
      return 'Training'
    case MISSION_STATUS.Exam:
      return 'Exam'
    default:
      return 'Unknown Status'
  }
}
