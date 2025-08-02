let items = [];
let numFriends = 0;

function setFriendCount() {
  numFriends = parseInt(document.getElementById("numFriends").value);
  if (!numFriends || numFriends <= 0) {
    alert("Please enter a valid number of friends.");
    return;
  }

  const select = document.getElementById("friendSelect");
  select.innerHTML = "";
  for (let i = 1; i <= numFriends; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = "Person " + i;
    select.appendChild(option);
  }

  document.getElementById("addItemSection").style.display = "block";
}

function addItem() {
  const product = document.getElementById("product").value;
  const price = parseFloat(document.getElementById("price").value);
  const person = parseInt(document.getElementById("friendSelect").value);

  if (!product || !price || !person) {
    alert("Please fill all fields!");
    return;
  }

  items.push({ product, price, person });
  updateTable();

  document.getElementById("product").value = "";
  document.getElementById("price").value = "";
}

function updateTable() {
  const tableBody = document.querySelector("#itemsTable tbody");
  tableBody.innerHTML = "";

  items.forEach((item, index) => {
    const row = `<tr>
      <td>${item.product}</td>
      <td>₹${item.price.toFixed(2)}</td>
      <td>Person ${item.person}</td>
      <td><button onclick="removeItem(${index})">❌</button></td>
    </tr>`;
    tableBody.innerHTML += row;
  });
}

function removeItem(index) {
  items.splice(index, 1);
  updateTable();
}

function calculateSplit() {
  const split = {};
  let total = 0;

  items.forEach(item => {
    total += item.price;
    if (!split[item.person]) {
      split[item.person] = { total: 0, products: [] };
    }
    split[item.person].total += item.price;
    split[item.person].products.push({ name: item.product, price: item.price });
  });

  let resultHTML = "<h3>Bill Split Result:</h3>";
  for (const person in split) {
    resultHTML += `<p><strong>Person ${person}</strong>: ₹${split[person].total.toFixed(2)}<br/>`;
    split[person].products.forEach(prod => {
      resultHTML += `&nbsp;&nbsp;&nbsp;&nbsp;${prod.name} - ₹${prod.price.toFixed(2)}<br/>`;
    });
    resultHTML += "</p>";
  }

  resultHTML += `<hr/><strong>Total:</strong> ₹${total.toFixed(2)}`;

  document.getElementById("result").innerHTML = resultHTML;
}
