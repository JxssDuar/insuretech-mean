const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  poliza:  { type: mongoose.Schema.Types.ObjectId, ref: 'Policy', required: true },
  monto:   { type: Number, required: true, min: 0 },
  fecha:   { type: Date, default: Date.now },
  estado:  { type: String, enum: ['pendiente', 'completado', 'fallido'], default: 'pendiente' }
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);