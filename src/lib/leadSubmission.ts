// Inquiries are delivered by Web3Forms to the inbox registered for this access key.
// The key is public by design (it can only send to that inbox), so it is safe in client code.
const WEB3FORMS_ACCESS_KEY = '50448856-e6d1-4c50-a238-3ca08fa64d5b';
const LEAD_ENDPOINT = 'https://api.web3forms.com/submit';

export async function submitLead(subject: string, fields: Record<string, string>) {
  const response = await fetch(LEAD_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    signal: AbortSignal.timeout(20_000),
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject,
      from_name: 'TechSynchronic website',
      // Lets you reply to the visitor straight from the notification email.
      ...(fields.email ? { replyto: fields.email } : {}),
      ...fields
    })
  });

  const result = (await response.json().catch(() => ({}))) as { success?: boolean; message?: string };
  if (!response.ok || result.success !== true) {
    throw new Error(`Lead submission failed (${response.status}): ${result.message ?? 'no message'}`);
  }
}
