
(async () => {
  const delay = ms => new Promise(r => setTimeout(r, ms));
  let removed = 0;
  let noNewContent = 0;

  console.log("🚀 بدأ حذف الـ Bookmarks...");
  console.log("⚠️ لا تغلق هذه النافذة!");

  while (true) {
    await delay(1000);

    const removeButtons = document.querySelectorAll('[data-testid="removeBookmark"]');

    if (!removeButtons.length) {
      window.scrollTo(0, document.body.scrollHeight);
      await delay(2000);
      noNewContent++;

      if (noNewContent >= 3) {
        console.log("✅ تم الانتهاء!");
        break;
      }
      continue;
    }

    noNewContent = 0;
    console.log(`📌 وجد ${removeButtons.length} Bookmark`);

    for (const btn of removeButtons) {
      btn.click();
      removed++;
      console.log(`🗑️ تمت إزالة ${removed} Bookmark`);
      await delay(500);
    }

    window.scrollTo(0, document.body.scrollHeight);
    await delay(2000);
  }

  console.log("========================");
  console.log(`🎉 تم حذف ${removed} Bookmark بالمجموع`);
  console.log("========================");
})();