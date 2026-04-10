const Policy = require('../models/Policy');

exports.getAll = async (req, res) => {
  try {
    const { search } = req.query;
    const filter = search ? { tipoSeguro: new RegExp(search, 'i') } : {};
    const policies = await Policy.find(filter).populate('cliente', 'nombre identificacion');
    res.json(policies);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener pólizas', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const policy = await Policy.findById(req.params.id).populate('cliente', 'nombre identificacion');
    if (!policy) return res.status(404).json({ message: 'Póliza no encontrada' });
    res.json(policy);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener póliza', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const policy = await Policy.create(req.body);
    res.status(201).json({ message: 'Póliza creada', policy });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear póliza', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const policy = await Policy.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!policy) return res.status(404).json({ message: 'Póliza no encontrada' });
    res.json({ message: 'Póliza actualizada', policy });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar póliza', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const policy = await Policy.findByIdAndDelete(req.params.id);
    if (!policy) return res.status(404).json({ message: 'Póliza no encontrada' });
    res.json({ message: 'Póliza eliminada' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar póliza', error: error.message });
  }
};