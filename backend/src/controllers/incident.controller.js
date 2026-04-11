const Incident = require('../models/Incident');

exports.getAll = async (req, res) => {
  try {
    const incidents = await Incident.find().populate('poliza', 'tipoSeguro cobertura');
    res.json(incidents);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener siniestros', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id).populate('poliza', 'tipoSeguro');
    if (!incident) return res.status(404).json({ message: 'Siniestro no encontrado' });
    res.json(incident);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener siniestro', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const incident = await Incident.create(req.body);
    res.status(201).json({ message: 'Siniestro registrado', incident });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear siniestro', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const incident = await Incident.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!incident) return res.status(404).json({ message: 'Siniestro no encontrado' });
    res.json({ message: 'Siniestro actualizado', incident });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar siniestro', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);
    if (!incident) return res.status(404).json({ message: 'Siniestro no encontrado' });
    res.json({ message: 'Siniestro eliminado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar siniestro', error: error.message });
  }
};