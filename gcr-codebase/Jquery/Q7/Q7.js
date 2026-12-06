$(document).ready(function () {
  $("#search").keyup(function () {
    var word = $(this).val().toLowerCase();
    var count = 0;

    $("#courses li").each(function () {
      var course = $(this).text();
      if (course.toLowerCase().indexOf(word) !== -1) {
        $(this).show().css("background", word ? "yellow" : "");
        count++;
      } else {
        $(this).hide();
      }
    });

    $("#count").text(count + " courses found");
  });

  $("#clear").click(function () {
    $("#search").val("");
    $("#courses li").show().css("background", "");
    $("#count").text($("#courses li").length + " courses");
  });
});
