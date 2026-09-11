// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SocialGraph {
    mapping(address => string[]) private profiles;

    function addProfile(string calldata profileId) external {
        profiles[msg.sender].push(profileId);
    }

    function getProfiles(address user) external view returns (string[] memory) {
        return profiles[user];
    }
}
