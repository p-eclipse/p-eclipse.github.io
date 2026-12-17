fetch("./data.json")
  .then(res => res.json())
  .then(data => {
    document.title = data.title;
    document.getElementById("title").innerText = data.title;
    document.getElementById("topicName").innerText = data.title;

    const grid = document.getElementById("grid");

    if (!data.folders.length) {
      grid.textContent = "아직 등록된 시뮬레이션이 없습니다.";
      return;
    }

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
