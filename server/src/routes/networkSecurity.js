import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler.js';
import { analyzeNetworkSecurity } from '../security/networkPolicyAnalyzer.js';
const router = Router();
// Run and get network security analysis
router.get('/analysis', asyncHandler(async (req, res) => {
    const result = await analyzeNetworkSecurity();
    res.json({
        success: true,
        data: result
    });
}));
export default router;
