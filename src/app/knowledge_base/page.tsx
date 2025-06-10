'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Header from '../../components/Header';
import NavBar from '../../components/navbar/admin/AdminNavBar';
import { useAuth } from '../../context/AuthContext';

type KnowledgeBaseItem = {
  id: string;
  name: string;
  category: string;
  categoryBgColor: string;
  categoryTextColor: string;
  lastUpdated: string;
  type: 'backend' | 'frontend';
  tags: string[];
};

const TableComponent = ({ data }: { data: KnowledgeBaseItem[] }) => {
  const router = useRouter();

  const handleViewDocument = (id: string) => {
    // Navigate to the document details page
    router.push(`/knowledge_base/${id}`);
  };

  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg border border-[#C0BDBD]">
      <table className="w-full text-sm text-left text-gray-700">
        <thead className="text-xs uppercase bg-gray-50 text-gray-700">
          <tr className="border-b border-[#C0BDBD]">
            <th scope="col" className="px-6 py-3 whitespace-nowrap">
              Document Name
            </th>
            <th scope="col" className="px-6 py-3 whitespace-nowrap">
              Category
            </th>
            <th scope="col" className="px-6 py-3 whitespace-nowrap">
              Last Updated
            </th>
            <th scope="col" className="px-6 py-3 whitespace-nowrap text-right">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr
              key={item.id}
              className="bg-white hover:bg-gray-50 border-b border-[#C0BDBD] last:border-0"
            >
              <th scope="row" className="px-6 py-4 font-medium whitespace-nowrap">
                <div className="flex items-center">
                  <span>{item.name}</span>
                </div>
              </th>
              <td className="px-6 py-4">
                <span
                  className="text-xs font-medium px-2.5 py-0.5 rounded"
                  style={{
                    backgroundColor: item.categoryBgColor,
                    color: item.categoryTextColor,
                  }}
                >
                  {item.category}
                </span>
              </td>
              <td className="px-6 py-4">{item.lastUpdated}</td>
              <td className="px-6 py-4 text-right">
                <button
                  className="text-blue-600 hover:text-blue-800 font-medium"
                  onClick={() => handleViewDocument(item.id)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default function KnowledgeBasePage() {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'frontend' | 'backend'>('frontend');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDateRange, setSelectedDateRange] = useState('');

  // Sample knowledge base data with more categories
  const allKnowledgeBaseData: KnowledgeBaseItem[] = [
    {
      id: '1',
      name: 'DBX Developer Guide',
      category: 'Framework',
      categoryBgColor: '#E2E2EA',
      categoryTextColor: '#2D2D4A',
      lastUpdated: '2024-03-10',
      type: 'frontend',
      tags: ['react', 'framework'],
    },
    {
      id: '2',
      name: 'Vue Lifecycle Guide',
      category: 'Guide',
      categoryBgColor: '#A7F3D0',
      categoryTextColor: '#0F766E',
      lastUpdated: '2024-02-28',
      type: 'frontend',
      tags: ['vue', 'lifecycle'],
    },
    {
      id: '3',
      name: 'Intro to Tailwind',
      category: 'Getting Started',
      categoryBgColor: '#FEF5C0',
      categoryTextColor: '#A9711F',
      lastUpdated: '2024-01-15',
      type: 'frontend',
      tags: ['tailwind', 'css'],
    },
    {
      id: '4',
      name: 'Custom Components in React',
      category: 'Components',
      categoryBgColor: '#F3E8FF',
      categoryTextColor: '#7D23E0',
      lastUpdated: '2024-01-18',
      type: 'frontend',
      tags: ['components', 'react'],
    },
    {
      id: '5',
      name: 'Understanding REST APIs',
      category: 'API',
      categoryBgColor: '#C0DDFF',
      categoryTextColor: '#1B4B8C',
      lastUpdated: '2024-02-05',
      type: 'frontend',
      tags: ['api', 'rest'],
    },
    {
      id: '6',
      name: 'Building with Vue 3',
      category: 'Framework',
      categoryBgColor: '#E2E2EA',
      categoryTextColor: '#2D2D4A',
      lastUpdated: '2024-03-02',
      type: 'frontend',
      tags: ['vue', 'setup'],
    },
    {
      id: '7',
      name: 'UI/UX Guide for Beginners',
      category: 'Guide',
      categoryBgColor: '#A7F3D0',
      categoryTextColor: '#0F766E',
      lastUpdated: '2024-01-22',
      type: 'frontend',
      tags: ['ux', 'design'],
    },
    {
      id: '8',
      name: 'Login Page Security',
      category: 'Security',
      categoryBgColor: '#FECACA',
      categoryTextColor: '#9F1239',
      lastUpdated: '2024-02-12',
      type: 'frontend',
      tags: ['security', 'login'],
    },
    {
      id: '9',
      name: 'Frontend Database Viewer',
      category: 'Database',
      categoryBgColor: '#FFE0CC',
      categoryTextColor: '#994D00',
      lastUpdated: '2024-02-08',
      type: 'frontend',
      tags: ['database', 'viewer'],
    },
    {
      id: '10',
      name: 'Intro to Webpack',
      category: 'Getting Started',
      categoryBgColor: '#FEF5C0',
      categoryTextColor: '#A9711F',
      lastUpdated: '2024-01-09',
      type: 'frontend',
      tags: ['webpack', 'build'],
    },
    {
      id: '11',
      name: 'Component Lifecycle',
      category: 'Components',
      categoryBgColor: '#F3E8FF',
      categoryTextColor: '#7D23E0',
      lastUpdated: '2024-02-20',
      type: 'frontend',
      tags: ['lifecycle', 'components'],
    },
    {
      id: '12',
      name: 'OAuth in Frontend',
      category: 'Security',
      categoryBgColor: '#FECACA',
      categoryTextColor: '#9F1239',
      lastUpdated: '2024-03-01',
      type: 'frontend',
      tags: ['oauth', 'auth'],
    },
    {
      id: '13',
      name: 'API Integration Basics',
      category: 'API',
      categoryBgColor: '#C0DDFF',
      categoryTextColor: '#1B4B8C',
      lastUpdated: '2024-01-20',
      type: 'frontend',
      tags: ['axios', 'fetch'],
    },
    {
      id: '14',
      name: 'Intro to Database Indexing',
      category: 'Database',
      categoryBgColor: '#FFE0CC',
      categoryTextColor: '#994D00',
      lastUpdated: '2024-03-10',
      type: 'frontend',
      tags: ['index', 'optimization'],
    },
    {
      id: '15',
      name: 'SPA Architecture Patterns',
      category: 'Architecture',
      categoryBgColor: '#D8B8FE',
      categoryTextColor: '#5D20D8',
      lastUpdated: '2024-03-05',
      type: 'frontend',
      tags: ['spa', 'patterns'],
    },
    {
      id: '16',
      name: 'Express Routing',
      category: 'API',
      categoryBgColor: '#C0DDFF',
      categoryTextColor: '#1B4B8C',
      lastUpdated: '2024-01-14',
      type: 'backend',
      tags: ['express', 'routes'],
    },
    {
      id: '17',
      name: 'Node.js Security Tips',
      category: 'Security',
      categoryBgColor: '#FECACA',
      categoryTextColor: '#9F1239',
      lastUpdated: '2024-02-26',
      type: 'backend',
      tags: ['node', 'security'],
    },
    {
      id: '18',
      name: 'Database Migrations with Prisma',
      category: 'Database',
      categoryBgColor: '#FFE0CC',
      categoryTextColor: '#994D00',
      lastUpdated: '2024-03-07',
      type: 'backend',
      tags: ['prisma', 'migrations'],
    },
    {
      id: '19',
      name: 'Backend Folder Structure',
      category: 'Architecture',
      categoryBgColor: '#D8B8FE',
      categoryTextColor: '#5D20D8',
      lastUpdated: '2024-02-18',
      type: 'backend',
      tags: ['structure', 'scalability'],
    },
    {
      id: '20',
      name: 'Getting Started with NestJS',
      category: 'Getting Started',
      categoryBgColor: '#FEF5C0',
      categoryTextColor: '#A9711F',
      lastUpdated: '2024-01-25',
      type: 'backend',
      tags: ['nestjs', 'setup'],
    },
  ];

  // Available categories for filter dropdown
  const availableCategories = [
    { id: '', name: 'All Categories' },
    ...Array.from(new Set(allKnowledgeBaseData.map((item) => item.category))).map((category) => {
      return {
        id: category.toLowerCase().replace(' ', '-'),
        name: category,
      };
    }),
  ];

  // Filter data based on active tab, search, and filters
  const filteredData = allKnowledgeBaseData.filter((item) => {
    const matchesTab = item.type === activeTab;
    const matchesSearch =
      item.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      item.tags.some((tag) => tag.toLowerCase().includes(searchKeyword.toLowerCase()));
    const matchesCategory =
      !selectedCategory || item.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesTab && matchesSearch && matchesCategory;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center">Loading...</div>
    );
  }

  if (!user) {
    router.push('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <Header logout={logout} />
      <NavBar />
      <main>
        <section className="px-14 pt-8 p-4">
          <div className="flex flex-col items-start w-full">
            <div className="relative w-full">
              <div className="flex flex-row gap-8">
                <button
                  className={`relative ${
                    activeTab === 'frontend' ? 'text-[#062D74]' : 'text-[#4B5563]'
                  }`}
                  onClick={() => setActiveTab('frontend')}
                >
                  <h2 className="font-semibold text-lg">FRONTEND</h2>
                  {activeTab === 'frontend' && (
                    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#062D74]"></div>
                  )}
                </button>

                <button
                  className={`relative ${
                    activeTab === 'backend' ? 'text-[#062D74]' : 'text-[#4B5563]'
                  }`}
                  onClick={() => setActiveTab('backend')}
                >
                  <h2 className="text-lg">BACKEND</h2>
                  {activeTab === 'backend' && (
                    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#062D74]"></div>
                  )}
                </button>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#6B7280] z-0"></div>
            </div>
          </div>

          {/* Search Filters Section */}
          <div className="flex flex-row w-full py-4">
            <form className="flex flex-row gap-3 w-full items-end">
              <div className="flex flex-col flex-1 min-w-0">
                <label htmlFor="keyword" className="text-sm font-light text-[#374151] mb-1">
                  Keyword
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <svg
                      className="w-5 h-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
                      />
                    </svg>
                  </div>
                  <input
                    type="text"
                    id="keyword"
                    name="keyword"
                    placeholder="Type in keywords..."
                    className="w-full border border-gray-300 p-2 pl-10 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black placeholder-[#ABABAB]"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-col w-[200px]">
                <label htmlFor="category" className="text-sm font-light text-[#374151] mb-1">
                  Category
                </label>
                <div className="relative">
                  <select
                    id="category"
                    name="category"
                    className="w-full border border-gray-300 p-2 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black appearance-none"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    {availableCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                    <svg
                      className="h-5 w-5 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-col w-[200px]">
                <label htmlFor="dateRange" className="text-sm font-light text-[#374151] mb-1">
                  Date Range
                </label>
                <div className="relative">
                  <select
                    id="dateRange"
                    name="dateRange"
                    className="w-full border border-gray-300 p-2 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black appearance-none"
                    value={selectedDateRange}
                    onChange={(e) => setSelectedDateRange(e.target.value)}
                  >
                    <option value="">All Time</option>
                    <option value="today">Today</option>
                    <option value="yesterday">Yesterday</option>
                    <option value="last7days">Last 7 Days</option>
                    <option value="last30days">Last 30 Days</option>
                    <option value="thismonth">This Month</option>
                    <option value="lastmonth">Last Month</option>
                    <option value="custom">Custom Range...</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                    <svg
                      className="h-5 w-5 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Knowledge Base Table */}
          <TableComponent data={filteredData} />

          {/* Empty state */}
          {filteredData.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No documents found matching your criteria</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
