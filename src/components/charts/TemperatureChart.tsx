'use client'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
)

const TemperatureChart = ({ forecast }) => {

  const labels = forecast.map((day) =>
    new Date(day.dt_txt).toLocaleDateString('en-US', {
      weekday: 'short',
    })
  )

  const data = {
    labels,
    datasets: [
      {
        label: 'Temperature (°C)',
        data: forecast.map((day) => day.main.temp),
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: 'white',
        },
      },
    },
    scales: {
      x: {
        ticks: { color: 'white' },
      },
      y: {
        ticks: { color: 'white' },
      },
    },
  }

  return (
    <div className='bg-white/10 p-4 rounded-2xl backdrop-blur-md'>
      <Line data={data} options={options} />
    </div>
  )
}

export default TemperatureChart