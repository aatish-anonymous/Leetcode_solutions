/**
 * @param {number[]} arr
 * @returns {number[]}
 */

class Solution {
    getMinMax(arr) {
        // code here
        let largest = arr[0]
        let minimum = arr[0]
        
        
        
        for(let i=1; i<arr.length; i++){
            
          largest = (arr[i]>largest) ? arr[i] : largest;
          minimum = (arr[i]<minimum) ? arr[i] : minimum;
          
            // if(arr[i]>largest){
            //     largest = arr[i];
            // }
            // if(arr[i]<minimum){
            //     minimum = arr[i]
            // }
        }
        return [minimum,largest];
    }
}