const axios = require('axios');
const BASE_URL = 'http://localhost:5000';

// Task 1: Get the book list available in the shop
async function getAllBooks() {
  const res = await axios.get(`${BASE_URL}/books`);
  console.log("Task 1 - All books:", res.data);
}

// Task 2: Get book by ISBN
async function getBookByISBN(isbn) {
  const res = await axios.get(`${BASE_URL}/books?isbn=${isbn}`);
  console.log(`Task 2 - Book with ISBN ${isbn}:`, res.data);
}

// Task 3: Get all books by author
async function getBooksByAuthor(author) {
  const res = await axios.get(`${BASE_URL}/books?author=${author}`);
  console.log(`Task 3 - Books by ${author}:`, res.data);
}

// Task 4: Get all books based on title
async function getBooksByTitle(title) {
  const res = await axios.get(`${BASE_URL}/books?title=${title}`);
  console.log(`Task 4 - Books titled ${title}:`, res.data);
}

// Task 5: Get book review
async function getReviewByISBN(isbn) {
  const res = await axios.get(`${BASE_URL}/reviews?isbn=${isbn}`);
  console.log(`Task 5 - Review for ISBN ${isbn}:`, res.data);
}

// Task 6: Register new user
async function registerUser(username, password) {
  const res = await axios.post(`${BASE_URL}/users`, { username, password });
  console.log(`Task 6 - Registered:`, res.data);
}

// Task 7: Login as registered user
async function loginUser(username, password) {
  const res = await axios.get(`${BASE_URL}/users?username=${username}&password=${password}`);
  if (res.data.length > 0) {
    console.log("Task 7 - Login successful:", res.data[0]);
    return res.data[0]; // return user object
  } else {
    console.log("Task 7 - Login failed");
    return null;
  }
}

// Task 8: Add/Modify a book review
async function addOrModifyReview(isbn, username, review) {
  const res = await axios.get(`${BASE_URL}/reviews?isbn=${isbn}&username=${username}`);
  if (res.data.length > 0) {
    // Modify
    const id = res.data[0].id;
    const update = await axios.put(`${BASE_URL}/reviews/${id}`, { isbn, username, review });
    console.log("Task 8 - Modified review:", update.data);
  } else {
    // Add
    const post = await axios.post(`${BASE_URL}/reviews`, { isbn, username, review });
    console.log("Task 8 - Added review:", post.data);
  }
}

// Task 9: Delete review added by user
async function deleteReview(isbn, username) {
  const res = await axios.get(`${BASE_URL}/reviews?isbn=${isbn}&username=${username}`);
  if (res.data.length > 0) {
    const id = res.data[0].id;
    await axios.delete(`${BASE_URL}/reviews/${id}`);
    console.log("Task 9 - Review deleted.");
  } else {
    console.log("Task 9 - No review found to delete.");
  }
}

// Task 10: Get all books – async callback
async function task10() {
  await getAllBooks();
}

// Task 11: Search by ISBN – using Promises
function task11(isbn) {
  axios.get(`${BASE_URL}/books?isbn=${isbn}`)
    .then(res => console.log("Task 11 - Search by ISBN:", res.data))
    .catch(err => console.error(err));
}

// Task 12: Search by Author
async function task12(author) {
  await getBooksByAuthor(author);
}

// Task 13: Search by Title
async function task13(title) {
  await getBooksByTitle(title);
}
// getAllBooks();
// getBookByISBN('1111');
// getBooksByAuthor("J.K. Rowling");
// getBooksByTitle("Game of Thrones");
// getReviewByISBN("1111");
// registerUser("testuser2", "testpass2");
// loginUser("testuser2", "testpass2");
// addOrModifyReview("1111", "testuser2", "This is a great book!");
// deleteReview("1111", "testuser2");
// task11('1111');
// task10();
// task12("J.K. Rowling");
task13("Game of Thrones");
