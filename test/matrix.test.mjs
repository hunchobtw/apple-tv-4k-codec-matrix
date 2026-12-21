import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('data/matrix.json has valid schema and covers all 10 required Apple TV 4K players', async () => {
  const raw = await fs.readFile(path.join(ROOT, 'data', 'matrix.json'), 'utf8');
  const data = JSON.parse(raw);

  assert.equal(data.lastVerified, '2026-12-21');
  assert.equal(data.players.length, 10);

  const ids = new Set(data.players.map((p) => p.id));
  const required = [
    'native-iptv', 'uhf', 'infuse', 'implayer', 'swiptv',
    'iptvx', 'vidhub', 'senplayer', 'vlc', 'kodi'
  ];
  for (const id of required) {
    assert.ok(ids.has(id), `Missing required player: ${id}`);
  }
});

test('fact-check invariants: UHF Plex/Jellyfin/Emby vs NAS, verified pricing, and Chillio removal', async () => {
  const data = JSON.parse(await fs.readFile(path.join(ROOT, 'data', 'matrix.json'), 'utf8'));
  const byId = Object.fromEntries(data.players.map((p) => [p.id, p]));

  // UHF fact-check: YES for Plex/Jellyfin/Emby, NO for SMB/WebDAV/FTP/DLNA NAS, $49.99 Lifetime
  assert.equal(byId.uhf.protocols.plex, true);
  assert.equal(byId.uhf.protocols.jellyfin, true);
  assert.equal(byId.uhf.protocols.emby, true);
  assert.equal(byId.uhf.protocols.smb, false);
  assert.equal(byId.uhf.protocols.webdav, false);
  assert.equal(byId.uhf.protocols.ftpDlna, false);
  assert.equal(byId.uhf.pricingUSD.lifetime, 49.99);

  // Verified pricing benchmarks
  assert.equal(byId.infuse.pricingUSD.lifetime, 99.99);
  assert.equal(byId.iptvx.pricingUSD.yearlyFamily, 56.0);
  assert.equal(byId['native-iptv'].pricingUSD.lifetime, 59.99);
  assert.equal(byId['native-iptv'].pricingUSD.universalApplePurchase, true);
  assert.equal(byId['native-iptv'].pricingUSD.familySharing, true);

  // Snappier IPTV reference pricing ($99.99 No Family Sharing)
  const snappier = data.additionalReferencePricing.find((p) => p.id === 'snappier-iptv');
  assert.ok(snappier);
  assert.equal(snappier.lifetime, 99.99);
  assert.equal(snappier.familySharing, false);

  // Chillio archival note (removed Aug 2026)
  const chillio = data.archivedPlayers.find((p) => p.id === 'chillio');
  assert.ok(chillio);
  assert.match(chillio.status, /August 2026/i);

  // Every player includes honest knownTradeoffs (editorial neutrality check)
  for (const p of data.players) {
    assert.ok(Array.isArray(p.knownTradeoffs) && p.knownTradeoffs.length >= 2, `${p.id} missing tradeoffs`);
  }
});

test('README.md stays synchronized with all 10 players and key fact-checks', async () => {
  const readme = await fs.readFile(path.join(ROOT, 'README.md'), 'utf8');
  for (const name of ['Native IPTV', 'UHF', 'Infuse', 'iMPlayer', 'Swiptv', 'IPTVX', 'VidHub', 'SenPlayer', 'VLC', 'Kodi', 'Chillio', 'Snappier IPTV']) {
    assert.ok(readme.includes(name), `README missing ${name}`);
  }
  assert.match(readme, /\$49\.99/);
  assert.match(readme, /\$99\.99/);
  assert.match(readme, /\$56\.00\/yr/);
  assert.match(readme, /\$59\.99/);
  assert.match(readme, /August 2026/i);
});
