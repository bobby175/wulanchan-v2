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
            openBtn.innerHTML = 'Buka Sekarang';
            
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
        if (!LOCK_UNTIL_BIRTHDAY) openBtn.innerHTML = 'Buka Kejutan';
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
    
    const instagramUrl = "https://surl.li/hwpkxx";

    startScreen.style.display = "flex";
    messageBox.style.display = "none";
    endScreen.style.display = "none";
    giftBtn.style.display = "none";
    if (photoBoothBtn) photoBoothBtn.style.display = "none";
    typedText.textContent = "";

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
        giftBtn.style.display = "none";
        giftBtn.classList.remove("show");
        if (photoBoothBtn) {
            photoBoothBtn.style.display = "none";
            photoBoothBtn.classList.remove("show");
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

        // Dekorasi ambient sengaja tidak dijalankan agar tampilan tetap tenang.
    }

    const message =
        `Happy birthday, Wulan! 🎉

Semoga hari ini serame episode spesial anime: penuh tawa, makanan enak, dan kejutan kecil yang bikin senyum.

Di umur baru ini, semoga kamu makin sehat, makin bahagia, dan semua urusanmu dipermudah.

Tetap jadi Wulan yang seru, ya. Otanjoubi omedetou! ✨`;

    function typeMessage() {
        if (i < message.length) {
            typedText.textContent += message.charAt(i);
            i++;
            typingTimeout = setTimeout(typeMessage, 28); // Tetap manis tanpa membuat pembaca menunggu lama
        } else {
            giftBtn.style.display = "flex";
            giftBtn.classList.add("show");
            if (photoBoothBtn) {
                photoBoothBtn.style.display = "flex";
                photoBoothBtn.classList.add("show");
            }
            giftBtn.focus();
            if (window.innerWidth >= 1024) {
                giftBtn.style.setProperty("display", "flex", "important");
                if (photoBoothBtn) photoBoothBtn.style.setProperty("display", "flex", "important");
            }
        }
    }
  
    const choiceModal = document.getElementById('giftChoiceModal');
    const btnDirect = document.getElementById('btnDirectClaim');
    const btnPlay = document.getElementById('btnPlayGame');
    const btnCloseChoice = document.getElementById('btnCloseChoice');
    const arcadeContainer = document.getElementById('arcadeContainer');
    const btnExitGame = document.getElementById('btnExitGame');
    const endScreenEl = document.getElementById('endScreen'); 

    const DANA_LINK = "https://link.dana.id/ambil?c=s47cr5t2m&r=klVBKb";
    const WEB_LINK = "https://link.dana.id/ambil?c=s47cr5t2m&r=klVBKb";

    if(giftEndBtn) {
        giftEndBtn.addEventListener("click", function(event) {
            choiceModal.classList.add('show');
        });
    }

    btnCloseChoice.addEventListener('click', () => choiceModal.classList.remove('show'));

    btnDirect.addEventListener('click', () => {
        btnDirect.innerText = "Membuka...";
        setTimeout(() => {
            window.location.href = DANA_LINK;
            choiceModal.classList.remove('show');
        }, 100);
    });

    btnPlay.addEventListener('click', () => {
        choiceModal.classList.remove('show');
        arcadeContainer.style.display = 'block'; 
        window.arcadeGame.init(); 
    });

    btnExitGame.addEventListener('click', () => {
        arcadeContainer.style.display = 'none';
        endScreenEl.style.display = 'grid'; 
        window.arcadeGame.isPlaying = false; 
        window.arcadeGame.resetGame();
    });

    window.arcadeGame = {
        score: 0,
        target: 12,
        streak: 0,
        grid: document.getElementById('gameGrid'),
        scoreEl: document.getElementById('gameScore'),
        streakEl: document.getElementById('gameStreak'),
        feedbackEl: document.getElementById('gameFeedback'),
        isPlaying: false,
        peepTimer: null,
        feedbackTimer: null,
        
        init: function() {
            this.grid.innerHTML = ''; 
            for(let i=0; i<9; i++){
                let hole = document.createElement('div');
                hole.className = 'hole';
                hole.innerHTML = '<div class="character"></div>';
                hole.addEventListener('mousedown', () => this.bonk(hole)); 
                hole.addEventListener('touchstart', (e) => { e.preventDefault(); this.bonk(hole); });
                this.grid.appendChild(hole);
            }
            this.resetGame();
        },
        resetGame: function() {
            this.isPlaying = false;
            clearTimeout(this.peepTimer);
            clearTimeout(this.feedbackTimer);
            document.querySelectorAll('.hole').forEach(hole => hole.classList.remove('active', 'bonked'));
            this.switchScreen('s-intro');
            this.score = 0;
            this.streak = 0;
            this.updateScore();
        },
        switchScreen: function(id) {
            document.querySelectorAll('.screen-game').forEach(s => s.classList.add('hidden'));
            document.getElementById(id).classList.remove('hidden');
        },
        startGame: function() {
            clearTimeout(this.peepTimer);
            this.switchScreen('s-game');
            this.score = 0;
            this.streak = 0;
            this.updateScore();
            this.isPlaying = true;
            this.showFeedback('Mochi siap! Cari camilannya 🐾', 'cute');
            this.peepTimer = setTimeout(() => this.peepLoop(), 450);
        },
        peepLoop: function() {
            if(!this.isPlaying || this.score >= this.target) return;
            const holes = document.querySelectorAll('.hole');
            const randomHole = holes[Math.floor(Math.random() * holes.length)];
            const char = randomHole.querySelector('.character');
            const rng = Math.random();
            const treats = ["🍰", "🧁", "🍓", "⭐", "🍩"];
            if(rng < 0.22) {
                char.innerText = "🌧️";
                randomHole.dataset.type = "bad";
            } else if (rng > 0.84) {
                char.innerText = "🐱";
                randomHole.dataset.type = "mochi";
            } else {
                char.innerText = treats[Math.floor(Math.random() * treats.length)];
                randomHole.dataset.type = "good";
            }
            randomHole.classList.add('active');
            const speed = Math.max(430, 920 - (this.score * 24)) + Math.random() * 260;
            this.peepTimer = setTimeout(() => {
                randomHole.classList.remove('active');
                if(this.isPlaying && this.score < this.target) {
                    this.peepTimer = setTimeout(() => this.peepLoop(), 120 + Math.random() * 260);
                }
            }, speed);
        },
        bonk: function(hole) {
            if(!hole.classList.contains('active')) return;
            hole.classList.remove('active');
            hole.classList.add('bonked');
            setTimeout(() => hole.classList.remove('bonked'), 320);
            const type = hole.dataset.type;
            if(navigator.vibrate) navigator.vibrate(type === 'bad' ? [35, 30, 35] : 35);
            if(type === "bad") {
                this.score = Math.max(0, this.score - 2);
                this.streak = 0;
                this.showFeedback('Yah, awannya lagi bete… −2 🌧️', 'oops');
            } else {
                this.streak += 1;
                if(type === "mochi") {
                    this.score += 3;
                    this.showFeedback('Mochi ketemu! Bonus +3 🐱', 'bonus');
                } else {
                    this.score += 1;
                    this.showFeedback(this.randomPraise(), 'cute');
                }

                if(this.streak % 3 === 0) {
                    this.score += 2;
                    this.showFeedback(`Combo ${this.streak}×! Bonus +2 ✨`, 'combo');
                }
            }
            this.updateScore();
            if(this.score >= this.target) {
                this.isPlaying = false;
                clearTimeout(this.peepTimer);
                this.showFeedback('Pestanya siap! Mochi senang banget 🎉', 'combo');
                if (typeof confetti === 'function') {
                    confetti({ particleCount: 90, spread: 75, origin: { y: 0.65 }, colors: ['#ff78b7', '#bda7ff', '#fff1a8', '#ffffff'] });
                }
                setTimeout(() => { this.switchScreen('s-choose'); }, 850);
            }
        },
        updateScore: function() {
            this.scoreEl.innerText = this.score;
            this.streakEl.innerText = this.streak;
        },
        showFeedback: function(text, tone) {
            if(!this.feedbackEl) return;
            clearTimeout(this.feedbackTimer);
            this.feedbackEl.textContent = text;
            this.feedbackEl.className = `game-feedback show ${tone || 'cute'}`;
            this.feedbackTimer = setTimeout(() => this.feedbackEl.classList.remove('show'), 950);
        },
        randomPraise: function() {
            const praises = [
                'Nyam! Satu camilan aman 🍰',
                'Gercep banget! +1 ✨',
                'Mochi mencatat itu 🐾',
                'Cake secured! 🧁',
                'Wulan jago juga nih 💖'
            ];
            return praises[Math.floor(Math.random() * praises.length)];
        },
        openPrize: function() {
            const MAIN_PRIZE = "Voucher DANA Spesial 💸";
            const others = [
                "Traktir Jajan Favorit 🍜",
                "Cokelat Anti Bad Mood 🍫",
                "Voucher Satu Hari Bebas Ngambek 😚",
                "Pelukan Virtual Unlimited 🤗"
            ];
            let finalPrize = (Math.random() < 0.75) ? MAIN_PRIZE : others[Math.floor(Math.random() * others.length)];
            document.getElementById('prize-text').innerText = finalPrize;
            const btnWa = document.getElementById('btnGameWa');
            const btnClaim = document.getElementById('btnGameClaim');
            if(finalPrize === MAIN_PRIZE) { btnWa.style.display = "none"; btnClaim.style.display = "block"; } else { btnWa.style.display = "block"; btnClaim.style.display = "none"; }
            this.switchScreen('s-result');
        },
        claimDirectly: function() { window.location.href = WEB_LINK; },
        sendWA: function() {
            const btn = document.getElementById('btnGameWa');
            const originalText = "📤 Kirim ke WA";
            const prize = document.getElementById('prize-text').innerText;
            btn.innerHTML = "⏳ Sebentar..."; btn.disabled = true;
            const area = document.getElementById('capture-area');
            const waNumber = "628176082152"; 
            if (typeof html2canvas === 'undefined') { alert("Library error. Refresh."); btn.innerHTML = originalText; btn.disabled = false; return; }
            html2canvas(area, { scale: 3, useCORS: true, backgroundColor: null }).then(canvas => {
                const msg = `Halo! Aku selesai bantu Mochi menyiapkan pesta 🐱✨\nHadiahku: *${prize}*`;
                const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
                window.open(waLink, '_blank');
                btn.innerHTML = originalText; btn.disabled = false;
            }).catch(err => {
                const msgFallback = `Halo! Aku selesai bantu Mochi menyiapkan pesta 🐱✨\nHadiahku: *${prize}*`;
                window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msgFallback)}`, '_blank');
                btn.innerHTML = originalText; btn.disabled = false;
            });
        }
    };

    function createGiftAnimation() {
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 38,
                spread: 52,
                origin: { y: 0.72 },
                colors: ['#d2b06f', '#f3ead8', '#9fb3bd']
            });
        }
    }

    function spawnLove() {
        const love = document.createElement("div"); love.className = "love";
        const sizes = [16, 20, 24, 28, 32]; const colors = ["❤️", "💖", "💕", "💘", "💞"];
        love.innerHTML = colors[Math.floor(Math.random() * colors.length)];
        love.style.left = `${Math.random() * 100}vw`;
        love.style.fontSize = `${sizes[Math.floor(Math.random() * sizes.length)]}px`;
        love.style.opacity = (0.7 + Math.random() * 0.3).toString();
        const dur = 3000 + Math.random() * 2000; love.style.animationDuration = dur + "ms";
        document.body.appendChild(love); setTimeout(() => love.remove(), dur + 200);
    }
    function spawnEmoji() {
        const emojiList = ["🎉", "✨", "🌟", "🥳", "🎀"]; const emoji = document.createElement("div");
        emoji.className = "popEmoji"; emoji.innerHTML = emojiList[Math.floor(Math.random() * emojiList.length)];
        emoji.style.left = (Math.random() * 80 + 10) + "vw"; emoji.style.top = (Math.random() * 60 + 20) + "vh";
        document.body.appendChild(emoji); setTimeout(() => emoji.remove(), 600);
    }
    function spawnBalloon() {
        const balloon = document.createElement("div"); balloon.className = "balloon";
        const colors = ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4", "#feca57", "#ff9ff3", "#54a0ff"];
        balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.setProperty('--x-move', (Math.random() * 2 - 1).toFixed(2));
        balloon.style.left = Math.random() * 100 + "vw";
        document.body.appendChild(balloon); setTimeout(() => balloon.remove(), 8000);
    }
    function spawnCake() {
        const cake = document.createElement("div"); cake.className = "bouncing-cake"; cake.innerHTML = "🎂";
        cake.style.left = Math.random() * 80 + 10 + "vw"; document.body.appendChild(cake); setTimeout(() => cake.remove(), 6000);
    }
    function spawnSparkle() {
        const sparkle = document.createElement("div"); sparkle.className = "sparkle-message";
        sparkle.style.left = Math.random() * 100 + "vw"; sparkle.style.top = Math.random() * 100 + "vh";
        const colors = ["#ffffff", "#ffd700", "#ff6b6b", "#4ecdc4", "#ff9ff3"];
        sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        const size = 2 + Math.random() * 5; sparkle.style.width = size + "px"; sparkle.style.height = size + "px";
        sparkle.style.animationDelay = Math.random() * 1.5 + "s"; document.body.appendChild(sparkle); setTimeout(() => sparkle.remove(), 1500);
    }
    function spawnAnimal() {
        const animal = document.createElement("div"); animal.className = "cute-animal";
        const animals = ["🐰", "🐱", "🐶", "🐻", "🐼", "🦊", "🐨", "🐯", "🦁"];
        animal.innerHTML = animals[Math.floor(Math.random() * animals.length)];
        animal.style.setProperty('--x-move', (Math.random() * 2 - 1).toFixed(2));
        animal.style.left = Math.random() * 100 + "vw"; document.body.appendChild(animal); setTimeout(() => animal.remove(), 15000);
    }
    function spawnFloatingHeart() {
        const heart = document.createElement("div"); heart.className = "floating-heart";
        const hearts = ["❤️", "💖", "💕", "💘", "💞", "💓", "💗"];
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.setProperty('--x-move', (Math.random() * 2 - 1).toFixed(2));
        heart.style.left = Math.random() * 100 + "vw"; document.body.appendChild(heart); setTimeout(() => heart.remove(), 8000);
    }

    giftBtn.addEventListener("click", function(event) {
        createGiftAnimation(event);
        setTimeout(showEndScreen, 800);
    });

    function showEndScreen() {
        if (messageBox.style.display === "none") return;
        // Bersihkan interval
        if (heartInterval) clearInterval(heartInterval);
        if (emojiInterval) clearInterval(emojiInterval);
        if (balloonInterval) clearInterval(balloonInterval);
        if (cakeInterval) clearInterval(cakeInterval);
        if (confettiInterval) clearInterval(confettiInterval); 
        if (sparkleInterval) clearInterval(sparkleInterval);
        if (animalInterval) clearInterval(animalInterval);
        if (floatingHeartInterval) clearInterval(floatingHeartInterval);
        if (typingTimeout) clearTimeout(typingTimeout);

        messageBox.style.display = "none";
        messageBox.setAttribute('aria-hidden', 'true');
        endScreen.style.display = "grid";
        requestAnimationFrame(typeEndScreen);
        try { bgm.pause(); } catch (e) { }
    }

    window.birthdayApp = {
        openUcapan() {
            startExperience({ ignoreCountdown: true });
        },
        openHadiah() {
            startExperience({ ignoreCountdown: true });
            showEndScreen();
            choiceModal.classList.add('show');
        },
        openGame() {
            startScreen.style.display = 'none';
            messageBox.style.display = 'none';
            messageBox.setAttribute('aria-hidden', 'true');
            endScreen.style.display = 'none';
            choiceModal.classList.remove('show');
            arcadeContainer.style.display = 'block';
            window.arcadeGame.init();
        },
        openPesan() {
            startExperience({ ignoreCountdown: true });
            showEndScreen();
            const messageModal = document.getElementById('msgModal');
            const messageInput = document.getElementById('userMessageInput');
            if (messageModal) messageModal.classList.add('show');
            if (messageInput) requestAnimationFrame(() => messageInput.focus());
        }
    };

    replayBtn.addEventListener("click", () => location.reload());

    document.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && startScreen.style.display !== "none") {
            const activeOpenButton = document.getElementById("openBtn");
            if (activeOpenButton && !activeOpenButton.disabled) activeOpenButton.click();
        }
    });

    (function setupNeonTitle() {
        const title = document.getElementById("title");
        if (title) title.classList.add("neonTitle");
    })();
});

const endTexts = [
    "Hai, Wulan! Kalau kamu sudah sampai sini, berarti kejutan kecilnya berhasil dibuka 😆",
    "Makasih ya, tanpa sadar kamu bikin hari-hari kerja jadi lebih berwarna, meski kita nggak sering ngobrol.",
    "Jujur, pernah kepikiran pengin lebih akrab dan ngobrol santai di luar urusan kerja.",
    "Pas tahu kamu mungkin sudah dekat sama seseorang, aku pilih santai aja dan nggak ganggu. Jadi tenang, nggak perlu canggung kok.",
    "Yang paling penting sekarang: kamu sehat, bahagia, dan senyumnya makin sering muncul.",
    "Oh iya, ada hadiah kecil juga. Traktirannya pilih sendiri, biar aku aman dari tuduhan salah pilih wkwk.",
    "Mau langsung ambil boleh, mau lewat game dulu juga boleh. Siapa tahu hoki ulang tahunmu lagi gacor!",
    "Maaf kalau kejutannya sederhana. Foto Wulan aku ambil dari Instagram—semoga izin dadakannya diterima ya :v",
    "Sekali lagi, happy birthday! Semoga tahun ini jadi salah satu episode terbaikmu ✨"
];

function typeEndScreen(){
    const lines = document.querySelectorAll("#endInner .typing-line");
    let idx = 0;
    function typeLine(){
        if(idx >= endTexts.length) return;
        const el = lines[idx]; const text = endTexts[idx]; let i = 0;
        el.textContent = ""; el.classList.add("typing-cursor");
        const timer = setInterval(()=>{
            el.textContent += text.charAt(i); i++;
            if(i >= text.length){
                clearInterval(timer); el.classList.remove("typing-cursor");
                idx++; setTimeout(typeLine, 510);
            }
        }, 18);
    }
    typeLine();
}
