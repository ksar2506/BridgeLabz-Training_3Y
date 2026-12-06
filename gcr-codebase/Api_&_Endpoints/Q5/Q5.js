var api = "http://localhost:3005/timetable";

function showTime() {
  var day = document.getElementById("day").value;
  var list = document.getElementById("list");
  var msg = document.getElementById("msg");
  list.innerHTML = "";
  msg.textContent = "";

  fetch(api + "?day=" + day)
    .then(function (res) {
      if (!res.ok) throw new Error("Request failed");
      return res.json();
    })
    .then(function (data) {
      if (data.length === 0) {
        msg.textContent = "No classes today.";
        return;
      }

      data.forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item.subject + " | " + item.faculty + " | " + item.time;
        list.appendChild(li);
      });
    })
    .catch(function () {
      msg.textContent = "Could not load timetable.";
    });
}

document.getElementById("day").addEventListener("change", showTime);
showTime();
