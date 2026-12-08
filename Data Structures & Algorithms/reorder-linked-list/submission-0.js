/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head) {
        const list = [];
        let node = head;
        while (node) {
            list.push(node)
            node = node.next
        }
        
        let res = new ListNode();
        let left = 0;
        let right = list.length - 1
        while(left <= right) {
            res.next = list[left]
            left++
            res = res.next 
            if (left <= right) {
                res.next = list[right];
                right--;
                res = res.next
            }
        }

        res.next = null;

    }
}
