const Notification = require('../models/Notification');

exports.getAll = async (req, res) => {
  try {
    const notifications = await Notification.find()
      .populate('usuario', 'nombre email')
      .sort({ fecha: -1 });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener notificaciones', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const notif = await Notification.findById(req.params.id).populate('usuario', 'nombre email');
    if (!notif) return res.status(404).json({ message: 'Notificación no encontrada' });
    res.json(notif);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener notificación', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const notif = await Notification.create(req.body);
    res.status(201).json({ message: 'Notificación creada', notif });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear notificación', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const notif = await Notification.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!notif) return res.status(404).json({ message: 'Notificación no encontrada' });
    res.json({ message: 'Notificación actualizada', notif });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar notificación', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const notif = await Notification.findByIdAndDelete(req.params.id);
    if (!notif) return res.status(404).json({ message: 'Notificación no encontrada' });
    res.json({ message: 'Notificación eliminada' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar notificación', error: error.message });
  }
};