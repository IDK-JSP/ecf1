// pages/Stock.tsx
import { useNavigate } from "react-router";
import { Button } from "@mui/material";
import { Logout } from "@mui/icons-material";
import StockCard from "../components/StockCard.tsx";
import StockForm from "../components/StockForm.tsx";
import { useStock } from "../contexts/StockContext.tsx";

function Stock() {
  const navigate = useNavigate();
  const { stocks } = useStock();

  return (
    <>
      <Button
        color="error"
        onClick={() => {
          localStorage.setItem("isLogged", JSON.stringify(false));
          localStorage.removeItem("user");
          navigate("/login");
        }}
      >
        Deconnexion <Logout />
      </Button>
      <StockForm />
      <div className="flex flex-col items-center justify-center min-h-screen w-full gap-4">
        {stocks.map((s) => (
          <StockCard key={s.id} stock={s} />
        ))}
      </div>
    </>
  );
}

export default Stock;
