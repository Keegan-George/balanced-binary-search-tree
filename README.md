# Balanced Binary Search Tree

A balanced binary search tree (BST) implementation that supports insertion, deletion, searching, traversal operations, height/depth calculation, balance checking, and rebalancing.


This project was completed as part of [The Odin Project's Full Stack JavaScript path](https://www.theodinproject.com/paths/full-stack-javascript) and involved implementing a BST from scratch.

## Installation

1. Clone the repository
2. Navigate to the project folder: `cd balanced-binary-search-tree`
3. Install dependencies: `npm install`
4. Run the test suite: `npm test`

## Usage

```js
import { Tree } from "./tree.js";

const tree = new Tree([1, 2, 3, 4, 5]);

tree.insert(6);

console.log(tree.includes(6));
// true

console.log(tree.isBalanced());
// true

tree.deleteItem(4);

console.log(tree.includes(4));
// false

console.log(tree.isBalanced());
// true
```

## Features

- Balanced BST construction from an array
- Automatic duplicate removal
- Node insertion and deletion
- Search operations
- Level-order traversal
- Preorder traversal
- Inorder traversal
- Postorder traversal
- Height and depth calculations
- Balance checking
- Tree rebalancing
- Comprehensive Jest unit tests
- Test-Driven Development (TDD)

## Technologies

- JavaScript
- Jest
