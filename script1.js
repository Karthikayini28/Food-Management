let isLogin = true;
let currentUser = null;

// Toggle Login/Signup
function toggleAuthMode() {
  isLogin = !isLogin;
  document.getElementById("title").innerText = isLogin ? "Login" : "Signup";
  document.getElementById("auth-btn").innerText = isLogin ? "Login" : "Signup";
  document.getElementById("toggle-msg").innerText = isLogin ? "Don't have an account?" : "Already have an account?";
  document.getElementById("toggle-btn").innerText = isLogin ? "Sign Up" : "Login";
}

// Handle login/signup
function handleAuth() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  if (!username || !password) return alert("All fields are required.");

  const users = JSON.parse(localStorage.getItem("users") || "{}");

  if (isLogin) {
    if (!users[username] || users[username] !== password) {
      return alert("Invalid credentials.");
    }
    currentUser = username;
    showDashboard();
  } else {
    if (users[username]) return alert("User already exists.");
    users[username] = password;
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful. Logging in...");
    currentUser = username;
    showDashboard();
  }
}

// Show Dashboard
function showDashboard() {
  document.getElementById("auth-section").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
  document.getElementById("loggedUser").innerText = currentUser;
  renderFoodList();
}

// Add Food
function addFood() {
  const name = document.getElementById("foodName").value.trim();
  const desc = document.getElementById("foodDesc").value.trim();
  const price = document.getElementById("foodPrice").value.trim();
  if (!name || !desc || !price) return alert("All fields are required.");

  const foods = JSON.parse(localStorage.getItem(`foods_${currentUser}`) || "[]");
  foods.push({ id: Date.now(), name, desc, price });
  localStorage.setItem(`foods_${currentUser}`, JSON.stringify(foods));
  document.getElementById("foodName").value = '';
  document.getElementById("foodDesc").value = '';
  document.getElementById("foodPrice").value = '';
  renderFoodList();
}

// Render Food List
function renderFoodList() {
  const list = document.getElementById("foodList");
  list.innerHTML = '';
  const foods = JSON.parse(localStorage.getItem(`foods_${currentUser}`) || "[]");

  foods.forEach(food => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.innerText = `${food.name} - ${food.desc} - ₹${food.price}`;
    li.appendChild(span);

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.className = "edit-btn";
    editBtn.onclick = () => editFood(food.id);
    li.appendChild(editBtn);

    const delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.onclick = () => deleteFood(food.id);
    li.appendChild(delBtn);

    list.appendChild(li);
  });
}

// Delete Food
function deleteFood(id) {
  let foods = JSON.parse(localStorage.getItem(`foods_${currentUser}`) || "[]");
  foods = foods.filter(food => food.id !== id);
  localStorage.setItem(`foods_${currentUser}`, JSON.stringify(foods));
  renderFoodList();
}

// Edit Food
function editFood(id) {
  const foods = JSON.parse(localStorage.getItem(`foods_${currentUser}`) || "[]");
  const food = foods.find(f => f.id === id);
  const newName = prompt("Enter new name:", food.name);
  const newDesc = prompt("Enter new description:", food.desc);
  const newPrice = prompt("Enter new price:", food.price);
  if (newName && newDesc && newPrice) {
    food.name = newName;
    food.desc = newDesc;
    food.price = newPrice;
    localStorage.setItem(`foods_${currentUser}`, JSON.stringify(foods));
    renderFoodList();
  }
}

// Logout
function logout() {
  currentUser = null;
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("auth-section").style.display = "block";
}
