import { completedTasksData, efficiencyData } from './rightPanelData'

// COMPLETED TASKS：橫向長條圖 ECharts option
export function getCompletedTasksOption() {
  const labels = completedTasksData.map((d) => d.author)
  const values = completedTasksData.map((d) => d.value)
  const colors = completedTasksData.map((d) => d.color)

  return {
    grid: { left: 72, right: 24, top: 16, bottom: 24, containLabel: false },
    xAxis: { type: 'value', axisLabel: { fontSize: 10 }, splitLine: { show: false } },
    yAxis: {
      type: 'category',
      data: labels,
      axisLabel: { fontSize: 11 },
      axisLine: { show: false },
      axisTick: { show: false },
    },
    series: [
      {
        type: 'bar',
        data: values.map((v, i) => ({ value: v, itemStyle: { color: colors[i] } })),
        barWidth: '60%',
        barMaxWidth: 24,
        itemStyle: { borderRadius: [0, 4, 4, 0] },
        label: {
          show: true,
          position: 'right',
          formatter: '{c}',
          fontSize: 11,
        },
      },
    ],
  }
}

// 單一 EFFICIENCY 環圖（一個作者一個圓），中心顯示百分比
export function getEfficiencyDonutOption(value, color) {
  return {
    title: {
      text: `${value}%`,
      left: 'center',
      top: 'center',
      textStyle: { fontSize: 14, fontWeight: 'bold', color: '#1e293b' },
    },
    series: [
      {
        type: 'pie',
        radius: ['50%', '72%'],
        center: ['50%', '50%'],
        startAngle: 90,
        data: [
          { value, itemStyle: { color } },
          { value: 100 - value, itemStyle: { color: 'rgba(0,0,0,0.06)' } },
        ],
        label: { show: false },
        labelLine: { show: false },
      },
    ],
  }
}

export { efficiencyData }
