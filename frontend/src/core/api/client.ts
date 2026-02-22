// API client utilities
// In production, this would use the generated OpenAPI client
// For now, we'll use fetch directly with typed interfaces

const API_BASE_URL = 'http://localhost:3001/api';

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('auth_token');
  const headers: HeadersInit = { 'Content-Type': 'application/json' };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export async function determineFlow(attributes: any) {
  const response = await fetch(`${API_BASE_URL}/flows/determine`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(attributes),
  });
  if (!response.ok) {
    throw new Error(`Failed to determine flow: ${response.statusText}`);
  }
  return response.json();
}

export async function getFlowState(flowId: string) {
  const response = await fetch(`${API_BASE_URL}/flows/${flowId}/state`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    throw new Error(`Failed to get flow state: ${response.statusText}`);
  }
  return response.json();
}

export async function resumeFlow(flowId: string) {
  const response = await fetch(`${API_BASE_URL}/flows/${flowId}/resume`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    throw new Error(`Failed to resume flow: ${response.statusText}`);
  }
  return response.json();
}

export async function getMyFlows() {
  const response = await fetch(`${API_BASE_URL}/flows/my-flows`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    if (response.status === 401) {
      return []; // Return empty array if not authenticated
    }
    throw new Error('Failed to get user flows');
  }
  return response.json();
}

export async function getFlowMetadata(flowId: string) {
  const response = await fetch(`${API_BASE_URL}/flows/${flowId}/metadata`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    throw new Error(`Failed to get flow metadata: ${response.statusText}`);
  }
  return response.json();
}

export async function getStepDefinition(flowId: string, stepId: string) {
  const response = await fetch(`${API_BASE_URL}/flows/${flowId}/steps/${stepId}`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    throw new Error(`Failed to get step definition: ${response.statusText}`);
  }
  return response.json();
}

export async function submitStepData(flowId: string, stepId: string, formData: Record<string, any>) {
  const response = await fetch(`${API_BASE_URL}/flows/${flowId}/steps/${stepId}/submit`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(formData),
  });
  if (!response.ok) {
    throw new Error(`Failed to submit step data: ${response.statusText}`);
  }
  return response.json();
}
