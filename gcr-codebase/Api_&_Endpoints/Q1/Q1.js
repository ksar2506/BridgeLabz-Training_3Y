$(document).ready(function () {
  var url = "http://localhost:3001/products";

  function loadProducts(word) {
    $("#loading").show();
    $("#results").empty();

    $.ajax({
      url: url,
      method: "GET",
      data: { q: word },
      success: function (data) {
        $("#loading").hide();

        if (data.length === 0) {
          $("#results").text("No products found");
          return;
        }

        $.each(data, function (i, p) {
          $("#results").append(
            "<div class='product'><img src='" + p.image + "' alt='" + p.name +
            "'><div><h3>" + p.name + "</h3><p>₹" + p.price + "</p></div></div>"
          );
        });
      },
      error: function () {
        $("#loading").hide();
        $("#results").text("Could not load products.");
      }
    });
  }

  loadProducts("");
  $("#search").on("keyup", function () {
    loadProducts($(this).val());
  });
});
