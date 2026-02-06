$(document).ready(function () {
  var envelope = $("#envelope");
  var btn_open = $("#open");
  var btn_reset = $("#reset");
  var letters = [
    "Hello, Sthandwa Sami",
    "Will you be my Valentine?",
    "Love,",
    "Matlala",
  ];

  function typeLetter() {
    $(".words").text("");
    let lineIndex = 0;
    let charIndex = 0;

    function type() {
      if (lineIndex < letters.length) {
        if (charIndex < letters[lineIndex].length) {
          $(".line" + (lineIndex + 1)).append(
            letters[lineIndex].charAt(charIndex),
          );
          charIndex++;
          setTimeout(type, 50);
        } else {
          lineIndex++;
          charIndex = 0;
          setTimeout(type, 300);
        }
      }
    }

    type();
  }

  function openEnvelope() {
    console.log("Opened");
    envelope.addClass("open").removeClass("close");
    spawnHearts();
    typeLetter();
  }
  function closeEnvelope() {
    envelope.addClass("close").removeClass("open");
    $(".hearts").empty();
    $(".words").text("");
  }
  function spawnHearts() {
    for (let i = 0; i < 8; i++) {
      const heart = $('<div class="heart"></div>');

      heart.css({
        left: 120 + Math.random() * 60 + "px",
        top: "120px",
        animationDuration: 2 + Math.random() * 2 + "s",
      });
      $(".hearts").append(heart);
      setTimeout(() => heart.remove(), 4000);
    }
  }
  envelope.click(openEnvelope);
  btn_open.click(openEnvelope);
  btn_reset.click(closeEnvelope);
});
