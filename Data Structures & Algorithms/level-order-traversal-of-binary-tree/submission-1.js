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

    treeMap = {}

    levelOrder(root) {

        const dfs = (node, level) => {
            if (node === null) {
                return;
            }
            if (this.treeMap[level]) {
                this.treeMap[level].push(node.val)
            } else {
                this.treeMap[level] = [node.val]
            }
            dfs(node.left, level + 1)
            dfs(node.right, level + 1)

        }
        dfs(root, 1)
        return Object.values(this.treeMap)
    }

    

}
