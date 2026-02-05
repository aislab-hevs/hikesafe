import {
  mdiCheckCircleOutline,
  mdiDotsHorizontalCircleOutline,
  mdiHelp,
  mdiPauseCircleOutline,
  mdiPlayCircleOutline,
} from '@mdi/js'

enum MISSION_STATUS {
  ToDo = 'TO_DO',
  Started = 'STARTED',
  Stopped = 'STOPPED',
  ToValidate = 'TO_VALIDATE',
  Validated = 'VALIDATED',
  Training = 'TRAINING',
  Exam = 'EXAM',
}

function getTranslationKey(status: MISSION_STATUS): string {
  switch (status) {
    case MISSION_STATUS.ToDo:
      return 'missionStatus.toDo'
    case MISSION_STATUS.Started:
      return 'missionStatus.started'
    case MISSION_STATUS.Stopped:
      return 'missionStatus.stopped'
    case MISSION_STATUS.ToValidate:
      return 'missionStatus.toValidate'
    case MISSION_STATUS.Validated:
      return 'missionStatus.validated'
    case MISSION_STATUS.Training:
      return 'missionStatus.training'
    case MISSION_STATUS.Exam:
      return 'missionStatus.exam'
  }
}

function getColor(status: MISSION_STATUS): string {
  switch (status) {
    case MISSION_STATUS.ToDo:
      return 'primary'
    case MISSION_STATUS.Started:
      return 'secondary'
    case MISSION_STATUS.Stopped:
      return 'error'
    case MISSION_STATUS.ToValidate:
      return 'warning'
    case MISSION_STATUS.Validated:
      return 'success'
    default:
      return ''
  }
}

function getIcon(status: MISSION_STATUS): string {
  switch (status) {
    case MISSION_STATUS.ToDo:
      return mdiDotsHorizontalCircleOutline
    case MISSION_STATUS.Started:
      return mdiPlayCircleOutline
    case MISSION_STATUS.Stopped:
      return mdiPauseCircleOutline
    case MISSION_STATUS.ToValidate:
      return mdiCheckCircleOutline
    case MISSION_STATUS.Validated:
      return mdiCheckCircleOutline
    default:
      return mdiHelp
  }
}

export const MissionStatusUtils = { getTranslationKey, getColor, getIcon }

export default MISSION_STATUS
