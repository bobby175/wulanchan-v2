document.addEventListener('DOMContentLoaded', () => {
 
    const openBtn = document.getElementById('openBtn');
    const countdownDays = document.getElementById('countdownDays');
    const countdownHours = document.getElementById('countdownHours');
    const countdownMinutes = document.getElementById('countdownMinutes');
    const countdownSeconds = document.getElementById('countdownSeconds');
    const countdownMessage = document.getElementById('countdownMessage');
    const birthdayCountdown = document.getElementById('birthdayCountdown');
    const BIRTH_MONTH = 0; 
    const BIRTH_DATE = 1;
    // Tetap bisa dibuka kapan saja untuk preview. Ubah ke true bila ingin dikunci.
    const LOCK_UNTIL_BIRTHDAY = false;
    

    function updateBirthdayCountdown() {
        const now = new Date();
        const currentYear = now.getFullYear();
        
        let nextBirthday = new Date(currentYear, BIRTH_MONTH, BIRTH_DATE);
        if (now.getMonth() > BIRTH_MONTH || (now.getMonth() === BIRTH_MONTH && now.getDate() > BIRTH_DATE)) {
            nextBirthday.setFullYear(currentYear + 1);
        }
        
        const diff = nextBirthday - now;
        const isBirthdayToday = now.getMonth() === BIRTH_MONTH && now.getDate() === BIRTH_DATE;
        
        if (isBirthdayToday || diff <= 0) {
            countdownDays.textContent = '00';
            countdownHours.textContent = '00';
            countdownMinutes.textContent = '00';
            countdownSeconds.textContent = '00';
            
            countdownMessage.innerHTML = '<strong>Hari istimewanya telah tiba.</strong><br>Sekarang sudah bisa dibuka.';
            countdownMessage.style.color = '#f53acaff';
            countdownMessage.style.textShadow = '0 0 10px #ffd700';
            
            openBtn.disabled = false;
            openBtn.style.opacity = "1";
            openBtn.style.cursor = "pointer";
            openBtn.innerHTML = 'Play';
            
            birthdayCountdown.style.background = 'rgba(255, 215, 0, 0.15)';
            birthdayCountdown.style.borderColor = '#ffd700';
            birthdayCountdown.style.boxShadow = '0 0 40px rgba(255, 215, 0, 0.6)';
            
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        countdownDays.textContent = days.toString().padStart(2, '0');
        countdownHours.textContent = hours.toString().padStart(2, '0');
        countdownMinutes.textContent = minutes.toString().padStart(2, '0');
        countdownSeconds.textContent = seconds.toString().padStart(2, '0');
        
        if (days === 0) {
            countdownMessage.innerHTML = 'Hampir tiba. Tinggal <strong>beberapa jam</strong> lagi.';
        } else if (days === 1) {
            countdownMessage.innerHTML = 'Besok adalah hari istimewa Wulan.';
        } else if (days < 7) {
            countdownMessage.innerHTML = `Tinggal <strong>${days} hari</strong> lagi menuju hari istimewa.`;
        } else {
            countdownMessage.innerHTML = 'Hari istimewa Wulan akan segera tiba.';
        }
        
        openBtn.disabled = LOCK_UNTIL_BIRTHDAY;
        openBtn.style.opacity = "1";
        openBtn.style.cursor = LOCK_UNTIL_BIRTHDAY ? "not-allowed" : "pointer";
        if (!LOCK_UNTIL_BIRTHDAY) openBtn.innerHTML = 'Play';
    }
    
    updateBirthdayCountdown();
    const countdownInterval = setInterval(updateBirthdayCountdown, 1000);

    function computeAgeDetailed(birthDate, now) {
        let years = now.getFullYear() - birthDate.getFullYear();
        let months = now.getMonth() - birthDate.getMonth();
        let days = now.getDate() - birthDate.getDate();

        if (days < 0) {
            const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += prevMonth.getDate();
            months -= 1;
        }
        if (months < 0) {
            months += 12;
            years -= 1;
        }

        return { years, months, days };
    }

    function updateBirthInfo() {
        const birthDate = new Date(2004, 0 , 1);
        const now = new Date();
        const daysName = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
        const birthDayName = daysName[birthDate.getDay()];
        const age = computeAgeDetailed(birthDate, now);
        const birthString = `${birthDayName}, 01 - 01 - 2004`;

        const parts = [];
        if (age.years) parts.push(`${age.years} Tahun`);
        if (age.months) parts.push(`${age.months} Bulan`);
        if (age.days || parts.length === 0) parts.push(`${age.days} Hari`);

        const bDateEl = document.getElementById("birthDate");
        const ageInfoEl = document.getElementById("ageInfo");
        if(bDateEl) bDateEl.innerText = `📅 Lahir: ${birthString}`;
        if(ageInfoEl) ageInfoEl.innerText = `🎂 Usia: ${parts.join(' ')}`;
    }

    function updateDateTime() {
        const dt = new Date();
        const daysName = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
        const dayName = daysName[dt.getDay()];
        const day = String(dt.getDate()).padStart(2, '0');
        const month = String(dt.getMonth() + 1).padStart(2, '0');
        const year = dt.getFullYear();
        const time = dt.toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
        const currentDtEl = document.getElementById("currentDateTime");
        if(currentDtEl) {
            currentDtEl.innerText = `📅 ${dayName}, ${day} - ${month} - ${year} — 🕐 ${time}`;
        }
        updateBirthInfo();
    }
    
    updateBirthInfo();
    updateDateTime();
    const dtInterval = setInterval(updateDateTime, 1000);

    const startScreen = document.getElementById("startScreen");
    const mobileWarning = document.getElementById('mobileWarning');
    const mobileWarningCancel = document.getElementById('mobileWarningCancel');
    const mobileWarningContinue = document.getElementById('mobileWarningContinue');
    const bgm = document.getElementById("bgm");
    const messageBox = document.getElementById("messageBox");
    const typedText = document.getElementById("typedText");
    const giftBtn = document.getElementById("giftBtn");
    const photoBoothBtn = document.getElementById("photoBoothBtn");
    const endScreen = document.getElementById("endScreen");
    const replayBtn = document.getElementById("replayBtn");
    const giftEndBtn = document.getElementById("giftEndBtn");
    const profilePhotoWrapper = document.getElementById("profilePhotoWrapper");
    const profilePhoto = document.querySelector('.profile-photo');
    const giftGif = document.querySelector('.gift-gif');
    const gojoBg = document.getElementById('gojoMasterBackground');
    const gojoBgEye = document.getElementById('gojoBgEye');
    const gojoBgDomain = document.getElementById('gojoBgDomain');
    const gojoBgStatus = document.getElementById('gojoBgStatus');
    const gojoBgLabel = document.getElementById('gojoBgLabel');
    const gojoGreetingVeil = document.getElementById('gojoGreetingVeil');
    const gojoGreetingFog = document.getElementById('gojoGreetingFog');

    const gojoStateCopy = {
        waiting: ['SIX EYES // STANDBY', 'CURSED ENERGY: WAITING'],
        awakening: ['SIX EYES // AWAKENING', 'LIMITLESS: OPENING'],
        limitless: ['SIX EYES // ONLINE', 'LIMITLESS: ENGAGED'],
        domain: ['DOMAIN // EXPANDING', 'UNLIMITED VOID'],
        'domain-complete': ['DOMAIN // COMPLETE', 'INFINITE VOID: READY'],
        honored: ['THE HONORED ONE', 'GOJO-MASTER // ONLINE'],
        gift: ['GIFT // UNSEALED', 'A LITTLE SURPRISE FOR WULAN'],
        game: ['CURSED ENERGY // PLAY', 'MOCHI DOMAIN ACTIVE'],
        booth: ['PHOTO BOOTH // READY', 'POSE THREE TIMES'],
        message: ['MESSAGE // OPEN', 'A SPECIAL EPISODE FOR WULAN']
    };

    function resetGojoVideo(video) {
        if (!video) return;
        video.pause();
        try { video.currentTime = 0; } catch (error) { /* video metadata belum siap */ }
    }

    function playGojoVideo(video) {
        if (!video) return;
        const playAttempt = video.play();
        if (playAttempt && typeof playAttempt.catch === 'function') playAttempt.catch(() => {});
    }

    function setGojoState(state) {
        if (!gojoBg) return;
        const nextState = gojoStateCopy[state] ? state : 'waiting';
        const copy = gojoStateCopy[nextState];
        gojoBg.dataset.state = nextState;
        if (gojoBgStatus) gojoBgStatus.textContent = copy[0];
        if (gojoBgLabel) gojoBgLabel.textContent = copy[1];

        if (nextState === 'waiting') {
            resetGojoVideo(gojoBgEye);
            resetGojoVideo(gojoBgDomain);
            return;
        }

        if (nextState === 'awakening') {
            resetGojoVideo(gojoBgDomain);
            playGojoVideo(gojoBgEye);
            return;
        }

        if (nextState === 'limitless') {
            resetGojoVideo(gojoBgDomain);
            return;
        }

        if (nextState === 'domain') {
            resetGojoVideo(gojoBgEye);
            playGojoVideo(gojoBgDomain);
            return;
        }

        if (nextState === 'domain-complete') {
            resetGojoVideo(gojoBgEye);
            gojoBgDomain?.pause();
            return;
        }

        resetGojoVideo(gojoBgEye);
        resetGojoVideo(gojoBgDomain);
    }

    if (gojoBgEye) {
        gojoBgEye.addEventListener('ended', () => {
            if (gojoBg?.dataset.state === 'awakening') setGojoState('limitless');
        });
    }
    if (gojoBgDomain) {
        gojoBgDomain.addEventListener('ended', () => {
            if (gojoBg?.dataset.state === 'domain') setGojoState('domain-complete');
        });
    }
    window.gojoMaster = { setState: setGojoState };

    const greetingFogContext = gojoGreetingFog?.getContext('2d');
    const greetingFog = {
        x: window.innerWidth * 0.5,
        y: window.innerHeight * 0.5,
        targetX: window.innerWidth * 0.5,
        targetY: window.innerHeight * 0.5,
        velocityX: 0,
        velocityY: 0,
        dpr: 1
    };

    function resizeGreetingFog() {
        if (!gojoGreetingFog || !greetingFogContext) return;
        greetingFog.dpr = Math.min(window.devicePixelRatio || 1, 2);
        gojoGreetingFog.width = Math.max(1, Math.floor(window.innerWidth * greetingFog.dpr));
        gojoGreetingFog.height = Math.max(1, Math.floor(window.innerHeight * greetingFog.dpr));
        gojoGreetingFog.style.width = `${window.innerWidth}px`;
        gojoGreetingFog.style.height = `${window.innerHeight}px`;
        greetingFogContext.setTransform(greetingFog.dpr, 0, 0, greetingFog.dpr, 0, 0);
    }

    function updateGreetingPointer(event) {
        if (!gojoGreetingVeil || event.pointerType === 'touch') return;
        greetingFog.targetX = event.clientX;
        greetingFog.targetY = event.clientY;
        gojoGreetingVeil.style.setProperty('--greet-x', `${event.clientX}px`);
        gojoGreetingVeil.style.setProperty('--greet-y', `${event.clientY}px`);
    }

    function drawGreetingFog() {
        if (!greetingFogContext || !gojoGreetingFog) return;

        const width = window.innerWidth;
        const height = window.innerHeight;
        const ctx = greetingFogContext;
        const previousX = greetingFog.x;
        const previousY = greetingFog.y;

        greetingFog.x += (greetingFog.targetX - greetingFog.x) * 0.12;
        greetingFog.y += (greetingFog.targetY - greetingFog.y) * 0.12;
        greetingFog.velocityX = greetingFog.x - previousX;
        greetingFog.velocityY = greetingFog.y - previousY;
        greetingFog.velocityX *= 0.92;
        greetingFog.velocityY *= 0.92;

        ctx.clearRect(0, 0, width, height);

        if (gojoBg?.dataset.state === 'message') {
            const speed = Math.min(1.8, Math.hypot(greetingFog.velocityX, greetingFog.velocityY) * 0.08 + 0.45);
            ctx.save();
            ctx.globalCompositeOperation = 'screen';

            for (let index = 0; index < 7; index += 1) {
                const trail = index / 6;
                const x = greetingFog.x - greetingFog.velocityX * index * 12;
                const y = greetingFog.y - greetingFog.velocityY * index * 12;
                const radius = (112 + index * 18) * speed;
                const cyan = ctx.createRadialGradient(x, y, 0, x, y, radius);
                cyan.addColorStop(0, `rgba(79, 216, 255, ${0.075 - trail * 0.006})`);
                cyan.addColorStop(0.28, `rgba(91, 108, 255, ${0.055 - trail * 0.004})`);
                cyan.addColorStop(1, 'rgba(79, 216, 255, 0)');
                ctx.fillStyle = cyan;
                ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);

                const purpleX = x - greetingFog.velocityY * 14 + Math.sin(index * 1.8) * 16;
                const purpleY = y + greetingFog.velocityX * 14 + Math.cos(index * 1.5) * 12;
                const purple = ctx.createRadialGradient(purpleX, purpleY, 0, purpleX, purpleY, radius * 0.72);
                purple.addColorStop(0, `rgba(180, 107, 255, ${0.045 - trail * 0.003})`);
                purple.addColorStop(1, 'rgba(180, 107, 255, 0)');
                ctx.fillStyle = purple;
                ctx.fillRect(purpleX - radius, purpleY - radius, radius * 2, radius * 2);
            }

            ctx.restore();
        }

        window.requestAnimationFrame(drawGreetingFog);
    }

    if (gojoGreetingFog && greetingFogContext) {
        resizeGreetingFog();
        window.addEventListener('resize', resizeGreetingFog, { passive: true });
        window.requestAnimationFrame(drawGreetingFog);
    }
    window.addEventListener('pointermove', updateGreetingPointer, { passive: true });
    
    const instagramUrl = "https://surl.li/hwpkxx";

    startScreen.style.display = "flex";
    messageBox.style.display = "none";
    endScreen.style.display = "none";

    const isMobileDevice = window.matchMedia('(max-width: 768px)').matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (mobileWarning && isMobileDevice) {
        mobileWarning.hidden = false;
        startScreen.setAttribute('aria-hidden', 'true');
        mobileWarningContinue?.focus();

        mobileWarningContinue?.addEventListener('click', () => {
            mobileWarning.hidden = true;
            startScreen.removeAttribute('aria-hidden');
            openBtn?.focus();
        });

        mobileWarningCancel?.addEventListener('click', () => {
            // Browser hanya mengizinkan window.close() untuk tab yang dibuka oleh script.
            try {
                window.open('', '_self');
                window.close();
            } catch (error) {
                // Gunakan fallback di bawah jika browser menolak penutupan tab.
            }

            window.setTimeout(() => {
                if (!window.closed) window.location.replace('about:blank');
            }, 120);
        });
    }
    if (giftBtn) giftBtn.style.display = "none";
    if (photoBoothBtn) photoBoothBtn.style.display = "none";
    typedText.textContent = "";
    setGojoState('waiting');

    let heartInterval = null;
    let emojiInterval = null;
    let balloonInterval = null;
    let cakeInterval = null;
    let confettiInterval = null; 
    let sparkleInterval = null;
    let animalInterval = null;
    let floatingHeartInterval = null;
    let i = 0;
    let typingTimeout = null;
    // Timer ini harus ikut dibatalkan saat berpindah halaman agar ending
    // lama tidak muncul kembali di atas tampilan yang baru.
    let endRevealTimeout = null;

    function preventImageDownload() {
        if (profilePhoto) {
            profilePhoto.addEventListener('contextmenu', function(e) { e.preventDefault(); showNoDownloadMessage(); return false; });
            profilePhoto.addEventListener('dragstart', function(e) { e.preventDefault(); return false; });
            profilePhoto.setAttribute('draggable', 'false');
        }
        if (giftGif) {
            giftGif.addEventListener('contextmenu', function(e) { e.preventDefault(); showNoDownloadMessage(); return false; });
            giftGif.addEventListener('dragstart', function(e) { e.preventDefault(); return false; });
            giftGif.setAttribute('draggable', 'false');
        }
        document.addEventListener('contextmenu', function(e) {
            if (e.target.tagName === 'IMG' || e.target.classList.contains('profile-photo-wrapper') || e.target.classList.contains('gift-gif-container')) {
                e.preventDefault(); showNoDownloadMessage(); return false;
            }
        });
        document.addEventListener('keydown', function(e) {
            if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); showNoDownloadMessage(); return false; }
            if (e.key === 'PrintScreen') { showNoDownloadMessage(); }
        });
    }
    
    function showNoDownloadMessage() {
        const message = document.createElement('div');
        message.innerHTML = '❌ Hayoo mau ngapain?!!';
        Object.assign(message.style, {
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            background: 'rgba(0, 0, 0, 0.8)', color: '#ff6b6b', padding: '15px 25px',
            borderRadius: '10px', zIndex: '9999', fontSize: '1.2rem', fontWeight: 'bold',
            boxShadow: '0 0 20px rgba(255, 0, 0, 0.5)', animation: 'fadeInOut 2s forwards'
        });
        
        const style = document.createElement('style');
        style.innerHTML = `@keyframes fadeInOut { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); } 20% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); } 40% { transform: translate(-50%, -50%) scale(1); } 80% { opacity: 1; } 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); } }`;
        document.head.appendChild(style);
        document.body.appendChild(message);
        setTimeout(() => {
            if (message.parentNode) message.parentNode.removeChild(message);
            if (style.parentNode) style.parentNode.removeChild(style);
        }, 2000);
    }

    function preventImageDownload() {
        if (profilePhoto) {
            profilePhoto.addEventListener('contextmenu', function(e) { e.preventDefault(); showNoDownloadMessage(); return false; });
            profilePhoto.addEventListener('dragstart', function(e) { e.preventDefault(); return false; });
            profilePhoto.setAttribute('draggable', 'false');
        }
        if (giftGif) {
            giftGif.addEventListener('contextmenu', function(e) { e.preventDefault(); showNoDownloadMessage(); return false; });
            giftGif.addEventListener('dragstart', function(e) { e.preventDefault(); return false; });
            giftGif.setAttribute('draggable', 'false');
        }
        document.addEventListener('contextmenu', function(e) {
            if (e.target.tagName === 'IMG' || e.target.classList.contains('profile-photo-wrapper') || e.target.classList.contains('gift-gif-container')) {
                e.preventDefault(); showNoDownloadMessage(); return false;
            }
        });
        document.addEventListener('keydown', function(e) {
            if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); showNoDownloadMessage(); return false; }
            if (e.key === 'PrintScreen') { showNoDownloadMessage(); }
        });
    }
    
    function showNoDownloadMessage() {
        const message = document.createElement('div');
        message.innerHTML = '❌ Hayoo mau ngapain?!!';
        Object.assign(message.style, {
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            background: 'rgba(0, 0, 0, 0.8)', color: '#ff6b6b', padding: '15px 25px',
            borderRadius: '10px', zIndex: '9999', fontSize: '1.2rem', fontWeight: 'bold',
            boxShadow: '0 0 20px rgba(255, 0, 0, 0.5)', animation: 'fadeInOut 2s forwards'
        });
        
        const style = document.createElement('style');
        style.innerHTML = `@keyframes fadeInOut { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); } 20% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); } 40% { transform: translate(-50%, -50%) scale(1); } 80% { opacity: 1; } 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); } }`;
        document.head.appendChild(style);
        document.body.appendChild(message);
        setTimeout(() => {
            if (message.parentNode) message.parentNode.removeChild(message);
            if (style.parentNode) style.parentNode.removeChild(style);
        }, 2000);
    }
    
    preventImageDownload();

    function openInstagram() {
        createInstagramClickEffect();
        setTimeout(() => { window.open(instagramUrl, '_blank'); }, 300);
    }

    function createInstagramClickEffect() {
        if (!profilePhoto) return;
        const originalBoxShadow = profilePhoto.style.boxShadow;
        profilePhoto.style.boxShadow = '0 14px 36px rgba(0, 0, 0, 0.35)';
        profilePhoto.style.transform = 'scale(1.03)';
        profilePhoto.style.borderColor = 'var(--garden-gold)';
        setTimeout(() => {
            profilePhoto.style.boxShadow = originalBoxShadow;
            profilePhoto.style.transform = 'scale(1)';
            profilePhoto.style.borderColor = 'var(--pink)';
        }, 400);
    }

    if(profilePhotoWrapper) profilePhotoWrapper.addEventListener('click', openInstagram);
    if(profilePhotoWrapper) profilePhotoWrapper.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openInstagram();
        }
    });

    openBtn.addEventListener("click", startExperience);

    function startExperience({ ignoreCountdown = false } = {}) {
        if (openBtn.disabled && !ignoreCountdown) {
            countdownMessage.innerHTML = '⏰ Belum waktunya! Tunggu sampai hari ulang tahun ya! 🎂';
            countdownMessage.style.color = '#ff6b6b';
            countdownMessage.style.animation = 'pulseText 0.5s 3';
            birthdayCountdown.style.animation = 'shake 0.5s 3';
            setTimeout(() => { birthdayCountdown.style.animation = ''; }, 1500);
            return;
        }
        
        clearInterval(countdownInterval);
        setGojoState('awakening');
        
        if (bgm) {
            bgm.volume = 1.0;
            bgm.play().then(() => {
                console.log("Audio playing successfully");
            }).catch(error => {
                console.warn("Autoplay prevented. Waiting for interaction.", error);
                document.body.addEventListener('click', () => {
                    bgm.play();
                }, { once: true });
            });
        }
        
        startScreen.style.display = "none";
        messageBox.style.display = "flex";
        messageBox.setAttribute('aria-hidden', 'false');

        typedText.textContent = "";
        i = 0;
        const toEndingBtn = document.getElementById('toEndingBtn');
        if (toEndingBtn) {
            toEndingBtn.style.display = "none";
            toEndingBtn.classList.remove("show");
        }
        
        typeMessage();

        if (heartInterval) clearInterval(heartInterval);
        if (emojiInterval) clearInterval(emojiInterval);
        if (balloonInterval) clearInterval(balloonInterval);
        if (cakeInterval) clearInterval(cakeInterval);
        if (confettiInterval) clearInterval(confettiInterval); 
        if (sparkleInterval) clearInterval(sparkleInterval);
        if (animalInterval) clearInterval(animalInterval);
        if (floatingHeartInterval) clearInterval(floatingHeartInterval);
    }

    const message =
        `Happy birthday, Wulan! 🎉

Semoga hari ini serame episode spesial anime: penuh tawa, makanan enak, dan kejutan kecil yang bikin senyum.

Di umur baru ini, semoga kamu makin sehat, makin bahagia, dan semua urusanmu dipermudah.

Tetap jadi Wulan yang seru, ya. Otanjoubi omedetou! ✨`;

    function typeMessage() {
        const toEndingBtn = document.getElementById('toEndingBtn');
        if (i < message.length) {
            typedText.textContent += message.charAt(i);
            i++;
            typingTimeout = setTimeout(typeMessage, 28);
        } else {
            if (toEndingBtn) {
                toEndingBtn.style.display = "inline-flex";
                toEndingBtn.classList.add("show");
                toEndingBtn.focus();
            }
        }
    }
  
    const endScreenEl = document.getElementById('endScreen'); 
    const toEndingBtn = document.getElementById('toEndingBtn');

    if (toEndingBtn) {
        toEndingBtn.addEventListener('click', () => {
            messageBox.style.display = 'none';
            messageBox.setAttribute('aria-hidden', 'true');
            endScreenEl.style.display = 'grid';
            setGojoState('honored');
            if (window.endTypingFrame) cancelAnimationFrame(window.endTypingFrame);
            window.endTypingFrame = requestAnimationFrame(() => {
                window.endTypingFrame = null;
                typeEndScreen();
            });
        });
    }

    window.birthdayApp = {
        resetViews: function ({ showStart = false } = {}) {
            if (typingTimeout) clearTimeout(typingTimeout);
            if (endRevealTimeout) {
                clearTimeout(endRevealTimeout);
                endRevealTimeout = null;
            }
            window.stopEndTyping?.();

            startScreen.style.display = showStart ? 'flex' : 'none';
            messageBox.style.display = 'none';
            messageBox.setAttribute('aria-hidden', 'true');
            endScreenEl.style.display = 'none';
            document.getElementById('msgModal')?.classList.remove('show');
            setGojoState(showStart ? 'waiting' : 'honored');
        },
        openUcapan: function () {
            startExperience({ ignoreCountdown: true });
            setGojoState('message');
        },
        openPesan: function () {
            startExperience({ ignoreCountdown: true });
            if (messageBox.style.display !== "none") {
                messageBox.style.display = 'none';
                messageBox.setAttribute('aria-hidden', 'true');
                endScreenEl.style.display = 'grid';
            }
            window.stopEndTyping?.();
            setGojoState('message');
            const messageModal = document.getElementById('msgModal');
            const messageInput = document.getElementById('userMessageInput');
            if (messageModal) messageModal.classList.add('show');
            if (messageInput) requestAnimationFrame(() => messageInput.focus());
        },
        closePesan: function () {
            document.getElementById('msgModal')?.classList.remove('show');
            messageBox.style.display = 'none';
            messageBox.setAttribute('aria-hidden', 'true');
            endScreenEl.style.display = 'grid';
            setGojoState('honored');
            if (window.endTypingFrame) cancelAnimationFrame(window.endTypingFrame);
            window.endTypingFrame = requestAnimationFrame(() => {
                window.endTypingFrame = null;
                typeEndScreen();
            });
        }
    };

    replayBtn.addEventListener("click", () => location.reload());

    document.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && startScreen.style.display !== "none") {
            const activeOpenButton = document.getElementById("openBtn");
            if (activeOpenButton && !activeOpenButton.disabled) activeOpenButton.click();
        }
    });

});

