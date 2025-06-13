interface CardProps {
  title: string
  description: string
  number: number
  color: string
}

interface StatsCardsProps {
  statsData: CardProps[]
}

const StatsCards: React.FC<StatsCardsProps> = ({ statsData }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {statsData.map((x, index) => (
        <Card
          key={index}
          title={x.title}
          description={x.description}
          number={x.number}
          color={x.color}
        />
      ))}
    </div>
  )
}

const Card: React.FC<CardProps> = ({ title, description, number, color }) => {
  const bgColor = {
    orange: 'bg-orange-100',
    blue: 'bg-blue-100',
    green: 'bg-green-100',
  }[color]

  const textColor = {
    orange: 'text-orange-600',
    blue: 'text-blue-600',
    green: 'text-green-600',
  }[color]

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
        <div className={`${bgColor} rounded-full w-12 h-12 flex items-center justify-center`}>
          <span className={`text-2xl font-bold ${textColor}`}>{number}</span>
        </div>
      </div>
    </div>
  )
}

export default StatsCards
