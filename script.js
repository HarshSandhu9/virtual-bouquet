/* ------------------------------------------------------ Starry night sky animation ------------------------------------------------------ */

const canvas = document.getElementById('night-sky');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);


function createStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.7 + 0.2, // some big, some tiny
            alpha: Math.random() * 0.7 + 0.2,
            twinkle: Math.random() * 0.07 + 0.01,
            drift: Math.random() * 0.12 + 0.03 // drifting sideways
        });
    }
}
createStars(Math.floor(window.innerWidth / 6)); // scalable density

function drawSkyGradient() {
    let grad = ctx.createRadialGradient(
        canvas.width / 2, canvas.height * 0.33, canvas.width * 0.1,
        canvas.width / 2, canvas.height * 0.6, canvas.width * 0.9
    );
    grad.addColorStop(0, '#15151a');      // almost black at center
    grad.addColorStop(0.5, '#090910');    // very dark, cool blue
    grad.addColorStop(1, '#000000');      // pure black at the edges
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}



function drawStars() {
    for (let star of stars) {
        ctx.globalAlpha = star.alpha;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, 2 * Math.PI);
        ctx.fillStyle = '#fffefc';
        ctx.shadowColor = '#ffffffee';
        ctx.shadowBlur = 5 * star.r;
        ctx.fill();
        ctx.shadowBlur = 0;
        // Twinkle and drift
        star.alpha += (Math.random() - 0.5) * star.twinkle;
        star.alpha = Math.max(0.15, Math.min(0.95, star.alpha));
        star.x += 0.02 * star.drift;
        if (star.x > canvas.width + 2) star.x = -2; // wrap horizontally
    }
    ctx.globalAlpha = 1;
}

let shootingStars = [];

function maybeAddShootingStar() {
    if (Math.random() < 0.008) { // Small probability per frame
        shootingStars.push({
            x: Math.random() * canvas.width * 0.7,
            y: Math.random() * canvas.height * 0.45,
            len: 90 + Math.random() * 70,
            speed: 9 + Math.random() * 4,
            theta: Math.PI / 6 + Math.random() * Math.PI / 7,
            opacity: 1.1
        });
    }
}

function drawShootingStars() {
    for (let s of shootingStars) {
        ctx.save();
        ctx.globalAlpha = s.opacity;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(
            s.x - s.len * Math.cos(s.theta),
            s.y - s.len * Math.sin(s.theta)
        );
        ctx.strokeStyle = 'rgba(255,255,255,0.83)';
        ctx.lineWidth = 2.5 + Math.random() * 1.2;
        ctx.shadowColor = '#fffefc';
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.restore();

        // Move the shooting star
        s.x += s.speed * Math.cos(s.theta);
        s.y += s.speed * Math.sin(s.theta);
        s.opacity -= 0.027;
    }
    shootingStars = shootingStars.filter(s => s.opacity > 0);
}

let fireworks = [];

function launchFirework() {
    const x = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
    const y = Math.random() * canvas.height * 0.25 + canvas.height * 0.15;
    const color = `hsl(${Math.floor(Math.random() * 360)}, 90%, 70%)`;

    // More, bigger particles
    for (let i = 0; i < 40; i++) {
        const angle = (Math.PI * 2 * i) / 40;
        const speed = Math.random() * 4 + 3;
        fireworks.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            color
        });
    }
}

function animateFireworks() {
    for (let f of fireworks) {
        f.x += f.vx;
        f.y += f.vy;
        f.vy += 0.03;
        f.alpha -= 0.007;  // slower fade

        f.alpha += (Math.random() - 0.5) * 0.008;
        f.alpha = Math.max(0, Math.min(1, f.alpha));
    }

    fireworks = fireworks.filter(f => f.alpha > 0);

    for (let f of fireworks) {
        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 3.8, 0, 2 * Math.PI);     // bigger radius
        ctx.fillStyle = f.color;
        ctx.shadowColor = f.color;
        ctx.shadowBlur = 26;
        ctx.fill();
        ctx.restore();
    }
}



