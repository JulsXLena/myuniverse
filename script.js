// MUSIC

const music =
document.getElementById(
"bgMusic"
);

// START SCREEN

const startButton =
document.getElementById(
"startButton"
);

const startScreen =
document.getElementById(
"startScreen"
);

// START BUTTON

if(startButton){

    startButton.addEventListener(
    "click",

    () => {

        music.play();

        startScreen.style.opacity =
        "0";

        setTimeout(() => {

            startScreen.style.display =
            "none";

        },1000);

    });
}

// CONTINUE MUSIC ON SECOND PAGE

window.addEventListener(
"beforeunload",

() => {

    sessionStorage.setItem(
    "musicTime",

    music.currentTime
    );
});

window.addEventListener(
"load",

() => {

    const savedTime =
    sessionStorage.getItem(
    "musicTime"
    );

    if(savedTime){

        music.currentTime =
        savedTime;
    }
});

// STARS

const starsContainer =
document.querySelector(
".stars"
);

if(starsContainer){

    for(let i=0;i<120;i++){

        const star =
        document.createElement(
        "div"
        );

        star.classList.add(
        "star"
        );

        star.style.left =
        Math.random()*100+"vw";

        star.style.top =
        Math.random()*100+"vh";

        starsContainer.appendChild(
        star
        );
    }
}