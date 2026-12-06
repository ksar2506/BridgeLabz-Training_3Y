$(document).ready(function () {
  $(".manager").click(function () {
    $(this).siblings(".member").toggleClass("chosen");
  });

  $(".member").hover(
    function () { $(this).children(".contact").show(); },
    function () { $(this).children(".contact").hide(); }
  );

  $(".department h2").click(function () {
    $(this).parent().children(".team").children(".member").css("background", "#e8f5e9");
  });

  $("#random").click(function () {
    var all = $(".member:not(.manager)");
    var person = all.eq(Math.floor(Math.random() * all.length));
    person.addClass("chosen").siblings(".member").addClass("chosen");
  });

  $("#collapse").click(function () {
    $(".department").each(function () {
      var team = $(this).parent().find(".team");
      team.toggle();
    });
  });
});
