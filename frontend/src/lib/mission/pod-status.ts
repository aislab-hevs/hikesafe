import {
  mdiCheckCircleOutline,
  mdiCloseCircleOutline,
  mdiDotsHorizontalCircleOutline,
  mdiSwapHorizontal,
} from '@mdi/js'

enum POD_STATUS {
  validated = 'VALIDATED',
  pending = 'PENDING',
  requestedChanges = 'REQUESTED_CHANGES',
  rejected = 'REJECTED',
}

function getTranslationKey(status: POD_STATUS): string {
  switch (status) {
    case POD_STATUS.validated:
      return 'podStatus.validated'
    case POD_STATUS.pending:
      return 'podStatus.pending'
    case POD_STATUS.requestedChanges:
      return 'podStatus.requestedChanges'
    case POD_STATUS.rejected:
      return 'podStatus.rejected'
  }
}

function getColor(status: POD_STATUS): string {
  switch (status) {
    case POD_STATUS.validated:
      return 'success'
    case POD_STATUS.pending:
      return 'primary'
    case POD_STATUS.requestedChanges:
      return 'warning'
    case POD_STATUS.rejected:
      return 'error'
  }
}

function getIcon(status: POD_STATUS): string {
  switch (status) {
    case POD_STATUS.validated:
      return mdiCheckCircleOutline
    case POD_STATUS.pending:
      return mdiDotsHorizontalCircleOutline
    case POD_STATUS.requestedChanges:
      return mdiSwapHorizontal
    case POD_STATUS.rejected:
      return mdiCloseCircleOutline
  }
}

export const PodStatusUtils = { getTranslationKey, getColor, getIcon }

export default POD_STATUS
