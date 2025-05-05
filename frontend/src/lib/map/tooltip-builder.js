import { dangerColors } from '@/lib/danger-colors.js'

export function routeTooltip(route) {
  return `
    <div>
      <strong class="unselectable">${route.name}</strong>
      <div style="display: flex; gap: 0.5rem; margin-top: 0.25rem;">
        ${chip('Physical Level', route.physicalLevel)}
        ${chip('Technical Level', route.technicalLevel)}
        ${chip('Risk Level', route.riskLevel)}
      </div>
    </div>
  `
}

function chip(label, level) {
  const color = dangerColors[level - 1]
  return `
    <span class="v-chip v-chip--label v-theme--dark v-chip--density-default v-chip--size-small v-chip--variant-flat unselectable"
          draggable="false" style="background-color: ${color}; color: white; caret-color: white;">
      <div class="v-chip__content" data-no-activator="">${label}: ${level}</div>
    </span>
  `
}
