const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  poliza:      { type: mongoose.Schema.Types.ObjectId, ref: 'Policy', required: true },
  descripcion: { type: String, required: true, trim: true },
  evidencia:   { type: String, trim: true },
  fecha:       { type: Date, default: Date.now },
  estado:      { type: String, enum: ['reportado', 'en investigación', 'cerrado'], default: 'reportado' }
}, { timestamps: true });

module.exports = mongoose.model('Incident', incidentSchema);