const express = require('express');
const controller = require('../controllers/chatController');

const router = express.Router();

router.route('/').get(controller.index).post(controller.create);
router.get('/new', controller.newForm);
router.get('/:id/edit', controller.editForm);
router.route('/:id').get(controller.show).put(controller.update).delete(controller.destroy);

module.exports = router;
