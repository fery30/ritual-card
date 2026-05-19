"use client";

import { useCallback, useEffect, useState } from "react";
import {
  useAccount,
  useConnect,
  useDisconnect,
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { IdentityCard } from "./IdentityCard";
import { RitualKnot } from "./RitualKnot";
import {
  CONTRACT_ADDRESS,
  ritualIdentityAbi,
  type CardData,
} from "@/lib/contract";
import { formatMemberSince, shortenAddress } from "@/lib/format";

const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";

export function AppContent() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending: isConnecting } = useConnect();
  const { disconnect } = useDisconnect();

  const [handle, setHandle] = useState("");
  const [role, setRole] = useState("BUILDER");
  const [region, setRegion] = useState("INDONESIA");
  const [showMint, setShowMint] = useState(false);

  const contractReady =
    CONTRACT_ADDRESS.toLowerCase() !== ZERO_ADDRESS.toLowerCase();

  const { data: cardRaw, refetch, isLoading: isLoadingCard } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ritualIdentityAbi,
    functionName: "getCard",
    args: address ? [address] : undefined,
    query: { enabled: isConnected && !!address && contractReady },
  });

  const card = cardRaw as CardData | undefined;
  const hasCard = card?.exists === true;

  const {
    writeContract,
    data: txHash,
    isPending: isMinting,
    error: writeError,
    reset: resetWrite,
  } = useWriteContract();

  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({ hash: txHash });

  const onMint = useCallback(() => {
    if (!handle.trim()) return;
    resetWrite();
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: ritualIdentityAbi,
      functionName: "mint",
      args: [handle.trim(), role.trim(), region.trim()],
    });
  }, [handle, role, region, writeContract, resetWrite]);

  useEffect(() => {
    if (isConfirmed) {
      void refetch();
      setShowMint(false);
    }
  }, [isConfirmed, refetch]);

  const statusMessage = (() => {
    if (!contractReady)
      return "Set NEXT_PUBLIC_CONTRACT_ADDRESS setelah deploy kontrak.";
    if (!isConnected) return "Hubungkan wallet untuk melihat atau mint kartu.";
    if (isLoadingCard) return "Memuat kartu…";
    if (isMinting || isConfirming) return "Menunggu konfirmasi transaksi…";
    if (writeError) return writeError.message.slice(0, 120);
    if (isConfirmed) return "Kartu berhasil di-mint!";
    if (hasCard) return `Kartu aktif · ${shortenAddress(address!)}`;
    return "Belum punya kartu — mint sekarang.";
  })();

  return (
    <main className="page">
      <header className="page__header">
        <div className="page__logo">
          <RitualKnot />
          <span className="page__title">RITUAL CARD</span>
        </div>
        <p className="page__subtitle">
          Kartu identitas on-chain untuk Ritual Testnet (Chain ID 1979). Mint
          sekali per wallet, tampilkan peran dan wilayah Anda.
        </p>
      </header>

      <div className="actions">
        {!isConnected ? (
          <button
            type="button"
            className="btn btn--primary"
            disabled={isConnecting || connectors.length === 0}
            onClick={() => connect({ connector: connectors[0] })}
          >
            Hubungkan Wallet
          </button>
        ) : (
          <>
            <button type="button" className="btn" onClick={() => disconnect()}>
              Putuskan
            </button>
            {contractReady && !hasCard && (
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setShowMint((v) => !v)}
              >
                {showMint ? "Tutup Form" : "Mint Kartu"}
              </button>
            )}
          </>
        )}
      </div>

      {showMint && isConnected && contractReady && !hasCard && (
        <form
          className="mint-form"
          onSubmit={(e) => {
            e.preventDefault();
            onMint();
          }}
        >
          <label>
            Handle / Nama
            <input
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="FERYXBT"
              required
              maxLength={32}
            />
          </label>
          <label>
            Peran
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="BUILDER"
              maxLength={48}
            />
          </label>
          <label>
            Wilayah
            <input
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              placeholder="INDONESIA"
              maxLength={48}
            />
          </label>
          <button
            type="submit"
            className="btn btn--primary"
            disabled={isMinting || isConfirming || !handle.trim()}
          >
            {isMinting || isConfirming ? "Memproses…" : "Mint di Ritual"}
          </button>
        </form>
      )}

      <p
        className={`status${writeError ? " status--error" : ""}`}
        role="status"
      >
        {statusMessage}
      </p>

      <div className="card-scene">
        <IdentityCard
          handle={hasCard ? card!.handle : "RITUAL"}
          role={hasCard ? card!.role : "TESTNET"}
          region={hasCard ? card!.region : "GLOBAL"}
          memberSince={
            hasCard ? formatMemberSince(card!.memberSince) : "—"
          }
          address={address}
          placeholder={!hasCard}
        />
      </div>

      <nav className="links">
        <a
          href="https://faucet.ritualfoundation.org"
          target="_blank"
          rel="noreferrer"
        >
          Faucet RITUAL
        </a>
        <a
          href="https://explorer.ritualfoundation.org"
          target="_blank"
          rel="noreferrer"
        >
          Explorer
        </a>
        <a
          href="https://docs.ritualfoundation.org"
          target="_blank"
          rel="noreferrer"
        >
          Dokumentasi
        </a>
        {txHash && contractReady && (
          <a
            href={`https://explorer.ritualfoundation.org/tx/${txHash}`}
            target="_blank"
            rel="noreferrer"
          >
            Lihat transaksi
          </a>
        )}
      </nav>
    </main>
  );
}
