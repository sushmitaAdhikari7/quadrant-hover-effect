$(document).ready(function () {

  $(".quadrant").hover(

    function () {

      let color = $(this).data("color");
      let emoji = $(this).data("emoji");

      $(this).css("background-color", color);

      // Properly encoded SVG cursor
      let svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40">
          <text y="28" font-size="28">${emoji}</text>
        </svg>
      `;

      let encoded = encodeURIComponent(svg);
      let cursorURL = `url("data:image/svg+xml,${encoded}") 20 20, auto`;

      $(this).css("cursor", cursorURL);
    },

    function () {

      $(this).css({
        "background-color": "",
        "cursor": "default"
      });

    }

  );

});
