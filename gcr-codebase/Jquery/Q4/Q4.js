$(document).ready(function () {
  var banners = $(".banner");
  var current = 0;

  $("#hide").click(function () { banners.first().hide(); });
  $("#show").click(function () { banners.show(); });
  $("#slide").click(function () { banners.slideToggle(); });
  $("#fadeout").click(function () { banners.fadeOut(); });
  $("#fadein").click(function () { banners.fadeIn(); });

  banners.hide().eq(0).fadeIn();
  setInterval(function () {
    banners.eq(current).fadeOut(400, function () {
      current = (current + 1) % banners.length;
      banners.eq(current).fadeIn(400);
    });
  }, 5000);
});
