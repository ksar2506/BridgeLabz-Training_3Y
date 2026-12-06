var api = "http://localhost:3006/users";

document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var msg = document.getElementById("msg");

  axios.get(api, { params: { email: email } })
    .then(function (res) {
      if (res.data.length > 0) {
        msg.textContent = "Email already registered.";
        return;
      }

      return axios.post(api, { name: name, email: email })
        .then(function () {
          msg.textContent = "Registration successful!";
          document.getElementById("form").reset();
        });
    })
    .catch(function () {
      msg.textContent = "Registration could not be completed.";
    });
});
