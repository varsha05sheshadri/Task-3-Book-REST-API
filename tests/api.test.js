const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../server");

async function withServer(run) {
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    await run(baseUrl);
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve()))
    );
  }
}

test("GET /books returns the in-memory book list", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/books`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.ok(Array.isArray(body.books));
    assert.ok(body.books.length >= 1);
    assert.equal(body.count, body.books.length);
  });
});

test("POST /books validates input and creates a book", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/books`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Test Book", author: "Test Author" })
    });
    const body = await response.json();

    assert.equal(response.status, 201);
    assert.equal(body.book.title, "Test Book");
    assert.equal(body.book.author, "Test Author");
    assert.ok(Number.isInteger(body.book.id));
  });
});

test("POST /books rejects missing fields", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/books`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Title only" })
    });
    assert.equal(response.status, 400);
  });
});

test("PUT /books/:id updates an existing book", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/books/1`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Updated Test Title" })
    });
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.book.title, "Updated Test Title");
  });
});

test("DELETE /books/:id removes an existing book", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/books/2`, { method: "DELETE" });
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.book.id, 2);

    const getResponse = await fetch(`${baseUrl}/books/2`);
    assert.equal(getResponse.status, 404);
  });
});

test("GET for a missing book returns 404", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/books/99999`);
    assert.equal(response.status, 404);
  });
});
