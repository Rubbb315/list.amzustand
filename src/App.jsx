import { Routes, Route } from "react-router-dom";

import Glxavor from "./Glxavor";
import Favourite from "./Favourite";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Glxavor />} />
      <Route path="/Favourite" element={<Favourite />} />
    </Routes>
  )
}

export default App