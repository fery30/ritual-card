export function formatMemberSince(timestamp: bigint): string {
  if (timestamp === BigInt(0)) return "—";
  const date = new Date(Number(timestamp) * 1000);
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function shortenAddress(address: string): string {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}
