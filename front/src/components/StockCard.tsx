// components/StockCard.tsx
import {
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { patchData } from "../api/patchData.tsx";
import { deleteData } from "../api/deleteData.tsx";
import { useStock } from "../contexts/StockContext.tsx";

export type StockItem = { id: number; name: string; quantity: number };

function StockCard({ stock }: { stock: StockItem }) {
  const [quantity, setQuantity] = useState(stock.quantity);
  const { getStock } = useStock();
  useEffect(() => {
    const timer = setTimeout(() => {
      patchData(`/stock/${stock.id}`, { quantity });
      getStock();
    }, 600);
    return () => clearTimeout(timer);
  }, [quantity, stock.id]);

  const handleDelete = async () => {
    await deleteData(`/stock/${stock.id}`);
    getStock();
  };

  return (
    <Card sx={{ m: 2, maxWidth: 300 }}>
      <CardContent>
        <Typography variant="h6">{stock.name}</Typography>
        <div>
          <Button onClick={() => setQuantity((q) => Math.max(0, q - 5))}>
            -5
          </Button>
          <TextField
            type="number"
            size="small"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(0, Number(e.target.value)))}
          />
          <Button onClick={() => setQuantity((q) => q + 5)}>+5</Button>
        </div>
        <Button color="error" onClick={handleDelete}>
          Supprimer
        </Button>
      </CardContent>
    </Card>
  );
}

export default StockCard;
