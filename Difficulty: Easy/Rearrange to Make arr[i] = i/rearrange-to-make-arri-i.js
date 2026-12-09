class Solution {
    modifyArray(arr) {
        // code here
        let result = new Array(arr.length).fill(-1);
        
        for(let i=0; i<arr.length; i++){
            if(arr[i]>=0 && arr[i]<arr.length){
                result[arr[i]] = arr[i]
            }
        }
        for (let i = 0; i <arr.length; i++) {
                    arr[i] = result[i];
                }
    }
}