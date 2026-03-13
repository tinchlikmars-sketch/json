let products = [];

async function getData() {
  const res = await fetch('https://raw.githubusercontent.com/madalievsardor/db.json/refs/heads/main/db.json');
  const data = await res.json();

  products = data.products;

  render(products);
}

function render(items) {
  const list = document.querySelector('.list');
  list.innerHTML = "";

  items.forEach(product => {
    const div = document.createElement("div");

    div.innerHTML = `
      <div class="box">
        <img class="img" src="${product.img}" alt="${product.name}">
        <p class="p1">${product.name}</p>
        <p class="p2">$${product.discount_price}</p>
        <p class="p3">${product.brand?.category || "No category"}</p>

        <div class="box2">
          <p>Stock: ${product.stock}</p>
          <p>Reviews: ${product.reviews}</p>
        </div>

        <button class="btn">Buy now</button>
      </div>
    `;

    list.appendChild(div);
  });
}

const search = document.querySelector("#search");

search.addEventListener("input", () => {
  const value = search.value.toLowerCase();

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(value)
  );

  render(filtered);
});

getData();