const endTexts = [
    "Hai, Apa kabar Wulan? Semoga lagi sangat bahagia yaaa ",
    "Thanks ya udah mau buka dan baca ini",
    "Oh iya soal pesan ini aku dulu bukan berniat untuk mengajak pacaran kok",
    "dulu cuma kepikiran gimana ya biar bisa temenenan ",
    "Aku kyak ngerasa malu bgt wkwkw yang kemaren, jarang ngobrol malah bilang gitu ahahah",
    "oh iya ini bikinnya cuma buat belajar aja kok",
    "masih mungkin kah bisa temenan lagi?, apa mungkin uda ada pacar ya sekarang? wkwkw",
    "sudah sangat lama tidak mendengar kabar wulan wkwk",
];

let endTypingRun = 0;
let endTypingTimers = [];

function stopEndTyping() {
    endTypingRun += 1;
    if (window.endTypingFrame) {
        cancelAnimationFrame(window.endTypingFrame);
        window.endTypingFrame = null;
    }
    endTypingTimers.forEach((timer) => {
        clearInterval(timer);
        clearTimeout(timer);
    });
    endTypingTimers = [];
    document.querySelectorAll("#endInner .typing-line").forEach((line) => {
        line.classList.remove("typing-cursor");
    });
}

window.stopEndTyping = stopEndTyping;

