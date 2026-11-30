// This script will fetch quotes from the ZenQuotes API and display them on the page

// API endpoint for ZenQuotes
// Note: The API requires a proxy to bypass the same-origin policy when using LiveServer, so we're suing corsproxy.io
// Try removing the proxy and see what happens!
const API_URL = 'https://corsproxy.io/?url=https://zenquotes.io/api/random';
// Review the documentation for the API here: https://docs.zenquotes.io/zenquotes-documentation/#api-response

// DOM Elements
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteBtn = document.getElementById('new-quote-btn');

// Function to fetch a new quote from the API
async function fetchQuote() {
    newQuoteBtn.disabled = true;

    try {
       const response = await fetch(API_URL, { cache: 'no-store' });
       if (!response.ok) {
           throw new Error('Quote request failed: ' + response.status);
       }
            // Convert the response to JSON
       const quotes = await response.json();
        
            // Extract the quote and author from the response
       const quote = Array.isArray(quotes) ? quotes[0] : null;
    
       if (!quote || typeof quote.q !== 'string' || typeof quote.a !== 'string') {
           throw new Error('The API returned an invalid quote.');
       }
        
       // Update the DOM with the new quote and author
       displayQuote(quote.q, quote.a);
            
    } catch (error) {
        // Display a user-friendly error message on the page
        displayQuote('Could not load a quote. Please try again.', '');
    } finally {
        newQuoteBtn.disabled = false;
    }
}

// Function to display the quote and author in the DOM
function displayQuote(quote, author) {
    quoteText.textContent = quote;
    quoteAuthor.textContent = author;
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Load a quote when the page first loads
    fetchQuote();
    // It should call fetchQuote() when clicked
        newQuoteBtn.addEventListener('click', fetchQuote);
});
