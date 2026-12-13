import { Navigate, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Layout from './Layout/Layout'
import Lost from './Components/Lost'

function App() {

  const navigate = useNavigate();
  let a = 1, b = 2, c = 3;

  if (a === b) {
    navigate('/contact', {
      replace: true
    })
  } else if (a === c) {
    navigate(-1);
  } else if (b === c) {
    navigate({
      hash: '#abc',
      pathname: '/contact',
      search: '?search=product'
    }, {
      state: 'someState'
    })
  }

  if ((a === b) || (a === c)) {
    return (
      <Navigate to='/about' relative='path' replace={true} state={{ num: 10 }} />
    )
  }

  return (
    <>

      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='*' element={<Lost />} />
        </Route>
      </Routes>

      <div style={{ display: 'flex', gap: '10px', margin: '0 auto' }}>
        {/* <Link to='/'>Home</Link> */}

        <NavLink
          to='/'
          style={({ isActive }) => {
            if (isActive) {
              return { color: 'red' };
            } else {
              return { color: 'white' };
            }
          }}
        >
          Home
        </NavLink>

        <NavLink
          to='/about'
          style={({ isActive }) => {
            if (isActive) {
              return { color: 'red' };
            } else {
              return { color: 'white' };
            }
          }}
        >
          About
        </NavLink>

        <NavLink
          to='/contact'
          style={({ isActive }) => {
            if (isActive) {
              return { color: 'red' };
            } else {
              return { color: 'white' };
            }
          }}
        >
          Contact
        </NavLink>
      </div>
    </>
  )
}

export default App
