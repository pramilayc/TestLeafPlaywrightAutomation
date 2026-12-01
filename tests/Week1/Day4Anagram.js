
function lengthOfLastWord(s) {
    let words = s.split(" ");

    let lastWord = words[words.length - 1];

    return lastWord.length;
}

console.log(lengthOfLastWord("Hello World"));
