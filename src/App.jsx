
import RoutersApp from './RouterApps'
import Header from './components/Header'
import AddVungDat from './AddVungDat'
import { db } from './data/connect'
import Footer from './components/Footer'

function App() {
  return (
    <>
      {/* <AddVungDat/> */}
      <Header/>
      <RoutersApp dulieu={db} />
      <Footer/>
    </>
  )
}

export default App
