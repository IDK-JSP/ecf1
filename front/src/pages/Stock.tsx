import { useNavigate } from "react-router";
import { Button, Card, CardContent, Typography } from "@mui/material";
import { Logout } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { getData } from "../api/getData.tsx";

type StockItem = { id: number; name: string; quantity: number };

function Stock() {
  const navigate = useNavigate();
  const [stocks, setStocks] = useState<StockItem[]>([]);

  useEffect(() => {
    getData("/stock", false).then((res) => {
      if (res.success) setStocks(res.data);
    });
  }, []);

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

      {stocks.map((s) => (
        <Card key={s.id} sx={{ m: 2, maxWidth: 300 }}>
          <CardContent>
            <Typography variant="h6">{s.name}</Typography>
            <Typography>Quantité : {s.quantity}</Typography>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
export default Stock;
