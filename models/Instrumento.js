const mongoose = require("mongoose");

const instrumentoSchema = new mongoose.Schema({
  nombre: String,
  paisOrigen: String,
  region: String,
  familia: String,
  materialPrincipal: String,
  formaGeneralUso: String,
  sonidoCaracteristico: String,
  antiguedadEstimada: String,
  imagenUrl: String
});

module.exports = mongoose.model("Instrumento", instrumentoSchema);
