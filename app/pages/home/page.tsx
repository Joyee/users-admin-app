import Link from 'next/link'

export default function HomePage() {
  return (
    <div>
      <Link href='/pages/user'>用户信息</Link>
      <br />
      <Link href='/pages/login'>登录</Link>
      <br/>
      <Link href='/pages/signup'>注册</Link>
    </div>
  )
}
