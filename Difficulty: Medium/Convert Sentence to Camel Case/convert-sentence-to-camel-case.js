/**
 * @param {string} s
 * @returns {string}
 */

class Solution {
    convertToCamelCase(s) {
        // code here
        
        let result ='';
        let capitalizeNext = false;
        for(let i=0; i<s.length; i++){
            if(s[i] === " "){
              capitalizeNext = true;  
            }else if(capitalizeNext === true){
                result += s[i].toUpperCase();
                capitalizeNext = false;
            }else{
                result += s[i];
            }
        }
        
        return result;
        
    }
}