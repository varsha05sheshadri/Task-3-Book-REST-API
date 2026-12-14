<<<<<<< HEAD
# Task 3: Book Management REST API

A simple REST API built with **Node.js** and **Express.js** to perform CRUD (Create, Read, Update and Delete) operations on books. Book records are stored in an in-memory JavaScript array; no database is required.

## Technologies used

- Node.js
- Express.js
- JavaScript
- Postman (for API testing)

## Project structure

```text
Task-3-Book-REST-API/
├── server.js
├── package.json
├── .gitignore
├── README.md
├── postman/
│   └── Book-Management-API.postman_collection.json
└── tests/
    └── api.test.js
```

## Setup and run

1. Install [Node.js](https://nodejs.org/).
2. Open this project folder in VS Code.
3. Open the VS Code terminal (or PowerShell) in the project folder.
4. Install the dependency:

   ```bash
   npm install
   ```

5. Start the server:

   ```bash
   npm start
   ```

6. The API will run at `http://localhost:3000`.

To use Node's built-in watch mode during development:

```bash
npm run dev
```

## API endpoints

| HTTP method | Endpoint | Description | Success status |
|---|---|---|---|
| GET | `/books` | Retrieve all books | 200 OK |
| GET | `/books/:id` | Retrieve one book by ID | 200 OK |
| POST | `/books` | Add a new book | 201 Created |
| PUT | `/books/:id` | Update a book by ID | 200 OK |
| DELETE | `/books/:id` | Delete a book by ID | 200 OK |

The required task endpoints (GET, POST, PUT and DELETE) are all implemented. `GET /books/:id` is included as an additional convenience endpoint.

## Example requests

### Get all books

```http
GET http://localhost:3000/books
```

### Add a book

```http
POST http://localhost:3000/books
Content-Type: application/json
```

```json
{
  "title": "The Hobbit",
  "author": "J. R. R. Tolkien"
}
```

### Update a book

```http
PUT http://localhost:3000/books/1
Content-Type: application/json
```

```json
{
  "title": "The Alchemist - Updated",
  "author": "Paulo Coelho"
}
```

You can update either field or both fields.

### Delete a book

```http
DELETE http://localhost:3000/books/1
```

## Testing with Postman

1. Start the server using `npm start`.
2. Open Postman.
3. Import `postman/Book-Management-API.postman_collection.json`.
4. Run the requests in the collection. The collection uses `http://localhost:3000` as its base URL.

For POST and PUT requests, select **Body → raw → JSON** in Postman and provide a JSON body.

## Run automated tests

The project uses Node.js's built-in test runner and does not require an additional testing package.

```bash
npm test
```

## Validation and error handling

- A book must have a non-empty `title` and `author` when it is created.
- Invalid IDs return `400 Bad Request`.
- Requests for books that do not exist return `404 Not Found`.
- Invalid or malformed JSON returns `400 Bad Request`.
- Unknown routes return `404 Not Found`.

## Important note about in-memory storage

Books are stored in a JavaScript array while the server is running. Changes are not permanent: restarting the server resets the list to the sample books in `server.js`. This is intentional because the task specifies that no database is needed.

## Learning outcomes

This project demonstrates REST API basics, Express routing, HTTP methods, JSON request/response handling, middleware, CRUD operations and API testing.
=======
# Task-3-Book-REST-API
EST API for managing books using Node.js and Express.js
>>>>>>> 739fa1fefaaf69f9f4ca218670ef36858cb4ac7f
