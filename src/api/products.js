const productsEndpoint = "/api/products";

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Product request failed (${response.status}).`);
  }

  if (response.status === 204) return null;
  return response.json();
}

export function getProducts(signal) {
  return request(productsEndpoint, { signal });
}

export function createProduct(product) {
  return request(productsEndpoint, {
    method: "POST",
    body: JSON.stringify(product),
  });
}

export function updateProduct(product) {
  const { id, ...updates } = product;
  return request(`${productsEndpoint}/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(updates),
  });
}

export function deleteProduct(id) {
  return request(`${productsEndpoint}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
