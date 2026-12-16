document.querySelectorAll("button.close-dialog").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector("dialog:open").close();
  });
});

document.addEventListener("keydown", ev => {
  if (ev.key === "Enter" || ev.key === " ") {
    ev.preventDefault();
    
    if (document.activeElement) {
      document.activeElement.click();
    }
  }
});

const tiles = document.querySelectorAll("#table-wrapper div img");
tiles.forEach(tile => {
  tile.addEventListener("click", event => {
    const selectedDialog = document.querySelector(`#${event.target.id}-dialog`);
    // if (event.target.classList.contains("branched")) {
    //   const closeBtn = document.createElement("button");
    //   closeBtn.setAttribute("type", "button");
    // }
    selectedDialog.showModal();
  });
});
