// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title RitualIdentityCard
/// @notice Satu kartu identitas on-chain per wallet di Ritual testnet.
contract RitualIdentityCard {
    struct Card {
        string handle;
        string role;
        string region;
        uint64 memberSince;
        bool exists;
    }

    mapping(address => Card) public cards;

    event CardMinted(address indexed owner, string handle);

    error AlreadyMinted();
    error HandleRequired();

    function mint(
        string calldata handle,
        string calldata role,
        string calldata region
    ) external {
        if (cards[msg.sender].exists) revert AlreadyMinted();
        if (bytes(handle).length == 0) revert HandleRequired();

        cards[msg.sender] = Card({
            handle: handle,
            role: role,
            region: region,
            memberSince: uint64(block.timestamp),
            exists: true
        });

        emit CardMinted(msg.sender, handle);
    }

    function getCard(address user) external view returns (Card memory) {
        return cards[user];
    }
}
