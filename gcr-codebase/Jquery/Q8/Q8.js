$(document).ready(function () {
  var n = 5;

  $("#add").click(function () {
    n++;
    $("#posts").append("<article class='post'><h3>New Blog Post " + n + "</h3><p>This is a new post.</p></article>");
  });

  $("#featured").click(function () {
    $("#posts").prepend("<article class='post'><h3>Featured Post</h3><p>Our latest featured story.</p></article>");
  });

  $("#remove").click(function () {
    $("#posts .post").last().remove();
  });

  $("#tag").click(function () {
    $("#posts .post").first().before("<p class='tag'>New tag:</p>");
    $("#posts .post").first().after("<p class='tag'>#Featured</p>");
  });

  $("#posts .post").each(function () {
    if ($(this).text().toLowerCase().indexOf("cloud") !== -1) {
      $(this).addClass("highlight");
    }
  });
});
