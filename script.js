const igniteBtn = document.getElementById('ignite-trigger');
const screen = document.getElementById('ignition-screen');
const audio = document.getElementById('engine-sound');
const rpmNeedle = document.getElementById('rpm-needle');
const speedNeedle = document.getElementById('speed-needle');

const setRPM = (deg) => {
    rpmNeedle.style.transform = `translateX(-50%) rotate(${deg}deg)`;
};

igniteBtn.addEventListener('click', () => {
    audio.play();
    
    // 1. Initial Sweep
    setRPM(90);
    speedNeedle.style.transform = `translateX(-50%) rotate(90deg)`;
    igniteBtn.innerText = "CRANKING...";

    // 2. Idle at 1
    setTimeout(() => {
        setRPM(-60); 
        speedNeedle.style.transform = `translateX(-50%) rotate(-90deg)`;
    }, 1100);

    // 3. Engine Rev
    setTimeout(() => {
        setRPM(30); 
    }, 1800);

    // 4. Back to Idle
    setTimeout(() => {
        setRPM(-60);
    }, 2600);

    // 5. Open Site
    setTimeout(() => {
        screen.classList.add('exit-up');
    }, 3800); 
});