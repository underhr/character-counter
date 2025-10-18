/*
density structure:

#density-bar{
    .density-bar-row
    .letter
    .density-bar
        .bar-progress
    .density
}
*/

//when input is typed, use textarea.value to create statistics for each letter used.

//measure the number of characters, number of words, and number of sentences.

const textarea = document.getElementById('textarea');
const characterCount = document.getElementById('character-count');
const wordCount = document.getElementById('word-count');
const sentenceCount = document.getElementById('sentence-count');

textarea.addEventListener('input', calculate);

function calculate() {
    let input = textarea.value.trim();

    //character count
    characterCount.innerText = input.length || '00';

    //word count
    wordCount.innerText = countWords(input) || '00';

    //sentence count
    sentenceCount.innerText = countSentences(input) || '00';
}

function countWords(text) {
    if (text.length === 0) return 0;
    return text.trim().split(/\s+/).length;
}

function countSentences(text) {
    if (text.length === 0) return 0;
    const matches = text.match(/[^.!?]*[.!?]/g);
    return matches ? matches.length : 0;
}

function createBar() {
    
}

let alphabet = 'abcdefghijklmnopqrstuvwxyz';
let result = alphabet.match(/[^\s]*[]/g);
console.log(result);