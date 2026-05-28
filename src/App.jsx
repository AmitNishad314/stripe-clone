import React from 'react'
import Navbar from './components/Navbar'
import Main from './components/Main'

const App = () => {
  return (
      <div className='min-h-screen bg-gradient-to-br from-blue-200 to-purple-200'>
        <div className='backdrop-blur-lg bg-white/20 border border-white/30 rounded-2xl p-10'>
        <Navbar/>
        <Main/>
        </div>
      </div>
      

  )
}

export default App
