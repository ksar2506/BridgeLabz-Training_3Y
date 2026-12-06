$(document).ready(function () {
  $(".product").click(function (e) {
    if (!$(e.target).hasClass("fav")) $(this).toggleClass("active");
  });

  $(".product").hover(
    function () { $(this).find(".details").show(); },
    function () { $(this).find(".details").hide(); }
  );

  $(".fav").click(function (e) {
    e.stopPropagation();
    $(this).toggleClass("selected");
  });

  $(".product[data-stock='no']").click(function () {
    alert("This product is out of stock!");
  });
});
