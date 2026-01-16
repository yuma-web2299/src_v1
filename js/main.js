'use strict';

/*ハンバーガーの動き */
$(function() {

  $('.c-hamburger-wrap').on('click',function() {
    $('.c-hamburger').toggleClass('active');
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
// $(function() {
// 	$('.js-slick').on('init', function(event, slick){
// 		console.log('.js-slick init');
// 		AOS.init(); // ここにAOSの命令やプログラムを書く
// 	});
// 	$('.js-slick').slick({ 
// 		// ここにslickのオプションを書く
// 	});
// });

// $(function(){
$('.js-slick').slick({
  autoplay: true,
  arrows: true,
  dots: false,
  infinite:true,
  adaptiveHeight: true,
  prevArrow: '<img src="img/arrow-l-sp.svg" class="slide-arrow prev-arrow">',
  nextArrow: '<img src="img/arrow-r-sp.svg" class="slide-arrow next-arrow">',
  slidesToShow: 1,
  slidesToScroll: 1,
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

$(function () {
  // 変数宣言と代入
  const fadeScroll = $(".c-fade-in");
  var pageTop = $(".fas-area");
  // サイト上部ではボタンを非表示
  fadeScroll.hide();
  // 100pxスクロールしたらボタン表示・100px以下ならボタン非表示
  $ (window).scroll(function () {
    if ($(this).scrollTop() > 100) {
    // 0.3秒でフェードイン
    fadeScroll.fadeIn(300);
    } else {
      // 0.3秒でフェードアウト
      fadeScroll.fadeOut(300);
    }
  });
  // ボタンがクリックされたら1秒でページトップへ戻る
  $(".fas-area").click(function () {
    $("body, html").animate({ scrollTop: 0}, 100);
    return false;
  });
  // フッター手前でストップ
  $(window).on("scroll", function () {
    var scrollHeight = $(document).height();
    var scrollPosition = $(window).height() + $(window).scrollTop();
    var footHeight = $("footer").innerHeight();
    if (scrollHeight - scrollPosition <= footHeight) {
      // ページトップボタンがフッター手前に来たらpositionをfixedからabsoluteに変更
      fadeScroll.css({
        position: "absolute",
        bottom: footHeight + "px",
      });
    } else {
      fadeScroll.css({
        position: "fixed",
        bottom: "0",
      });
    }
  });
});

// QAの項目でAでも開閉できるようにする
document.addEventListener("DOMContentLoaded", () => {
  const qaBoxes = document.querySelectorAll(".p-question_box");

  qaBoxes.forEach((box) => {
    const input = box.querySelector("input[type='checkbox']");
    const answer = box.querySelector(".p-question_answer");

    // A（回答）部分をクリックしたら input のチェックを外す
    answer.addEventListener("click", () => {
      if (input.checked) {
        input.checked = false;
      }
    });
  });
});