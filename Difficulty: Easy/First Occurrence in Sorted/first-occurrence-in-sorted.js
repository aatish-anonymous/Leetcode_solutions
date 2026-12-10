/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */

class Solution {
    firstSearch(arr, k) {
        // Code Here : its Binary search mean array is already sorted first of all we neeed
        //find a mid element and check its match with our target or not 
        //then we check if target wheather mid element<target or mid element>target
        
        let low = 0;
        let high = arr.length-1;
        let result = -1;
       while(low<=high){
            let  mid = Math.floor((low+high)/2);
            
            if(arr[mid]===k){
                result = mid;
                high = mid-1;
            }else if(arr[mid]<k){
                low = mid+1;
            }else{
                high = mid-1; 
           }
       }
       
       return result
    }
}


// Dry Run Behalf of this ...
// let arr = [10, 20, 30, 40, 50, 60, 70];
// let target = 60;