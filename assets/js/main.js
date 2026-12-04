// Dean Attali / Beautiful Jekyll 2020

var BeautifulJekyllJS = {

  bigImgEl : null,
  numImgs : null,

  init : function() {
    setTimeout(BeautifulJekyllJS.initNavbar, 10);

    // Shorten the navbar after scrolling a little bit down
    $(window).scroll(function() {
        if ($(".navbar").offset().top > 50) {
            $(".navbar").addClass("top-nav-short");
        } else {
            $(".navbar").removeClass("top-nav-short");
        }
    });

    // On mobile, hide the avatar when expanding the navbar menu
    $('#main-navbar').on('show.bs.collapse', function () {
      $(".navbar").addClass("top-nav-expanded");
    });
    $('#main-navbar').on('hidden.bs.collapse', function () {
      $(".navbar").removeClass("top-nav-expanded");
    });

    // show the big header image
    BeautifulJekyllJS.initImgs();

    BeautifulJekyllJS.initSearch();
  },

  initNavbar : function() {
    // Set the navbar-dark/light class based on its background color
    const rgb = $('.navbar').css("background-color").replace(/[^\d,]/g,'').split(",");
    const brightness = Math.round(( // http://www.w3.org/TR/AERT#color-contrast
      parseInt(rgb[0]) * 299 +
      parseInt(rgb[1]) * 587 +
      parseInt(rgb[2]) * 114
    ) / 1000);
    if (brightness <= 125) {
      $(".navbar").removeClass("navbar-light").addClass("navbar-dark");
    } else {
      $(".navbar").removeClass("navbar-dark").addClass("navbar-light");
    }
  },

  initImgs : function() {
    // Pages with several large images: start on a random one, then go through them in order.
    // The arrow buttons step forward and backward and wrap around at both ends.
    if ($("#header-big-imgs").length > 0) {
      BeautifulJekyllJS.bigImgEl = $("#header-big-imgs");
      BeautifulJekyllJS.numImgs = parseInt(BeautifulJekyllJS.bigImgEl.attr("data-num-img"), 10);
      var n = BeautifulJekyllJS.numImgs;
      var header = $(".intro-header.big-img");
      var cur = Math.floor(Math.random() * n) + 1;
      var timer = null;
      var fading = null;

      var first = BeautifulJekyllJS.getImgInfo(cur);
      BeautifulJekyllJS.setImg(first.src, first.desc);
      if (n < 2) { return; }

      var wrap = function(i) { return ((i - 1 + n) % n) + 1; };
      var prefetch = function(i) { new Image().src = BeautifulJekyllJS.getImgInfo(wrap(i)).src; };

      var schedule = function() {
        clearTimeout(timer);
        timer = setTimeout(function() { show(cur + 1); }, 6000);
      };

      var show = function(i) {
        cur = wrap(i);
        var info = BeautifulJekyllJS.getImgInfo(cur);
        if (fading) { fading.remove(); }
        var img = $("<div></div>").addClass("big-img-transition").css("background-image", 'url(' + info.src + ')');
        fading = img;
        header.prepend(img);
        setTimeout(function() { img.css("opacity", "1"); }, 50);
        setTimeout(function() {
          if (fading !== img) { return; }
          BeautifulJekyllJS.setImg(info.src, info.desc);
          img.remove();
          fading = null;
        }, 1050);
        prefetch(cur + 1);
        prefetch(cur - 1);
        schedule();
      };

      var prev = $('<button type="button" class="big-img-nav big-img-prev" aria-label="Previous picture">&#10094;</button>');
      var next = $('<button type="button" class="big-img-nav big-img-next" aria-label="Next picture">&#10095;</button>');
      prev.on("click", function() { show(cur - 1); });
      next.on("click", function() { show(cur + 1); });
      header.append(prev, next);

      prefetch(cur + 1);
      prefetch(cur - 1);
      schedule();
    }
  },

  getImgInfo : function(i) {
    return {
      src : BeautifulJekyllJS.bigImgEl.attr("data-img-src-" + i),
      desc : BeautifulJekyllJS.bigImgEl.attr("data-img-desc-" + i)
    }
  },

  setImg : function(src, desc) {
    $(".intro-header.big-img").css("background-image", 'url(' + src + ')');
    if (typeof desc !== typeof undefined && desc !== false) {
      $(".img-desc").text(desc).show();
    } else {
      $(".img-desc").hide();
    }
  },

  initSearch : function() {
    if (!document.getElementById("beautifuljekyll-search-overlay")) {
      return;
    }

    $("#nav-search-link").click(function(e) {
      e.preventDefault();
      $("#beautifuljekyll-search-overlay").show();
      $("#nav-search-input").focus().select();
      $("body").addClass("overflow-hidden");
    });
    $("#nav-search-exit").click(function(e) {
      e.preventDefault();
      $("#beautifuljekyll-search-overlay").hide();
      $("body").removeClass("overflow-hidden");
    });
    $(document).on('keyup', function(e) {
      if (e.key == "Escape") {
        $("#beautifuljekyll-search-overlay").hide();
        $("body").removeClass("overflow-hidden");
      }
    });
  }
};

// 2fc73a3a967e97599c9763d05e564189

document.addEventListener('DOMContentLoaded', BeautifulJekyllJS.init);
