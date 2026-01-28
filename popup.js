document.getElementById("run").addEventListener("click", async () => {
  const scoreInput = document.getElementById("score").value;
  const i = Number(scoreInput);
  const tutorialEl = document.querySelector(".tutorial");

  const originalText = tutorialEl.textContent;
  const originalColor = tutorialEl.style.color;

  if (isNaN(i) || i < 0 || i > 4) {
    tutorialEl.textContent = "Số điểm không hợp lệ. Vui lòng nhập lại.";
    tutorialEl.style.color = "red";

    setTimeout(() => {
      tutorialEl.textContent = originalText;
      tutorialEl.style.color = originalColor || "";
    }, 2000);

    return;
  }

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (i) => {
      const uncheck = document.querySelectorAll(".dxichTextCellSys");

      for (let index = i; index < uncheck.length; index += 5) {
        uncheck[index].click();
      }

      setTimeout(() => {
        document
          .querySelector(
            "#ctl00_ctl00_contentPane_MainPanel_MainContent_formLayout_submitButton_I",
          )
          ?.click();
      }, 200);
    },
    args: [i],
  });
});
