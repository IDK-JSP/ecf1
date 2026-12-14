import "./App.css";
import Login from "./pages/Login.tsx";
import { Route, Routes } from "react-router";
import { ProtectedRoute } from "./components/ProtectedRoute.tsx";
import Stock from "./pages/Stock.tsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/stock"
          element={
            <ProtectedRoute>
              <Stock />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
