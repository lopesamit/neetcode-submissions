/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root) {

        const dfs = (root, currentDepth) => {
            if(!root) {
                return currentDepth;
            }
            return Math.max(dfs(root.left, currentDepth + 1), dfs(root.right, currentDepth + 1))
        }
        return dfs(root, 0)

    }
}
