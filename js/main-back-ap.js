'use strict';

/*ハンバーガーの動き */
$(function() {

  $('.c-hamburger').on('click',function() {
    $(this).toggleClass('active');
    $('.l-header-nav').toggleClass('active')
  });

  $('.l-header-nav_link').on('click',function() {
    $('.c-hamburger').removeClass('active');
    $('.l-header-nav').removeClass('active')
  });


});

// /*---------- ハンバーガーメニュー ----------*/
// const hamburger = document.querySelector(".m_hamburger");
// const navigation = document.querySelector("l_header-nav");
// // const body = document.querySelector(".js_body");

// // ハンバーガーをクリックしたら、、、
// hamburger.addEventListener( "click",() => {
// // それぞれに指定している
//     hamburger.classList.toggle("active");
//     navigation.classList.toggle("active");
//     // body.classList.toggle( "is-active");
// })

/*スクロールした時にheaderの色を変える */
$(function () {
  $(window).on('scroll', function () {
      if ($('.top_kv').height() < $(this).scrollTop()) {
          $('.js-header').addClass('change-color');
    } else {
          $('.js-header').removeClass('change-color');
    }
  });
});

/*画像の切り替え */
// $(function(){
$('.js-slick').slick({
  autoplay: true,
  arrows: false,
  dots: false,
  isfinite:true,
  // adaptiveHeight: true,
  // prevArrow: '<img src="../img/arrow-l-sp.svg" class="slide-arrow prev-arrow">',
  // nextArrow: '<img src="../img/arrow-r-sp.svg" class="slide-arrow next-arrow">',
  slidesToShow: 3,
  variableWidth: true,
  responsive: [
    {
      breakpoint: 768,
      settings:{
      slidesToShow: 1,
      },
    },
  ],
  cssEase: 'linear',
});
  // });

// 変数宣言と代入
var goTop = $(".c-fade-in");

// サイト上部ではボタンを非表示
goTop.hide();
// 100pxスクロールしたらボタン表示・100px以下ならボタン非表示
$ (window).scroll(function () {
  if ($(this).scrollTop() > 100) {
  // 0.3秒でフェードイン
  goTop.fadeIn(300);
} else {
  // 0.3秒でフェードアウト
  goTop.fadeOut(300);
}
});

// ボタンがクリックされたら1秒でページトップへ戻る
$(".fas").click(function () {
  $("body, html").animate({ scrollTop: 0}, 100);
  return false;
})


$(window).scroll(function() {
  scrollHeight = $(document).height();
  scrollPosition = $(window).height() + $(window).scrollTop(); 
  footHeight = $("l_.footer").innerHeight(); 
  if ( scrollHeight - scrollPosition  <= footHeight ) { 
    $(".fas-area").css({
      "position":"absolute", 
      "bottom": auto 
    });
  } else { 
    $(".fas-area").css({
        "position":"fixed", 
        "bottom": "0px" 
    });
  }
}
);