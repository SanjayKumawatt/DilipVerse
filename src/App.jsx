import React from 'react'
import { createBrowserRouter, BrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import Home from './Pages/Home'
import ErrorPage from './Components/ErrorPage'
import About from './Pages/About'
import Technologies from './Pages/Technologies'
import ContactPage from './Pages/ContactPage'
// import ProductDev from './Pages/ProductDev'
import ProductDevelopmentPage from './Pages/ProductDev'
import ServiceNowPage from './Pages/ServiceNowPage'
import CloudComputingPage from './Pages/CloudComputingPage'
import MicrosoftConsultingPage from './Pages/MicrosoftConsultingPage'
import ConsultingPage from './Pages/ConsultingPage'
import BIMPage from './Pages/BIMPage'
import SaaSPage from './Pages/SaaSPage'
import PaaSPage from './Pages/PaasPage'
import IoTPage from './Pages/IoTPage'
import AIPage from './Pages/AIPage'
// import { Home } from 'lucide-react'

const App = () => {
  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/about",
          element:<About/>
        },
        {
          path:"/technologies",
          element:<Technologies/>
        },
        {
          path:"/contact",
          element:<ContactPage/>
        },
        {
          path:"/services/product-development",
          element:<ProductDevelopmentPage/>
        },
        {
          path:"/services/servicenow-services",
          element:<ServiceNowPage/>
        },
        {
          path:"/services/cloud-computing",
          element:<CloudComputingPage/>
        },
        {
          path:"/services/microsoft-consulting",
          element:<MicrosoftConsultingPage/>
        },
        {
          path:"/services/consulting",
          element:<ConsultingPage/>
        },
        {
          path:"/services/building-information-modeling",
          element:<BIMPage/>
        },
        {
          path:"/services/software-as-a-service",
          element:<SaaSPage/>
        },
        {
          path:"/services/platform-as-a-service",
          element:<PaaSPage/>
        },
        {
          path:"/services/internet-of-things",
          element:<IoTPage/>
        },
        {
          path:"/services/artificial-intelligence",
          element:<AIPage/>
        },
      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App