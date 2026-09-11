// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PostRegistry {
    struct Post {
        address author;
        string contentHash;
    }

    Post[] private posts;

    function createPost(string calldata contentHash) external {
        posts.push(Post({author: msg.sender, contentHash: contentHash}));
    }

    function totalPosts() external view returns (uint256) {
        return posts.length;
    }
}
