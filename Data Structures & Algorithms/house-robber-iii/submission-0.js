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
    rob(root) {
        const memo = {}
        const dfs = (node) => {
            if (node === null) {
                return [0, 0];
            }
            // rob
            const left = dfs(node.left)
            const right = dfs(node.right)
            
            let current = node.val + left[1] + right[1]

            // skip
            let skip = Math.max(left[0], left[1]) + Math.max(right[0], right[1])

            return [current, skip]
        }   
        return Math.max(...dfs(root))
    }
}
