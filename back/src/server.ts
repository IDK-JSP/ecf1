import "dotenv/config"; // doit rester le premier import (charge JWT_SECRET et DATABASE_URL)
import { App } from "./app";

const PORT = Number(process.env.PORT) || 3000;
const server = new App();

server.app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
