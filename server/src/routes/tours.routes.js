import { Router } from 'express';
import * as controller from '../controllers/tours.controller.js';
import { checkId } from '../middleware/checkId.js';
import { validateTour } from '../middleware/validateTour.js';

const router = Router();

router.get('/', controller.list);
router.get('/:id', checkId, controller.getOne);
router.post('/', validateTour, controller.create);
router.put('/:id', checkId, validateTour, controller.update);
router.delete('/:id', checkId, controller.remove);

export default router;
