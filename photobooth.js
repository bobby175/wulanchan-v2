(() => {
    'use strict';

    const trigger = document.getElementById('photoBoothBtn');
    const modal = document.getElementById('photoBoothModal');
    const closeButton = document.getElementById('photoBoothClose');
    const sourceButton = document.getElementById('photoBoothSource');
    const input = document.getElementById('photoBoothInput');
    const canvas = document.getElementById('photoBoothCanvas');
    const previewButton = document.getElementById('photoBoothPreviewButton');
    const previewZoom = document.getElementById('photoBoothPreviewZoom');
    const previewZoomImage = document.getElementById('photoBoothPreviewZoomImage');
    const previewZoomClose = document.getElementById('photoBoothPreviewZoomClose');
    const video = document.getElementById('photoBoothVideo');
    const cameraTools = document.getElementById('photoBoothCameraTools');
    const captureButton = document.getElementById('photoBoothCapture');
    const cancelCameraButton = document.getElementById('photoBoothCancelCamera');
    const photoBoothCountdown = document.getElementById('photoBoothCountdown');
    const photoBoothCountdownNumber = document.getElementById('photoBoothCountdownNumber');
    const photoBoothCountdownLabel = document.getElementById('photoBoothCountdownLabel');
    const reviewButtons = Array.from(document.querySelectorAll('.photo-booth-remove-photo'));
    const resetButton = document.getElementById('photoBoothReset');
    const saveButton = document.getElementById('photoBoothSave');
    const status = document.getElementById('photoBoothStatus');
    const frameButtons = Array.from(document.querySelectorAll('.frame-option'));
    const layoutButtons = Array.from(document.querySelectorAll('.layout-option'));
    const stickerButtons = Array.from(document.querySelectorAll('.sticker-option'));

    if (!trigger || !modal || !canvas) return;

    const context = canvas.getContext('2d');
    const themes = {
        birthday: {
            colors: ['#ffc2d8', '#c8bbff', '#ffe39a'],
            ink: '#43355f',
            label: 'BIRTHDAY MODE',
            symbol: '✦',
            motif: 'confetti',
            panelSide: 'right'
        },
        gojo: {
            colors: ['#aee6ff', '#c8bbff', '#111735'],
            ink: '#20264a',
            label: 'LIMITLESS MODE',
            symbol: '∞',
            motif: 'limitless',
            character: 'gojo',
            panelSide: 'right',
            panelScale: 1.15
        },
        giyu: {
            colors: ['#bfeaff', '#5aa6c7', '#6e2939'],
            ink: '#173a52',
            label: 'WATER HASHIRA',
            symbol: '水',
            motif: 'water',
            character: 'giyu',
            panelSide: 'left',
            panelScale: 2.15
        },
        muichiro: {
            colors: ['#d8fff7', '#76dac8', '#263d42'],
            ink: '#234c59',
            label: 'MIST HASHIRA',
            symbol: '霞',
            motif: 'mist',
            character: 'muichiro',
            panelSide: 'right',
            panelScale: 1.9
        },
        dazai: {
            colors: ['#ead9be', '#c9b49a', '#53445f'],
            ink: '#3e3446',
            label: 'NO LONGER HUMAN',
            symbol: '人',
            motif: 'bandage',
            character: 'dazai',
            panelSide: 'right',
            panelScale: 2.1
        },
        levi: {
            colors: ['#e7eee8', '#819681', '#253b31'],
            ink: '#253b31',
            label: 'WINGS OF FREEDOM',
            symbol: '翼',
            motif: 'wings',
            character: 'levi',
            panelSide: 'left',
            panelScale: 1.45
        },
        sakura: {
            colors: ['#ffd4e5', '#fff0c9', '#c8bbff'],
            ink: '#6a3b62',
            label: 'SAKURA DREAM',
            symbol: '桜',
            motif: 'sakura',
            panelSide: 'left'
        },
        neon: {
            colors: ['#72f6ff', '#8f75ff', '#ff69c9'],
            ink: '#171b4b',
            label: 'NEON POP',
            symbol: '✦',
            motif: 'neon',
            panelSide: 'right',
            character: 'gojo',
            panelScale: 1.2
        },
        galaxy: {
            colors: ['#17163f', '#5943a4', '#e982c9'],
            ink: '#fff8ed',
            label: 'GALAXY NIGHT',
            symbol: '★',
            motif: 'galaxy',
            panelSide: 'left',
            character: 'muichiro',
            panelScale: 1.4
        },
        candy: {
            colors: ['#ffd1e7', '#ffe59c', '#ff9fc8'],
            ink: '#673b63',
            label: 'CANDY PARTY',
            symbol: '♡',
            motif: 'candy',
            panelSide: 'right'
        },
        comic: {
            colors: ['#ffe36d', '#ff8f8f', '#44336d'],
            ink: '#36264f',
            label: 'COMIC HERO',
            symbol: 'BOOM',
            motif: 'comic',
            panelSide: 'left'
        },
        mint: {
            colors: ['#d9fff4', '#8edbc5', '#4c7181'],
            ink: '#194753',
            label: 'MINTY DREAM',
            symbol: '✿',
            motif: 'mint',
            panelSide: 'right'
        }
    };

    const animeStickerThemes = {
        gojo: { label: 'GOJO', background: '#dff6ff', accent: '#75d4ff', ink: '#242c61', image: 'assets/anime-stickers/gojo-fandom.webp', hair: '#f9fcff', hairTip: '#dbeeff', eye: '#72d7ff', outfit: '#202746', accessory: 'blindfold' },
        giyu: { label: 'GIYU', background: '#d9eef8', accent: '#5ba9d6', ink: '#173a52', image: 'assets/anime-stickers/giyu-fandom.webp', hair: '#1c2630', hairTip: '#101820', eye: '#4da9d4', outfit: '#2d7280', outfitAlt: '#6e2939', accessory: 'haori' },
        muichiro: { label: 'MUI', background: '#ddfff7', accent: '#76dac8', ink: '#234c59', image: 'assets/anime-stickers/muichiro-fandom.webp', hair: '#22333a', hairTip: '#55bdb5', eye: '#62dacf', outfit: '#263d42', accessory: 'mist' },
        dazai: { label: 'DAZAI', background: '#f3e4cf', accent: '#c8a77c', ink: '#4a3945', image: 'assets/anime-stickers/dazai-fandom.webp', hair: '#80583f', hairTip: '#5e3c2c', eye: '#5d463d', outfit: '#c5a680', outfitAlt: '#4f3c38', accessory: 'bandage' },
        levi: { label: 'LEVI', background: '#e7eee8', accent: '#819681', ink: '#253b31', image: 'assets/anime-stickers/levi-official-fullbody.jpg', hair: '#26302f', hairTip: '#131a1a', eye: '#73817d', outfit: '#526a58', accessory: 'cravat' }
    };

    const animeStickerImages = {};
    Object.entries(animeStickerThemes).forEach(([key, design]) => {
        const image = new Image();
        image.decoding = 'async';
        image.onload = () => render();
        image.src = design.image;
        animeStickerImages[key] = image;
    });

    const SHOT_COUNT = 3;
    let activeFrame = 'birthday';
    let activeLayout = 'grid';
    let activeStickers = new Set(['gojo', 'muichiro']);
    let photos = [];
    let photoUrls = [];
    let cameraStream = null;
    let cameraStarting = false;
    let capturePending = false;
    let countdownTimer = null;
    let countdownActive = false;
    const photoObjectUrls = new WeakMap();

    function roundedRectPath(ctx, x, y, width, height, radius) {
        const r = Math.min(radius, width / 2, height / 2);
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + width, y, x + width, y + height, r);
        ctx.arcTo(x + width, y + height, x, y + height, r);
        ctx.arcTo(x, y + height, x, y, r);
        ctx.arcTo(x, y, x + width, y, r);
        ctx.closePath();
    }

    function drawCoverImage(image, x, y, width, height) {
        const sourceWidth = image.naturalWidth || image.width;
        const sourceHeight = image.naturalHeight || image.height;
        const scale = Math.max(width / sourceWidth, height / sourceHeight);
        const cropWidth = width / scale;
        const cropHeight = height / scale;
        const sourceX = (sourceWidth - cropWidth) / 2;
        const sourceY = (sourceHeight - cropHeight) / 2;

        context.save();
        roundedRectPath(context, x, y, width, height, 62);
        context.clip();
        context.drawImage(image, sourceX, sourceY, cropWidth, cropHeight, x, y, width, height);
        context.restore();
    }

    function drawTopFocusedImage(image, x, y, width, height) {
        const sourceWidth = image.naturalWidth || image.width;
        const sourceHeight = image.naturalHeight || image.height;
        const targetAspect = width / height;
        const sourceAspect = sourceWidth / sourceHeight;
        let cropX = 0;
        let cropY = 0;
        let cropWidth = sourceWidth;
        let cropHeight = sourceHeight;

        if (sourceAspect > targetAspect) {
            cropWidth = sourceHeight * targetAspect;
            cropX = (sourceWidth - cropWidth) / 2;
        } else {
            cropHeight = sourceWidth / targetAspect;
        }

        context.drawImage(image, cropX, cropY, cropWidth, cropHeight, x, y, width, height);
    }

    function drawContainedImage(image, x, y, width, height, scaleMultiplier = 1) {
        const sourceWidth = image.naturalWidth || image.width;
        const sourceHeight = image.naturalHeight || image.height;
        const scale = Math.min(width / sourceWidth, height / sourceHeight) * scaleMultiplier;
        const drawWidth = sourceWidth * scale;
        const drawHeight = sourceHeight * scale;
        const drawX = x + (width - drawWidth) / 2;
        const drawY = y + (height - drawHeight) / 2;
        context.drawImage(image, drawX, drawY, drawWidth, drawHeight);
    }

    function getThemeCharacterImage(theme) {
        if (!theme.character) return null;
        const image = animeStickerImages[theme.character];
        return image && image.complete && image.naturalWidth ? image : null;
    }

    function drawClassicCharacterWallpaper(theme, layout) {
        const image = getThemeCharacterImage(theme);
        if (!image) return;

        const artWidth = 460;
        const railCenter = theme.panelSide === 'left'
            ? layout.photoX / 2
            : layout.photoX + layout.photoWidth + (canvas.width - layout.photoX - layout.photoWidth) / 2;
        const artX = railCenter - artWidth / 2;
        context.save();
        context.globalCompositeOperation = 'multiply';
        context.globalAlpha = 0.92;
        context.shadowColor = 'rgba(8, 13, 38, 0.28)';
        context.shadowBlur = 24;
        context.shadowOffsetY = 12;
        drawContainedImage(
            image,
            artX,
            layout.panelY,
            artWidth,
            layout.panelHeight,
            Math.max(theme.panelScale || 1, 1.35)
        );
        context.restore();
    }

    function getStripLayout(theme) {
        if (activeLayout === 'classic') {
            return {
                photoX: 130,
                photoWidth: canvas.width - 260,
                panelX: 0,
                panelWidth: 0,
                panelY: 190,
                panelHeight: 2038,
                panelOnLeft: false,
                isClassic: true
            };
        }

        const margin = 48;
        const panelWidth = 430;
        const columnGap = 32;
        const photoWidth = canvas.width - margin * 2 - panelWidth - columnGap;
        const panelOnLeft = theme.panelSide === 'left';
        const panelX = panelOnLeft ? margin : margin + photoWidth + columnGap;
        const photoX = panelOnLeft ? margin + panelWidth + columnGap : margin;

        return {
            photoX,
            photoWidth,
            panelX,
            panelWidth,
            panelY: 190,
            panelHeight: 2038,
            panelOnLeft,
            isClassic: false
        };
    }

    function syncCameraAspectRatio() {
        const theme = themes[activeFrame] || themes.birthday;
        const layout = getStripLayout(theme);
        const aspectRatio = layout.photoWidth / 650;
        video.style.aspectRatio = String(aspectRatio);
        return aspectRatio;
    }

    function getStickerPositions(theme) {
        const layout = getStripLayout(theme);
        const left = layout.photoX + 52;
        const right = layout.photoX + layout.photoWidth - 52;
        return [
            [left, 360, -0.15],
            [right, 830, 0.12],
            [left, 1510, 0.1],
            [right, 2180, -0.12],
            [right, 360, 0.08],
            [left, 2180, -0.08]
        ];
    }

    function drawCharacterSidePanel(theme, layout) {
        const image = getThemeCharacterImage(theme);
        const { panelX, panelWidth, panelY, panelHeight } = layout;
        if (!image) return;

        context.save();
        context.globalCompositeOperation = 'multiply';
        context.globalAlpha = 0.14;
        drawTopFocusedImage(image, panelX, panelY, panelWidth, panelHeight);

        context.globalAlpha = 0.98;
        context.shadowColor = 'rgba(8, 13, 38, 0.34)';
        context.shadowBlur = 28;
        context.shadowOffsetY = 14;
        drawContainedImage(
            image,
            panelX - 54,
            panelY + 120,
            panelWidth + 108,
            panelHeight - 240,
            theme.panelScale || 1
        );
        context.restore();
    }

    function drawPlaceholder(x, y, width, height, theme) {
        const gradient = context.createLinearGradient(x, y, x + width, y + height);
        gradient.addColorStop(0, '#202b59');
        gradient.addColorStop(1, '#111936');

        context.save();
        roundedRectPath(context, x, y, width, height, 62);
        context.fillStyle = gradient;
        context.fill();

        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillStyle = theme.colors[0];
        context.font = '700 190px "Fredoka", "Poppins", sans-serif';
        context.fillText('📸', x + width / 2, y + height / 2 - 85);

        context.fillStyle = '#fff8ed';
        context.font = '700 52px "Fredoka", "Poppins", sans-serif';
        context.fillText('PILIH FOTO WULAN', x + width / 2, y + height / 2 + 90);

        context.fillStyle = '#cbd5ef';
        context.font = '500 34px "Poppins", sans-serif';
        context.fillText('kamera depan • pose paling lucu', x + width / 2, y + height / 2 + 150);
        context.restore();
    }

    function drawFrame(theme) {
        const topGradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
        topGradient.addColorStop(0, theme.colors[0]);
        topGradient.addColorStop(0.55, theme.colors[1]);
        topGradient.addColorStop(1, theme.colors[2]);
        context.fillStyle = topGradient;
        context.fillRect(0, 0, canvas.width, canvas.height);

        const photoX = 68;
        const photoY = 68;
        const photoSize = 944;
        if (photos[0]) drawCoverImage(photos[0], photoX, photoY, photoSize, photoSize);
        else drawPlaceholder(photoX, photoY, photoSize, photoSize, theme);

        const shade = context.createLinearGradient(0, 0, 0, canvas.height);
        shade.addColorStop(0, 'rgba(10, 15, 39, 0.28)');
        shade.addColorStop(0.28, 'rgba(10, 15, 39, 0)');
        shade.addColorStop(0.72, 'rgba(10, 15, 39, 0)');
        shade.addColorStop(1, 'rgba(10, 15, 39, 0.42)');
        context.save();
        roundedRectPath(context, photoX, photoY, photoSize, photoSize, 62);
        context.clip();
        context.fillStyle = shade;
        context.fillRect(photoX, photoY, photoSize, photoSize);
        context.restore();

        context.save();
        roundedRectPath(context, photoX, photoY, photoSize, photoSize, 62);
        context.lineWidth = 18;
        context.strokeStyle = 'rgba(255, 255, 255, 0.82)';
        context.stroke();
        context.restore();

        context.fillStyle = 'rgba(255, 255, 255, 0.9)';
        roundedRectPath(context, 118, 96, 520, 88, 44);
        context.fill();
        context.textAlign = 'left';
        context.textBaseline = 'middle';
        context.fillStyle = theme.ink;
        context.font = '700 39px "Fredoka", "Poppins", sans-serif';
        context.fillText(`${theme.symbol}  ${theme.label}`, 155, 141);

        context.fillStyle = 'rgba(255, 255, 255, 0.92)';
        roundedRectPath(context, 220, 898, 640, 92, 46);
        context.fill();
        context.textAlign = 'center';
        context.fillStyle = theme.ink;
        context.font = '700 40px "Fredoka", "Poppins", sans-serif';
        context.fillText("WULAN'S SPECIAL EPISODE", 540, 936);
        context.font = '600 24px "Poppins", sans-serif';
        context.fillText(`happy birthday • ${new Date().getFullYear()}`, 540, 970);

        const cornerColors = [theme.colors[0], theme.colors[1], theme.colors[2], '#fff8ed'];
        [[42, 42], [1038, 42], [42, 1038], [1038, 1038]].forEach(([x, y], index) => {
            context.beginPath();
            context.arc(x, y, 46, 0, Math.PI * 2);
            context.fillStyle = cornerColors[index];
            context.fill();
            context.lineWidth = 8;
            context.strokeStyle = 'rgba(255, 255, 255, 0.8)';
            context.stroke();
        });
    }

    function drawStripPlaceholder(x, y, width, height, theme, index) {
        const gradient = context.createLinearGradient(x, y, x + width, y + height);
        gradient.addColorStop(0, '#202b59');
        gradient.addColorStop(1, '#111936');

        context.save();
        roundedRectPath(context, x, y, width, height, 62);
        context.fillStyle = gradient;
        context.fill();
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillStyle = theme.colors[index % theme.colors.length];
        context.font = '700 112px "Fredoka", "Poppins", sans-serif';
        context.fillText('\u{1F4F8}', x + width / 2, y + height / 2 - 72);
        context.fillStyle = '#fff8ed';
        context.font = '700 43px "Fredoka", "Poppins", sans-serif';
        context.fillText(`POSE ${index + 1} / ${SHOT_COUNT}`, x + width / 2, y + height / 2 + 45);
        context.fillStyle = '#cbd5ef';
        context.font = '500 27px "Poppins", sans-serif';
        context.fillText('siapkan gaya paling lucu', x + width / 2, y + height / 2 + 98);
        context.restore();
    }

    function drawFrameSparkle(x, y, size, color) {
        context.beginPath();
        context.moveTo(x, y - size);
        context.lineTo(x + size * 0.42, y - size * 0.42);
        context.lineTo(x + size, y);
        context.lineTo(x + size * 0.42, y + size * 0.42);
        context.lineTo(x, y + size);
        context.lineTo(x - size * 0.42, y + size * 0.42);
        context.lineTo(x - size, y);
        context.lineTo(x - size * 0.42, y - size * 0.42);
        context.closePath();
        context.fillStyle = color;
        context.fill();
    }

    function drawCutePhotoBorder(theme, x, y, width, height, index, isClassic) {
        const accent = theme.colors[(index + 1) % theme.colors.length];
        const secondaryAccent = theme.colors[(index + 2) % theme.colors.length];
        const outerWidth = isClassic ? 12 : 22;
        const innerInset = isClassic ? 8 : 13;
        const innerWidth = isClassic ? 4 : 6;
        const sparkleSize = isClassic ? 8 : 12;

        context.save();
        roundedRectPath(context, x, y, width, height, 62);
        context.lineWidth = outerWidth;
        context.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        context.stroke();

        context.setLineDash(isClassic ? [18, 13] : [24, 15]);
        context.lineDashOffset = -index * 18;
        roundedRectPath(context, x + innerInset, y + innerInset, width - innerInset * 2, height - innerInset * 2, 52);
        context.lineWidth = innerWidth;
        context.strokeStyle = accent;
        context.stroke();
        context.setLineDash([]);

        drawFrameSparkle(x + 34, y + 35, sparkleSize, secondaryAccent);
        drawFrameSparkle(x + width - 34, y + height - 35, sparkleSize, secondaryAccent);
        context.restore();
    }

    function drawFrameMotifs(theme) {
        context.save();
        context.globalAlpha = 0.48;
        context.lineCap = 'round';
        context.lineJoin = 'round';

        if (theme.motif === 'confetti') {
            for (let index = 0; index < 34; index += 1) {
                const x = index % 2 === 0 ? 28 : canvas.width - 28;
                const y = 185 + index * 68;
                context.save();
                context.translate(x, y);
                context.rotate((index % 5) * 0.45);
                context.fillStyle = theme.colors[index % theme.colors.length];
                context.fillRect(-10, -22, 20, 44);
                context.restore();
            }
        } else if (theme.motif === 'limitless') {
            context.fillStyle = '#ffffff';
            context.font = '700 62px "Fredoka", sans-serif';
            context.textAlign = 'center';
            context.textBaseline = 'middle';
            for (let y = 250; y < 2320; y += 245) {
                context.fillText('∞', 30, y);
                context.fillText('∞', canvas.width - 30, y + 118);
            }
        } else if (theme.motif === 'water') {
            context.strokeStyle = 'rgba(255, 255, 255, 0.88)';
            context.lineWidth = 15;
            for (let y = 210; y < 2320; y += 220) {
                context.beginPath();
                context.moveTo(-30, y);
                context.bezierCurveTo(canvas.width * 0.22, y - 90, canvas.width * 0.3, y + 85, canvas.width * 0.5, y);
                context.bezierCurveTo(canvas.width * 0.7, y - 85, canvas.width * 0.78, y + 90, canvas.width + 30, y);
                context.stroke();
            }
        } else if (theme.motif === 'mist') {
            for (let index = 0; index < 18; index += 1) {
                const x = index % 2 === 0 ? 26 : canvas.width - 26;
                const y = 210 + index * 128;
                context.beginPath();
                context.arc(x, y, 28 + (index % 3) * 9, 0, Math.PI * 2);
                context.fillStyle = 'rgba(235, 255, 252, 0.82)';
                context.fill();
            }
        } else if (theme.motif === 'bandage') {
            context.fillStyle = 'rgba(255, 245, 218, 0.78)';
            for (let y = 190; y < 2320; y += 190) {
                context.save();
                context.translate(y % 380 === 0 ? 29 : canvas.width - 29, y);
                context.rotate(y % 380 === 0 ? -0.6 : 0.6);
                roundedRectPath(context, -14, -54, 28, 108, 12);
                context.fill();
                context.restore();
            }
        } else if (theme.motif === 'wings') {
            context.strokeStyle = 'rgba(255, 255, 255, 0.84)';
            context.lineWidth = 11;
            for (let y = 230; y < 2300; y += 220) {
                [-1, 1].forEach((direction) => {
                    const x = direction < 0 ? 37 : canvas.width - 37;
                    context.beginPath();
                    context.moveTo(x, y);
                    context.lineTo(x + direction * 24, y + 34);
                    context.lineTo(x, y + 68);
                    context.stroke();
                });
            }
        } else if (theme.motif === 'sakura') {
            for (let index = 0; index < 22; index += 1) {
                const x = index % 2 === 0 ? 30 : canvas.width - 30;
                const y = 185 + index * 97;
                context.save();
                context.translate(x, y);
                context.rotate(index * 0.42);
                for (let petal = 0; petal < 5; petal += 1) {
                    context.rotate((Math.PI * 2) / 5);
                    context.beginPath();
                    context.ellipse(0, -18, 9, 19, 0, 0, Math.PI * 2);
                    context.fillStyle = 'rgba(255, 245, 250, 0.9)';
                    context.fill();
                }
                context.restore();
            }
        } else if (theme.motif === 'neon') {
            context.lineWidth = 12;
            context.shadowBlur = 18;
            for (let index = 0; index < 18; index += 1) {
                const x = index % 2 === 0 ? 34 : canvas.width - 34;
                const y = 205 + index * 122;
                const direction = x < canvas.width / 2 ? 1 : -1;
                context.strokeStyle = theme.colors[index % theme.colors.length];
                context.shadowColor = context.strokeStyle;
                context.beginPath();
                context.moveTo(x, y);
                context.lineTo(x + direction * 72, y - 30);
                context.lineTo(x + direction * 34, y + 48);
                context.stroke();
            }
            context.shadowBlur = 0;
        } else if (theme.motif === 'galaxy') {
            for (let index = 0; index < 30; index += 1) {
                const x = index % 2 === 0 ? 32 + (index % 4) * 9 : canvas.width - 32 - (index % 4) * 9;
                const y = 185 + index * 76;
                drawFrameSparkle(x, y, 7 + (index % 3) * 3, theme.colors[index % theme.colors.length]);
            }
        } else if (theme.motif === 'candy') {
            for (let index = 0; index < 18; index += 1) {
                const x = index % 2 === 0 ? 35 : canvas.width - 35;
                const y = 210 + index * 120;
                context.fillStyle = theme.colors[index % theme.colors.length];
                context.beginPath();
                context.arc(x, y, 20 + (index % 3) * 7, 0, Math.PI * 2);
                context.fill();
                context.strokeStyle = '#fff8ed';
                context.lineWidth = 7;
                context.beginPath();
                context.moveTo(x, y + 22);
                context.lineTo(x + (index % 2 === 0 ? 16 : -16), y + 78);
                context.stroke();
            }
        } else if (theme.motif === 'comic') {
            context.strokeStyle = 'rgba(255, 248, 237, 0.88)';
            context.lineWidth = 10;
            for (let index = 0; index < 16; index += 1) {
                const y = 220 + index * 135;
                context.beginPath();
                context.moveTo(20, y);
                context.lineTo(165 + (index % 3) * 35, y - 36);
                context.moveTo(canvas.width - 20, y + 50);
                context.lineTo(canvas.width - 165 - (index % 3) * 35, y + 14);
                context.stroke();
            }
        } else if (theme.motif === 'mint') {
            for (let index = 0; index < 26; index += 1) {
                const x = index % 2 === 0 ? 28 : canvas.width - 28;
                const y = 190 + index * 100;
                context.fillStyle = theme.colors[index % theme.colors.length];
                context.fillRect(x - 12, y - 12, 24, 24);
                context.fillStyle = 'rgba(255, 255, 255, 0.82)';
                context.fillRect(x - 4, y - 4, 8, 8);
            }
        }

        context.restore();
    }

    function drawPhotoStrip(theme) {
        const background = context.createLinearGradient(0, 0, canvas.width, canvas.height);
        background.addColorStop(0, theme.colors[0]);
        background.addColorStop(0.5, theme.colors[1]);
        background.addColorStop(1, theme.colors[2]);
        context.fillStyle = background;
        context.fillRect(0, 0, canvas.width, canvas.height);
        drawFrameMotifs(theme);
        const layout = getStripLayout(theme);
        if (layout.isClassic) drawClassicCharacterWallpaper(theme, layout);
        else drawCharacterSidePanel(theme, layout);

        context.save();
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillStyle = '#fffaf0';
        context.shadowColor = 'rgba(12, 18, 52, 0.56)';
        context.shadowBlur = 16;
        context.shadowOffsetY = 5;
        context.font = '700 48px "Fredoka", "Poppins", sans-serif';
        context.fillText(`${theme.symbol}  ${theme.label}  ${theme.symbol}`, canvas.width / 2, 99);
        context.restore();

        const { photoX, photoWidth } = layout;
        const photoHeight = 650;
        const photoStartY = 190;
        const photoGap = 44;

        for (let index = 0; index < SHOT_COUNT; index += 1) {
            const y = photoStartY + index * (photoHeight + photoGap);
            const image = photos[index];
            if (image) drawCoverImage(image, photoX, y, photoWidth, photoHeight);
            else drawStripPlaceholder(photoX, y, photoWidth, photoHeight, theme, index);

            const shade = context.createLinearGradient(0, y, 0, y + photoHeight);
            shade.addColorStop(0, 'rgba(10, 15, 39, 0.18)');
            shade.addColorStop(0.55, 'rgba(10, 15, 39, 0)');
            shade.addColorStop(1, 'rgba(10, 15, 39, 0.32)');
            context.save();
            roundedRectPath(context, photoX, y, photoWidth, photoHeight, 62);
            context.clip();
            context.fillStyle = shade;
            context.fillRect(photoX, y, photoWidth, photoHeight);
            context.restore();

            drawCutePhotoBorder(theme, photoX, y, photoWidth, photoHeight, index, layout.isClassic);

            context.beginPath();
            context.arc(photoX + 50, y + 58, 38, 0, Math.PI * 2);
            context.fillStyle = 'rgba(255, 255, 255, 0.94)';
            context.fill();
            context.fillStyle = theme.ink;
            context.font = '700 34px "Fredoka", sans-serif';
            context.fillText(String(index + 1), photoX + 50, y + 61);
        }

        const currentYear = new Date().getFullYear();
        context.save();
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillStyle = '#fffaf0';
        context.shadowColor = 'rgba(12, 18, 52, 0.56)';
        context.shadowBlur = 16;
        context.shadowOffsetY = 5;
        context.font = '700 44px "Fredoka", "Poppins", sans-serif';
        context.fillText("WULAN'S SPECIAL EPISODE", canvas.width / 2, 2350);
        context.font = '600 24px "Poppins", sans-serif';
        context.fillText(`happy birthday \u2022 ${currentYear}`, canvas.width / 2, 2406);
        context.restore();
    }

    function drawChibiCharacter(design) {
        context.save();
        context.lineJoin = 'round';
        context.lineCap = 'round';

        if (design.accessory === 'cat') {
            context.beginPath();
            context.moveTo(-45, -43);
            context.lineTo(-34, -72);
            context.lineTo(-14, -50);
            context.moveTo(45, -43);
            context.lineTo(34, -72);
            context.lineTo(14, -50);
            context.fillStyle = design.hair;
            context.fill();
            context.lineWidth = 7;
            context.strokeStyle = '#ffffff';
            context.stroke();
        }

        if (design.accessory === 'mist') {
            context.fillStyle = design.hairTip;
            roundedRectPath(context, -51, -27, 22, 82, 11);
            context.fill();
            roundedRectPath(context, 29, -27, 22, 82, 11);
            context.fill();
        }

        roundedRectPath(context, -53, 18, 106, 58, 24);
        context.fillStyle = design.outfit;
        context.fill();

        if (design.outfitAlt) {
            context.save();
            roundedRectPath(context, -53, 18, 106, 58, 24);
            context.clip();
            context.fillStyle = design.outfitAlt;
            context.fillRect(-53, 18, 53, 58);
            context.restore();
        }

        context.beginPath();
        context.ellipse(0, -15, 44, 48, 0, 0, Math.PI * 2);
        context.fillStyle = '#ffd8c2';
        context.fill();
        context.lineWidth = 7;
        context.strokeStyle = '#ffffff';
        context.stroke();

        context.beginPath();
        context.moveTo(-46, -25);
        context.bezierCurveTo(-43, -69, 43, -69, 46, -25);
        context.lineTo(36, -14);
        context.lineTo(23, -31);
        context.lineTo(11, -10);
        context.lineTo(-2, -33);
        context.lineTo(-15, -9);
        context.lineTo(-28, -30);
        context.lineTo(-38, -12);
        context.closePath();
        const hairGradient = context.createLinearGradient(-42, -62, 42, -5);
        hairGradient.addColorStop(0, design.hair);
        hairGradient.addColorStop(1, design.hairTip);
        context.fillStyle = hairGradient;
        context.fill();

        if (design.accessory === 'blindfold') {
            roundedRectPath(context, -42, -31, 84, 25, 12);
            context.fillStyle = '#202238';
            context.fill();
            context.lineWidth = 4;
            context.strokeStyle = '#ffffff';
            context.stroke();
        } else {
            [-17, 17].forEach((eyeX) => {
                context.beginPath();
                context.ellipse(eyeX, -17, 4.5, 6.5, 0, 0, Math.PI * 2);
                context.fillStyle = design.eye;
                context.fill();
                context.beginPath();
                context.arc(eyeX - 1.2, -19, 1.5, 0, Math.PI * 2);
                context.fillStyle = '#ffffff';
                context.fill();
            });
        }

        context.beginPath();
        context.arc(0, 3, 9, 0.15 * Math.PI, 0.85 * Math.PI);
        context.lineWidth = 3;
        context.strokeStyle = '#b97372';
        context.stroke();

        if (design.accessory === 'bandage') {
            context.save();
            context.translate(-22, -3);
            context.rotate(-0.24);
            roundedRectPath(context, -18, -8, 38, 16, 7);
            context.fillStyle = '#fff2cc';
            context.fill();
            context.lineWidth = 2;
            context.strokeStyle = '#c9ad7d';
            context.stroke();
            context.restore();
        }

        if (design.accessory === 'cravat') {
            context.beginPath();
            context.moveTo(-16, 18);
            context.lineTo(0, 49);
            context.lineTo(16, 18);
            context.closePath();
            context.fillStyle = '#ffffff';
            context.fill();
        }

        if (design.accessory === 'mist') {
            [[-51, 4, 12], [49, -38, 10], [55, 18, 7]].forEach(([mistX, mistY, radius]) => {
                context.beginPath();
                context.arc(mistX, mistY, radius, 0, Math.PI * 2);
                context.fillStyle = 'rgba(190, 255, 246, 0.82)';
                context.fill();
                context.lineWidth = 3;
                context.strokeStyle = '#ffffff';
                context.stroke();
            });
        }

        if (design.accessory === 'cat') {
            context.lineWidth = 2.5;
            context.strokeStyle = design.ink;
            [-1, 1].forEach((direction) => {
                context.beginPath();
                context.moveTo(direction * 14, -1);
                context.lineTo(direction * 34, -6);
                context.moveTo(direction * 14, 4);
                context.lineTo(direction * 34, 8);
                context.stroke();
            });
        }

        context.restore();
    }

    function drawFandomCharacterSticker(image, design) {
        const x = -82;
        const y = -84;
        const width = 164;
        const height = 136;
        const sourceWidth = image.naturalWidth || image.width;
        const sourceHeight = image.naturalHeight || image.height;
        const targetAspect = width / height;
        const sourceAspect = sourceWidth / sourceHeight;
        let cropX = 0;
        let cropY = 0;
        let cropWidth = sourceWidth;
        let cropHeight = sourceHeight;

        if (sourceAspect > targetAspect) {
            cropWidth = sourceHeight * targetAspect;
            cropX = (sourceWidth - cropWidth) / 2;
        } else {
            cropHeight = sourceWidth / targetAspect;
        }

        context.save();
        roundedRectPath(context, x, y, width, height, 42);
        context.clip();
        context.fillStyle = design.background;
        context.fillRect(x, y, width, height);
        context.drawImage(image, cropX, cropY, cropWidth, cropHeight, x, y, width, height);
        context.restore();

        roundedRectPath(context, x, y, width, height, 42);
        context.lineWidth = 8;
        context.strokeStyle = 'rgba(255, 255, 255, 0.96)';
        context.stroke();
    }

    function drawStickers(theme) {
        const stickerPositions = getStickerPositions(theme);
        Array.from(activeStickers).forEach((sticker, index) => {
            const [x, y, rotation] = stickerPositions[index % stickerPositions.length];
            const design = animeStickerThemes[sticker] || {
                symbol: '✦',
                label: 'ANIME',
                background: '#fff8ed',
                accent: theme.colors[index % theme.colors.length],
                ink: theme.ink,
                hair: '#f9fcff',
                hairTip: '#dbeeff',
                eye: '#75d4ff',
                outfit: '#242c61'
            };

            context.save();
            context.translate(x, y);
            context.rotate(rotation);

            context.shadowColor = 'rgba(16, 22, 60, 0.28)';
            context.shadowBlur = 18;
            context.shadowOffsetY = 10;
            roundedRectPath(context, -96, -90, 192, 180, 50);
            context.fillStyle = design.background;
            context.fill();
            context.shadowColor = 'transparent';
            context.lineWidth = 12;
            context.strokeStyle = 'rgba(255, 255, 255, 0.94)';
            context.stroke();

            const characterImage = animeStickerImages[sticker];
            if (characterImage && characterImage.complete && characterImage.naturalWidth) {
                drawFandomCharacterSticker(characterImage, design);
            } else {
                drawChibiCharacter(design);
            }

            context.textAlign = 'center';
            context.textBaseline = 'middle';
            roundedRectPath(context, -70, 47, 140, 40, 20);
            context.fillStyle = design.accent;
            context.fill();
            context.fillStyle = design.ink;
            context.font = '700 24px "Fredoka", "Poppins", sans-serif';
            context.fillText(design.label, 0, 68);

            context.fillStyle = '#ffffff';
            context.font = '700 30px "Fredoka", sans-serif';
            context.fillText('✦', 78, -68);
            context.restore();
        });
    }

    function render() {
        const theme = themes[activeFrame] || themes.birthday;
        context.clearRect(0, 0, canvas.width, canvas.height);
        drawPhotoStrip(theme);
        drawStickers(theme);
        updateReviewActions();
        if (previewZoom && !previewZoom.hidden && previewZoomImage) {
            previewZoomImage.src = canvas.toDataURL('image/png');
        }
    }

    function openPreviewZoom() {
        if (!previewZoom || !previewZoomImage) return;

        previewZoomImage.src = canvas.toDataURL('image/png');
        previewZoom.hidden = false;
        previewZoom.setAttribute('aria-hidden', 'false');
        requestAnimationFrame(() => previewZoomClose && previewZoomClose.focus());
    }

    function closePreviewZoom(returnFocus = true) {
        if (!previewZoom) return;

        previewZoom.hidden = true;
        previewZoom.setAttribute('aria-hidden', 'true');
        if (returnFocus && previewButton) previewButton.focus();
    }

    function setStatus(message, isError = false) {
        status.textContent = message;
        status.style.color = isError ? '#ffb4cb' : 'var(--anime-mint)';
    }

    function updateOptionStates() {
        frameButtons.forEach((button) => {
            const selected = button.dataset.frame === activeFrame;
            button.classList.toggle('active', selected);
            button.setAttribute('aria-pressed', String(selected));
        });

        layoutButtons.forEach((button) => {
            const selected = button.dataset.layout === activeLayout;
            button.classList.toggle('active', selected);
            button.setAttribute('aria-pressed', String(selected));
        });

        stickerButtons.forEach((button) => {
            const selected = activeStickers.has(button.dataset.sticker);
            button.classList.toggle('active', selected);
            button.setAttribute('aria-pressed', String(selected));
        });
    }

    function updatePhotoControls() {
        const nextPose = Math.min(photos.length + 1, SHOT_COUNT);
        if (!countdownActive) {
        captureButton.textContent = photos.length >= SHOT_COUNT
            ? '✓ 3 pose lengkap'
            : `📸 Jepret ${nextPose}/${SHOT_COUNT}`;

        if (cameraStream && photos.length < SHOT_COUNT) {
            sourceButton.textContent = `📸 Jepret Pose ${nextPose}/${SHOT_COUNT}`;
        } else if (photos.length >= SHOT_COUNT) {
            sourceButton.textContent = '📸 Ambil Ulang 3 Pose';
        } else if (photos.length > 0) {
            sourceButton.textContent = `📸 Lanjut Pose ${nextPose}/${SHOT_COUNT}`;
        } else {
            sourceButton.textContent = '📸 Ambil 3 Foto Selfie';
        }

        } else {
            captureButton.textContent = 'Siap...';
        }

        sourceButton.disabled = cameraStarting || capturePending || countdownActive;
        captureButton.disabled = cameraStarting || capturePending || countdownActive || photos.length >= SHOT_COUNT;
    }

    function updateReviewActions() {
        const theme = themes[activeFrame] || themes.birthday;
        const layout = getStripLayout(theme);
        const photoHeight = 650;
        const photoStartY = 190;
        const photoGap = 44;
        const buttonX = layout.photoX + layout.photoWidth - (layout.isClassic ? 48 : 56);

        reviewButtons.forEach((button, index) => {
            const hasPhoto = Boolean(photos[index]) && !cameraStream && !countdownActive;
            button.hidden = !hasPhoto;
            button.style.left = `${(buttonX / canvas.width) * 100}%`;
            button.style.top = `${((photoStartY + index * (photoHeight + photoGap) + 58) / canvas.height) * 100}%`;
            button.setAttribute('aria-label', `Hapus foto pose ${index + 1}`);
        });
    }

    function clearCaptureCountdown() {
        if (countdownTimer) {
            window.clearTimeout(countdownTimer);
            countdownTimer = null;
        }
        countdownActive = false;
        if (photoBoothCountdown) photoBoothCountdown.hidden = true;
        modal.classList.remove('counting-down');
    }

    function startCaptureCountdown() {
        if (countdownActive || capturePending || photos.length >= SHOT_COUNT) return;

        if (!video || video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
            setStatus('Kameranya belum siap. Tunggu sebentar lalu jepret lagi ya.', true);
            return;
        }

        let remaining = 3;
        countdownActive = true;
        modal.classList.add('counting-down');
        if (photoBoothCountdown) photoBoothCountdown.hidden = false;
        updatePhotoControls();
        updateReviewActions();

        const tick = () => {
            if (!countdownActive || !cameraStream) return;

            if (remaining === 0) {
                clearCaptureCountdown();
                captureCameraFrame();
                return;
            }

            if (photoBoothCountdownNumber) {
                photoBoothCountdownNumber.textContent = String(remaining);
                photoBoothCountdownNumber.classList.remove('pop');
                void photoBoothCountdownNumber.offsetWidth;
                photoBoothCountdownNumber.classList.add('pop');
            }
            if (photoBoothCountdownLabel) {
                photoBoothCountdownLabel.textContent = remaining === 1
                    ? 'Senyum... jepret!'
                    : `Pose ${photos.length + 1}/${SHOT_COUNT}, siap ya!`;
            }
            setStatus(`Pose ${photos.length + 1}/${SHOT_COUNT} dijepret dalam ${remaining}...`);
            remaining -= 1;
            countdownTimer = window.setTimeout(tick, 1000);
        };

        tick();
    }

    function removePhoto(index) {
        if (capturePending || countdownActive || !photos[index]) return;

        const [removedPhoto] = photos.splice(index, 1);
        const photoUrl = photoObjectUrls.get(removedPhoto);
        if (photoUrl) {
            photoUrls = photoUrls.filter((url) => url !== photoUrl);
            URL.revokeObjectURL(photoUrl);
            photoObjectUrls.delete(removedPhoto);
        }

        render();
        updatePhotoControls();
        setStatus(`Pose ${index + 1} dihapus. Isi lagi dengan pose baru yang lebih lucu ya!`);
    }

    function clearPhotos() {
        photoUrls.forEach((url) => URL.revokeObjectURL(url));
        photoUrls = [];
        photos = [];
        input.value = '';
        updatePhotoControls();
    }

    function isDesktopLike() {
        return window.matchMedia('(min-width: 768px) and (pointer: fine)').matches;
    }

    function stopCamera() {
        clearCaptureCountdown();
        if (cameraStream) {
            cameraStream.getTracks().forEach((track) => track.stop());
            cameraStream = null;
        }
        if (video) {
            video.pause();
            video.srcObject = null;
            video.classList.remove('camera-active');
            video.style.removeProperty('aspect-ratio');
        }
        modal.classList.remove('camera-open');
        if (cameraTools) cameraTools.hidden = true;
        capturePending = false;
        captureButton.disabled = false;
        sourceButton.disabled = false;
        updatePhotoControls();
        updateReviewActions();
    }

    async function startCamera() {
        if (cameraStarting || capturePending) return;

        if (photos.length >= SHOT_COUNT) {
            clearPhotos();
            render();
            setStatus('Strip dikosongkan. Yuk bikin tiga pose baru!');
        }

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            setStatus(isDesktopLike()
                ? 'Webcam live butuh localhost. Membuka pilihan foto sebagai cadangan…'
                : 'Membuka kamera selfie HP…');
            input.value = '';
            input.click();
            return;
        }

        try {
            stopCamera();
            cameraStarting = true;
            updatePhotoControls();
            sourceButton.textContent = 'Membuka kamera…';
            cameraStream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'user',
                    width: { ideal: 1280 },
                    height: { ideal: 1280 }
                },
                audio: false
            });
            video.srcObject = cameraStream;
            await video.play();
            cameraStarting = false;
            syncCameraAspectRatio();
            video.classList.add('camera-active');
            modal.classList.add('camera-open');
            cameraTools.hidden = false;
            updatePhotoControls();
            setStatus(`Kamera aktif—siapkan pose ${photos.length + 1}/${SHOT_COUNT}, lalu jepret! ✨`);
            startCaptureCountdown();
        } catch (error) {
            cameraStarting = false;
            stopCamera();
            if (!isDesktopLike()) {
                setStatus('Membuka kamera selfie HP…');
                input.value = '';
                input.click();
                return;
            }
            const message = error && error.name === 'NotAllowedError'
                ? 'Izin kameranya belum diberikan. Klik ikon kamera di address bar lalu izinkan ya.'
                : 'Webcam belum bisa dibuka. Pastikan kameranya tidak sedang dipakai aplikasi lain.';
            setStatus(message, true);
        }
    }

    function captureCameraFrame() {
        if (capturePending || photos.length >= SHOT_COUNT) return;

        if (!video || video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
            setStatus('Kameranya belum siap. Tunggu sebentar lalu jepret lagi ya.', true);
            return;
        }

        const videoRect = video.getBoundingClientRect();
        const targetAspect = videoRect.width > 0 && videoRect.height > 0
            ? videoRect.width / videoRect.height
            : 1;
        const sourceAspect = video.videoWidth / video.videoHeight;
        let sourceWidth = video.videoWidth;
        let sourceHeight = video.videoHeight;
        let sourceX = 0;
        let sourceY = 0;

        if (sourceAspect > targetAspect) {
            sourceWidth = video.videoHeight * targetAspect;
            sourceX = (video.videoWidth - sourceWidth) / 2;
        } else if (sourceAspect < targetAspect) {
            sourceHeight = video.videoWidth / targetAspect;
            sourceY = (video.videoHeight - sourceHeight) / 2;
        }

        const snapshot = document.createElement('canvas');
        snapshot.width = Math.max(1, Math.round(sourceWidth));
        snapshot.height = Math.max(1, Math.round(sourceHeight));
        const snapshotContext = snapshot.getContext('2d');

        snapshotContext.translate(snapshot.width, 0);
        snapshotContext.scale(-1, 1);
        snapshotContext.drawImage(video, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, snapshot.width, snapshot.height);

        const image = new Image();
        capturePending = true;
        updatePhotoControls();
        image.onload = () => {
            photos.push(image);
            capturePending = false;
            render();
            updatePhotoControls();

            if (photos.length < SHOT_COUNT) {
                window.setTimeout(() => {
                    if (cameraStream && modal.classList.contains('camera-open') && photos.length < SHOT_COUNT) {
                        startCaptureCountdown();
                    }
                }, 700);
            }

            if (photos.length >= SHOT_COUNT) {
                stopCamera();
                setStatus('Tiga pose lengkap! Pilih tema, stiker, lalu simpan stripnya ✨');
            } else {
                setStatus(`Pose ${photos.length}/${SHOT_COUNT} masuk! Sekarang ganti gaya untuk pose berikutnya 😆`);
            }
        };
        image.onerror = () => {
            capturePending = false;
            updatePhotoControls();
            setStatus('Jepretannya belum berhasil. Coba sekali lagi ya.', true);
        };
        image.src = snapshot.toDataURL('image/jpeg', 0.92);
    }

    function openModal() {
        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
        render();
        requestAnimationFrame(() => closeButton.focus());
    }

    function closeModal() {
        closePreviewZoom(false);
        stopCamera();
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        trigger.focus();
    }

    function resetBooth() {
        stopCamera();
        clearPhotos();
        activeFrame = 'birthday';
        activeLayout = 'grid';
        activeStickers = new Set(['gojo', 'muichiro']);
        updateOptionStates();
        render();
        setStatus('Strip sudah kosong. Siapkan tiga pose baru ya!');
    }

    trigger.addEventListener('click', openModal);
    closeButton.addEventListener('click', closeModal);
    previewButton && previewButton.addEventListener('click', openPreviewZoom);
    previewZoomClose && previewZoomClose.addEventListener('click', () => closePreviewZoom());
    previewZoom && previewZoom.addEventListener('click', (event) => {
        if (event.target === previewZoom) closePreviewZoom();
    });
    window.photoBooth = { open: openModal, close: closeModal };
    sourceButton.addEventListener('click', () => {
        if (cameraStream) startCaptureCountdown();
        else startCamera();
    });
    captureButton.addEventListener('click', startCaptureCountdown);
    cancelCameraButton.addEventListener('click', () => {
        stopCamera();
        setStatus('Kamera ditutup. Tekan Ambil Foto kalau mau coba lagi.');
    });
    resetButton.addEventListener('click', resetBooth);
    reviewButtons.forEach((button) => {
        button.addEventListener('click', () => removePhoto(Number(button.dataset.photoIndex)));
    });

    layoutButtons.forEach((button) => {
        button.addEventListener('click', () => {
            activeLayout = button.dataset.layout === 'classic' ? 'classic' : 'grid';
            if (cameraStream) syncCameraAspectRatio();
            updateOptionStates();
            render();
            setStatus(activeLayout === 'classic'
                ? 'Mode klasik aktif: tiga foto lebar dengan karakter sebagai latar.'
                : 'Mode grid anime aktif: karakter tampil di sisi tiga foto.');
        });
    });

    modal.addEventListener('click', (event) => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && previewZoom && !previewZoom.hidden) {
            closePreviewZoom();
            return;
        }
        if (event.key === 'Escape' && modal.classList.contains('show')) closeModal();
    });

    input.addEventListener('change', () => {
        const file = input.files && input.files[0];
        if (!file) return;

        if (photos.length >= SHOT_COUNT) {
            clearPhotos();
            render();
        }

        if (!file.type.startsWith('image/')) {
            setStatus('Fotonya belum terbaca. Coba ambil ulang ya.', true);
            return;
        }

        if (file.size > 20 * 1024 * 1024) {
            setStatus('Fotonya terlalu besar. Pilih yang ukurannya di bawah 20 MB ya.', true);
            return;
        }

        const photoUrl = URL.createObjectURL(file);
        photoUrls.push(photoUrl);
        const image = new Image();
        image.onload = () => {
            photoObjectUrls.set(image, photoUrl);
            photos.push(image);
            input.value = '';
            render();
            updatePhotoControls();
            if (photos.length >= SHOT_COUNT) {
                setStatus('Tiga pose lengkap! Pilih tema, stiker, lalu simpan stripnya ✨');
            } else {
                setStatus(`Pose ${photos.length}/${SHOT_COUNT} masuk! Tekan tombol kamera lagi untuk pose berikutnya 😆`);
            }
        };
        image.onerror = () => {
            photoUrls = photoUrls.filter((url) => url !== photoUrl);
            URL.revokeObjectURL(photoUrl);
            input.value = '';
            setStatus('Fotonya belum bisa dibuka. Coba ambil ulang ya.', true);
        };
        image.src = photoUrl;
    });

    frameButtons.forEach((button) => {
        button.addEventListener('click', () => {
            activeFrame = button.dataset.frame;
            updateOptionStates();
            render();
            setStatus(`Frame ${button.textContent.trim()} dipakai!`);
        });
    });

    stickerButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const sticker = button.dataset.sticker;
            if (activeStickers.has(sticker)) {
                activeStickers.delete(sticker);
            } else if (activeStickers.size >= 4) {
                setStatus('Maksimal empat stiker anime biar fotonya nggak ketutupan 😆', true);
                return;
            } else {
                activeStickers.add(sticker);
            }
            updateOptionStates();
            render();
            setStatus('Stiker anime squad-nya sudah diatur!');
        });
    });

    saveButton.addEventListener('click', () => {
        if (photos.length < SHOT_COUNT) {
            setStatus(`Lengkapi dulu tiga pose ya—sekarang baru ${photos.length}/${SHOT_COUNT} 📷`, true);
            sourceButton.focus();
            return;
        }

        canvas.toBlob((blob) => {
            if (!blob) {
                setStatus('Foto belum berhasil dibuat. Coba lagi ya.', true);
                return;
            }

            const downloadUrl = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = `wulan-anime-photo-strip-${activeFrame}.png`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(downloadUrl), 1500);
            setStatus('Strip tiga fotonya tersimpan! Siap masuk story ✨');
        }, 'image/png');
    });

    window.addEventListener('beforeunload', () => {
        stopCamera();
        photoUrls.forEach((url) => URL.revokeObjectURL(url));
    });

    updateOptionStates();
    updatePhotoControls();
    render();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(render);
})();