function animateNightSky() {
    drawSkyGradient();
    drawStars();
    maybeAddShootingStar();
    drawShootingStars();
    animateFireworks(); // Add fireworks animation here
    requestAnimationFrame(animateNightSky);
}


animateNightSky();




/* ------------------------------------------------------------------- Boquete ------------------------------------------------------------------- */
const flowers = [
    { name: "Rose", src: "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f339.png" },
    { name: "Tulip", src: "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f337.png" },
    { name: "Sunflower", src: "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f33b.png" },
    { name: "Lily", src: "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f33c.png" },
    { name: "Daffodil", src: "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f331.png" }
];


const maxBouquet = 5;
const bouquet = [];
const gallery = document.getElementById('flower-gallery');
const bouquetDiv = document.getElementById('bouquet');
const finishBtn = document.getElementById('finish-btn');
const messageDiv = document.getElementById('message');


// Display flowers
flowers.forEach((f, i) => {
    const img = document.createElement('img');
    img.src = f.src;
    img.title = f.name;
    img.className = 'flower';
    img.onclick = () => selectFlower(i);
    gallery.appendChild(img);
});

function selectFlower(idx) {
    if (bouquet.length >= maxBouquet) return;
    bouquet.push(flowers[idx]);
    updateBouquet();
    if (bouquet.length === maxBouquet) {
        finishBtn.style.display = 'inline';
    }
}

function updateBouquet() {
    bouquetDiv.innerHTML = '';
    bouquet.forEach(flower => {
        const img = document.createElement('img');
        img.src = flower.src;
        img.className = 'flower selected';
        bouquetDiv.appendChild(img);
    });
}

finishBtn.onclick = () => {
    gallery.style.display = 'none';
    finishBtn.style.display = 'none';
    messageDiv.style.display = 'block';
    document.getElementById('love-text').innerHTML = `💐<br>Do you love me too?<br>`;

    const heartBtn = document.getElementById('heart-btn');
    const breakBtn = document.getElementById('break-btn');

    heartBtn.onclick = () => {
        for (let i = 0; i < 8; i++) setTimeout(launchFirework, i * 180);
        heartBtn.style.background = 'rgba(255,255,255,0.35)';
    };

    breakBtn.onclick = () => {
        breakBtn.style.background = 'rgba(255,0,0,0.10)';
        // Optional heartbreak effect
    };
};

const heartBtn = document.getElementById('heart-btn');


function handleHeartClick() {
    // Hide all main UI elements including headings
    gallery.style.display = 'none';
    bouquetDiv.style.display = 'none';
    finishBtn.style.display = 'none';

    const heading1 = document.querySelector('h1');
    const heading2 = document.querySelector('h2');
    if (heading1) heading1.style.display = 'none';
    if (heading2) heading2.style.display = 'none';

    // Show message container and set thank you text
    messageDiv.style.display = 'block';
    messageDiv.innerHTML = `<div class="zoom" style="font-size: 2.5em; color: #fa9ae6; padding: 2rem;">Thanks for choosing me ❤️</div>`;

    // Play audio starting at 9 seconds
    const audio = document.getElementById('smile-audio');
    if (audio) {
        audio.currentTime = 9;  // start at 9 seconds
        audio.play().catch(() => {
            // handle autoplay restrictions if needed
        });

        // Pause after 68 seconds (which is from 9 sec to 82 sec)
        setTimeout(() => {
            audio.pause();
        }, 70 * 1000);
    }

    // Launch bigger fireworks
    for (let i = 0; i < 200; i++) {
        setTimeout(launchFirework, i * 360);

    }

}


// Then wire the button onclick to use this function:
heartBtn.onclick = handleHeartClick;


const heartbreakConfirmDiv = document.getElementById('heartbreak-confirm');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');

// Existing heartbreak button
const breakBtn = document.getElementById('break-btn');

breakBtn.onclick = () => {
    // Hide the main message and content
    messageDiv.style.display = 'none';

    // Hide other main UI to focus on confirmation
    gallery.style.display = 'none';
    bouquetDiv.style.display = 'none';
    finishBtn.style.display = 'none';

    // Also hide headings
    const heading1 = document.querySelector('h1');
    const heading2 = document.querySelector('h2');
    if (heading1) heading1.style.display = 'none';
    if (heading2) heading2.style.display = 'none';

    // Show heartbreak confirmation div
    heartbreakConfirmDiv.style.display = 'block';
};

