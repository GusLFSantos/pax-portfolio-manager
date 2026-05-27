import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import store from './store'
import App from './App'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.scss'

ReactDOM.createRoot(document.getElementById('app')).render(
  <Provider store={store}>
    <App />
  </Provider>
)
