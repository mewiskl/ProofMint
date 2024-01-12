import express from 'express';
import cors from 'cors';
import { create as createIpfsClient } from 'ipfs-http-client';

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));

const ipfsEndpoint = process.env.IPFS_ENDPOINT || 'https://ipfs.infura.io:5001/api/v0';
const ipfsProjectId = process.env.IPFS_PROJECT_ID;
const ipfsProjectSecret = process.env.IPFS_PROJECT_SECRET;

function getClient() {
  if (ipfsProjectId && ipfsProjectSecret) {
    const auth = 'Basic ' + Buffer.from(ipfsProjectId + ':' + ipfsProjectSecret).toString('base64');
    return createIpfsClient({ url: ipfsEndpoint, headers: { authorization: auth } });
  }
  return createIpfsClient({ url: ipfsEndpoint });
}

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'proofmint-backend' });
});

app.post('/ipfs/upload', async (req, res) => {
  try {
    const client = getClient();
    const content = JSON.stringify(req.body);
    const added = await client.add(content, { pin: true });
    res.json({ cid: added.cid.toString() });
  } catch (err) {
    res.status(500).json({ error: 'IPFS upload failed', message: String(err) });
  }
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`ProofMint backend listening on :${port}`);
});
