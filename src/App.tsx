import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import './App.css'
import { Home } from './pages'
import Example from './pages/Example'
import Layout from './components/Layout'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/ex' element={<Example/>}/>
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
