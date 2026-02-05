import { use } from 'echarts/core'
import { GridComponent, TooltipComponent } from 'echarts/components'
import { LineChart } from 'echarts/charts'
import { SVGRenderer } from 'echarts/renderers'

function registerComponents(): void {
  use([GridComponent, TooltipComponent, LineChart, SVGRenderer])
}

const EchartsUtils = { registerComponents }

export default EchartsUtils
