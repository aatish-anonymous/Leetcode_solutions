/**
 * @param {number[]} arr
 * @returns {void}
 */

class Solution {
    reverseArray(arr) {
        // code here
        
        let leftPointer = 0;
        let rightPointer  = arr.length-1;
        
        while(leftPointer<rightPointer){
            let temp = arr[leftPointer];
            arr[leftPointer] = arr[rightPointer];
            arr[rightPointer] = temp;
            
            leftPointer++;
             rightPointer--;
        
        }
        
        return arr;
        
        
        
    //     let result = [];
        
    //   for(let i=arr.length-1; i>=0; i--){
    //      result.push(arr[i]);
    //   }
    //   return result;
    }
}