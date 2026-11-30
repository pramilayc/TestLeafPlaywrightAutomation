
// To reverse a given string
let str = "testleaf";
let reverse = " ";

function reverseString(str){
for(let i=str.length-1; i>=0; i--)
{
    reverse =reverse + str[i]
}
console.log("Reversed string is" + reverse )
}

reverseString(str)