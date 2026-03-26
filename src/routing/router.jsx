import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import Search from "../pages/Search";
import Liked from "../pages/Liked";
import Playlist from "../pages/Playlist";
  
 export const router = createBrowserRouter([
    {
      path: "/",
      element: <App />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "search",
          element: <Search />,
        },
        {
          path: "playlist",
          element: <Playlist />,
        },
        {
            path: "liked",
            element: <Liked />,
          },
      ],
    },
  ]);