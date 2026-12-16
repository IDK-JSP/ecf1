import "./App.css";
import Login from "./pages/Login.tsx";
import { Route, Routes } from "react-router";
import { ProtectedRoute } from "./components/ProtectedRoute.tsx";
import Stock from "./pages/Stock.tsx";
import { StockProvider } from "./contexts/StockContext.tsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/stock"
          element={
            <ProtectedRoute>
              <StockProvider>
                <Stock />
              </StockProvider>
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
