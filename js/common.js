$(document).ready(function(){
	//aos
	AOS.init({
		duration: 1200,
		once:true,
	});

	(function () {
        var box = document.querySelector('.about-result');
        if (!box) return;

        var targets = box.querySelectorAll('[data-count]');
        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) return; // 최종 숫자 그대로 표시

        var DURATION = 1400;
        var played = false;

        function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

        function countUp(el) {
            var end = parseInt(el.dataset.count, 10);
            var start = null;
            function step(now) {
            if (start === null) start = now;
            var p = Math.min((now - start) / DURATION, 1);
            el.textContent = Math.round(end * easeOutCubic(p));
            if (p < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        }

        function play() {
            if (played) return;
            played = true;
            observer.disconnect();
            targets.forEach(countUp);
        }

        // active 클래스가 붙는지 감시
        var observer = new MutationObserver(function () {
            if (box.classList.contains('aos-animate')) play();
        });

        // 시작 전에는 0으로
        targets.forEach(function (el) { el.textContent = '0'; });

        // 이미 active 상태면 바로 실행, 아니면 감시 시작
        if (box.classList.contains('active')) {
            play();
        } else {
            observer.observe(box, { attributes: true, attributeFilter: ['class'] });
        }
        })
    ();
    
    $('header .btn-menu').on('click', function(){
        $('header').toggleClass('is-open');
    });
    $('header nav a').on('click', function(){
        $('header').removeClass('is-open');   // 메뉴 클릭하면 닫기
    });

    /* 1. 타이핑 효과 */
    var typeText = 'Building clean, accessible web pages',
        typeIdx  = 0,
        $type    = $('#type');

    setTimeout(function f(){
        if(typeIdx <= typeText.length){
        $type.text(typeText.slice(0, typeIdx++));
        setTimeout(f, 70);
        }
    }, 2000);

    /* 2. 포트폴리오 스와이퍼 */
    var pad   = function(n){ return String(n).padStart(2, '0'); };
    var total = $('.work-swiper .swiper-slide').length;
    $('#tot').text(pad(total));

    var swiper = new Swiper('.work-swiper', {
        slidesPerView: 'auto',
        centeredSlides: true,
        spaceBetween: 24,
        loop: false,
        grabCursor: false,
        speed: 700,
        mousewheel: true,
        slideToClickedSlide: true,
        keyboard: { enabled: true },
        on: { init: update, slideChange: update }
    });

    function update(s){
        s = s || swiper;
        $('#cur').text(pad(s.activeIndex + 1));
        $('#prog').css('transform', 'scaleX(' + ((s.activeIndex + 1) / total) + ')');
    }

    $('#prev').on('click', function(){ swiper.slidePrev(); });
    $('#next').on('click', function(){ swiper.slideNext(); });

    /* 3. 커스텀 드래그 커서 */
    var $cursor = $('#cursor'),
        $area   = $('.work-swiper'),
        cx = 0, cy = 0, mx = 0, my = 0;

    $area
        .on('mousemove', function(e){
        mx = e.clientX;
        my = e.clientY;
        $cursor.addClass('is-on');
        })
        .on('mouseleave', function(){ $cursor.removeClass('is-on'); })
        .on('mousedown',  function(){ $cursor.addClass('is-down'); });

    $(window).on('mouseup', function(){ $cursor.removeClass('is-down'); });

    (function loop(){
        cx += (mx - cx) * .18;
        cy += (my - cy) * .18;
        $cursor.css({ left: cx + 'px', top: cy + 'px' });
        requestAnimationFrame(loop);
    })();
});

