"use strict";

const difDrop = document.querySelector(".difdrop");
const difChild = document.querySelector(".difchild");
const modeDrop = document.querySelector(".modedrop");
const modeChild = document.querySelector(".modechild");

const difTalk = document.querySelector(".diftalk");
const hard = document.getElementById("hard");
const medium = document.getElementById("medium");
const easy = document.getElementById("easy");

const modeTalk = document.querySelector(".modetalk");
const timed = document.getElementById("timed");
const passage = document.getElementById("passage");

function toggleDown(btn, drop) {
  btn.addEventListener("click", function () {
    drop.classList.toggle("open");
  });
}
toggleDown(difDrop, difChild);
toggleDown(modeDrop, modeChild);

function difTalkChange(lvl, txt) {
  lvl.addEventListener("click", function () {
    txt.textContent = lvl.value;
    difChild.classList.toggle("open");
  });
}
difTalkChange(hard, difTalk);
difTalkChange(medium, difTalk);
difTalkChange(easy, difTalk);

function modeTalkChange(type, text) {
  type.addEventListener("click", function () {
    text.textContent = type.value;
    modeChild.classList.toggle("open");
  });
}
modeTalkChange(timed, modeTalk);
modeTalkChange(passage, modeTalk);
