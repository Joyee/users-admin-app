import { getUserFromCookies } from '@/app/utils/server'
import { cookies } from 'next/headers'
import Link from 'next/link'
import LogoutButton from '@/app/components/LogoutButton'
import LinksList from '@/app/components/LinksList'
import SubmitLinkForm from '@/app/components/SubmitLinkForm'
import QueryProvider from '@/app/components/QueryProvider'

export default async function HomePage() {
  const cookieStore = await cookies()
  const user = await getUserFromCookies(cookieStore)

  return (
    <div className='min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50'>
      {/* 导航栏 */}
      <nav className='bg-white shadow-sm border-b border-gray-200'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-16'>
            <div className='flex items-center'>
              <h1 className='text-xl font-bold text-gray-900'>用户管理系统</h1>
            </div>
            <div className='flex items-center gap-4'>
              {user ? (
                <>
                  <span className='text-gray-700 font-medium'>欢迎, {user.name}</span>
                  <LogoutButton />
                </>
              ) : (
                <Link
                  href='/pages/login'
                  className='bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors duration-200'
                >
                  登录
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* 主要内容区域 */}
      <main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        {user ? (
          <div className='space-y-8'>
            {/* 欢迎卡片 */}
            <div className='bg-white rounded-xl shadow-lg p-8 border border-gray-100'>
              <h2 className='text-3xl font-bold text-gray-900 mb-2'>欢迎回来！</h2>
              <p className='text-gray-600 text-lg'>你好，{user.name}，很高兴再次见到你。</p>
            </div>

            {/* 功能卡片网格 */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {/* 用户信息卡片 */}
              <Link
                href='/pages/user'
                className='bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-6 border border-gray-100 group'
              >
                <div className='flex items-center gap-4 mb-4'>
                  <div className='w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors'>
                    <svg className='w-6 h-6 text-blue-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
                      />
                    </svg>
                  </div>
                  <h3 className='text-lg font-semibold text-gray-900'>用户信息</h3>
                </div>
                <p className='text-gray-600 text-sm'>查看和管理您的个人信息</p>
              </Link>

              {/* 设置卡片 */}
              <div className='bg-white rounded-xl shadow-md p-6 border border-gray-100 opacity-50 cursor-not-allowed'>
                <div className='flex items-center gap-4 mb-4'>
                  <div className='w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center'>
                    <svg className='w-6 h-6 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
                      />
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                      />
                    </svg>
                  </div>
                  <h3 className='text-lg font-semibold text-gray-500'>设置</h3>
                </div>
                <p className='text-gray-500 text-sm'>即将推出</p>
              </div>

              {/* 帮助卡片 */}
              <div className='bg-white rounded-xl shadow-md p-6 border border-gray-100 opacity-50 cursor-not-allowed'>
                <div className='flex items-center gap-4 mb-4'>
                  <div className='w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center'>
                    <svg className='w-6 h-6 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                      />
                    </svg>
                  </div>
                  <h3 className='text-lg font-semibold text-gray-500'>帮助</h3>
                </div>
                <p className='text-gray-500 text-sm'>即将推出</p>
              </div>
            </div>
            <QueryProvider>
              <SubmitLinkForm />
              <LinksList />
            </QueryProvider>
          </div>
        ) : (
          <div className='bg-white rounded-xl shadow-lg p-12 text-center border border-gray-100'>
            <h2 className='text-2xl font-bold text-gray-900 mb-4'>欢迎使用用户管理系统</h2>
            <p className='text-gray-600 mb-8'>请先登录以访问您的账户</p>
            <Link
              href='/pages/login'
              className='inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200'
            >
              立即登录
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}
