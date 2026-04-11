const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../controllers/notification.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate);
router.get('/', getAll);
router.get('/:id', getById);
router.post('/', authorize('admin', 'user'), create);
router.put('/:id', authorize('admin', 'user'), update);
router.delete('/:id', authorize('admin'), remove);

module.exports = router;