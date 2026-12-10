class Solution {
    commonElements(a, b, c) {
        // code here
        let i=0;
        let j=0;
        let k=0;
        let result = [];
        
        while(i<a.length &&
        j<b.length &&
        k<c.length ){
            if(a[i]===b[j] && b[j]===c[k]){
                if(result.length === 0 || result[result.length-1] !== a[i]){
                    result.push(a[i]);
                }
                i++;
                j++;
                k++;
            }else if(a[i]<b[j]){
                i++;
            }else if(b[j]<c[k]){
                j++;
            }else{
                k++;
            }
        }
        
        return result;
        
    }
}