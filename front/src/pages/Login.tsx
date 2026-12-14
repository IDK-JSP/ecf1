import { Button, TextField } from "@mui/material";
import { useState } from "react";
import { postData } from "../api/postData.tsx";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router";
import { Login as LoginIcon } from "@mui/icons-material";

interface TokenPayload {
  id?: string;
  role?: string;
  exp?: number;
}
function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleClick = async () => {
    const response = await postData(
      "/api/auth/login",
      { name: name, password: password },
      false,
      "Connexion réussie",
    );
    if (!response.success) {
      return;
    }
    localStorage.setItem("isLogged", JSON.stringify(true));
    localStorage.setItem(
      "user",
      JSON.stringify({
        token: response.data,
        role: jwtDecode<TokenPayload>(response.data).role,
      }),
    );
    navigate("/stock");
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full gap-4">
      <TextField
        id="filled-basic"

        label="Nom"
        variant="filled"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <TextField
        id="filled-basic"

        label="Mot de passe"
        variant="filled"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button color="success" variant="contained" onClick={() => handleClick()}>
        Connexion <LoginIcon />
      </Button>
    </div>
  );
}

export default Login;
