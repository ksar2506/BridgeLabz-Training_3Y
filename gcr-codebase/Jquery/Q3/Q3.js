$(document).ready(function () {
  $(".question").click(function () {
    $(this).next(".answer").toggle();
  });

  $(".question").hover(
    function () { $(this).css("color", "blue"); },
    function () { $(this).css("color", "black"); }
  );

  $(".question").dblclick(function () {
    $(".answer").hide();
  });

  $(".answer input").focus(function () {
    $(this).closest(".faq").find(".question").css("background", "#fff1b8");
  });

  $(".answer input").blur(function () {
    $(this).closest(".faq").find(".question").css("background", "");
  });
});
