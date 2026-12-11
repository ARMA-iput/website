
async function loadCount() {
  const display = document.getElementById("total");

  try {
    const response = await fetch(
      "https://YOUR-WORKER-URL/admin-count"
    );

    if (!response.ok) {
      throw new Error("取得に失敗しました");
    }

    const data = await response.json();

    display.textContent =
      Number(data.count).toLocaleString() + " 回";
  } catch (error) {
    display.textContent = "取得できません";
    console.error(error);
  }
}

loadCount();
