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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {

        if (subRoot === null) return true;

        const dfs = (node) => {
            if (node === null){
                return false
            }
            if (node.val === subRoot.val && this.isSame(node, subRoot)) {
                return true
            }
            return dfs(node.left) || dfs(node.right)
            

        }
        return dfs(root)
    }

    isSame(p, q) {
        if (p === null && q === null) return true;
        if (p === null || q === null || p.val !== q.val) return false;

        return this.isSame(p.left, q.left) && this.isSame(p.right, q.right)
    }
}
