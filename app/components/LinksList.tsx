'use client'

import axios from 'axios'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'react-toastify'

async function getLinks() {
  const res = await axios.get('/api/link')
  return res.data.data
}

async function editLink(linkId: string, title: string, url: string) {
  const res = await axios.put(`/api/link/${linkId}`, { title, url })
  return res.data
}

async function deleteLink(linkId: string) {
  const res = await axios.delete(`/api/link/${linkId}`)
  return res.data
}

function EditLinkForm({ linkId, linkTitle, linkUrl }: { linkId: string; linkTitle: string; linkUrl: string }) {
  const [title, setTitle] = useState(linkTitle)
  const [url, setUrl] = useState(linkUrl)
  const queryClient = useQueryClient()
  const editMutation = useMutation({
    mutationFn: ({ linkId, title, url }: { linkId: string; title: string; url: string }) =>
      editLink(linkId, title, url),
    onSuccess: () => {
      toast.success('保存成功')
      queryClient.invalidateQueries({ queryKey: ['getLinks'] })
    },
    onError: (error: unknown) => {
      let errorMessage = '保存失败，请稍后重试'
      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || error.message || errorMessage
      } else if (error instanceof Error) {
        errorMessage = error.message
      }
      toast.error(errorMessage)
    },
  })

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    editMutation.mutate({ linkId, title: title, url: url })
  }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type='text' name='title' placeholder='标题' value={title} onChange={(e) => setTitle(e.target.value)} />
        <input type='url' name='url' placeholder='URL' value={url} onChange={(e) => setUrl(e.target.value)} />
        <button
          type='submit'
          className='bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors'
        >
          保存
        </button>
      </form>
    </>
  )
}

function DeleteLinkButton({ linkId }: { linkId: string }) {
  const queryClient = useQueryClient()
  const deleteMutation = useMutation({
    mutationFn: deleteLink,
    onSuccess: () => {
      toast.success('删除成功')
      queryClient.invalidateQueries({ queryKey: ['getLinks'] })
    },
    onError: (error: unknown) => {
      let errorMessage = '删除失败，请稍后重试'
      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || error.message || errorMessage
      } else if (error instanceof Error) {
        errorMessage = error.message
      }
      toast.error(errorMessage)
    },
  })

  return (
    <button
      onClick={() => {
        if (confirm('确定要删除这个链接吗？')) {
          deleteMutation.mutate(linkId)
        }
      }}
      disabled={deleteMutation.isPending}
      className='bg-red-500 hover:bg-red-600 disabled:bg-red-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-md transition-colors'
    >
      {deleteMutation.isPending ? '删除中...' : '删除'}
    </button>
  )
}

export default function LinksList() {
  const { data: links, isLoading } = useQuery({
    queryKey: ['getLinks'],
    queryFn: getLinks,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  })

  return (
    <div className='bg-white rounded-xl shadow-md p-6 border border-gray-100'>
      <div className='flex items-center gap-4 mb-6'>
        <div className='w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center'>
          <svg className='w-6 h-6 text-indigo-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1'
            />
          </svg>
        </div>
        <h3 className='text-lg font-semibold text-gray-900'>链接列表</h3>
      </div>

      {isLoading ? (
        <div className='text-center py-8'>
          <svg
            className='animate-spin mx-auto h-8 w-8 text-indigo-600'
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
          <p className='mt-2 text-sm text-gray-500'>加载中...</p>
        </div>
      ) : !links || links.length === 0 ? (
        <div className='text-center py-8'>
          <svg className='mx-auto h-12 w-12 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1'
            />
          </svg>
          <p className='mt-2 text-sm text-gray-500'>暂无链接</p>
        </div>
      ) : (
        <ul className='space-y-3'>
          {links.map((link: { id: string; title: string; url: string }) => (
            <li
              key={link.id}
              className='group border border-gray-200 rounded-lg p-4 hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-200'
            >
              <a href={link.url} target='_blank' rel='noopener noreferrer' className='flex items-start gap-3'>
                <div className='shrink-0 mt-0.5'>
                  <svg
                    className='w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-colors'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1'
                    />
                  </svg>
                </div>
                <div className='flex-1 min-w-0'>
                  <p className='text-sm font-medium text-gray-900 group-hover:text-indigo-600 transition-colors truncate'>
                    {link.title}
                  </p>
                  <p className='text-xs text-gray-500 truncate mt-1'>{link.url}</p>
                </div>
                <div className='shrink-0'>
                  <svg
                    className='w-4 h-4 text-gray-400 group-hover:text-indigo-600 transition-colors'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14'
                    />
                  </svg>
                </div>
              </a>
              <div className='flex items-center gap-2'>
                <EditLinkForm linkId={link.id} linkTitle={link.title} linkUrl={link.url} />
                <DeleteLinkButton linkId={link.id} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
