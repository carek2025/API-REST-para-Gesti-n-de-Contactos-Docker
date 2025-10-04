const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const contactRoutes = require("./routes/contactRoutes");
const app = express();

app.use(bodyParser.json());

// Usar la variable de entorno MONGODB_URI
const mongoUri =
  process.env.MONGODB_URI || "mongodb://localhost:27017/contactsDB";
mongoose
  .connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Conectado a MongoDB"))
  .catch((err) => {
    console.error("Error al conectar a MongoDB:", err);
    process.exit(1); // Salir si no se puede conectar
  });

app.use("/api/contacts", contactRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () =>
  console.log(`API REST corriendo en http://localhost:${port}`)
);
