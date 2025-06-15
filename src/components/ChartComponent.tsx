import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from 'chart.js'
import { Bar, Line } from 'react-chartjs-2'

// Register necessary components
ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip)

type ChartType = 'bar' | 'line'

interface ChartProps {
  title: string
  type: ChartType
  data: {
    labels: string[]
    datasets: {
      data: number[]
      backgroundColor?: string
      borderColor?: string
    }[]
  }
  yAxisStepSize?: number
}

const ChartComponent = ({ title, type, data, yAxisStepSize = 10 }: ChartProps) => {
  const Chart = type === 'bar' ? Bar : Line

  return (
    <div className="bg-white p-4 rounded shadow w-full h-full flex flex-col">
      <h3 className="font-medium mb-4 text-gray-400">{title}</h3>
      <div className="flex-1">
        <Chart
          data={data}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              title: { display: false },
            },
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  stepSize: yAxisStepSize,
                },
              },
            },
          }}
          style={{ width: '95%', height: '95%' }}
        />
      </div>
    </div>
  )
}

export default ChartComponent
