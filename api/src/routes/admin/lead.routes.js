import { Router } from 'express';
import { authenticate, authorize } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import {
  listLeads,
  getLead,
  updateLead,
  addLeadNote,
  deleteLead,
  exportLeadsCsv,
} from '../../controllers/lead.controller.js';
import { updateLeadSchema, createLeadNoteSchema } from '../../validators/lead.schema.js';
import { LEAD_ROLES } from '../../constants/roles.js';

const router = Router();
router.use(authenticate, authorize(...LEAD_ROLES));

router.get('/export.csv', exportLeadsCsv);
router.get('/', listLeads);
router.get('/:id', getLead);
router.put('/:id', validate(updateLeadSchema), updateLead);
router.post('/:id/notes', validate(createLeadNoteSchema), addLeadNote);
router.delete('/:id', deleteLead);

export default router;
