class Solution {
    isBinary(s) {
        // code here
        //  for(let i=0; i<s.length; i++){
        //      if(s[i] !== '0' && s[i] !== '1'){
        //          return false
        //      }
        //  }
        //  return true;
        
        // for(let ch of s){
        //     if(ch !== '0' && ch !== '1'){
        //         return false;
        //     }
        // }
        // return true ;
        
        let i=0;
        
        while(i<s.length){
            if(s[i]!=='0' && s[i]!=='1'){
               return false 
            }
            i++;
        }
        return true;
       
    }
    
    
}