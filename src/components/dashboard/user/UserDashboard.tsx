// components/dashboard/UserDashboard.tsx
import { User } from '../../context/AuthContext';

export default function UserDashboard({ user }: { user: User }) {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-black">Hello, {user.name || 'User'}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Course Progress"
          subtitle="Overall complete rate"
          value="0%"
          color="blue"
          type="circle"
        />
        <StatCard
          title="Active Course"
          subtitle="Current course in progress"
          value="3"
          color="blue"
          type="count"
        />
        <StatCard
          title="Certificates"
          subtitle="Earned certificates"
          value="5"
          color="green"
          type="count"
        />
      </div>
      {/* User-specific content */}
    </div>
  );
}

type StatCardColor = 'blue' | 'green';
type StatCardType = 'circle' | 'count';

type StatCardProps = {
  title: string;
  subtitle: string;
  value: string;
  color: StatCardColor;
  type: StatCardType;
};

function StatCard({ title, subtitle, value, color, type }: StatCardProps) {
  const colorClasses: Record<StatCardColor, { bg: string; text: string }> = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-500' },
    green: { bg: 'bg-green-50', text: 'text-green-500' },
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-300">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold text-black">{title}</h2>
          <p className="text-gray-500 mt-1">{subtitle}</p>
        </div>
        {type === 'circle' ? (
          <CircularProgress value={value} color={color} />
        ) : (
          <div
            className={`w-14 h-14 ${colorClasses[color].bg} ${colorClasses[color].text} rounded-full flex items-center justify-center font-bold text-lg`}
          >
            {value}
          </div>
        )}
      </div>
    </div>
  );
}

type CircularProgressProps = {
  value: string;
  color: StatCardColor;
};

function CircularProgress({ value, color }: CircularProgressProps) {
  const colorClass = color === 'blue' ? 'text-blue-500' : 'text-green-500';
  const percentage = parseFloat(value);
  const dashArray = `${percentage}, 100`;

  return (
    <div className="relative w-16 h-16">
      <svg className="w-full h-full" viewBox="0 0 36 36">
        <path
          className="text-gray-300"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
        <path
          className={colorClass}
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray={dashArray}
          fill="none"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
      </svg>
      <div
        className={`absolute inset-0 flex items-center justify-center ${colorClass} font-bold text-sm`}
      >
        {value}
      </div>
    </div>
  );
}
