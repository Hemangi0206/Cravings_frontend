import { BrowserRouter, Routes, Route } from "react-router-dom";
import Hero from "./components/Home/Hero";
import Header from "./components/Header";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Hero />
            </>
          }
        />
        <Route path="/hero" element={<Hero />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
