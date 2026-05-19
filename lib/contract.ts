export const CONTRACT_ADDRESS = (process.env.NEXT_PUBLIC_CONTRACT_ADDRESS ??
  "0x0000000000000000000000000000000000000000") as `0x${string}`;

export const ritualIdentityAbi = [
  {
    type: "function",
    name: "mint",
    stateMutability: "nonpayable",
    inputs: [
      { name: "handle", type: "string" },
      { name: "role", type: "string" },
      { name: "region", type: "string" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "getCard",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [
      {
        name: "",
        type: "tuple",
        components: [
          { name: "handle", type: "string" },
          { name: "role", type: "string" },
          { name: "region", type: "string" },
          { name: "memberSince", type: "uint64" },
          { name: "exists", type: "bool" },
        ],
      },
    ],
  },
  {
    type: "event",
    name: "CardMinted",
    inputs: [
      { name: "owner", type: "address", indexed: true },
      { name: "handle", type: "string", indexed: false },
    ],
  },
] as const;

export type CardData = {
  handle: string;
  role: string;
  region: string;
  memberSince: bigint;
  exists: boolean;
};
