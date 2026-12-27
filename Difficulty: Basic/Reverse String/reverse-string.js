class Solution {

    /**
     * @param {string} s
     * @return {string}
     */
    reverseString(s) {
        // code here
        let g="";
      for (let i=s.length-1;i>=0;i--)  {
          
         g=g+s[i]; 
      }
      return g;  
    }
}