

function inscrire() {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let nomC = document.getElementById("nomC").value;
  let email = document.getElementById("email").value;

  // validation simple
  if (username  == "" || password=="" || email =="" || nomC =="") {
    alert("remplir les champs");
    return;
  }

  users.push({ nomC, username,email,password });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Inscription réussie !");
  document.getElementById("username").value ="";
document.getElementById("nomC").value="";
document.getElementById("password").value="";
document.getElementById("email").value="";
 
}

/*commande*/

let cart = [];

function addToCart(btn) {
  const id = btn.dataset.id;
  const name = btn.dataset.name;
  const price = parseInt(btn.dataset.price);
  const img=btn.dataset.img;
  const existing = cart.find(x => x.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, name, price,img, qty: 1 });
  updateCart();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCart();
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  updateCart();
}

function updateCart() {
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const count = cart.reduce((s, x) => s + x.qty, 0);
   const icon=document.querySelector('.icon');
   if(icon) icon.textContent=count;
  const cartotal= document.getElementById('cart-total');
  if(cartotal)cartotal.textContent = total.toLocaleString() + ' DA';
 const btncheckout= document.getElementById('btn-checkout');
 if(btncheckout)btncheckout.disabled = cart.length === 0;

  const body = document.getElementById('cart-body');
  if (cart.length === 0) {
    body.innerHTML = '<p style="text-align:center;color:#aaa;padding:40px">Panier vide</p>';
    return;
  }
  body.innerHTML = cart.map(item => `
    <div class="item">
      <div class="image"><img src=${item.img}"></div>
      <div class="ci-info">
        <p>${item.name}</p>
        <small>${item.price.toLocaleString()} DA</small>
        <div style="display:flex;gap:8px;align-items:center;margin-top:6px">
          <button onclick="changeQty('${item.id}',-1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty('${item.id}',1)">+</button>
        </div>
      </div>
      <button onclick="removeFromCart('${item.id}')" style="background:none;border:none;cursor:pointer;color:#ccc">✕</button>
    </div>`).join('');
}

function toggleCart() {
  document.querySelector('.cartech').classList.toggle('open');
}

function openCart() {
  document.querySelector('.cartech').classList.add('open');
}
function closeCart(){

  document.querySelector('.cartech').classList.remove('open');
}

/*commande*/
function confirmerCommande() {
  // Vérifie si quelqu'un est connecté
  let userConnecte = JSON.parse(localStorage.getItem("userConnecte")) || null;

  if (userConnecte) {
    // Déjà connecté → traiter la commande directement
    alert("Commande confirmée ! Merci " + userConnecte.username);
    // Ici tu peux ajouter la logique de sauvegarde de commande
  } else {
    // Pas connecté → afficher modal de connexion
    document.getElementById("modal-login").style.display = "flex";
  }
}

function connexionCommande() {
  let email = document.getElementById("login-email").value;
  let password = document.getElementById("login-password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(u => u.email === email && u.password === password);

  if (user) {
    // Connecté avec succès
    localStorage.setItem("userConnecte", JSON.stringify(user));
    document.getElementById("modal-login").style.display = "none";
    alert("Commande confirmée ! Merci " + user.username);
  } else {
    alert("Email ou mot de passe incorrect !");
  }
}

function allerInscription() {
  window.location.href = "inscription.html";
}