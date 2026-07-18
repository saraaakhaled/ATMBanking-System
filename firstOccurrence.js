function findFirstOccurrence(haystack, needle) {
    return haystack.indexOf(needle);
}
let haystack = prompt("Enter the main string:");
let needle = prompt("Enter the word to search:");
let result = findFirstOccurrence(haystack, needle);
console.log("Index: " + result);