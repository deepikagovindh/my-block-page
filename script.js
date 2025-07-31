const blogData = [
  {
    title: "Frozen: The Junior Novelization",
    img: "beauty.jpg",
    desc: "Follow Elsa and Anna’s magical adventure as they discover the true meaning of sisterhood and bravery."
  },
  {
    title: "Beauty and the Beast: Lost in a Book",
    img: "frozen.jpg",
    desc: "Get enchanted with Belle’s journey inside a magical book world where fantasy and choice blend together."
  },
  {
    title: "Harry Potter and the Cursed Child",
    img: "harry.jpg", // your uploaded file in same folder
    desc: "Step into the next generation of wizards in this thrilling continuation of the Harry Potter saga."
  }
];

const blogContainer = document.querySelector(".blog-container");

blogData.forEach((book, index) => {
  const card = document.createElement("div");
  card.className = "blog-card";
  card.innerHTML = `
    <img src="${book.img}" alt="${book.title}">
    <h2>${book.title}</h2>
    <p>${book.desc.slice(0, 70)}...</p>
    <div style="padding: 0 10px 10px;">
      <button onclick="viewStory(${index})" class="btn">View</button>
      <button class="btn">Buy Now</button>
    </div>
  `;
  blogContainer.appendChild(card);
});

// Modal Functionality
function viewStory(index) {
  const modal = document.createElement("div");
  modal.className = "modal-overlay";
  modal.innerHTML = `
    <div class="modal-box">
      <img src="${blogData[index].img}" alt="${blogData[index].title}" style="width:100%; max-height:400px; object-fit:cover;">
      <h2>${blogData[index].title}</h2>
      <p>${blogData[index].desc}</p>
      <button onclick="document.body.removeChild(this.parentElement.parentElement)" class="btn close-btn">Close</button>
    </div>
  `;
  document.body.appendChild(modal);
}
