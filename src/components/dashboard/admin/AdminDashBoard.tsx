// components/dashboard/AdminDashboard.tsx
'use client';

import { icon } from '@/components/Icon';
import { ReactNode } from 'react';
import ChartComponent from '../../ChartComponent';

const UserEngagement = () => {
  const myData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [23, 45, 12, 67, 34, 89, 15],
        backgroundColor: '#004FFF',
        borderColor: '#004FFF',
        borderWidth: 1,
        borderRadius: {
          topLeft: 5,
          topRight: 5,
          bottomLeft: 0,
          bottomRight: 0,
        },
      },
    ],
  };

  return <ChartComponent title="User Engagement" type="bar" data={myData} yAxisStepSize={20} />;
};

const CompletedCourseRate = () => {
  const myData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [56, 78, 32, 19, 44, 27, 63],
        backgroundColor: '#004FFF',
        borderColor: '#004FFF',
        borderWidth: 1,
      },
    ],
  };

  return (
    <ChartComponent title="Completed Course Rate" type="line" data={myData} yAxisStepSize={20} />
  );
};

function AdminDashboard() {
  return (
    <div className="w-full h-fit my-5 px-10 flex flex-col gap-3">
      <h2 className="text-3xl text-black font-bold my-3">Dashboard</h2>
      <div className="flex flex-row w-full gap-3">
        <StatCard
          title="Total Users"
          subtitle="Active users"
          value="142"
          color="bg-blue-100 text-blue-800"
        />
        <StatCard
          title="Total Documents"
          subtitle="Documents available"
          value="28"
          color="bg-amber-100 text-amber-800"
        />
        <StatCard
          title="Active Learning Path"
          subtitle="Path available"
          value="20"
          color="bg-emerald-100 text-emerald-800"
        />
      </div>
      <div className="flex flex-row gap-3">
        <ActionCard
          title="Manage Users"
          createAction="Add User"
          onClick={() => console.log('Create user clicked')}
          viewAction="View All Users"
          viewLink="/admin/users"
          labelIcon={<icon.userManagement color="#2563EB" />}
        />
        <ActionCard
          title="Manage Documents"
          createAction="Upload"
          onClick={() => console.log('Create user clicked')}
          viewAction="View All Documents"
          viewLink="/admin/users"
          labelIcon={<icon.documentManagement color="#EA580C" />}
        />
        <ActionCard
          title="Manage Tasks"
          createAction="Create Task"
          onClick={() => console.log('Create user clicked')}
          viewAction="View All Tasks"
          viewLink="/admin/users"
          labelIcon={<icon.taskManagement color="#9333EA" />}
        />
        <ActionCard
          title="Manage Paths"
          createAction="Create Path"
          onClick={() => console.log('Create user clicked')}
          viewAction="View All Paths"
          viewLink="/admin/users"
          labelIcon={<icon.pathManagement color="#16A34A" />}
        />
      </div>
      <div className="flex flex-row w-full gap-3">
        <UserEngagement />
        <CompletedCourseRate />
      </div>
    </div>
  );
}

type StatCardProps = {
  title: string;
  subtitle?: string; // Optional subtitle
  value: string;
  color: string; // e.g., "bg-blue-50 text-blue-500"
};

export function StatCard({ title, subtitle, value, color }: StatCardProps) {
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
  );
}
type ActionCardProps = {
  title: string;
  createAction: ReactNode;
  onClick: () => void;
  viewAction: ReactNode;
  viewLink: string;
  labelIcon: ReactNode;
};

export function ActionCard({
  title,
  createAction,
  onClick,
  viewAction,
  viewLink,
  labelIcon,
}: ActionCardProps) {
  return (
    <div className="bg-white py-6 px-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg  transition-transform duration-200 hover:scale-105 not-last:duration-200 w-full h-full flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <div className="font-semibold text-gray-800">{title}</div>
        <div className="flex flex-row items-center justify-center rounded-lg text-3xl w-10 h-10">
          {labelIcon}
        </div>
      </div>

      <div className="flex gap-3 mt-4 flex-col text-[#2563EB]">
        <div className="flex flex-row items-center gap-3 text-lg">
          <span className="text-2xl">
            <icon.addIcon />
          </span>
          <a href="#" onClick={onClick} className="hover:underline">
            {createAction}
          </a>
        </div>
        <div className="flex flex-row items-center gap-3">
          <span className="text-2xl">
            <icon.rightArrow />
          </span>
          <a href={viewLink} className="hover:underline">
            {viewAction}
          </a>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
