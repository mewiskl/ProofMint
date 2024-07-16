export async function uploadMetadata(apiBase: string, payload: unknown) {
  const res = await fetch(apiBase + '/ipfs/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('upload failed');
  return res.json() as Promise<{ cid: string }>;
}
