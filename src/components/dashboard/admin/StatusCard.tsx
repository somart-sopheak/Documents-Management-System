type StatusCardProps = {
  title: string
  subtitle?: string // Optional subtitle
  value: string
  color: string // e.g., "bg-blue-50 text-blue-500"
}

export function StatusCard({ title, subtitle, value, color }: StatusCardProps) {
  return (
    <div className="bg-white py-6 px-8 rounded-lg shadow-sm hover:shadow-lg border border-gray-300 w-full h-full flex flex-col justify-center items-center transition-transform duration-200 hover:scale-105">
      <div className="flex justify-between items-center w-full">
        <div>
          <h2 className="text-xl font-semibold text-black">{title}</h2>
          {subtitle && <p className="text-sm text-gray-500 mt-2">{subtitle}</p>}
        </div>
        <div
          className={`w-14 h-14 ${color} rounded-full flex items-center justify-center font-bold text-lg`}
        >
          {value}
        </div>
      </div>
    </div>
  )
}
