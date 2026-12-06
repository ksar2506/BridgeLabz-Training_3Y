$(document).ready(function () {
  var url = "http://localhost:3003/tasks";

  function loadTasks() {
    var choice = $("#filter").val();
    var params = {};

    if (choice === "completed") params.completed = true;
    else if (choice !== "all") params.priority = choice;

    $.get(url, params, function (data) {
      $("#tasks").empty();
      $("#msg").text("");

      if (data.length === 0) {
        $("#msg").text("No tasks found.");
        return;
      }

      $.each(data, function (i, task) {
        var li = $("<li>");
        var check = $("<input type='checkbox'>").prop("checked", task.completed);
        check.on("change", function () {
          $.ajax({
            url: url + "/" + task.id,
            method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({ completed: this.checked }),
            success: function () { task.completed = check.prop("checked"); },
            error: function () {
              check.prop("checked", task.completed);
              $("#msg").text("Could not update task.");
            }
          });
        });
        li.append(check).append(" " + task.title + " (" + task.priority + ")");
        $("#tasks").append(li);
      });
    }).fail(function () {
      $("#msg").text("Could not load tasks.");
    });
  }

  $("#filter").change(loadTasks);
  loadTasks();
});
