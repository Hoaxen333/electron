import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Home from './components/Home'
import Config from './components/Config'


function App(): React.JSX.Element {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="config" element={<Config />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App