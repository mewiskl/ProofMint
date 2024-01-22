import React from 'react';

export default function Home() {
  return (
    <main style={{ padding: 24, fontFamily: 'sans-serif' }}>
      <h1>ProofMint</h1>
      <p>Issue and verify certificates on-chain as NFTs.</p>
      <ul>
        <li>Mint certificate (issuer only)</li>
        <li>Verify certificate by token ID</li>
      </ul>
    </main>
  );
}
