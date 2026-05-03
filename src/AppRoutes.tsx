import { Route } from "react-router-dom";
import About from "./pages/about/about";
import Home from "./pages/home/home";
import Movies from "./pages/movie/movie";

const AppRoutes = () => {
  return (
    <Route>
      <Route path="/" element={<Home />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/about" element={<About />} />
    </Route>
  );
};

export default AppRoutes;
