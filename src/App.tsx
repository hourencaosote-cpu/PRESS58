import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import RootLayout from './components/RootLayout'
import Home from './routes/Home'
import Menu from './routes/Menu'
import MenuDetail from './routes/MenuDetail'
import ThePress from './routes/ThePress'
import About from './routes/About'
import Visit from './routes/Visit'
import Order from './routes/Order'
import NotFound from './routes/NotFound'

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/menu', element: <Menu /> },
      { path: '/menu/:slug', element: <MenuDetail /> },
      { path: '/the-press', element: <ThePress /> },
      { path: '/about', element: <About /> },
      { path: '/visit', element: <Visit /> },
      { path: '/order', element: <Order /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
