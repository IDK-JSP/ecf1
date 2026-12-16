// components/StockCard.tsx
import {
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { patchData } from "../api/patchData.tsx";

export type StockItem = { id: number; name: string; quantity: number };

function StockCard({ stock }: { stock: StockItem }) {
  const [quantity, setQuantity] = useState(stock.quantity);
  const saved = useRef(stock.quantity);

  useEffect(() => {
    if (quantity === saved.current) return;
    const timer = setTimeout(() => {
      patchData(`/stock/${stock.id}`, { quantity }).then((res) => {
        if (res.success) saved.current = quantity;
      });
    }, 600);
    return () => clearTimeout(timer);
  }, [quantity, stock.id]);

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
      </CardContent>
    </Card>
  );
}

export default StockCard;
