const robot = document.getElementById("robot");
const music = document.getElementById("bgmusic");


function startDance() {
    const parts = robot.querySelectorAll("*");

    parts.forEach(part => {
        part.style.animationPlayState = "running";
    });


    music.muted = false;
    music.play();
}


function stopDance() {
    const parts = robot.querySelectorAll("*");

    parts.forEach(part => {
        part.style.animationPlayState = "paused";
    });


    music.pause();
}