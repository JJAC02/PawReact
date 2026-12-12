import { useEffect, useRef } from 'react'
import Chart from 'chart.js/auto'

export default function ReportChart({ id, type, label, rows, category, metric }) {
  const canvas = useRef(null)
  useEffect(() => {
    if (!rows?.length) return
    const chart = new Chart(canvas.current, {
      type,
      data: {
        labels: rows.map((item) => (category === 'day' ? 'Day ' + item.day : item[category])),
        datasets: [
          {
            label,
            data: rows.map((item) => item[metric]),
            borderColor: '#F5AC53',
            backgroundColor: type === 'line' ? 'rgba(245, 172, 83, 0.20)' : '#F5AC53',
            tension: 0.35,
            fill: type === 'line',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: type === 'bar' ? 'y' : 'x',
        animations: { x: { duration: 900 }, y: { duration: 900, easing: 'easeOutQuart' } },
      },
    })
    return () => chart.destroy()
  }, [type, label, rows, category, metric])

  return rows?.length ? (
    <canvas id={id} ref={canvas} role="img" aria-label={label} />
  ) : (
    <p>No report data available.</p>
  )
}
