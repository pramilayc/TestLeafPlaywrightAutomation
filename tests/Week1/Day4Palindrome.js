

function reverseString(str) {
    let reversed = "";
    let characters = str.split("");

    for (let i = characters.length - 1; i >= 0; i--) {
        reversed = reversed + characters[i];
    }

    return reversed;
}


function isPalindrome(str) {
    let reversed = reverseString(str);

    if (str === reversed) {
        return true;
    } else {
        return false;
    }
}


let str = "madam";

let reversedString = reverseString(str);

console.log("Original String: " + str);
console.log("Reversed String: " + reversedString);

if (isPalindrome(str)) {
    console.log(str + " is a Palindrome");
} else {
    console.log(str + " is not a Palindrome");
}
