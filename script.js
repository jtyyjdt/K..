"use strict";

/*======================================================
K & K Birthday Website V4 Ultimate
Module 01-C
Part 1
Foundation Engine
======================================================*/

/*==============================
CONFIG
==============================*/

const CONFIG = Object.freeze({

LOADER_DURATION:3000,

HEART_INTERVAL:700,

STAR_COUNT:120,

FPS:60

});

/*==============================
DOM CACHE
==============================*/

const DOM = Object.freeze({

loader:
document.getElementById("loader"),

loaderFill:
document.getElementById("loaderFill"),

loaderPercent:
document.getElementById("loaderPercent"),

app:
document.getElementById("app"),

starCanvas:
document.getElementById("starCanvas"),

particleCanvas:
document.getElementById("particleCanvas"),

aurora:
document.getElementById("aurora"),

hearts:
document.getElementById("hearts"),

bgMusic:
document.getElementById("bgMusic"),

voice:
document.getElementById("voice")

});

/*==============================
STATE
==============================*/

const STATE={

loaded:false,

musicStarted:false,

animationId:null,

loaderProgress:0

};

/*==============================
UTILITIES
==============================*/

const clamp=(value,min,max)=>
Math.min(
Math.max(value,min),
max
);

const lerp=(a,b,t)=>
a+(b-a)*t;

const random=(min,max)=>
Math.random()*(max-min)+min;

/*==============================
DEBUG
==============================*/

function debug(...args){

console.log(
"[K&K V4]",
...args
);

}
/*======================================================
Module 01-C
Part 2
Loader Engine + App Initialization
======================================================*/

/*==============================
LOADER ENGINE
==============================*/

function updateLoader(progress){

    STATE.loaderProgress = clamp(progress,0,100);

    if(DOM.loaderFill){

        DOM.loaderFill.style.width =
        `${STATE.loaderProgress}%`;

    }

    if(DOM.loaderPercent){

        DOM.loaderPercent.textContent =
        `${Math.floor(STATE.loaderProgress)}%`;

    }

}

function finishLoader(){

    STATE.loaded = true;

    if(DOM.loader){

        DOM.loader.classList.add("fade");

        setTimeout(()=>{

            DOM.loader.style.display = "none";

            if(DOM.app){

                DOM.app.style.display = "block";

            }

        },500);

    }

}

function startLoader(){

    let progress = 0;

    if(DOM.app){

        DOM.app.style.display = "none";

    }

    const timer = setInterval(()=>{

        progress += random(2,6);

        updateLoader(progress);

        if(progress >= 100){

            clearInterval(timer);

            updateLoader(100);

            finishLoader();

        }

    },CONFIG.LOADER_DURATION/40);

}

/*==============================
ANIMATION LOOP
==============================*/

function animationLoop(){

    STATE.animationId =

    requestAnimationFrame(animationLoop);

}

/*==============================
INITIALIZE
==============================*/

function initialize(){

    debug("Initializing...");

    startLoader();

    animationLoop();

    debug("Initialization Complete");

}

/*==============================
DOM READY
==============================*/

document.addEventListener(

    "DOMContentLoaded",

    initialize

);
