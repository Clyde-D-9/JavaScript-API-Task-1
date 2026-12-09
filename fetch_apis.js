// TODO: Store the API's base URL in a constant

const apiLink = "https://matthew-dean-brown.github.io/lifechoices_api/";

// TODO: Use fetch() with .then() to get all books and log them to the console

fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
    .then(response => response.json())
    .then(data => console.log(data.books))

// TODO: Rewrite the same request as an async function using async/await

const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function getBooks() {
    const response = await fetch(API_URL);
    const data = await response.json();
    console.log(data.books);
}
getBooks();

// TODO: Fetch a single book by its id and log its title and year using a template literal

const apiUrl = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function getSingleBook(id) {
    const response = await fetch(apiUrl);
    const data = await response.json();

    const book = data.books.find(book => book.id === id);

    console.log(`Book: ${book.title}, Year: ${book.year}`);
}

getSingleBook(9);

// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)

async function errorHandlingFetch(endpoint){
    try {
        const response = await fetch(`${apiLink}${endpoint}`);

        if (!response.ok){
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('An error has occured while fetching the data.', error.message);
    }
}
errorHandlingFetch('books/999')

// TODO: Fetch the authors and the members at the same time using Promise.all()
async function fetchAuthorsAndMembers() {
  try {
    const [authorsRes, membersRes] = await Promise.all([
      fetch(apiLink),
      fetch(apiLink)
    ]);

    const [authorsData, membersData] = await Promise.all([
      authorsRes.json(),
      membersRes.json()
    ]);

    console.log('Authors:', authorsData.authors);
    console.log('Members:', membersData.members);
  } catch (error) {
    console.error('Failed to load authors and members:', error.message);
  }
}

fetchAuthorsAndMembers();