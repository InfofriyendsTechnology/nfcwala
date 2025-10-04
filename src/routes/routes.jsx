import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/Layout'
import Home from '../components/home'

const routes = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      }
    ]
  }
])

export default routes
