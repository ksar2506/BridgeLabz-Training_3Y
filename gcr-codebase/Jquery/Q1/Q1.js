$(document).ready(function () {
  var h = new Date().getHours();
  var msg = "Good Evening";
  if (h < 12) msg = "Good Morning";
  else if (h < 17) msg = "Good Afternoon";

  $("#greet").text(msg + ", welcome to our website!");

  $("#change").click(function () {
    $("#greet").text("Keep learning and keep moving forward!");
  });

  $("#toggle").click(function () {
    $("#welcome").toggle();
  });

  $("#greet").click(function () {
    alert("Thanks for visiting!");
  });
});
