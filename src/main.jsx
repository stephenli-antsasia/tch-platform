import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import App from './App'
import './App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#1a3c6e',
            borderRadius: 6,
            colorSuccess: '#52c41a',
            colorWarning: '#faad14',
            colorError: '#ff4d4f',
            fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
          },
          components: {
            Layout: { headerBg: '#001529', siderBg: '#001529' },
            Menu: { darkItemBg: '#001529', darkSubMenuItemBg: '#000c17' },
          }
        }}
      >
        <App />
      </ConfigProvider>
    </BrowserRouter>
  </React.StrictMode>
)
