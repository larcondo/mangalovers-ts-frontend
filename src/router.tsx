import { createBrowserRouter } from "react-router-dom";

import App from "./App";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SeriesPage from "./pages/Series";
import SeriesDetails from "./pages/SeriesDetails";
import Volumes from "./pages/Volumes";
import VolumeDetails from "./pages/VolumeDetails";
import UserSeries from "./pages/UserSeries";
import UserVolumes from "./pages/UserVolumes";
import UserSummaryPage from "./pages/UserSummary";
import AddSeriePage from "./pages/AddSerie";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home />, },
      { path: "/series", element: <SeriesPage /> },
      { path: "/volumes", element: <Volumes /> },
      { path: "/series/:id", element: <SeriesDetails />, loader: ({ params }) => ({ id: params.id }) },
      { path: "/volume/:id", element: <VolumeDetails />, loader: ({ params }) => ({ id: params.id }) },
      {
        path: "/user",
        children: [
          { path: "/user/series", element: <UserSeries /> },
          { path: "/user/volumes", element: <UserVolumes /> },
          { path: "/user/summary", element: <UserSummaryPage /> },
        ]
      },
      { path: "/addserie", element: <AddSeriePage /> },
    ]
  },
  {
    path: "/login",
    element: <Login />,
  }
]);

export default router;