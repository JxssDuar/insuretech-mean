const Claim = require('../models/Claim');

exports.getAll = async (req, res) => {
  try {
    const { search } = req.query;
    const claims = await Claim.find()
      .populate('cliente', 'nombre identificacion')
      .populate('poliza', 'tipoSeguro');
    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener reclamaciones', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id)
      .populate('cliente', 'nombre')
      .populate('poliza', 'tipoSeguro');
    if (!claim) return res.status(404).json({ message: 'Reclamación no encontrada' });
    res.json(claim);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener reclamación', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const claim = await Claim.create(req.body);
    res.status(201).json({ message: 'Reclamación creada', claim });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear reclamación', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const claim = await Claim.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!claim) return res.status(404).json({ message: 'Reclamación no encontrada' });
    res.json({ message: 'Reclamación actualizada', claim });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar reclamación', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const claim = await Claim.findByIdAndDelete(req.params.id);
    if (!claim) return res.status(404).json({ message: 'Reclamación no encontrada' });
    res.json({ message: 'Reclamación eliminada' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar reclamación', error: error.message });
  }
};