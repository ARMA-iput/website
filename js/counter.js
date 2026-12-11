
async function recordVisit() {
  try {
    await fetch("https://YOUR-WORKER-URL/visit", {
      method: "POST"
    });
  } catch (error) {
    console.error("アクセス記録に失敗:", error);
  }
}

// ページ読み込み時に記録
recordVisit();
