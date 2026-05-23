import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { SiteLayout } from "./layouts/SiteLayout";
import { HomePage } from "./pages/HomePage";
import { PostPage } from "./pages/PostPage";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "blog/:slug",
        element: <PostPage />,
      },
    ],
  },
  {
    path: "*",
    element: (
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">404 - Not Found</h1>
        <p>The page you are looking for does not exist.</p>
      </div>
    ),
  },
]);

createRoot(document.getElementById("root")).render(<RouterProvider router={router} />);
