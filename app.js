const navToggle = document.querySelector(".nav-toggle");
const link = document.querySelector(".links");
const nav = document.querySelector("nav");

navToggle.addEventListener("click", () => {
  link.classList.toggle("show-links");
  nav.classList.toggle("expand-nav");
});

// show skills data
import skills from "./skillsData.js";

const skillsContainer = document.querySelector(".container");

window.addEventListener("DOMContentLoaded", function () {
  displaySkillsItem(skills);
});

function displaySkillsItem(skillsItems) {
  let displaySkill = skillsItems.map(function (item) {
    return `
      <div class="skills">
        <img src="${item.img}" alt="${item.title}" />
        <p>${item.title}</p>
      </div>
    `;
  });

  skillsContainer.innerHTML = displaySkill.join("");
}

// animation scroll/load

const main = document.querySelectorAll("main");

function animateItems() {
  const triggerBottom = window.innerHeight * 0.8;

  main.forEach((item) => {
    const itemTop = item.getBoundingClientRect().top;

    if (itemTop < triggerBottom) {
      item.classList.add("show");
    } else {
      item.classList.remove("show");
    }
  });
}

window.addEventListener("scroll", animateItems);
window.addEventListener("load", animateItems);
