'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { useRef } from 'react'
import { Bounce, toast, ToastContainer } from 'react-toastify'

export default function SubmitLink() {
  const queryClient = useQueryClient()
  const formRef = useRef<HTMLFormElement>(null)
  
  async function submitLink({ url, title }: { url: string; title: string }) {
    const res = await axios.post('/api/link', { url, title })
    return res.data
  }

  const submitMutation = useMutation({
    mutationFn: submitLink,
    onSuccess: () => {
      toast.success('提交成功', {
        position: 'top-center',
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: false,
      })
      // 清空表单
      formRef.current?.reset()
      // 使查询失效并重新获取数据
      queryClient.invalidateQueries({ queryKey: ['getLinks'] })
    },
    onError: (error: unknown) => {
      let errorMessage = '提交失败，请稍后重试'
      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || error.message || errorMessage
      } else if (error instanceof Error) {
        errorMessage = error.message
      }
      toast.error(errorMessage)
    },
  })

  function onSubmitLink(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const url = formData.get('url') as string
    const title = formData.get('title') as string

    submitMutation.mutate({ url, title })
  }

  return (
    <div className='bg-white rounded-xl shadow-md p-6 border border-gray-100'>
      <ToastContainer
        position='top-center'
        autoClose={5000}
        hideProgressBar
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss={false}
        draggable={false}
        pauseOnHover={false}
        theme='light'
        transition={Bounce}
      />
      <div className='flex items-center gap-4 mb-6'>
        <div className='w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center'>
          <svg className='w-6 h-6 text-purple-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1'
            />
          </svg>
        </div>
        <h3 className='text-lg font-semibold text-gray-900'>提交链接</h3>
      </div>

      <form ref={formRef} onSubmit={onSubmitLink} className='space-y-4'>
        <div className='space-y-2'>
          <label htmlFor='url' className='block text-sm font-medium text-gray-700'>
            URL
          </label>
          <input
            type='url'
            id='url'
            name='url'
            required
            placeholder='https://example.com'
            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all'
          />
        </div>

        <div className='space-y-2'>
          <label htmlFor='title' className='block text-sm font-medium text-gray-700'>
            标题
          </label>
          <input
            type='text'
            id='title'
            name='title'
            required
            placeholder='输入链接标题'
            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all'
          />
        </div>

        <button
          type='submit'
          disabled={submitMutation.isPending}
          className='w-full bg-purple-500 hover:bg-purple-600 disabled:bg-purple-300 disabled:cursor-not-allowed text-white font-medium px-4 py-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2'
        >
          {submitMutation.isPending ? (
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
              提交中...
            </span>
          ) : (
            '提交'
          )}
        </button>
      </form>
    </div>
  )
}
