const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/auth", authRoutes);

// // Ruta principal
app.get("/", (req, res) => {
  res.json({
    mensaje: "Bienvenido a la API de Tropical Mix",
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log("--------------------------------");

  console.log("Servidor iniciado correctamente");

  console.log(`http://localhost:${PORT}`);

  console.log("--------------------------------");
});
