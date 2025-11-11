document.getElementById("confirm").addEventListener("click", () => {
  const days = document.querySelector('input[name="days"]:checked')?.value;
  const areas = Array.from(document.querySelectorAll('input[name="area"]:checked')).map(a => a.value);
  const category = document.querySelector('input[name="category"]:checked')?.value;

  if (!days || areas.length === 0 || !category) {
    alert("日程・エリア・カテゴリをすべて選択してください。");
    return;
  }

  reearth.ui.postMessage({
    type: "routeSelection",
    days,
    areas,
    category
  });
});
