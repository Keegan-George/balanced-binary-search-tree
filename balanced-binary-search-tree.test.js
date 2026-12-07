import { randomIntsArray } from "./helper-function.js";
import { Tree } from "./balanced-binary-search-tree";
import { test, expect, describe, beforeEach } from "@jest/globals";

let tree;

const NODE_DATA = [2, 1, 3, 5, 2, 4, 7, 1, 6];

describe("Positive cases", () => {
  beforeEach(() => {
    tree = new Tree(NODE_DATA);
  });

  test("verify initial tree", () => {
    const clean = [...new Set(NODE_DATA.toSorted())];
    const mid = clean[Math.floor(clean.length / 2)];

    expect(tree.root.data).toBe(mid);
    expect(tree.isBalanced()).toBe(true);

    const values = [];
    tree.inOrderForEach(tree.root, (n) => values.push(n));
    expect(values).toEqual(clean);
  });

  describe("includes", () => {
    test.each(NODE_DATA)("all values in tree: includes(%i) => true", (n) => {
      expect(tree.includes(n)).toBe(true);
    });

    test.each([-1, 0, 100])(
      "values not in tree: includes(%i) => false",
      (n) => {
        expect(tree.includes(n)).toBe(false);
      },
    );
  });

  describe("insert", () => {
    test("can insert new smallest value", () => {
      tree.insert(0);
      expect(tree.includes(0)).toBe(true);
      expect(tree.isBalanced()).toBe(true);

      const values = [];
      tree.inOrderForEach(tree.root, (n) => values.push(n));
      expect(values).toEqual([0].concat([...new Set(NODE_DATA.toSorted())]));
    });

    test("can insert new largest value", () => {
      tree.insert(10);
      expect(tree.includes(10)).toBe(true);
      expect(tree.isBalanced()).toBe(true);

      const values = [];
      tree.inOrderForEach(tree.root, (n) => values.push(n));
      expect(values).toEqual([...new Set(NODE_DATA.toSorted())].concat(10));
    });

    test("cannot insert duplicates", () => {
      tree.insert(1);
      tree.insert(1);
      tree.insert(1);

      const values = [];
      tree.inOrderForEach(tree.root, (n) => values.push(n));
      expect(values).toEqual([...new Set(NODE_DATA.toSorted())]);
    });
  });

  describe("height", () => {
    test("leaf node has height 0", () => {
      const tree = new Tree([1, 2, 3]);
      expect(tree.height(1)).toBe(0);
      expect(tree.height(3)).toBe(0);
    });

    test("root height equals longest path to a leaf", () => {
      const tree = new Tree([1, 2, 3]);
      expect(tree.height(2)).toBe(1);
    });

    test("returns undefined for missing node", () => {
      const tree = new Tree([1, 2, 3]);
      expect(tree.height(99)).toBeUndefined();
    });
  });

  describe("depth", () => {
    test("root depth is 0", () => {
      const tree = new Tree([1, 2, 3]);
      expect(tree.depth(2)).toBe(0);
    });

    test("child depth is 1", () => {
      const tree = new Tree([1, 2, 3]);
      expect(tree.depth(1)).toBe(1);
      expect(tree.depth(3)).toBe(1);
    });

    test("returns undefined for missing node", () => {
      const tree = new Tree([1, 2, 3]);
      expect(tree.depth(99)).toBeUndefined();
    });
  });

  describe("delete", () => {
    test("delete all nodes starting from leaves", () => {
      const tree = new Tree([1, 2, 3]);

      tree.deleteItem(3);

      let values = [];
      tree.inOrderForEach(tree.root, (n) => values.push(n));
      expect(values).toEqual([1, 2]);

      tree.deleteItem(2);

      values = [];
      tree.inOrderForEach(tree.root, (n) => values.push(n));
      expect(values).toEqual([1]);

      tree.deleteItem(1);
      expect(tree.root).toBeNull();
    });

    test("delete all nodes starting from node with one child", () => {
      const tree = new Tree([1, 2]);
      tree.deleteItem(1);

      let values = [];
      tree.inOrderForEach(tree.root, (n) => values.push(n));
      expect(values).toEqual([2]);

      tree.deleteItem(2);
      expect(tree.root).toBeNull();
    });

    test("delete root with two children", () => {
      const tree = new Tree([1, 2, 3, 4, 5, 6, 7]);
      tree.deleteItem(4);

      let values = [];
      tree.inOrderForEach(tree.root, (n) => values.push(n));
      expect(values).toEqual([1, 2, 3, 5, 6, 7]);
    });

    test("delete missing value does nothing", () => {
      const tree = new Tree([1, 2, 3]);
      tree.deleteItem(100);

      let values = [];
      tree.inOrderForEach(tree.root, (n) => values.push(n));
      expect(values).toEqual([1, 2, 3]);
    });
  });

  describe("rebalance", () => {
    test("rebalance left-heavy tree", () => {
      const tree = new Tree([3]);
      tree.insert(2);
      tree.insert(1);

      expect(tree.isBalanced()).toBe(false);
      tree.rebalance();
      expect(tree.isBalanced()).toBe(true);

      let values = [];
      tree.inOrderForEach(tree.root, (n) => values.push(n));
      expect(values).toEqual([1, 2, 3]);
    });

    test("rebalance right-heavy tree", () => {
      const tree = new Tree([1]);
      tree.insert(2);
      tree.insert(3);

      expect(tree.isBalanced()).toBe(false);
      tree.rebalance();
      expect(tree.isBalanced()).toBe(true);

      let values = [];
      tree.inOrderForEach(tree.root, (n) => values.push(n));
      expect(values).toEqual([1, 2, 3]);
    });

    test("rebalance uneven tree", () => {
      const tree = new Tree([6]);
      tree.insert(4);
      tree.insert(7);
      tree.insert(3);
      tree.insert(5);
      tree.insert(1);
      tree.insert(2);
      expect(tree.isBalanced()).toBe(false);
      tree.rebalance();
      expect(tree.isBalanced()).toBe(true);
    });

    test("rebalance balanced tree has no effect", () => {
      const tree = new Tree([1, 2, 3, 4, 5, 6, 7]);
      expect(tree.isBalanced()).toBe(true);
      tree.rebalance();

      let values = [];
      tree.inOrderForEach(tree.root, (n) => values.push(n));
      expect(values).toEqual([1, 2, 3, 4, 5, 6, 7]);
    });
  });

  describe("Tree traversal", () => {
    const tree = new Tree([1, 2, 3, 4, 5, 6, 7]);

    test("Create array of node values in level order (non-recursively)", () => {
      const levelOrderArray = [];
      tree.levelOrderForEach((n) => levelOrderArray.push(n));
      expect(levelOrderArray).toEqual([4, 2, 6, 1, 3, 5, 7]);
    });

    test("Create array of node values in level order", () => {
      const levelOrderRecArray = [];
      tree.levelOrderForEachRec(tree.root, (n) => levelOrderRecArray.push(n));
      expect(levelOrderRecArray).toEqual([4, 2, 6, 1, 3, 5, 7]);
    });

    test("Create array of node values in order", () => {
      const inOrderArray = [];
      tree.inOrderForEach(tree.root, (n) => inOrderArray.push(n));
      expect(inOrderArray).toEqual([1, 2, 3, 4, 5, 6, 7]);
    });

    test("Create array of node values in pre-order", () => {
      const preOrderArray = [];
      tree.preOrderForEach(tree.root, (n) => preOrderArray.push(n));
      expect(preOrderArray).toEqual([4, 2, 1, 3, 6, 5, 7]);
    });

    test("Create array of node values in post-order", () => {
      const postOrderArray = [];
      tree.postOrderForEach(tree.root, (n) => postOrderArray.push(n));
      expect(postOrderArray).toEqual([1, 3, 2, 5, 7, 6, 4]);
    });
  });
});

test("odin project - putting it all together", () => {
  const RANDOM_INTS = randomIntsArray(15, 0, 99);
  const tree = new Tree(RANDOM_INTS);

  expect(tree.isBalanced()).toBe(true);

  let values = [];
  tree.inOrderForEach(tree.root, (n) => values.push(n));
  expect(values).toEqual([...new Set(RANDOM_INTS.toSorted((a, b) => a - b))]);

  tree.insert(110);
  tree.insert(115);
  tree.insert(120);

  expect(tree.isBalanced()).toBe(false);

  tree.rebalance();

  expect(tree.isBalanced()).toBe(true);

  values = [];
  tree.inOrderForEach(tree.root, (n) => values.push(n));
  expect(values).toEqual(
    [...new Set(RANDOM_INTS.toSorted((a, b) => a - b))].concat([110, 115, 120]),
  );
});
