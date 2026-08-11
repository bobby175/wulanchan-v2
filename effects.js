document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('openBtn');
    const overlay = document.getElementById('countdownOverlay');
    const number = document.getElementById('countdownNumber');
    const bgm = document.getElementById('bgm');

    if (!openBtn || !overlay || !number) return;

    // Menahan aksi buka sebentar untuk transisi 3-2-1 tanpa dekorasi ambient.
    const triggerBtn = openBtn.cloneNode(true);
    openBtn.replaceWith(triggerBtn);

    function showNumber(value) {
        number.classList.remove('popAnim');
        number.textContent = value;
        void number.offsetWidth;
        number.classList.add('popAnim');
    }

    triggerBtn.addEventListener('click', async (event) => {
        event.preventDefault();
        if (triggerBtn.disabled) return;

        triggerBtn.disabled = true;
        document.body.classList.add('countdown-loading');
        window.gojoMaster?.setState('awakening');

        if (bgm) {
            try {
                bgm.muted = true;
                await bgm.play();
                bgm.pause();
                bgm.currentTime = 0;
            } catch (error) {
                console.info('Audio akan dimulai setelah transisi.', error);
            }
        }

        overlay.style.display = 'flex';
        requestAnimationFrame(() => overlay.classList.add('show'));

        const sequence = ['3', '2', '1', 'GO'];
        let index = 0;
        showNumber(sequence[index]);

        const timer = setInterval(() => {
            index += 1;

            if (index < sequence.length) {
                showNumber(sequence[index]);
                return;
            }

            clearInterval(timer);
            overlay.classList.remove('show');

            setTimeout(() => {
                overlay.style.display = 'none';
                document.body.classList.remove('countdown-loading');
                triggerBtn.replaceWith(openBtn);

                if (bgm) {
                    bgm.muted = false;
                    bgm.volume = 0.75;
                    bgm.play().catch(() => {});
                }

                openBtn.click();
            }, 420);
        }, 900);
    });

    const giftBtn = document.getElementById('giftBtn');
    let giftAudio;

    if (giftBtn) {
        giftBtn.addEventListener('click', () => {
            if (!giftAudio) {
                giftAudio = new Audio('https://raw.githubusercontent.com/bobby175/audio/main/where.mp3');
            }
            giftAudio.play().catch(() => {});
        });
    }
});
