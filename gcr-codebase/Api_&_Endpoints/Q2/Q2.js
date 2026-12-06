var api = "http://localhost:3002/employees";
var box = document.getElementById("employees");

function getEmployees() {
  var x = new XMLHttpRequest();
  x.open("GET", api);
  x.onload = function () {
    if (x.status >= 200 && x.status < 300) {
      var data = JSON.parse(x.responseText);
      box.innerHTML = "";
      data.forEach(function (emp) {
        var div = document.createElement("div");
        div.className = "emp";
        div.innerHTML = "<b>" + emp.name + "</b> - <span class='" + emp.status + "'>" + emp.status + "</span> ";
        var btn = document.createElement("button");
        btn.textContent = "Toggle Status";
        btn.onclick = function () { changeStatus(emp, div); };
        div.appendChild(btn);
        box.appendChild(div);
      });
    } else {
      box.textContent = "Could not load employees.";
    }
  };
  x.onerror = function () { box.textContent = "Could not connect to server."; };
  x.send();
}

function changeStatus(emp, div) {
  var oldStatus = emp.status;
  var newStatus = oldStatus === "active" ? "inactive" : "active";
  emp.status = newStatus;
  div.querySelector("span").textContent = newStatus;
  div.querySelector("span").className = newStatus;

  var x = new XMLHttpRequest();
  x.open("PATCH", api + "/" + emp.id);
  x.setRequestHeader("Content-Type", "application/json");
  x.onload = function () {
    if (x.status < 200 || x.status >= 300) {
      emp.status = oldStatus;
      div.querySelector("span").textContent = oldStatus;
      div.querySelector("span").className = oldStatus;
      document.getElementById("error").textContent = "Update failed. Status was reverted.";
    } else {
      document.getElementById("error").textContent = "";
    }
  };
  x.onerror = function () {
    emp.status = oldStatus;
    div.querySelector("span").textContent = oldStatus;
    div.querySelector("span").className = oldStatus;
    document.getElementById("error").textContent = "Network error. Status was reverted.";
  };
  x.send(JSON.stringify({ status: newStatus }));
}

getEmployees();
