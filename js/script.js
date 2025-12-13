// $(document).ready()一個檔案只需要寫一次
$(function(){
    // 移除背景影片
    if( $(window).width() < 1025 ){
      $('.video-flower').remove();
    }

    // 切換 漢堡按鈕
    $('.hamburger').click( function(){
      // 加入 & 刪除class / css控制 三 & X
      $(this).toggleClass('is-active');
      // 加入 & 刪除class / css控制 顯示 & 隱藏
      $('.navigation').toggleClass('show');
    } );


    // 滑動至指定位置
    $('#navbar .menu a,footer a').click(function(){
        let btn = $(this).attr('href');
        let pos = $(btn).offset(); /* 抓元素相對座標位置(top,left) */
        $('html,body').animate({scrollTop:pos.top},1000);
    });

    // 滑動置頂
    $('#gotop').click(function(){
        $('html,body').animate({scrollTop:0},1000);
    });

    // 置頂按鈕淡出淡入
    $(window).scroll( function(){

        if( $(this).scrollTop() > 200 ){

            $('#gotop').stop().fadeTo('',1);

        } else {

            $('#gotop').stop().fadeOut();

        }

    });
});


///// Section-1 CSS-Slider /////    
  // Auto Switching Images for CSS-Slider
  function bannerSwitcher() {
    next = $('.sec-1-input').filter(':checked').next('.sec-1-input');
    if (next.length) next.prop('checked', true);
    else $('.sec-1-input').first().prop('checked', true);
  }

  var bannerTimer = setInterval(bannerSwitcher, 5000);

  $('nav .controls label').click(function() {
    clearInterval(bannerTimer);
    bannerTimer = setInterval(bannerSwitcher, 5000)
  });

//   jQuery Smoove
$('.smoove').smoove();


