# Ritual Identity Card

dApp kartu identitas on-chain untuk **Ritual Testnet** (Chain ID `1979`), dengan UI terinspirasi identity card dan branding hijau Ritual (`#206148`).

## Fitur

- Connect wallet (MetaMask / injected)
- Mint kartu identitas (handle, peran, wilayah) — satu kartu per wallet
- Tampilan kartu vertikal dengan avatar, watermark knot, dan chip Ritual
- Bahasa UI: Indonesia

## Lokasi proyek

```
C:\Users\ryan saputra\Projects\ritual-card
```

## Quick start (frontend)

```bash
cd "C:\Users\ryan saputra\Projects\ritual-card"
npm install
cp .env.example .env.local
npm run dev
```

Buka http://localhost:3000

## Deploy kontrak (Foundry)

1. Install [Foundry](https://book.getfoundry.sh/getting-started/installation)
2. Di folder `contracts/`:

```bash
cd contracts
forge install foundry-rs/forge-std --no-commit
```

3. Set private key dan deploy:

```bash
# PowerShell
$env:PRIVATE_KEY = "0x..."   # wallet dengan RITUAL testnet
forge script script/Deploy.s.sol --rpc-url https://rpc.ritualfoundation.org --broadcast --chain-id 1979
```

4. Salin alamat kontrak ke `.env.local`:

```
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...
```

5. Restart `npm run dev`

## Ritual testnet

| | |
|---|---|
| Chain ID | 1979 |
| RPC | https://rpc.ritualfoundation.org |
| Faucet | https://faucet.ritualfoundation.org |
| Explorer | https://explorer.ritualfoundation.org |

Tambahkan network di MetaMask: **Ritual**, symbol **RITUAL**.

## Deploy website (Vercel — disarankan)

Repo ini adalah **Next.js**, bukan situs HTML statis. **GitHub Pages saja tidak cukup** tanpa konfigurasi khusus.

1. Buka [vercel.com](https://vercel.com) → login dengan GitHub
2. **Add New Project** → import `fery30/ritual-card`
3. Framework: **Next.js** (otomatis)
4. Environment (opsional): `NEXT_PUBLIC_CONTRACT_ADDRESS` = alamat kontrak setelah deploy
5. Klik **Deploy**

URL live biasanya: `https://ritual-card.vercel.app` atau `https://ritual-card-xxx.vercel.app`

Jika domain tidak bisa dibuka:
- Cek **Deployments** di Vercel → pastikan status **Ready** (bukan Error)
- Build error umum sudah diperbaiki di commit terbaru (`BigInt` / TypeScript target)
- Redeploy: Deployments → ⋮ → **Redeploy**

## Repo

https://github.com/fery30/ritual-card

## Lisensi

MIT
