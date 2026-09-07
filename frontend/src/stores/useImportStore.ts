import { computed, type Ref, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { defineStore } from 'pinia'
import { AxiosError } from 'axios'
import L from 'leaflet'
import type { Coordinates, Pod, Route } from '@/types/api-types'
import type { StringObject } from '@/types/general'
import RouteChoices, { type RouteChoice } from '@/lib/route-choices.ts'
import MapUtils from '@/lib/map/map-utils.ts'
import type { GpxOutput } from '@/lib/import/gpx-parser.ts'
import useSnackbar from '@/composables/useSnackbar.ts'
import HikeSafeService from '@/service/HikeSafeService.ts'
import LMap from '@/components/map/LMap.vue'

interface FormDataField {
  ref: Ref<string> | Ref<number> | Ref<boolean>
  type: string
  items?: RouteChoice[]
  suffix?: string
}

interface TransformedFormDataField {
  ref: Ref<string> | Ref<number> | Ref<boolean>
  props: { label: string; type: string; items?: RouteChoice[]; suffix?: string; error: boolean }
}

/**
 * Calculates the distance between two points in meters.
 * @param point1{Coordinates} First point
 * @param point2{Coordinates} Second point
 * @returns {number} Distance in meters
 */
function calculateDistance(point1: Coordinates, point2: Coordinates): number {
  const firstPoint = L.latLng(point1.lat, point1.lng)
  const secondPoint = L.latLng(point2.lat, point2.lng)

  return firstPoint.distanceTo(secondPoint)
}

export const useImportStore = defineStore('import', () => {
  let mapRef: Ref<InstanceType<typeof LMap>>
  let uploadResult: GpxOutput[]

  const currentPod = ref<Pod | null>()
  const dialogOpen = ref<boolean>(false)

  const errors = ref<string[]>([])
  const formData: { [key: string]: FormDataField } = {
    name: { ref: ref<string>(''), type: 'text-field' },
    description: { ref: ref<string>(''), type: 'text-field' },
    type: { ref: ref<number>(0), type: 'select', items: RouteChoices.Types },
    technicalLevel: { ref: ref<number>(0), type: 'select', items: RouteChoices.TechnicalLevels },
    riskLevel: { ref: ref<number>(0), type: 'select', items: RouteChoices.RiskLevels },
    physicalLevel: { ref: ref<number>(0), type: 'select', items: RouteChoices.PhysicalLevels },
    irregularLevel: { ref: ref<number>(0), type: 'select', items: RouteChoices.IrregularLevel },
    instabilityLevel: {
      ref: ref<number>(0),
      type: 'select',
      items: RouteChoices.InstabilityLevels,
    },
    slipperinessLevel: {
      ref: ref<number>(0),
      type: 'select',
      items: RouteChoices.SlipperinessLevels,
    },
    obstacleHeightLevel: {
      ref: ref<number>(0),
      type: 'select',
      items: RouteChoices.ObstacleHeightLevels,
    },
    longitudinalGradientLevel: {
      ref: ref<number>(0),
      type: 'select',
      items: RouteChoices.LongitudinalGradientLevels,
    },
    widthLevel: { ref: ref<number>(0), type: 'select', items: RouteChoices.WidthLevels },
    heightGain: { ref: ref<number>(0), type: 'number', suffix: 'm' },
    heightLoss: { ref: ref<number>(0), type: 'number', suffix: 'm' },
    duration: { ref: ref<number>(0), type: 'number', suffix: 'min' },
    distance: { ref: ref<number>(0), type: 'number', suffix: 'm' },

    hasLadders: { ref: ref<boolean>(false), type: 'checkbox' },
    hasBridges: { ref: ref<boolean>(false), type: 'checkbox' },
    hasStairs: { ref: ref<boolean>(false), type: 'checkbox' },
    isVertigo: { ref: ref<boolean>(false), type: 'checkbox' },
  }

  const { sendMessage, sendErrorMessage } = useSnackbar()
  const { t } = useI18n()

  const fieldData = computed<TransformedFormDataField[]>(() => {
    const transformed: TransformedFormDataField[] = []

    Object.entries(formData).forEach(([key, value]: [string, FormDataField]) => {
      if (value.type === 'checkbox') return
      transformed.push(transformFormData(key, value))
    })

    return transformed
  })

  const featureData = computed<TransformedFormDataField[]>(() => {
    const transformed: TransformedFormDataField[] = []

    Object.entries(formData).forEach(([key, value]: [string, FormDataField]) => {
      if (value.type !== 'checkbox') return
      transformed.push(transformFormData(key, value))
    })

    return transformed
  })

  /**
   * Called once a GPX file has been uploaded.
   * It will search for pods on the given route and fill the form with the maximum values of the
   * found pods.
   * @param result {GpxOutput[]} List of coordinates
   * @param file {File} The uploaded file object
   */
  async function onUpload(result: GpxOutput[], file: File): Promise<void> {
    uploadResult = result

    if (result.length) {
      // When the user uploads a route, the available data gets extracted and loaded into the form.
      // The POD data is also loaded into the form, once the pods have been loaded.
      setField('name', file.name.split('.')[0]!)
      drawRouteOnMap()
      calculateRouteMetrics()
      await loadPods()
    }
  }

  /**
   * Builds the data object and sends it to be saved to the backend.
   * If there is an error, a snackbar message will be shown.
   */
  async function handleImport(): Promise<void> {
    try {
      // Validate if all required fields were filled out.
      if (!validate()) {
        sendErrorMessage(t('routeImport.errorFieldsNotFilled'))
        return
      }

      await HikeSafeService.importGpxData(buildDataObject())
      sendMessage(t('routeImport.successfulImport'))
    } catch (error) {
      if (error instanceof AxiosError && error.status === 400) {
        sendErrorMessage(t('routeImport.errorRouteNameExists'))
      } else {
        sendErrorMessage(t('general.somethingWentWrong'))
      }
    }
  }

  /**
   * Draws the route from the uploaded GPX file onto the map.
   */
  function drawRouteOnMap(): void {
    const group: L.LayerGroup = mapRef.value.getGroup('route')!
    const map: L.Map = mapRef.value.getMap()!
    group.clearLayers()

    MapUtils.drawLine(uploadResult, map, group, { flyTo: true, markers: true })
  }

  /**
   * Calculates and sets the height and distance information based on the uploaded GPX file
   */
  function calculateRouteMetrics(): void {
    if (!uploadResult[0]?.ele) return

    let heightGain: number = 0
    let heightLoss: number = 0
    let distance: number = 0

    for (let i: number = 1; i < uploadResult.length; i++) {
      const elevationDifference: number = uploadResult[i]!.ele! - uploadResult[i - 1]!.ele!

      if (elevationDifference > 0) heightGain += elevationDifference
      else heightLoss -= elevationDifference

      distance += calculateDistance(uploadResult[i - 1]!, uploadResult[i]!)
    }

    setField('heightGain', Math.round(heightGain))
    setField('heightLoss', Math.round(heightLoss))
    setField('distance', Math.round(distance))
  }

  /**
   * Searches for pods on the given route and loads the data into the form
   * @returns {Promise<void>}
   */
  async function loadPods(): Promise<void> {
    const group: L.LayerGroup = mapRef.value.getGroup('pods')!
    group.clearLayers()

    const pods: Pod[] = await HikeSafeService.findPods(uploadResult)
    applyPodFeatures(pods)
    MapUtils.drawPods(pods, group, (pod) => {
      currentPod.value = pod
      dialogOpen.value = true
    })
  }

  /**
   * Calculates the maximum value for each pod fields based on the provided pods.
   * For flags, it sets it to true, if it is true for at least one of the pods
   * @param pods List of pods from the database
   */
  function applyPodFeatures(pods: Pod[] = []): void {
    const features: StringObject = {}

    pods.forEach((pod: Pod) => {
      Object.keys(pod).forEach((key: string) => {
        if (key == 'type') return
        const feature = (features as any)[key]
        const podValue = (pod as any)[key]

        if (!Object.prototype.hasOwnProperty.call(features, key)) {
          features[key] = podValue
          return
        }

        if (typeof podValue === 'number') {
          features[key] = Math.max(feature, podValue)
        } else if (typeof podValue === 'boolean') {
          features[key] = feature || podValue
        }
      })
    })

    Object.keys(features).forEach((key) => setField(key, features[key]))
  }

  /**
   * Checks if the form has been filled out completely and sets the error fields in the error ref.
   * @returns {boolean} True if there are no errors, false if there is at least one error
   */
  function validate(): boolean {
    const currentErrors = []
    const keys = Object.keys(formData)

    for (let i = 0; i < keys.length; i++) {
      const key: string = keys[i]!
      const field: FormDataField = formData[key]!

      // The description field is the only optional one
      if (key === 'description') continue

      if (field.type === 'text-field') {
        if (field.ref.value === '') currentErrors.push(key)
      } else if (field.type === 'select' && key !== 'type') {
        if (!field.ref.value) currentErrors.push(key)
      } else if (field.type === 'number') {
        if (field.ref.value === 0) currentErrors.push(key)
      }
    }

    errors.value = currentErrors
    return !currentErrors.length
  }

  /**
   * Transforms a form data object into the necessary format for the form fields
   * @param key Object key from the `formData` object
   * @param value Value of the given key from the `formData` object
   * @returns {{ref: *, props: {label: *, error: boolean}}}
   */
  function transformFormData(key: string, value: FormDataField): TransformedFormDataField {
    const { ref, ...props } = value
    const updatedProps = { label: key, error: errors.value.includes(key), ...props }
    return { ref, props: updatedProps }
  }

  /**
   * Builds the data object in the correct format to be sent to the backend
   * @returns {Route} Data object
   */
  function buildDataObject(): Route {
    const data: { data: Coordinates[]; features: { [key: string]: boolean }; [key: string]: any } =
      { data: uploadResult, features: {} }

    Object.entries(formData).forEach(([key, value]: [string, FormDataField]) => {
      if (value.type === 'checkbox') data.features[key] = value.ref.value as boolean
      else data[key] = value.ref.value
    })

    return data as unknown as Route
  }

  /**
   * Sets the ref value for a given field in the `formData` object.
   * @param key Key for the `formData` object
   * @param value Value to be set
   */
  function setField(key: string, value: string | number | boolean): void {
    if (Object.prototype.hasOwnProperty.call(formData, key)) formData[key]!.ref.value = value
  }

  /**
   * Sets the mapRef to be used in other function
   * @param ref Vue component ref from `LMap`
   */
  function setMapRef(ref: Ref<InstanceType<typeof LMap>>): void {
    mapRef = ref
  }

  return {
    currentPod,
    dialogOpen,
    fieldData,
    featureData,
    onUpload,
    handleImport,
    setMapRef,
  }
})
