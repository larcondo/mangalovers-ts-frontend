import { createBrowserRouter } from "react-router-dom";

import App from "@/App";
import HomePage from "@pages/HomePage";
import LoginPage from "@pages/LoginPage";
import SeriesPage from "@pages/SeriesPage";
import SeriesDetailsPage from "@pages/SeriesDetailsPage";
import VolumesPage from "@pages/VolumesPage";
import VolumeDetailsPage from "@pages/VolumeDetailsPage";
import UserSeriesPage from "@pages/UserSeriesPage";
import UserVolumesPage from "@pages/UserVolumesPage";
import UserSummaryPage from "@pages/UserSummaryPage";
import AddSeriePage from "@pages/AddSeriePage";
import AddVolumePage from "@pages/AddVolumePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/series", element: <SeriesPage /> },
      { path: "/volumes", element: <VolumesPage /> },
      {
        path: "/series/:id",
        element: <SeriesDetailsPage />,
        loader: ({ params }) => ({ id: params.id }),
      },
      {
        path: "/volume/:id",
        element: <VolumeDetailsPage />,
        loader: ({ params }) => ({ id: params.id }),
      },
      {
        path: "/user",
        children: [
          { path: "/user/series", element: <UserSeriesPage /> },
          { path: "/user/volumes", element: <UserVolumesPage /> },
          { path: "/user/summary", element: <UserSummaryPage /> },
        ],
      },
      { path: "/addserie", element: <AddSeriePage /> },
      { path: "/addvolume", element: <AddVolumePage /> },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
]);

export default router;
