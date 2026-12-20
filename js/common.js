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
});