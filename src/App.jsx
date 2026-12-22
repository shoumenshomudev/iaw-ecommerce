import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from "./components/layouts/RootLayout";
import Home from "./components/pages/Home"
import AboutUs from "./components/pages/AboutUs"
import Blog from "./components/pages/Blog"
import Contact from "./components/pages/Contact"

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      Component: RootLayout,
      children: [
        { index: true, Component: Home },
        { path: "/about-us", Component: AboutUs },
        { path: "/blog", Component: Blog },
        { path: "/contact", Component: Contact },
        
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default App;
