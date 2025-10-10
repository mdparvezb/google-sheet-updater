import { useState } from "react";
import "./App.css";
import Row from "./components/Row";
import { Route, Routes } from "react-router-dom";
import Furniture from "./components/Furniture";
import Ajs from "./components/Ajs";
import Expenditure from "./components/Expenditure";
import Home from "./components/Home";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";

function App() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="w-full">
      <Loader loading={loading} setLoading={setLoading} />
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<Home loading={loading} setLoading={setLoading} />}
        />
        <Route
          path="/row"
          element={<Row loading={loading} setLoading={setLoading} />}
        />
        <Route
          path="/furniture"
          element={<Furniture loading={loading} setLoading={setLoading} />}
        />
        <Route
          path="/ajs"
          element={<Ajs loading={loading} setLoading={setLoading} />}
        />
        <Route
          path="/expenditure"
          element={<Expenditure loading={loading} setLoading={setLoading} />}
        />
      </Routes>
    </div>
  );
}

export default App;
