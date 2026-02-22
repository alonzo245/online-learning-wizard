import { Router } from 'express';
import { getStepDefinition } from '../services/stepService';
import { optionalAuth, AuthRequest } from '../middleware/auth';

const router = Router();

/**
 * @swagger
 * /api/flows/{flowId}/steps/{stepId}:
 *   get:
 *     summary: Get step definition
 *     tags: [Steps]
 *     parameters:
 *       - in: path
 *         name: flowId
 *         required: true
 *         schema:
 *           type: string
 *         description: Flow instance identifier
 *       - in: path
 *         name: stepId
 *         required: true
 *         schema:
 *           type: string
 *         description: Step identifier
 *     responses:
 *       200:
 *         description: Step definition retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/StepDefinition'
 *       404:
 *         description: Step not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:flowId/steps/:stepId', optionalAuth, async (req: AuthRequest, res) => {
  try {
    const { flowId, stepId } = req.params;
    const stepDefinition = await getStepDefinition(flowId, stepId, req.userId);
    res.json(stepDefinition);
  } catch (error) {
    res.status(404).json({ error: error instanceof Error ? error.message : 'Step not found' });
  }
});

export default router;
