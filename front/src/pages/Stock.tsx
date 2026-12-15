import { useNavigate } from "react-router";
import { Button } from "@mui/material";
import { Logout } from "@mui/icons-material";

function Stock() {
  const navigate = useNavigate();
  return (
    <>
      <Button
        color="error"
        value="outlined"
        onClick={() => {
          localStorage.setItem("isLogged", JSON.stringify(false));
          localStorage.removeItem("user");
          navigate("/login");
        }}
      >
        Deconnexion <Logout />
      </Button>
    </>
  );
}
export default Stock;
