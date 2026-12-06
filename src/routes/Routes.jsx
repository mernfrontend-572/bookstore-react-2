import { createBrowserRouter } from "react-router";
import HomePage from "../Page/HomePage";
import AboutPage from "../Page/AboutPage";
import HookPage from "../Page/HookPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "about",
    element: <AboutPage />,
  },
  {
    path: "hook",
    element: <HookPage />,
  },
]);

export default router;
