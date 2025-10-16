import express from 'express';
import {setAEvent} from "../controllers/organizerControllers.js";
import { authenticateUser } from '../middleware/authmiddleware.js';
import { authorizeRoles } from '../middleware/atuhorizeRoles.js';

const router = express.Router();

router.post('/setEvent',authenticateUser,authorizeRoles('organizer'), setAEvent);




export default router;
