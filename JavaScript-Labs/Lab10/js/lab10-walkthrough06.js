/* Exercise 10.6: Hiệu ứng ẩn hiện (Fade) và trượt (Slide) */

$(function () {
   $("#btnFadeIn").click(function () {
      $("figure").fadeIn(1000);
   });
   $("#btnFadeOut").click(function () {
      $("figure").fadeOut(1000);
   });
   $("#btnFade").click(function () {
      $("figure").fadeToggle(500);
   });
   $("#btnSlideDown").click(function () {
      $("figure").slideDown("slow");
   });
   $("#btnSlideUp").click(function () {
      $("figure").slideUp("slow");
   });
   $("#btnSlide").click(function () {
      $("figure").slideToggle(2000);
   });
});
