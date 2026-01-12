import { getUserFromCookies } from '@/utils/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import LogoutButton from './LogoutButton'

export default async function UserPage() {
  const cookieStore = await cookies()
  const user = await getUserFromCookies(cookieStore)

  if (!user) {
    redirect('/pages/login')
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50 px-4'>
      <div className='w-full max-w-md bg-white rounded-xl shadow-lg p-8'>
        <h1 className='text-2xl font-bold text-gray-900 mb-4'>用户信息</h1>
        <div className='space-y-2 mb-6'>
          <p className='text-gray-700'>
            <span className='font-medium'>用户名：</span>
            {user.name}
          </p>
        </div>
        <div className='flex gap-4'>
          <LogoutButton />
          <Link 
            href='/pages/home' 
            className='inline-block bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-center transition-colors'
          >
            首页
          </Link>
        </div>
      </div>
    </div>
  )
}
