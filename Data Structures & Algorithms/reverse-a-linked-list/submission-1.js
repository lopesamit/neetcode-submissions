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
     * @return {ListNode}
     */
    reverseList(head) {
        let result = null;
        while (head) {
            let pervious = head // 0.1.2.3.null
            head = head.next; // 1.2.3.null
            pervious.next = result; // 0.null
            result = pervious // 0.null

            console.log({head, pervious, result})

        }
        return result;
    }
}
