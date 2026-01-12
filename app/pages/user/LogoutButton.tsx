'use client'

import { QueryClient, QueryClientProvider, useMutation } from '@tanstack/react-query'
import axios from 'axios'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

async function logout() {
  const res = await axios.post('/api/logout')
  return res.data
}

function LogoutButtonInner() {
  const router = useRouter()
  const mutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      router.push('/pages/login')
      router.refresh()
    },
    onError: (error) => {
      console.error('Logout error:', error)
    },
  })

  return (
    <button
      onClick={() => mutation.mutate()}
      className='bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors'
    >
      退出
    </button>
  )
}

export default function LogoutButton() {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={queryClient}>
      <LogoutButtonInner />
    </QueryClientProvider>
  )
}
