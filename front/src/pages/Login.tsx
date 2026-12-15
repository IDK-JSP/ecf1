import { Button, ButtonGroup, TextField } from "@mui/material";
import { useState } from "react";
import { postData } from "../api/postData.tsx";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router";
import { Login as LoginIcon } from "@mui/icons-material";
import { toast } from "react-toastify";

interface TokenPayload {
  id?: string;
  role?: string;
  exp?: number;
}
function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [currentForm, setCurrentForm] = useState("login");
  const navigate = useNavigate();

  const handleClick = async () => {
    if (currentForm === "register") {
      if (password === "" || password !== confirmPassword) {
        return toast.error("Mot de passe différent");
      }
    }

    const response = await postData(
      `/api/auth${currentForm === "register" ? "/register" : "/login"}`,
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
      <ButtonGroup>
        <Button
          variant={currentForm === "login" ? "contained" : "outlined"}

          onClick={() => setCurrentForm("login")}
        >
          Connexion
        </Button>
        <Button
          variant={currentForm === "register" ? "contained" : "outlined"}
          onClick={() => setCurrentForm("register")}
        >
          Inscription
        </Button>
      </ButtonGroup>
      {currentForm === "login" ? (
        <>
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
          <Button
            color="success"
            variant="contained"
            onClick={() => handleClick()}
          >
            Connexion <LoginIcon />
          </Button>
        </>
      ) : (
        <>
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
          <TextField
            id="filled-basic"

            label="Confirmer le mot de passe"
            variant="filled"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <Button
            color="success"
            variant="contained"
            onClick={() => handleClick()}
          >
            Inscription <LoginIcon />
          </Button>
        </>
      )}
    </div>
  );
}

export default Login;
