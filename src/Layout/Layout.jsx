import Breadcrumbs from './Breadcrumbs'
import Header from './Header'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <>
      <Header />
      <Breadcrumbs />
      <Outlet />
    </>
  )
}

export default Layout