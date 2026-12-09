import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import "react-toastify/dist/ReactToastify.css";
import axios from 'axios'
import store from './reduxStore/store.js'
axios.defaults.baseURL = "https://urlshortenerbe-v3a4.onrender.com/api";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App/>
    </Provider>
  </StrictMode>,
)
