const products = [
  { name: "Brigadeiro Gourmet Und: 5", price: 15.00 },
  { name: "Brigadeiro Und: 5", price: 12.00 },
  { name: "Cupcake", price: 8.00 },
  { name: "Torta de Chocolate", price: 60.00 },
  { name: "Trufados personalizados Und: 30", price: 30.00 },
  { name: "Ovos de pascoa recheados", price: 60.00  },
  { name: "Brownie Unid: 1", price: 5.00 },
  { name: "Donutts variados Und: 5", price: 20.00 },
  { name: "Sonho recheado Unid: 1", price: 5.00 },
  

];

let cart = [];

const productContainer = document.getElementById("products");

products.forEach((p, i) => {
  productContainer.innerHTML += `
    <div class="card">
      <img src="img/doce0${i + 1}.jpg">
      <h3>${p.name}</h3>
      <p>R$ ${p.price}</p>
      <button onclick="addToCart(${i})">Adicionar</button>
    </div>
  `;
});

function addToCart(i) {
  cart.push(products[i]);
  updateCart();
}

function updateCart() {
  document.getElementById("count").innerText = cart.length;

  let html = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price;
    html += `<p>${item.name} - R$ ${item.price}</p>`;
  });

  document.getElementById("cartItems").innerHTML = html;
  document.getElementById("total").innerText = total;
}

function openCart() {
  document.getElementById("cart").style.display = "flex";
}

function closeCart() {
  document.getElementById("cart").style.display = "none";
}

function toggleAddress() {
  const type = document.getElementById("deliveryType").value;
  document.getElementById("addressFields").style.display =
    type === "entrega" ? "block" : "none";
}

function sendWhats() {

  let msg = "Pedido:%0A";

  cart.forEach((item) => {
    msg += `- ${item.name} R$${item.price}%0A`;
  });

  msg += `%0ATotal: R$${document.getElementById("total").innerText}%0A`;

  const tipo = document.getElementById("deliveryType").value;

  const nome = document.getElementById("nome");
  const rua = document.getElementById("rua");
  const bairro = document.getElementById("bairro");
  const payment = document.getElementById("payment");
  const obs = document.getElementById("obs");

  msg += `Tipo: ${tipo}%0A`;

  if (tipo === "entrega") {
    msg += `Nome do Comprador: ${nome.value}%0A`;
    msg += `Endereço: ${rua.value}, ${bairro.value}%0A`;
  }

  msg += `Pagamento: ${payment.value}%0A`;
  msg += `Obs: ${obs.value}%0A`;

  window.open(`https://wa.me/5565996961459?text=${msg}`);
}

// HORARIO DE FUNCIONAMENTO

const agora = new Date();

const minutos = agora.getHours() * 60 + agora.getMinutes();

const dia = agora.getDay(); // 0 = domingo

const abertoHorario = minutos >= 420 && minutos <= 1350;

const abertoDia = dia === 5 || dia === 6 || dia === 0;

const aberto = abertoHorario && abertoDia;

const status = document.getElementById("statusLoja");

if (aberto) {
  status.textContent = "🟢 Aberto agora 7hrs as 18hrs segund - sab";
  status.classList.add("aberto");
} else {
  status.textContent = "🔴 Fechado - Abriremos em Breve!";
  status.classList.add("fechado");
}
