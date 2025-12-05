// const { log } = require("console");

// const { log } = require("console");

// ❗ FORM ELEMENTLARINI OLISH
const form = document.getElementById("form");
const formButton = document.getElementById("form__button");
const user = document.getElementById("user");
const clearBtn = document.getElementById("clear__button");

// ❗ AVVAL XATO BO’LGAN JOY: form["form__input"] → bu ishlashi uchun name kerak edi
// ❗ TO‘G‘RILANDI: getElementById ishlatildi
const input = document.getElementById("form__input");

// ----------------------------------------------------------
//  SEARCH BUTTON → CLEAR BUTTONNI KO'RSATISH
// ----------------------------------------------------------
formButton.addEventListener("click", (e) => {
  e.preventDefault();

  // ❗ OLDIN reload() bor edi, funktsiya yo‘qligi sabab error berardi
  // ❗ SHU SABAB QIDIRUV ISHLAMAY QOLGANDI
  clearBtn.classList.remove("hidden");
});

// ----------------------------------------------------------
//  CLEAR BUTTON → USERLARNI TOZALASH
// ----------------------------------------------------------
clearBtn.addEventListener("click", (e) => {
  e.preventDefault();
  user.innerHTML = "";

  clearBtn.classList.add("hidden");
});

// ----------------------------------------------------------
// * SEARCH BY NAME
// ----------------------------------------------------------
// ❗ TRIM → Boshi-oxiridagi bo‘sh joylarni olib tashlaydi
// ❗ toLowerCase → kichik harfga o‘tkazadi → qidiruv qulay bo‘ladi
input.addEventListener("input", () => {
  const inputValue = input.value.trim().toLowerCase();
  const nameItems = document.querySelectorAll(".user__name");

  nameItems.forEach((item) => {
    // ❗ OLDIN " - John Doe" ichidagi "-" qidiruvni buzardi
    // ❗ replace("-", "") bilan tozalandi
    const fullname = item.lastElementChild.textContent
      .replace("-", "")
      .trim()
      .toLowerCase();

    // ❗ includes → matn ichida fragment qidiradi
    if (fullname.includes(inputValue)) {
      item.parentElement.classList.remove("hidden");
    } else {
      item.parentElement.classList.add("hidden");
    }
  });
});

// ----------------------------------------------------------
// * UPDATE UI → USER KARTALARINI CHIZISH
// ----------------------------------------------------------
const updateUI = (data) => {
  user.innerHTML = "";

  data.forEach((item) => {
    const { gender, name, picture, location, dob } = item;

    user.innerHTML += `
      <li class="user__item">

              <!-- ❗ OLDIN id="delete__btn" edi, HTMLda id takrorlanmaydi -->
              <!-- ❗ BUNING O‘ZI BOSHQA KODLARNI BUZAR EDI -->
              <button class="user__delete--btn">
                <i class="fas fa-trash"></i>
              </button>

              <img
                class="user__img"
                alt="User photo"
                src=${picture.large}
                width="100"
                height="100"
              />

              <div class="user__name">
                <span class="material-symbols-outlined">badge</span>
                <span>- ${name.title} ${name.first} ${name.last}</span>
              </div>

              <div class="user__year">
                <span class="material-symbols-outlined">cake</span>
                <span>- ${dob.age}</span>
              </div>

              <div class="user__location">
                <span class="material-symbols-outlined">person_pin_circle</span>
                <span>-${location.city} ${location.country}</span>
              </div>

              <div class="user__gender">
                <span class="material-symbols-outlined">female</span>
                <span>- ${gender} </span>
              </div>

      </li>
    `;
  });
};

// delete user
document.addEventListener("click", (e) => {
  if (e.target.classList[0] === "user__delete--btn") {
    e.target.parentElement.remove()
  }
  console.log(user.children.length);
  
  if(!user.children.length){
    clearBtn.classList.add("hidden")
  }
})
