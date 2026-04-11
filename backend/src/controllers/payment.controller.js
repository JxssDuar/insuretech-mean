const Payment = require('../models/Payment');

exports.getAll = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('cliente', 'nombre')
      .populate('poliza', 'tipoSeguro prima');
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener pagos', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate('cliente', 'nombre')
      .populate('poliza', 'tipoSeguro');
    if (!payment) return res.status(404).json({ message: 'Pago no encontrado' });
    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener pago', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const payment = await Payment.create(req.body);
    res.status(201).json({ message: 'Pago registrado', payment });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear pago', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!payment) return res.status(404).json({ message: 'Pago no encontrado' });
    res.json({ message: 'Pago actualizado', payment });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar pago', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);
    if (!payment) return res.status(404).json({ message: 'Pago no encontrado' });
    res.json({ message: 'Pago eliminado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar pago', error: error.message });
  }
};