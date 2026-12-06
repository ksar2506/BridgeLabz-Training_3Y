var root = "http://localhost:3004";

function getData() {
  Promise.all([
    fetch(root + "/users").then(function (r) {
      if (!r.ok) throw new Error("users");
      return r.json();
    }),
    fetch(root + "/orders").then(function (r) {
      if (!r.ok) throw new Error("orders");
      return r.json();
    }),
    fetch(root + "/products").then(function (r) {
      if (!r.ok) throw new Error("products");
      return r.json();
    })
  ]).then(function (data) {
    document.getElementById("users").textContent = data[0].length;
    document.getElementById("orders").textContent = data[1].length;
    document.getElementById("products").textContent = data[2].length;
    document.querySelectorAll(".number").forEach(function (el) {
      el.classList.remove("skeleton");
    });
  }).catch(function () {
    document.getElementById("warning").textContent = "Some data could not be loaded.";
    document.getElementById("users").textContent = "Unavailable";
    document.getElementById("orders").textContent = "Unavailable";
    document.getElementById("products").textContent = "Unavailable";
    document.querySelectorAll(".number").forEach(function (el) {
      el.classList.remove("skeleton");
    });
  });
}

getData();
