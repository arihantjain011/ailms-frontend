import express from 'express';
import { getCertificates, getCertificate, verifyCertificate, generateCertificate } from '../controllers/certificateController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Get user certificates
router.get('/', protect, getCertificates);

// Get certificate by ID
router.get('/:id', getCertificate);

// Verify certificate
router.get('/verify/:certificateNumber', verifyCertificate);

// Generate certificate
router.post('/generate', protect, generateCertificate);

export default router;

