const fetch = require('node-fetch');

async function main() {
  const response = await fetch("http://localhost:3001/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "student@itqan.com", password: "password123" }),
  });

  const data = await response.json();
  console.log(JSON.stringify(data, null, 2));
}

main();
