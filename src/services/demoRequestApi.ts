import { DemoRequestPayload } from '../types';

const DEFAULT_ERROR = 'No se pudo enviar tu consulta. Intentá nuevamente o escribinos por WhatsApp.';

const readErrorMessage = async (res: Response): Promise<string> => {
  try {
    const data: { message?: string | string[] } = await res.json();
    if (Array.isArray(data.message)) return data.message.join(', ');
    return data.message || DEFAULT_ERROR;
  } catch {
    return DEFAULT_ERROR;
  }
};

const postDemoRequest = async (apiUrl: string, payload: DemoRequestPayload): Promise<void> => {
  const res = await fetch(`${apiUrl}/demo-requests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(await readErrorMessage(res));
};

/**
 * Envía la consulta a cada backend indicado (Admin, Salud o ambos).
 * Alcanza con que uno la reciba: así una caída de un backend no pierde el contacto.
 */
export const sendDemoRequestTo = async (apiUrls: string[], payload: DemoRequestPayload): Promise<void> => {
  const results = await Promise.allSettled(apiUrls.map((url) => postDemoRequest(url, payload)));
  const delivered = results.some((result) => result.status === 'fulfilled');
  if (delivered) return;

  const firstFailure = results.find((result): result is PromiseRejectedResult => result.status === 'rejected');
  const reason: unknown = firstFailure?.reason;
  throw new Error(reason instanceof Error ? reason.message : DEFAULT_ERROR);
};
