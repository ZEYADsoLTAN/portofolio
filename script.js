window.addEventListener("scroll", function() {
  const navbar = document.querySelector(".bg-body-tertiary");
  if (window.scrollY > 50) { // بعد ما تنزل شوية
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});



  // نحدد كل اللينكات اللي بتبدأ بـ #
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault(); // منع القفز المباشر

      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth", // الحركة السلسة
          block: "start" // يبدأ من أول السكشن
        });
      }
    });
  });

