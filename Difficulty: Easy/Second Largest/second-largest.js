class Solution {
    getSecondLargest(arr) {
        // code here
        
        let largest = -1;
        let secondLargest = -1;
        
        for(let i=0; i<arr.length; i++){
            if(arr[i]>largest){
                secondLargest = largest;
                largest = arr[i];
            }else if(arr[i]>secondLargest && arr[i]<largest){
                secondLargest = arr[i];
            }
        }
        
        return secondLargest;
        
        //arr = [12, 35, 1, 10, 34, 1]
        
        
        // let largestElement  =  -Infinity;
        // let secondLargest =  -Infinity;
    
        // for(let i=0;  i<arr.length; i++){
        //     if(arr[i]>largestElement) { 
        //         secondLargest  = largestElement ;
        //         largestElement  = arr[i];
        // }else if(arr[i] > secondLargest && arr[i] < largestElement) {
        //         secondLargest = arr[i]
        //     }
        // }
        
        // return secondLargest === -Infinity ? -1 : secondLargest ;
    }
}