import express from 'express';
import {showEvents} from "../controllers/allController.js";
import { authenticateUser } from '../middleware/authmiddleware.js';
import { authorizeRoles } from '../middleware/atuhorizeRoles.js';

const router = express.Router();

router.get('/getEvent', showEvents);




export default router;
