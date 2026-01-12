'use client'

import { QueryClient, QueryClientProvider, useMutation } from '@tanstack/react-query'
import axios from 'axios'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

async function login({ username, password }: { username: string; password: string }) {
  const res = await axios.post('/api/login', { username, password })
  return res.data
}

function LoginForm() {
  const router = useRouter()
  const mutation = useMutation({
    mutationFn: ({ username, password }: { username: string; password: string }) => login({ username, password }),
    onSuccess: (data) => {
      localStorage.setItem('token', data.token)
      router.push('/pages/home')
    },
    onError: (error) => {
      alert(error.message)
    },
  })
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const username = formData.get('username') as string
    const password = formData.get('password') as string

    mutation.mutate({ username, password })
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-6'>
      <div className='space-y-2'>
        <label htmlFor='username' className='block text-sm font-medium text-gray-700'>
          用户名
        </label>
        <input
          id='username'
          name='username'
          type='text'
          autoComplete='off'
          className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
          placeholder='请输入用户名'
        />
      </div>
      <div className='space-y-2'>
        <label htmlFor='password' className='block text-sm font-medium text-gray-700'>
          密码
        </label>
        <input
          id='password'
          name='password'
          type='password'
          autoComplete='new-password'
          className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
          placeholder='请输入密码'
        />
      </div>
      <button
        type='submit'
        className='w-full bg-blue-500 hover:bg-blue-600 text-white font-medium px-4 py-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
      >
        登录
      </button>
    </form>
  )
}

export default function Login() {
  const [queryClient] = useState(() => new QueryClient())
  const router = useRouter()
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50 px-4'>
      <QueryClientProvider client={queryClient}>
        <div className='w-full max-w-md bg-white rounded-xl shadow-lg p-8'>
          <h1 className='text-2xl font-bold text-gray-900 mb-8 text-center'>登录</h1>
          <LoginForm />

          <button
            type='button'
            className='w-full bg-gray-500 hover:bg-gray-600 text-white font-medium px-4 py-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 mt-4'
            onClick={() => router.push('/pages/signup')}
          >
            没有账号？点击注册
          </button>
        </div>
      </QueryClientProvider>
    </div>
  )
}
