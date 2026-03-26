import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import { router } from './routing/router.jsx'
import UserContext from './context/userContext.jsx'
import { ToastContainer } from 'react-toastify'
import "react-toastify/ReactToastify.css"
import { Provider } from 'react-redux'
import { store } from './redux/store.js'

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
    <UserContext>
    <ToastContainer />
    <RouterProvider router={router} />
    </UserContext>
    </Provider>
)
