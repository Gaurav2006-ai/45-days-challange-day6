const quoteText = document.getElementById('quote');
const quoteAuthor = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote-btn');
const tweetQuoteBtn = document.getElementById('tweet-quote-btn');

const quotes = [
    {
        quote: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        quote: "Innovation distinguishes between a leader and a follower.",
        author: "Steve Jobs"
    },
    {
        quote: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt"
    },
    {
        quote: "The best way to predict the future is to create it.",
        author: "Peter Drucker"
    },
    {
        quote: "Life is what happens when you're busy making other plans.",
        author: "John Lennon"
    },
    {
        quote: "Get busy living or get busy dying.",
        author: "Stephen King"
    }
];

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];
    
    quoteText.textContent = randomQuote.quote;
    quoteAuthor.textContent = randomQuote.author;
    
    
    const tweetUrl = `https://twitter.com/intent/tweet?text="${randomQuote.quote}" - ${randomQuote.author}`;
    tweetQuoteBtn.setAttribute('href', tweetUrl);
}


generateQuote();


newQuoteBtn.addEventListener('click', generateQuote);