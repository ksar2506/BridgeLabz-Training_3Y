$(document).ready(function () {
  var usedEmails = ["test@example.com"];

  $("#regForm").submit(function (e) {
    e.preventDefault();
    var name = $("#name").val().trim();
    var email = $("#email").val().trim();
    var pass = $("#password").val();
    var ok = true;

    $("input").css("border", "1px solid #aaa");
    $("#message").text("");

    if (name === "") {
      $("#name").css("border", "2px solid red");
      ok = false;
    }

    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(email) || usedEmails.indexOf(email.toLowerCase()) !== -1) {
      $("#email").css("border", "2px solid red");
      ok = false;
    }

    if (pass.length < 8) {
      $("#password").css("border", "2px solid red");
      ok = false;
    }

    if (ok) {
      usedEmails.push(email.toLowerCase());
      $("#message").text("Registration successful!");
      $("#regForm")[0].reset();
    } else {
      $("#message").css("color", "red").text("Please check the highlighted fields.");
    }
  });
});
