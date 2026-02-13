import Products from "./pages/Products/Products"
import Header from "./ui/Header/Header"
import Sidebar from "./ui/Sidebar/Sidebar"

function App() {

  return (
  <>
    <Sidebar/>
    <div className="content">
      <Header/>
      <Products/>
    </div>
  </>
  )
}

export default App
