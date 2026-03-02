/** @format */
jQuery(document).ready(function () {
  Fancybox.bind("[data-fancybox]", {});
  if (window.innerWidth > 991) {
    AOS.init({
      once: true,
      duration: 600,
      easing: "ease-out",
    });
  } else {
    AOS.init({
      disable: true,
    });
  }

  function handleStickyHeader() {
    if (jQuery(window).scrollTop() > 0) {
      jQuery("header").addClass("header-sticky");
    } else {
      jQuery("header").removeClass("header-sticky");
    }
  }

  handleStickyHeader();
  jQuery(window).on("scroll", handleStickyHeader);

  const $menu = jQuery(".header-wrap .links");
  const animationDuration = 600;

  function closeMenu() {
    $menu.removeClass("open-menu").addClass("close-menu");
    setTimeout(function () {
      $menu.removeClass("show close-menu");
    }, animationDuration);
    jQuery("body").removeClass("no-scroll");
  }

  jQuery(".header-content .open-button").on("click", function () {
    $menu.removeClass("close-menu").addClass("show open-menu");
    jQuery("body").addClass("no-scroll");
  });
  jQuery(document).ready(function ($) {
    jQuery("nav > ul > li > a").on("click", function (e) {
      if (jQuery(window).width() <= 991) {
        let parent = jQuery(this).closest("li");
        let dropdown = parent.children(".dropdown");

        if (dropdown.length) {
          e.preventDefault();
          e.stopPropagation();

          jQuery("nav ul li")
            .not(parent)
            .removeClass("active")
            .children(".dropdown")
            .stop(true, true)
            .slideUp(300);

          parent.toggleClass("active");
          dropdown.stop(true, true).slideToggle(300);
        }
      }
    });
  });

  jQuery(".header-content .close-button").on("click", function () {
    closeMenu();
  });

  function getHeaderOffset() {
    return jQuery(".header-wrap header").outerHeight() || 0;
  }

  function scrollToHash(hash) {
    if (!hash) return;
    const $target = jQuery(hash);
    if (!$target.length) return;
    jQuery("html, body").animate(
      {
        scrollTop: $target.offset().top - getHeaderOffset(),
      },
      800
    );
    window.history.replaceState(null, "", window.location.pathname);
  }

  if (window.location.hash) {
    jQuery("html, body").scrollTop(0);
    setTimeout(function () {
      scrollToHash(window.location.hash);
    }, 300);
  }

  jQuery(document).on(
    "click",
    '.header-content .links a[href*="#"]',
    function (e) {
      const href = jQuery(this).attr("href");
      if (!href) return;

      const parts = href.split("#");
      if (parts.length < 2) return;

      const linkPath = parts[0];
      const targetHash = "#" + parts[1];
      const currentPath = window.location.pathname.split("/").pop();

      closeMenu();

      if (!linkPath || linkPath === currentPath) {
        if (jQuery(targetHash).length) {
          e.preventDefault();
          scrollToHash(targetHash);
        }
      }
    }
  );
});
