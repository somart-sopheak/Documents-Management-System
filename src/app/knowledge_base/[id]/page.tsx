'use client';

import Header from '@/components/Header';
import NavBar from '@/components/navbar/admin/AdminNavBar';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import './page.css';

// Define the KnowledgeBaseItem type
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

// Sample fetch function (replace with actual API call in production)
async function fetchKnowledgeBaseItem(id: string): Promise<KnowledgeBaseItem | null> {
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
  ];
  return allKnowledgeBaseData.find((item) => item.id === id) || null;
}

interface KnowledgeBaseDetailPageProps {
  params: { id: string };
}

const KnowledgeBaseDetailPage: React.FC<KnowledgeBaseDetailPageProps> = ({ params }) => {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();
  const [item, setItem] = useState<KnowledgeBaseItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchKnowledgeBaseItem(params.id).then((data) => {
      setItem(data);
      setLoading(false);
    });
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-700">Loading...</h1>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-700">Item Not Found</h1>
          <p className="text-gray-500 mt-2">
            The knowledge base item you are looking for does not exist.
          </p>
          <Link
            href="/knowledge_base"
            className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-medium"
          >
            Back to Knowledge Base
          </Link>
        </div>
      </div>
    );
  }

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
      <div className="flex flex-row">
        <div className="flex flex-col basis-1/4 bg-white py-4 shadow-xl">
          <div className="flex flex-row items-start px-4">
            <Link
              href="/knowledge_base"
              className="flex items-center text-blue-600 hover:text-blue-800 font-medium"
              aria-label="Back to Knowledge Base"
            >
              <svg
                className="w-5 h-5 mr-1 mt-[6px]"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <div className="flex flex-col">
              <h2 className="font-semibold text-2xl text-black">Content</h2>
              <h4 className="text-black font-light">Navigate through the documentation</h4>
            </div>
          </div>
          <div className="h-0.5 w-full bg-[#E1DFDF] my-4"></div>
          <div className="flex flex-col px-4">
            <Link
              href="#intro"
              className="text-[#062D74] hover:text-blue-600 pl-4 py-2 bg-[#BED1F4] rounded-md"
            >
              1. Introduction
            </Link>
            <Link href="#installation" className="text-[#062D74] hover:text-blue-600 pl-4 py-2">
              2. Installation
            </Link>
            <Link
              href="#important-constants"
              className="text-[#062D74] hover:text-blue-600 pl-4 py-2"
            >
              3. Important Constants
            </Link>
            <Link
              href="#core-functionalities"
              className="text-[#062D74] hover:text-blue-600 pl-4 py-2"
            >
              4. Core Functionalities
            </Link>
            <Link href="#null-safe" className="text-[#062D74] hover:text-blue-600 pl-10 py-2">
              4.1 Null Safe Expression
            </Link>
            <Link
              href="#subquery-generator"
              className="text-[#062D74] hover:text-blue-600 pl-10 py-2"
            >
              4.2 Subquery Generator
            </Link>
            <Link
              href="#date-time-utilities"
              className="text-[#062D74] hover:text-blue-600 pl-10 py-2"
            >
              4.3 Data and Time Utilities
            </Link>
          </div>
        </div>

        <div className="flex flex-col w-full items-center py-8 px-14">
          <h1 className="text-black text-3xl font-semibold">{item.name}</h1>

          <section className="bg-white shadow-lg mt-6 rounded-3xl w-full" id="intro">
            <div className="bg-white shadow-lg mt-6 rounded-3xl w-full">
              <div className="p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">1. Introduction</h2>
                <p className="text-gray-700 leading-relaxed">
                  DBX is a Laravel database utility class that simplifies writing cross-database
                  compatible SQL.
                </p>
                <h3 className="text-lg font-semibold text-gray-800 mt-4 mb-2">Support Database:</h3>
                <ul className="list-disc pl-5 text-gray-700 leading-relaxed">
                  <li>MySQL</li>
                  <li>PostgreSQL</li>
                  <li>SQL Server</li>
                  <li>Oracle</li>
                </ul>
                <h3 className="text-lg font-semibold text-gray-800 mt-4 mb-2">Main Goals:</h3>
                <ul className="list-disc pl-5 text-gray-700 leading-relaxed">
                  <li>Reduce manual SQL differences across database systems</li>
                  <li>Simplify common tasks (date formats, NULL handling, subqueries)</li>
                  <li>Make developer code cleaner, faster, and safer</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-white shadow-lg mt-6 rounded-3xl w-full" id="installation">
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">2. Installation</h2>
              <p className="text-gray-700 leading-relaxed">Install via Composer:</p>
              <pre className="bg-gray-100 p-4 rounded-md mt-2 mb-4 text-sm text-gray-800">
                composer require vsd/dbx
              </pre>
              <p className="text-gray-700 leading-relaxed">Namespace in your PHP code:</p>
              <pre className="bg-gray-100 p-4 rounded-md mt-2 mb-4 text-sm text-gray-800">
                use App\Models\DBX;
              </pre>
              <p className="text-gray-700 leading-relaxed">
                No additional setup required after installation.
              </p>
            </div>
          </section>

          <div className="bg-white shadow-lg mt-6 rounded-3xl w-full">
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">3. Important Constants</h2>
              <table
                className="min-w-full border overflow-hidden rounded-xl"
                style={{ outline: '1px solid #B5ABAB' }}
              >
                <thead>
                  <tr>
                    <th className="text-left text-gray-600 px-4 py-2 font-semibold rounded-tl-[18px] bg-gray-100">
                      Property
                    </th>
                    <th className="text-left text-gray-600 px-4 py-2 font-semibold bg-gray-100">
                      Default
                    </th>
                    <th className="text-left text-gray-600 px-4 py-2 font-semibold rounded-tr-[18px] bg-gray-100">
                      Purpose
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-gray-700">
                    <td className="text-blue-500 font-medium px-4 py-2">DBX::$created_at</td>
                    <td className="text-gray-700 px-4 py-2">create_date</td>
                    <td className="text-gray-700 px-4 py-2">
                      Field name used for created timestamps
                    </td>
                  </tr>
                  <tr className="border-t border-gray-200">
                    <td className="text-blue-500 font-medium px-4 py-2">DBX::$updated_at</td>
                    <td className="text-gray-700 px-4 py-2">update_date</td>
                    <td className="text-gray-700 px-4 py-2">
                      Field name used for updated timestamps
                    </td>
                  </tr>
                  <tr className="border-t border-gray-200">
                    <td className="text-blue-500 font-medium px-4 py-2">DBX::$branch_table</td>
                    <td className="text-gray-700 px-4 py-2">um_branches</td>
                    <td className="text-gray-700 px-4 py-2">Branch table reference</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white shadow-lg mt-6 rounded-3xl w-full">
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800">4. Core Functionalities</h2>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                4.1 Null Safe Expression:DBX:ifNull()
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Create a NULL-safe SQL Expression to replace NULL with a default
              </p>
              <h3 className="text-lg font-semibold text-gray-800 mt-2 mb-2">Syntax:</h3>
              <pre className="bg-gray-100 p-4 rounded-md mt-1 mb-4 text-sm text-gray-800">
                DBX::ifNull (String $col_name, String $alt_value, ?String $alias-null)
              </pre>
              <h3 className="text-lg font-semibold text-gray-800 mt-2 mb-2">
                Prefix Rules for $alt_value:
              </h3>
              <table
                className="min-w-full border overflow-hidden rounded-xl"
                style={{ outline: '1px solid #B5ABAB' }}
              >
                <thead>
                  <tr>
                    <th className="text-left text-gray-600 px-4 py-2 font-semibold rounded-tl-[18px] bg-gray-100">
                      Prefix
                    </th>
                    <th className="text-left text-gray-600 px-4 py-2 font-semibold bg-gray-100">
                      Behavior
                    </th>
                    <th className="text-left text-gray-600 px-4 py-2 font-semibold rounded-tr-[18px] bg-gray-100">
                      Example
                    </th>
                    <th className="text-left text-gray-600 px-4 py-2 font-semibold rounded-tr-[18px] bg-gray-100">
                      Result SQL
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-gray-700">
                    <td className="text-gray-700 font-medium px-4 py-2">value:</td>
                    <td className="text-gray-700 px-4 py-2">
                      Detect number or String automatically
                    </td>
                    <td className="text-gray-700 px-4 py-2">value:100</td>
                    <td className="text-gray-700 px-4 py-2">COALESCE(price, 100)</td>
                  </tr>
                  <tr className="border-t border-gray-200">
                    <td className="text-gray-700 font-medium px-4 py-2">
                      lit <b>or</b> literal:
                    </td>
                    <td className="text-gray-700 px-4 py-2">Always treat as a literal string</td>
                    <td className="text-gray-700 px-4 py-2">lit:hello</td>
                    <td className="text-gray-700 px-4 py-2">COALESCE(name, &apos;hello&apos;)</td>
                  </tr>
                  <tr className="border-t border-gray-200">
                    <td className="text-gray-700 font-medium px-4 py-2">db:</td>
                    <td className="text-gray-700 px-4 py-2">Treat as a raw SQL expression</td>
                    <td className="text-gray-700 px-4 py-2">db:price+10</td>
                    <td className="text-gray-700 px-4 py-2">COALESCE(price, price + 10)</td>
                  </tr>
                </tbody>
              </table>
              <h3 className="text-lg font-semibold text-gray-800 mt-4 mb-2">Example</h3>
              <ul className="list-disc pl-5 text-gray-700 leading-relaxed">
                <li>DBX::ifNULL (‘cod_fee’, ‘value:0’);</li>
                <li>DBX::ifNULL (‘description ‘lit:No description’);</li>
                <li>DBX::ifNULL (‘total_amount, ‘db:price + tax’);</li>
              </ul>
              <div className="h-0.5 bg-[#A2A2A2] my-5"></div>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                4.2 Subquery Generator:DBX::getSubquerySQL()
              </h2>
              <p>Generates a subquery SQL String to fetch a scalar value</p>
              <h3 className="text-lg font-semibold text-gray-800 mt-2 mb-2">Syntax:</h3>
              <pre className="bg-gray-100 p-4 rounded-md mt-1 mb-4 text-sm text-gray-800">
                DBX::getSubquerySQL (string $table_name, string $column_name, array $wheres = [])
              </pre>
              <h3 className="text-lg font-semibold text-gray-800 mt-2 mb-2">
                Where conditions supported:
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBaseDetailPage;