function typeEndScreen(){
    stopEndTyping();
    const run = endTypingRun;
    const lines = [...document.querySelectorAll("#endInner .typing-line")];
    lines.forEach((line) => { line.textContent = ""; });
    let idx = 0;

    function typeLine(){
        if(run !== endTypingRun || idx >= endTexts.length || !lines[idx]) return;
        const el = lines[idx]; const text = endTexts[idx]; let i = 0;
        el.textContent = ""; el.classList.add("typing-cursor");
        const timer = setInterval(()=>{
            if (run !== endTypingRun) {
                clearInterval(timer);
                return;
            }
            el.textContent += text.charAt(i); i++;
            if(i >= text.length){
                clearInterval(timer); el.classList.remove("typing-cursor");
                endTypingTimers = endTypingTimers.filter((activeTimer) => activeTimer !== timer);
                if (text.includes('soal pesan ini')) {
                    const word = 'pesan';
                    const wordIndex = text.indexOf(word);
                    const replyLink = document.createElement('a');
                    replyLink.href = 'https://bobby175.github.io/pesan/';
                    replyLink.target = '_blank';
                    replyLink.rel = 'noopener noreferrer';
                    replyLink.textContent = word;
                    replyLink.style.cssText = 'color:#b9e7ff; font-weight:700; text-decoration:underline; text-underline-offset:3px;';
                    el.textContent = text.slice(0, wordIndex);
                    el.append(replyLink, document.createTextNode(text.slice(wordIndex + word.length)));
                }
                idx++;
                const nextTimer = setTimeout(typeLine, 510);
                endTypingTimers.push(nextTimer);
            }
        }, 18);
        endTypingTimers.push(timer);
    }
    typeLine();
}

// Six-Eyes Custom Cursor tracking & interactive element states
(function initGojoCursor() {
    const gojoCursor = document.getElementById('gojoCursor');
    if (!gojoCursor) return;
    
    window.addEventListener('pointermove', (e) => {
        gojoCursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    }, { passive: true });
    
    document.addEventListener('mouseover', (e) => {
        const target = e.target.closest('a, button, [role="button"], .anime-chip, .gojo-hud-card, .btn');
        if (target) {
            gojoCursor.classList.add('hot');
        } else {
            gojoCursor.classList.remove('hot');
        }
    });
})();
