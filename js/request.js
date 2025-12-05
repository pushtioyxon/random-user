// const { log } = require("console");

// api
const API = "https://randomuser.me/api/?results=9";

// for leader
const overlay = document.getElementById("overlay");
// * toggle loader
const loaderToggle = (toggle) => {
  if (toggle) {
    overlay.classList.remove("hidden");
  } else {
    overlay.classList.add("hidden");
  }
};
const getDate = (resource) => {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();

    request.addEventListener("readystatechange", () => {
      console.log(request);
      if (request.readyState < 4) {
        loaderToggle(true);
        console.log("loading...");
      } else if (request.readyState == 4 && request.status == 200) {
        const data = JSON.parse(request.responseText);
        console.log(request.responseText);
        resolve(data.results);
        loaderToggle(false);
      } else if (request.request == 4) {
        reject("error!!!");
        loaderToggle(false);
      }
    });

    request.open("Get", resource);
    request.send();
  });
};
// getDate(API)
// load
const reload = () => {
  getDate(API)
    .then((data) => {
      updateUI( data);
    })
    .catch((err) => {
      console.log(err);
    });
};
document.addEventListener("DOMContentLoaded",reload)