import { Router } from 'express';
import { determineFlow } from '../services/flowService';
import { getFlowStateWithMigration } from '../services/stepService';
import { getFlowState } from '../storage/mockStore';
import { optionalAuth, AuthRequest } from '../middleware/auth';

const router = Router();

/**
 * @swagger
 * /api/flows/determine:
 *   post:
 *     summary: Determine onboarding flow based on customer attributes
 *     tags: [Flows]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CustomerAttributes'
 *     responses:
 *       200:
 *         description: Flow determined successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FlowResult'
 *       400:
 *         description: Invalid request
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/determine', optionalAuth, async (req: AuthRequest, res) => {
  try {
    const customerAttributes = req.body;
    const result = await determineFlow(customerAttributes, req.userId);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error instanceof Error ? error.message : 'Invalid request' });
  }
});

/**
 * @swagger
 * /api/flows/{flowId}/metadata:
 *   get:
 *     summary: Get flow metadata including all steps
 *     tags: [Flows]
 *     parameters:
 *       - in: path
 *         name: flowId
 *         required: true
 *         schema:
 *           type: string
 *         description: Flow instance identifier
 *     responses:
 *       200:
 *         description: Flow metadata retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 flowId:
 *                   type: string
 *                 name:
 *                   type: string
 *                 description:
 *                   type: string
 *                 steps:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       stepId:
 *                         type: string
 *                       name:
 *                         type: string
 *                       description:
 *                         type: string
 *       404:
 *         description: Flow not found
 */
router.get('/:flowId/metadata', optionalAuth, async (req: AuthRequest, res) => {
  try {
    const { flowId } = req.params;
    // Use migration-aware helper to get flow state
    const flowState = getFlowStateWithMigration(flowId, req.userId);
    
    if (!flowState) {
      return res.status(404).json({ error: 'Flow not found' });
    }

    // Get flow definition to return all steps
    const { getFlowDefinition } = await import('../config/flows');
    const flowDefinition = getFlowDefinition(flowState.flowTypeId);

    // Ensure we have steps
    if (!flowDefinition.steps || flowDefinition.steps.length === 0) {
      console.error(`Flow definition for ${flowState.flowTypeId} has no steps`);
      return res.status(500).json({ error: 'Flow definition has no steps' });
    }

    // Return metadata with all steps (without requiredFields to reduce payload)
    const metadata = {
      flowId: flowDefinition.flowId,
      name: flowDefinition.name,
      description: flowDefinition.description,
      steps: flowDefinition.steps.map(step => ({
        stepId: step.stepId,
        name: step.name,
        description: step.description
      }))
    };

    console.log(`Returning metadata for flow ${flowId}: ${metadata.steps.length} steps`);
    res.json(metadata);
  } catch (error) {
    console.error(`Error fetching metadata for flow ${req.params.flowId}:`, error);
    res.status(404).json({ error: error instanceof Error ? error.message : 'Flow not found' });
  }
});

/**
 * @swagger
 * /api/flows/{flowId}/state:
 *   get:
 *     summary: Get current flow state
 *     tags: [Flows]
 *     parameters:
 *       - in: path
 *         name: flowId
 *         required: true
 *         schema:
 *           type: string
 *         description: Flow instance identifier
 *     responses:
 *       200:
 *         description: Flow state retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FlowState'
 *       404:
 *         description: Flow not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:flowId/state', optionalAuth, async (req: AuthRequest, res) => {
  try {
    const { flowId } = req.params;
    // Use migration-aware helper to get flow state
    const flowState = getFlowStateWithMigration(flowId, req.userId);
    
    if (!flowState) {
      return res.status(404).json({ error: 'Flow not found' });
    }
    
    res.json({
      flowId: flowState.flowId,
      flowTypeId: flowState.flowTypeId,
      currentStepId: flowState.currentStepId,
      completedSteps: flowState.completedSteps,
      submittedData: flowState.submittedData,
      createdAt: flowState.createdAt,
      updatedAt: flowState.updatedAt
    });
  } catch (error) {
    res.status(404).json({ error: error instanceof Error ? error.message : 'Flow not found' });
  }
});

/**
 * @swagger
 * /api/flows/{flowId}/resume:
 *   post:
 *     summary: Resume an existing flow
 *     tags: [Flows]
 *     parameters:
 *       - in: path
 *         name: flowId
 *         required: true
 *         schema:
 *           type: string
 *         description: Flow instance identifier
 *     responses:
 *       200:
 *         description: Flow resumed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 flowId:
 *                   type: string
 *                 currentStepId:
 *                   type: string
 *                 completedSteps:
 *                   type: array
 *                   items:
 *                     type: string
 *                 submittedData:
 *                   type: object
 *       404:
 *         description: Flow not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
/**
 * @swagger
 * /api/flows/my-flows:
 *   get:
 *     summary: Get all flows for the authenticated user
 *     tags: [Flows]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user's flows
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/FlowState'
 *       401:
 *         description: Unauthorized
 */
router.get('/my-flows', optionalAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    
    const { getAllFlowStates } = await import('../storage/sqliteStore');
    const flows = getAllFlowStates(req.userId);
    
    // Migrate all flows
    const migratedFlows = flows.map(flow => {
      const migrated = getFlowStateWithMigration(flow.flowId, req.userId);
      return migrated || flow;
    });
    
    res.json(migratedFlows);
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to retrieve flows' });
  }
});

router.post('/:flowId/resume', optionalAuth, async (req: AuthRequest, res) => {
  try {
    const { flowId } = req.params;
    // Use migration-aware helper to get flow state
    const flowState = getFlowStateWithMigration(flowId, req.userId);
    
    if (!flowState) {
      return res.status(404).json({ error: 'Flow not found' });
    }
    
    res.json({
      flowId: flowState.flowId,
      currentStepId: flowState.currentStepId,
      completedSteps: flowState.completedSteps,
      submittedData: flowState.submittedData
    });
  } catch (error) {
    res.status(404).json({ error: error instanceof Error ? error.message : 'Flow not found' });
  }
});

export default router;
