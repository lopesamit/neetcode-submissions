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
     * @return {number[][]}
     */


    levelOrder(root) {
        const res = [];
        const dfs = (node, level) => {
            if (node === null) {
                return;
            }
            if (res.length === level) {
                res.push([]);
            }
            res[level].push(node.val);
            dfs(node.left, level + 1)
            dfs(node.right, level + 1)

        }
        dfs(root, 0)
        return res
    }
}
