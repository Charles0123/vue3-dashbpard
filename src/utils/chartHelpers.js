// src/utils/chartHelpers.js

// A. 會計報表 (財務數據)
export const financialData = {
  title: "年度財務報表 (單位: 百萬)",
  categories: ["1月", "2月", "3月", "4月", "5月", "6月"],
  values: [120, 132, 101, 134, 90, 230],
  type: "finance",
};

// B. 生產率與稼動率 (製造數據)
export const productionData = {
  title: "產線稼動率與良率分析",
  categories: ["產線A", "產線B", "產線C", "產線D", "產線E"],
  values: [85, 92, 78, 95, 88],
  type: "production",
};

// C. 研發完成度 (你報錯缺失的部分)
export const rndData = {
  title: "Q1 專案研發完成度",
  categories: ["UI設計", "前端開發", "後端API", "測試", "部署"],
  values: [100, 80, 60, 40, 10],
  type: "rnd",
};

// 圖表內文字用色（顯眼、對比高）
const CHART_TITLE_COLOR = "#ffffff";
const AXIS_LABEL_COLOR = "#d6d9de";

// D. 圖表配置產生器
export function getChartOption(data, chartType) {
  const baseOption = {
    title: {
      text: data.title,
      left: "center",
      textStyle: {
        color: CHART_TITLE_COLOR,
        fontSize: 16,
        fontWeight: "bold",
      },
    },
    tooltip: { trigger: chartType === "pie" ? "item" : "axis" },
    grid: { left: "3%", right: "4%", bottom: "3%", containLabel: true },
    color: ["#5470c6", "#91cc75", "#fac858", "#ee6666", "#73c0de"],
  };

  switch (chartType) {
    case "bar":
    case "line":
      return {
        ...baseOption,
        xAxis: {
          type: "category",
          data: data.categories,
          axisLabel: { color: AXIS_LABEL_COLOR, fontSize: 12 },
        },
        yAxis: {
          type: "value",
          axisLabel: { color: AXIS_LABEL_COLOR, fontSize: 12 },
          splitLine: { lineStyle: { color: "#e2e8f0" } },
        },
        series: [
          {
            name: "數值",
            type: chartType,
            data: data.values,
            smooth: true,
            barWidth: "40%",
            itemStyle: { borderRadius: [5, 5, 0, 0] },
          },
        ],
      };

    case "pie":
      const pieData = data.categories.map((cat, i) => ({
        name: cat,
        value: data.values[i],
      }));
      return {
        ...baseOption,
        series: [
          {
            type: "pie",
            radius: "50%",
            data: pieData,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.5)",
              },
            },
          },
        ],
      };

    default:
      return baseOption;
  }
}
