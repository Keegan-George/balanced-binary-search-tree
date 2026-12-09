/**
 * Represents a binary search tree (BST) containing unique values.
 *
 * The tree is initially constructed as a balanced BST from an
 * array of values. It provides methods for insertion, deletion,
 * traversal, searching, balance checking, and rebalancing.
 */
class Tree {
  /**
   * Creates a balanced binary search tree from the provided array.
   *
   * @param {number[]} [arr=[]] Initial values for the tree.
   */
  constructor(arr = []) {
    this.root = this.#buildTree(arr);
  }

  /**
   * Builds a balanced BST from an array by sorting values,
   * removing duplicates, and constructing the tree.
   *
   * @param {number[]} arr Values to insert into the tree.
   * @returns {Node|null} Root node of the constructed tree.
   */
  #buildTree(arr) {
    const sorted = [...arr].sort((a, b) => a - b); // to not modify the original array
    const unique = [...new Set(sorted)];

    return this.#createBST(unique, 0, unique.length - 1);
  }

  /**
   * Recursively constructs a balanced BST from a sorted array.
   *
   * @param {number[]} arr Sorted array of unique values.
   * @param {number} start Starting index.
   * @param {number} end Ending index.
   * @returns {Node|null} Root node of the subtree.
   */
  #createBST(arr, start, end) {
    if (start > end) {
      return null;
    }
    const mid = Math.floor((start + end) / 2);
    const node = new Node(arr[mid]);

    node.left = this.#createBST(arr, start, mid - 1);
    node.right = this.#createBST(arr, mid + 1, end);

    return node;
  }

  /**
   * Finds a node containing the specified value.
   *
   **@param {number} value Value to sea*ch for.
   * @returns {Node|null} Ma*ching node, or null if not found.
   **/
  #getNode(value) {
    let current = this.root;

    while (current) {
      if (current.data === value) {
        return current;
      }

      if (value < current.data) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return null;
  }

  /**
   * Prints the tree sideways to the console.
   *
   * @param {Node|null* [node=this.root]} Root node of the subtree to print.
   * @param {string} [prefix=""] Prefix used for formatting.
   * @param {boolean} [isLeft=true] Indicates whether the current node is a left child.
   * @returns {void}
   */
  prettyPrint(node = this.root, prefix = "", isLeft = true) {
    if (!node) {
      return;
    }

    this.prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
    this.prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
  }

  /**
   * Determines whether a value exists in the tree.
   *
   * @param {number} value Value to search for.
   * @returns {boolean} True if the value exists; otherwise false.
   */
  includes(value) {
    return this.#getNode(value) !== null;
  }

  /**
   * Inserts a value into the tree.
   * Duplicate values are ignored.
   *
   * @param {number} value Value to insert.
   * @returns {void}
   */
  insert(value) {
    if (!this.root) {
      this.root = new Node(value);
      return;
    }

    let current = this.root;

    while (current) {
      if (value === current.data) {
        return;
      }
      if (value < current.data) {
        if (!current.left) {
          current.left = new Node(value);
          return;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = new Node(value);
          return;
        }
        current = current.right;
      }
    }
  }

  /**
   * Removes a value from the tree if it exists.
   *
   * @param {number} value Value to remove.
   * @returns {void}
   */
  deleteItem(value) {
    this.root = this.#deleteNode(value, this.root);
  }

  /**
   * Recursively removes a value from a subtree.
   *
   * @param {number} value Value to remove.
   * @param {Node|null} node Current subtree root.
   * @returns {Node|null} New root of the subtree after deletion.
   */
  #deleteNode(value, node = this.root) {
    if (!node) {
      return null;
    }

    if (value < node.data) {
      node.left = this.#deleteNode(value, node.left);
      return node;
    }

    if (value > node.data) {
      node.right = this.#deleteNode(value, node.right);
      return node;
    }

    //one-child checks
    if (!node.left) {
      return node.right;
    }

    if (!node.right) {
      return node.left;
    }

    //two-children
    let predecessor = node.left;

    while (predecessor.right) {
      predecessor = predecessor.right;
    }

    node.data = predecessor.data;
    node.left = this.#deleteNode(predecessor.data, node.left);

    return node;
  }

  /**
   * Traverses the tree in level-order (breadth-first)
   * and executes a callback for each value.
   *
   * @param {Function} callback Function invoked for each node value.
   * @throws {Error} If callback is not a function.
   * @returns {void}
   */
  levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("Valid callback function must be provided.");
    }

    if (!this.root) {
      return;
    }

    const queue = [this.root];

    let current;
    while (queue.length) {
      current = queue.shift();
      callback(current.data);

      if (current.left) {
        queue.push(current.left);
      }

      if (current.right) {
        queue.push(current.right);
      }
    }
  }

  /**
   * Traverses the tree in level-order recursively and
   * executes a callback for each value.
   *
   * @param {Node|null} node Starting node.
   * @param {Function} callback Function invoked for each node value.
   * @param {Node[]} [queue=[]] Internal queue used during recursion.
   * @throws {Error} If callback is not a function.
   * @returns {void}
   */
  levelOrderForEachRec(node, callback, queue = []) {
    if (typeof callback !== "function") {
      throw new Error("Valid callback function must be provided.");
    }

    if (node) {
      queue.push(node);
    }

    if (queue.length === 0) {
      return;
    }

    const current = queue.shift();
    callback(current.data);

    if (current.left) {
      queue.push(current.left);
    }

    if (current.right) {
      queue.push(current.right);
    }

    this.levelOrderForEachRec(undefined, callback, queue);
  }

  /**
   * Traverses a subtree in preorder (node, left, right)
   * and executes a callback for each value.
   *
   * @param {Node|null} node Starting node.
   * @param {Function} callback Function invoked for each node value.
   * @throws {Error} If callback is not a function.
   * @returns {void}
   */
  preOrderForEach(node, callback) {
    if (typeof callback !== "function") {
      throw new Error("Valid callback function must be provided.");
    }

    if (!node) {
      return;
    }

    callback(node.data);
    this.preOrderForEach(node.left, callback);
    this.preOrderForEach(node.right, callback);
  }

  /**
   * Traverses a subtree in inorder (left, node, right)
   * and executes a callback for each value.
   *
   * @param {Node|null} node Starting node.
   * @param {Function} callback Function invoked for each node value.
   * @throws {Error} If callback is not a function.
   * @returns {void}
   */
  inOrderForEach(node, callback) {
    if (typeof callback !== "function") {
      throw new Error("Valid callback function must be provided.");
    }

    if (!node) {
      return;
    }

    this.inOrderForEach(node.left, callback);
    callback(node.data);
    this.inOrderForEach(node.right, callback);
  }

  /**
   * Traverses a subtree in postorder (left, right, node)
   * and executes a callback for each value.
   *
   * @param {Node|null} node Starting node.
   * @param {Function} callback Function invoked for each node value.
   * @throws {Error} If callback is not a function.
   * @returns {void}
   */
  postOrderForEach(node, callback) {
    if (typeof callback !== "function") {
      throw new Error("Valid callback function must be provided.");
    }

    if (!node) {
      return;
    }

    this.postOrderForEach(node.left, callback);
    this.postOrderForEach(node.right, callback);
    callback(node.data);
  }

  /**
   * Calculates the height of a node measured in edges.
   *
   * A leaf node has a height of 0.
   *
   * @param {number} value Value of the node.
   * @returns {number|undefined} Height of the node, or undefined if not found.
   */
  height(value) {
    const node = this.#getNode(value);

    if (!node) {
      return;
    }

    const heightLeft = this.height(node.left?.data);
    const heightRight = this.height(node.right?.data);

    // null child has height -1 so leaf nodes have height 0
    return Math.max(heightLeft ?? -1, heightRight ?? -1) + 1;
  }

  /**
   * Calculates the depth of a node measured in edges from the root.
   *
   * The root node has a depth of 0.
   *
   * @param {number} value Value of the node.
   * @returns {number|undefined} Depth of the node, or undefined if not found.
   */
  depth(value) {
    let current = this.root;
    let edges = 0;

    while (current) {
      if (current.data === value) {
        return edges;
      }

      if (value < current.data) {
        current = current.left;
      } else {
        current = current.right;
      }
      edges++;
    }
  }

  /**
   * Determines whether the tree is height-balanced.
   *
   * @returns {boolean} True if every subtree differs in height by at most one level.
   */
  isBalanced() {
    return this.#balancedTreeHeight(this.root) !== false;
  }

  /**
   * Computes the height of a subtree while simultaneously
   * checking whether it is balanced.
   *
   * Returns the subtree height when balanced, otherwise false.
   *
   * @param {Node|null} node Root node of the subtree.
   * @returns {number|false} Height if balanced; otherwise false.
   */
  #balancedTreeHeight(node) {
    if (!node) {
      return -1;
    }

    const heightLeft = this.#balancedTreeHeight(node.left);
    const heightRight = this.#balancedTreeHeight(node.right);

    if (heightLeft === false || heightRight === false) {
      return false;
    }

    if (Math.abs(heightLeft - heightRight) > 1) {
      return false;
    }

    return Math.max(heightLeft, heightRight) + 1;
  }

  /**
   * Rebuilds the tree into a balanced BST using the
   * current values stored in the tree.
   *
   * @returns {void}
   */
  rebalance() {
    const values = [];
    this.inOrderForEach(this.root, (n) => values.push(n));
    this.root = this.#buildTree(values);
  }
}

/**
 * Represents a node within a binary search tree.
 */
class Node {
  /**
   * Creates a tree node.
   *
   * @param {number} data Value stored in the node.
   */
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

export { Tree };
