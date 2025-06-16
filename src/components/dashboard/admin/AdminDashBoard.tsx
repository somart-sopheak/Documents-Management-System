'use client'

import CreateEmployeeModal from '@/components/employeeManagement/CreateEmployeeModal'
import { icon } from '@/components/Icon'
import UploadDocumentModal from '@/components/knowledgeBase/UploadDocumentModal'
import CreateLearningPathModal from '@/components/learningPaths/CreateLearningPathModal'
import { useState } from 'react'
import ChartComponent from '../../ChartComponent'
import { ActionCard } from './ActionCard'
import { StatusCard } from './StatusCard'

const UserEngagement = () => {
  const userData = {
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
  }

  return <ChartComponent title="User Engagement" type="bar" data={userData} yAxisStepSize={20} />
}

const CompletedCourseRate = () => {
  const courseData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [56, 78, 32, 19, 44, 27, 63],
        backgroundColor: '#004FFF',
        borderColor: '#004FFF',
        borderWidth: 1,
      },
    ],
  }

  return (
    <ChartComponent
      title="Completed Course Rate"
      type="line"
      data={courseData}
      yAxisStepSize={20}
    />
  )
}

const handleEmployeeAdd = () => {}

const handleUploadDoc = () => {}

const handleCreatePath = () => {}

function AdminDashboard() {
  const [isAddEmployeeModalOpen, setIsAddEmployeeModalOpen] = useState(false)
  const [isUploadDocModalOpen, setIsUploadDocModalOpen] = useState(false)
  // const [setIsCreateTaskModalOpen] = useState(false)
  const [isCreatePathModalOpen, setIsCreatePathModalOpen] = useState(false)
  return (
    <div className="w-full h-fit my-5 px-10 flex flex-col gap-3">
      <h2 className="text-3xl text-black font-bold my-3">Dashboard</h2>
      <div className="flex flex-row w-full gap-3">
        <StatusCard
          title="Total Users"
          subtitle="Active users"
          value="142"
          color="bg-blue-100 text-blue-800"
        />
        <StatusCard
          title="Total Documents"
          subtitle="Documents available"
          value="28"
          color="bg-amber-100 text-amber-800"
        />
        <StatusCard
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
          onClick={() => setIsAddEmployeeModalOpen(true)}
          viewAction="View All Users"
          viewLink="/employee-management"
          labelIcon={<icon.userManagement color="#2563EB" />}
        />
        <ActionCard
          title="Manage Documents"
          createAction="Upload"
          onClick={() => setIsUploadDocModalOpen(true)}
          viewAction="View All Documents"
          viewLink="/knowledge-base"
          labelIcon={<icon.documentManagement color="#EA580C" />}
        />
        <ActionCard
          title="Manage Tasks"
          createAction="Create Task"
          onClick={() => console.log('Hello')}
          // onClick={() => setIsCreateTaskModalOpen(true)}
          viewAction="View All Tasks"
          viewLink="/admin/users"
          labelIcon={<icon.taskManagement color="#9333EA" />}
        />
        <ActionCard
          title="Manage Paths"
          createAction="Create Path"
          onClick={() => setIsCreatePathModalOpen(true)}
          viewAction="View All Paths"
          viewLink="/learning-path"
          labelIcon={<icon.pathManagement color="#16A34A" />}
        />
      </div>
      <div className="flex flex-row w-full gap-3 ">
        <UserEngagement />
        <CompletedCourseRate />
      </div>
      <CreateEmployeeModal
        isOpen={isAddEmployeeModalOpen}
        onClose={() => setIsAddEmployeeModalOpen(false)}
        onSubmit={handleEmployeeAdd}
      />
      <UploadDocumentModal
        isOpen={isUploadDocModalOpen}
        onClose={() => setIsUploadDocModalOpen(false)}
        onUpload={handleUploadDoc}
      />
      <CreateLearningPathModal
        isOpen={isCreatePathModalOpen}
        onClose={() => setIsCreatePathModalOpen(false)}
        onSubmit={handleCreatePath}
      />
    </div>
  )
}

export default AdminDashboard
