const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  mensaje: { type: String, required: true, trim: true },
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fecha:   { type: Date, default: Date.now },
  leida:   { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);