$(document).ready(function () {
  var active = false;

  function removeTopic() {
    $(this).parent().remove();
  }

  $(".remove").on("click", removeTopic);

  $("#sub").click(function () {
    active = true;
    $("#status").text("Subscription successful. Notifications are enabled.").addClass("on");
  });

  $("#unsub").click(function () {
    active = false;
    $("#status").text("You have unsubscribed. Notifications are disabled.").removeClass("on");
  });

  $("#add").click(function () {
    var name = $("#newTopic").val().trim();
    if (name !== "") {
      var item = $("<li>").text(name + " ");
      var btn = $("<button>").text("Remove").addClass("remove");
      item.append(btn);
      $("#topics").append(item);
      btn.on("click", removeTopic);
      $("#newTopic").val("");
      $("#status").text("New topic added.");
    }
  });
});
