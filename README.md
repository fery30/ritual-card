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

## Deploy website

### Cloudflare Pages (yang Anda pakai)

Di dashboard **Cloudflare Pages** → project `ritual-card`:

| Setting | Nilai |
|---------|--------|
| Build command | `CF_PAGES=1 npm run build` |
| Build output directory | `out` |
| Node version | 20 |

Environment variables (opsional):
- `CF_PAGES` = `1`
- `NEXT_PUBLIC_CONTRACT_ADDRESS` = alamat kontrak

Setelah deploy sukses, URL production: `https://ritual-card.pages.dev`  
Preview per branch: `https://<branch>.ritual-card.pages.dev`

**Domain tidak bisa dibuka?** Penyebab umum:
1. Build **gagal** (sudah diperbaiki: error `BigInt` / `ES2017`) — cek **Deployments → View build log**
2. Output directory salah — harus **`out`**, bukan `.next`
3. Custom domain — tambah CNAME di DNS ke `ritual-card.pages.dev`, tunggu propagasi DNS (hingga 24 jam)

### Railway

File `railway.toml` sudah disertakan. Setelah deploy sukses, buka domain dari tab **Settings → Networking** di Railway (bukan URL GitHub).

### Vercel (alternatif)

Import repo → Framework **Next.js** → Deploy. Tidak perlu `CF_PAGES`.

## Repo

https://github.com/fery30/ritual-card

## Lisensi

MIT
