import { useState } from "react";
import "./App.css";
import Row from "./components/Row";
import { Route, Routes } from "react-router-dom";
import Furniture from "./components/Furniture";
import Ajs from "./components/Ajs";
import Expenditure from "./components/Expenditure";
import Home from "./components/Home";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/row" element={<Row />} />
        <Route path="/furniture" element={<Furniture />} />
        <Route path="/ajs" element={<Ajs />} />
        <Route path="/expenditure" element={<Expenditure />} />
      </Routes>
    </>
  );
}

export default App;
