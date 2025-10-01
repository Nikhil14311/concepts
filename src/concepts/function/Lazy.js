import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";

// Only the code for the current route is loaded.
// Faster initial load, smaller main bundle.

const Home = lazy(() => import("./Home"));
const About = lazy(() => import("./About"));

function Lazy() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

// Dynamic imports

const componentMap = {
  dashboard: () => import("./Dashboard"),
  profile: () => import("./Profile"),
};

function DynamicLoader({ type }) {
  const Component = React.lazy(componentMap[type]);
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Component />
    </Suspense>
  );
}
