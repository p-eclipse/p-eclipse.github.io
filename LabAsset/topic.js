fetch("./data.json")
  .then(res => res.json())
  .then(data => {
    document.getElementById("title").innerText = data.title;
    document.getElementById("topicName").innerText = data.title;

    const grid = document.getElementById("grid");

    data.folders.forEach(f => {
      const card = document.createElement("a");
      card.className = "card";
      card.href = f.path;
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      card.innerHTML = `
        <div class="icon">📁</div>
        <div class="name">${f.name}</div>
        <div>${f.description || ""}</div>
      `;

      grid.appendChild(card);
    });
  })
  .catch(err => {
    document.getElementById("grid").innerHTML = "data.json 로딩 실패";
    console.error(err);
  });
