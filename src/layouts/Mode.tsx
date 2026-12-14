import { Outlet } from "react-router"

export function Mode() {
  return (
    <>
      <h1>ようこそ日本教育財団へ</h1>
      <Outlet />
      <footer>© 日本教育財団</footer>
    </>
  )
}
