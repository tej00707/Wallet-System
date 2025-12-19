const BASE_URL = "http://localhost:3000/api";

async function request(endpoint, method = "GET", body, token) {
  const headers = {
    "Content-Type": "application/json"
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

export function signup(username, password) {
  return request("/auth/signup", "POST", { username, password });
}

export function signin(username, password) {
  return request("/auth/signin", "POST", { username, password });
}

export function getBalance(token) {
  return request("/account/balance", "GET", null, token);
}

export function transfer(token, to, amount) {
  return request("/account/transfer", "POST", { to, amount }, token);
}
