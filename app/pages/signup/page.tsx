'use client'

import { QueryClient, QueryClientProvider, useMutation } from '@tanstack/react-query'
import axios from 'axios'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

async function createAccount({ username, password }: { username: string; password: string }) {
  const res = await axios.post('/api/signup', { username, password })
  return res.data
}

function RegisterForm() {
  const [passwordError, setPasswordError] = useState<string>('')
  const [confirmPasswordError, setConfirmPasswordError] = useState<string>('')
  const [usernameError, setUsernameError] = useState<string>('')
  const router = useRouter()
  const mutation = useMutation({
    mutationFn: ({ username, password }: { username: string; password: string }) =>
      createAccount({ username, password }),
    onSuccess: () => {
      console.log('注册成功')
      router.push('/pages/login')
    },
    onError: (error) => {
      console.log('注册失败', error)
    },
  })

  function validateForm(username: string, password: string, confirmPassword: string): boolean {
    let isValid = true

    // 重置错误
    setUsernameError('')
    setPasswordError('')
    setConfirmPasswordError('')

    // 验证用户名
    if (!username) {
      setUsernameError('用户名不能为空')
      isValid = false
    } else if (username.length < 3 || username.length > 20) {
      setUsernameError('用户名长度必须在 3-20 个字符之间')
      isValid = false
    } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      setUsernameError('用户名只能包含字母、数字和下划线')
      isValid = false
    }

    // 验证密码
    if (!password) {
      setPasswordError('密码不能为空')
      isValid = false
    } else if (password.length < 6) {
      setPasswordError('密码长度至少为 6 个字符')
      isValid = false
    }

    // 验证确认密码
    if (!confirmPassword) {
      setConfirmPasswordError('请确认密码')
      isValid = false
    } else if (password !== confirmPassword) {
      setConfirmPasswordError('两次输入的密码不一致')
      isValid = false
    }

    return isValid
  }

  function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const username = (formData.get('username') as string)?.trim()
    const password = formData.get('password') as string
    const confirmPassword = formData.get('confirmPassword') as string

    if (!validateForm(username, password, confirmPassword)) {
      return
    }

    mutation.mutate({ username, password })
  }

  const isLoading = mutation.isPending
  const isSuccess = mutation.isSuccess
  const isError = mutation.isError
  const error = mutation.error

  // 获取错误消息
  const getErrorMessage = () => {
    if (axios.isAxiosError(error)) {
      if (error.response?.data?.message) {
        return error.response.data.message
      }
      if (error.message) {
        return error.message
      }
    }
    if (error instanceof Error) {
      return error.message
    }
    return '注册失败，请稍后重试'
  }

  if (isSuccess) {
    return (
      <div className='text-center py-8'>
        <div className='inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4'>
          <svg className='w-8 h-8 text-green-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
          </svg>
        </div>
        <h2 className='text-xl font-semibold text-gray-900 mb-2'>注册成功！</h2>
        <p className='text-gray-600'>正在跳转到登录页面...</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleRegister} className='space-y-6'>
      {isError && (
        <div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg'>
          <p className='font-medium'>注册失败</p>
          <p className='text-sm mt-1'>{getErrorMessage()}</p>
        </div>
      )}

      <div className='space-y-2'>
        <label htmlFor='username' className='block text-sm font-medium text-gray-700'>
          用户名
        </label>
        <input
          id='username'
          name='username'
          type='text'
          autoComplete='off'
          disabled={isLoading}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
            usernameError ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'
          } ${isLoading ? 'bg-gray-100 cursor-not-allowed' : ''}`}
          placeholder='请输入用户名（3-20个字符）'
        />
        {usernameError ? <p className='text-sm text-red-600'>{usernameError}</p> : null}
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
          disabled={isLoading}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
            passwordError ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'
          } ${isLoading ? 'bg-gray-100 cursor-not-allowed' : ''}`}
          placeholder='请输入密码（至少6个字符）'
        />
        {passwordError ? <p className='text-sm text-red-600'>{passwordError}</p> : null}
      </div>

      <div className='space-y-2'>
        <label htmlFor='confirmPassword' className='block text-sm font-medium text-gray-700'>
          确认密码
        </label>
        <input
          id='confirmPassword'
          name='confirmPassword'
          type='password'
          autoComplete='new-password'
          disabled={isLoading}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
            confirmPasswordError ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'
          } ${isLoading ? 'bg-gray-100 cursor-not-allowed' : ''}`}
          placeholder='请再次输入密码'
        />
        {confirmPasswordError && <p className='text-sm text-red-600'>{confirmPasswordError}</p>}
      </div>

      <button
        type='submit'
        disabled={isLoading}
        className='w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed text-white font-medium px-4 py-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
      >
        {isLoading ? (
          <span className='flex items-center justify-center'>
            <svg
              className='animate-spin -ml-1 mr-3 h-5 w-5 text-white'
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 24 24'
            >
              <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
              <path
                className='opacity-75'
                fill='currentColor'
                d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
              />
            </svg>
            注册中...
          </span>
        ) : (
          '注册'
        )}
      </button>
    </form>
  )
}

export default function Signup() {
  const [queryClient] = useState(() => new QueryClient())
  const router = useRouter()
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50 px-4'>
      <QueryClientProvider client={queryClient}>
        <div className='w-full max-w-md bg-white rounded-xl shadow-lg p-8'>
          <h1 className='text-2xl font-bold text-gray-900 mb-8 text-center'>注册</h1>
          <RegisterForm />

          <button
            type='button'
            className='w-full bg-gray-500 hover:bg-gray-600 text-white font-medium px-4 py-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 mt-4'
            onClick={() => router.push('/pages/login')}
          >
            已有账号？点击登录
          </button>
        </div>
      </QueryClientProvider>
    </div>
  )
}
