// components/StockForm.tsx
import { Button, Stack, TextField } from "@mui/material";
import { useState } from "react";
import { toast } from "react-toastify";
import { postData } from "../api/postData.tsx";
import type { StockItem } from "./StockCard.tsx";

function StockForm({ onCreated }: { onCreated?: (stock: StockItem) => void }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await postData(
      "/stock",
      { name, quantity: Number(quantity) },
      true,
      "Produit ajouté au stock",
    );
    if (res.success) {
      toast.success(res.message);
      onCreated?.(res.data);
      setName("");
      setQuantity("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction="row" sx={{ gap: 2 }}>
        <TextField
          label="Nom"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <TextField
          label="Quantité"
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <Button type="submit" variant="contained">
          Ajouter
        </Button>
      </Stack>
    </form>
  );
}

export default StockForm;
