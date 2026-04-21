import React from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";

const newClient = new QueryClient();

function App() {
  return (
    <div
      style={{
        padding: "0px",
        background: "pink",
        width: "97vw",
        height: "97vh",
      }}
    >
      <QueryClientProvider client={newClient}>
        <BrowserRouter>
          <div
            style={{
              background: "lightblue",
              display: "flex",
              justifyContent: "space-evenly",
              padding: "2rem 0",
            }}
          >
            <div>
              <NavLink to="/">Home</NavLink>
            </div>
            <div>
              <NavLink to="/about">About</NavLink>
            </div>
            <div>
              <NavLink to="/services">Services</NavLink>
            </div>
          </div>
          <div style={{ padding: "2rem" }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
            </Routes>
          </div>
        </BrowserRouter>
      </QueryClientProvider>
    </div>
  );
}

export default App;