// "No" button confirms and calls your existing function to show thank you message and fireworks
noBtn.onclick = () => {
    heartbreakConfirmDiv.style.display = 'none'; // hide confirmation
    handleHeartClick();                          // reuse existing thank you + fireworks
};


// Get references for the new popup and buttons
const cuteConfirmDiv = document.getElementById('cute-confirmation');
const cuteYesBtn = document.getElementById('cute-yes-btn');
const cuteNoBtn = document.getElementById('cute-no-btn');


// Update Yes button in heartbreak confirmation
yesBtn.onclick = () => {
    // Hide heartbreak confirmation popup
    heartbreakConfirmDiv.style.display = 'none';

    // Show the new cute confirmation popup
    cuteConfirmDiv.style.display = 'block';

    // Optionally hide other UI just to be safe (can be hidden anyway)
    gallery.style.display = 'none';
    bouquetDiv.style.display = 'none';
    finishBtn.style.display = 'none';

    const heading1 = document.querySelector('h1');
    const heading2 = document.querySelector('h2');
    if (heading1) heading1.style.display = 'none';
    if (heading2) heading2.style.display = 'none';

    messageDiv.style.display = 'none';
};

// No button in heartbreak confirmation just closes that popup and resets UI (if implemented)
// noBtn.onclick = () => {
//     heartbreakConfirmDiv.style.display = 'none';
//     resetUI();
// };

// Yes button in cute confirmation: proceed with the final thank you and fireworks
cuteYesBtn.onclick = () => {
    cuteConfirmDiv.style.display = 'none';
    showLovePopup(); // Shows thank you message + fireworks
};

// No button in cute confirmation: just close popup and show heartbreak confirm again
cuteNoBtn.onclick = () => {
    cuteConfirmDiv.style.display = 'none'; // hide confirmation
    handleHeartClick();                          // reuse existing thank you + fireworks
};

function showLovePopup() {
    // Hide all other UI elements
    gallery.style.display = 'none';
    bouquetDiv.style.display = 'none';
    finishBtn.style.display = 'none';

    const heading1 = document.querySelector('h1');
    const heading2 = document.querySelector('h2');
    if (heading1) heading1.style.display = 'none';
    if (heading2) heading2.style.display = 'none';

    messageDiv.style.display = 'none';
    heartbreakConfirmDiv.style.display = 'none';
    cuteConfirmDiv.style.display = 'none';  // hide other popups if any

    // Show our new love popup
    const lovePopup = document.getElementById('love-popup');
    lovePopup.style.display = 'block';

    const noLoveBtn = document.getElementById('no-love-btn');
    const yesLoveBtn = document.getElementById('yes-love-btn');

    // Reset yes button position each time popup opens
    yesLoveBtn.style.position = 'relative';
    yesLoveBtn.style.top = '0';
    yesLoveBtn.style.left = '0';

    // Fixed position button does nothing special
    noLoveBtn.onclick = () => {
        // Close popup and maybe restart or do any other effect
        lovePopup.style.display = 'none';
        // Call the thank-you + fireworks function
        handleHeartClick();
    };

    yesLoveBtn.onclick = () => {
        // Hide everything else on the page
        document.body.querySelectorAll('h1, h2, #flower-gallery, #bouquet, #finish-btn, #message, #heartbreak-confirm, #cute-confirmation, #love-popup')
            .forEach(el => el && (el.style.display = 'none'));

        // Show only the final popup
        finalPopup.style.display = 'block';
    };


}

const finalPopup = document.getElementById('final-popup');
const sorryBtn = document.getElementById('sorry-btn');

sorryBtn.onclick = () => {
    // Hide all main UI and popups explicitly
    document.body.querySelectorAll('h1, h2, #flower-gallery, #bouquet, #finish-btn, #message, #heartbreak-confirm, #cute-confirmation, #love-popup, #final-popup')
        .forEach(el => el && (el.style.display = 'none'));

    // Call the thank-you + fireworks function
    handleHeartClick();
};
