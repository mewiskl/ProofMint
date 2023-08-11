// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ProofMintCertificate is ERC721, Ownable {
    uint256 public nextId;
    mapping(uint256 => string) private tokenCidById;
    mapping(address => bool) public isIssuer;

    event IssuerUpdated(address indexed issuer, bool allowed);
    event CertificateMinted(uint256 indexed tokenId, address indexed to, string cid);

    constructor() ERC721("ProofMint Certificate", "PMC") {}

    modifier onlyIssuer() {
        require(isIssuer[_msgSender()], "Not authorized issuer");
        _;
    }

    function addIssuer(address issuer) external onlyOwner {
        isIssuer[issuer] = true;
        emit IssuerUpdated(issuer, true);
    }

    function removeIssuer(address issuer) external onlyOwner {
        isIssuer[issuer] = false;
        emit IssuerUpdated(issuer, false);
    }

    function mintCertificate(address to, string memory cid) external onlyIssuer returns (uint256 tokenId) {
        tokenId = nextId++;
        _safeMint(to, tokenId);
        tokenCidById[tokenId] = cid;
        emit CertificateMinted(tokenId, to, cid);
    }

    function getCertificateCID(uint256 tokenId) external view returns (string memory) {
        return tokenCidById[tokenId];
    }
}
