import Header from "../ui/Header";
import Footer from "../ui/Footer";
import { Outlet } from "react-router-dom";
function AppLayout(){
  return(
    <div>
      <Header/>
      <Outlet/>
      <Footer/>
    </div>
  )
}
export default AppLayout