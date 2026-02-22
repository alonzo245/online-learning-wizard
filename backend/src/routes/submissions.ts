import { Router } from 'express';
import { submitStepData } from '../services/stepService';
import { optionalAuth, AuthRequest } from '../middleware/auth';

const router = Router();

/**
 * @swagger
 * /api/flows/{flowId}/steps/{stepId}/submit:
 *   post:
 *     summary: Submit step data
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
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: true
 *             description: Form data for the step
 *     responses:
 *       200:
 *         description: Step data submitted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/StepSubmissionResult'
 *       400:
 *         description: Invalid submission
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/:flowId/steps/:stepId/submit', optionalAuth, async (req: AuthRequest, res) => {
  try {
    const { flowId, stepId } = req.params;
    const formData = req.body;
    const result = await submitStepData(flowId, stepId, formData, req.userId);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error instanceof Error ? error.message : 'Invalid submission' });
  }
});

export default router;
