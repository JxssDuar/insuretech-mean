const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema({
  cliente:     { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  poliza:      { type: mongoose.Schema.Types.ObjectId, ref: 'Policy', required: true },
  fecha:       { type: Date, default: Date.now },
  estado:      { type: String, enum: ['pendiente', 'en proceso', 'aprobada', 'rechazada'], default: 'pendiente' },
  monto:       { type: Number, required: true, min: 0 },
  descripcion: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Claim', claimSchema);