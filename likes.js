

(async () => {
  const delay = ms => new Promise(r => setTimeout(r, ms));
  let removed = 0;
  let noNewContent = 0;

  console.log("🚀 بدأ حذف اللايكات...");
  console.log("⚠️ لا تغلق هذه النافذة!");

  while (true) {
    await delay(1000);

    const likeButtons = document.querySelectorAll('[data-testid="unlike"]');

    if (!likeButtons.length) {
      window.scrollTo(0, document.body.scrollHeight);
      await delay(3000);
      noNewContent++;

      if (noNewContent >= 3) {
        console.log("✅ تم الانتهاء!");
        break;
      }
      continue;
    }

    noNewContent = 0;
    console.log(`❤️ وجد ${likeButtons.length} لايك`);

    for (const btn of likeButtons) {
      btn.click();
      removed++;
      console.log(`💔 تمت إزالة لايك رقم ${removed}`);
      await delay(800);
    }

    window.scrollTo(0, document.body.scrollHeight);
    await delay(2000);
  }

  console.log("========================");
  console.log(`🎉 تم إزالة ${removed} لايك بالمجموع`);
  console.log("========================");
})();