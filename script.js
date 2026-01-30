const users = [
  {
    name: "Amisha Rathore",
    pic: "https://i.pinimg.com/736x/dc/39/73/dc3973b0238988160655bbf613339e7e.jpg",
    bio: "Silent chaos in a loud world | not for everyone"
  },
  {
    name: "Ree Ere",
    pic: "https://i.pinimg.com/736x/4e/35/13/4e3513a3f25c41c3c8bab12697536a74.jpg",
    bio: "Main character energy | coffee > everything"
  },
  {
    name: "Isha Oberoi",
    pic: "https://i.pinimg.com/736x/20/38/50/203850bf54c91a1c42e76de2a7a72d79.jpg",
    bio: "Walking through dreams in Doc Martens | late night thinker"
  },
  {
    name: "Ojin Oklawa",
    pic: "https://i.pinimg.com/736x/ce/48/07/ce4807ce92179037dd5f140d3b809fd7.jpg",
    bio: "Too glam to give a damn | filter-free soul"
  },
  {
    name: "Ce Er",
    pic: "https://i.pinimg.com/736x/82/7f/85/827f8596f5d2c31f614cda2373e7275d.jpg",
    bio: "A little chaos, a lot of art | just vibes"
  },
  {
    name: "Tanay Rawat",
    pic: "https://i.pinimg.com/1200x/ab/eb/34/abeb347d09b0cf0dab09ab65747161ac.jpg",
    bio: "Don't text, just vibe | soft heart, sharp mind"
  },
  {
    name: "Mohit Chhabra",
    pic: "https://i.pinimg.com/736x/cf/76/62/cf7662962bcf278898f13e02dac845cf.jpg",
    bio: "Aesthetic overload | living in lowercase"
  }
];

const cardsContainer = document.querySelector(".cards");
const input = document.querySelector(".input");

function showUsers(list) {
  cardsContainer.innerHTML = "";

  list.forEach(user => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.className = "bg-img";
    img.src = user.pic;

    const blur = document.createElement("div");
    blur.className = "blurred-layer";
    blur.style.backgroundImage = `url(${user.pic})`;

    const content = document.createElement("div");
    content.className = "content";
    content.innerHTML = `
      <h3>${user.name}</h3>
      <p>${user.bio}</p>
    `;

    card.append(img, blur, content);
    cardsContainer.appendChild(card);
  });
}

showUsers(users);

input.addEventListener("input", () => {
  const value = input.value.toLowerCase();
  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(value)
  );
  showUsers(filtered);
});
