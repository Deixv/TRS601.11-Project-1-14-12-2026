import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ReportPage from "./pages/ReportPage";
import PhotosPage from "./pages/PhotosPage";
import MediaPage from "./pages/MediaPage";
import NotFoundPage from "./pages/NotFoundPage";
import { basePath } from "./lib/content";

/* GitHub Pages deployments set the base to "/repository-name/";
   local and root deployments resolve to "/". */
const routerBase = basePath.replace(/\/$/, "") || "/";

export default function App() {
  return (
    <BrowserRouter basename={routerBase}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="/photos" element={<PhotosPage />} />
          <Route path="/media" element={<MediaPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
