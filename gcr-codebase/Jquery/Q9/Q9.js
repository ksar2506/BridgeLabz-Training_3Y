jq1(document).ready(function () {
  var slides = ["Carousel item 1", "Carousel item 2", "Carousel item 3"];
  var i = 0;

  setInterval(function () {
    i = (i + 1) % slides.length;
    jq1("#slide").text(slides[i]);
  }, 3000);

  jq1(".widget").click(function () {
    jq1(this).addClass("active").siblings(".widget").removeClass("active");
  });
});

jq2(document).ready(function () {
  jq2("#notice").click(function () {
    jq2("#modal").fadeIn();
  });

  jq2("#close").click(function () {
    jq2("#modal").fadeOut();
  });

  jq2(".widget").hover(
    function () { jq2(this).css("border-color", "blue"); },
    function () { jq2(this).css("border-color", "#aaa"); }
  );
});
