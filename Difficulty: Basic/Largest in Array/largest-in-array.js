
class Solution {
    /**
    * @param number[] arr

    * @returns number
    */
    largest(arr) {
        // code here
        let largestElement = arr[0];
        for(let i=1;  i<arr.length; i++){
            if(arr[i]>largestElement){
                largestElement = arr[i];
            }
        }
        
        return largestElement;
    }
}
