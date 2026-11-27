const factorInput = document.querySelector("#factor");
const calculationStatus = document.querySelector("#calculation-status");
const multipleItems = document.querySelectorAll("[data-multiple]");

function updateMultiples() {
  const factor = factorInput.valueAsNumber;
  const min = Number(factorInput.min);
  const max = Number(factorInput.max);

  if (!Number.isInteger(factor) || factor < min || factor > max) {
    calculationStatus.textContent = `Zadej celé číslo od ${min} do ${max}.`;
    return;
  }

  multipleItems.forEach((item, index) => {
    const multiplier = index + 1;
    item.textContent = `${factor} × ${multiplier} = ${factor * multiplier}`;
  });
  calculationStatus.textContent = `Výsledky pro číslo ${factor}.`;
}

factorInput.addEventListener("input", updateMultiples);
updateMultiples();

const motherboardTabs = document.querySelectorAll("[data-board]");
const motherboardPanels = document.querySelectorAll("[data-board-panel]");

motherboardTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selectedBoard = tab.dataset.board;

    motherboardTabs.forEach((otherTab) => {
      const selected = otherTab === tab;
      otherTab.setAttribute("aria-selected", String(selected));
      otherTab.tabIndex = selected ? 0 : -1;
    });

    motherboardPanels.forEach((panel) => {
      panel.hidden = panel.dataset.boardPanel !== selectedBoard;
    });
  });

  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
      return;
    }

    event.preventDefault();
    const tabs = Array.from(motherboardTabs);
    const currentIndex = tabs.indexOf(tab);
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (currentIndex + direction + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    tabs[nextIndex].click();
  });
});
