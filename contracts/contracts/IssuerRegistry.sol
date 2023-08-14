// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract IssuerRegistry is Ownable {
    mapping(address => bool) private allowedIssuerByAddress;

    event IssuerUpdated(address indexed issuer, bool allowed);

    function setIssuer(address issuer, bool allowed) external onlyOwner {
        allowedIssuerByAddress[issuer] = allowed;
        emit IssuerUpdated(issuer, allowed);
    }

    function isIssuer(address issuer) external view returns (bool) {
        return allowedIssuerByAddress[issuer];
    }
}
