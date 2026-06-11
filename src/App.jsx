import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import {Home} from "./pages/Home";
import {Contact} from "./pages/Contact";
import {Movies} from "./pages/Movies";
import {About} from "./pages/About";

const App = () => {
  //  const router = createBrowserRouter([
  //   {
  //     path:"/",
  //     element:<Home/>
  //   },
  //   {
  //     path:"/about",
  //     element:<About/>
  //   },
  //   {
  //     path:"/contact",
  //     element:<Contact/>
  //   },
  //   {
  //     path:"/movies",
  //     element:<Movies/>
  //   }
  //  ]);

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path = "/" element = {<Home/>}/>
        <Route path = "/about" element = {<About/>}/>
        <Route path = "/movies" element = {<Movies/>}/>
        <Route path = "/contact" element = {<Contact/>}/>
      </Route>
    )
  )
   return <RouterProvider router={router}/>
}
export default App;