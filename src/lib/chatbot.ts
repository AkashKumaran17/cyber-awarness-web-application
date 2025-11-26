// Simple client for the Flask chatbot endpoint in app.py
export type ChatbotMessage = { role: 'system' | 'user' | 'assistant'; content: string };

export async function sendChatToBackend(input: string, baseUrl?: string): Promise<string> {
  const apiBase = (baseUrl || '') || '';
  const url = `${apiBase}/api/chatbot`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message: input }),
  });

  if (!res.ok) {
    throw new Error(`Backend error: ${res.status}`);
  }

  const data = await res.json();
  if (typeof data?.response === 'string' && data.response.trim().length > 0) {
    return data.response.trim();
  }
  if (typeof data?.error === 'string') {
    throw new Error(data.error);
  }
  throw new Error('Unexpected chatbot response');
}


