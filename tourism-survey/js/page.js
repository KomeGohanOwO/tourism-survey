/* 共通ページ描画・画像拡大 */
(function () {
  const params = new URLSearchParams(location.search);
  const routeIds = (params.get("routes") || "A").split("-").map(x => x.trim().toUpperCase());
  const routes = routeIds.map(id => ({ id, data: window.ROUTES[id] })).filter(x => x.data);

  const title = routeIds.length === 1
    ? `ルート${routeIds[0]}：観光スケジュール`
    : `ルート比較：${routeIds.join(" - ")}`;

  document.title = title;
  document.getElementById("page-title").textContent = title;
  document.getElementById("page-description").textContent =
    routeIds.length === 1 ? "観光スケジュールの詳細を確認してください。" :
    "それぞれのルートを確認し、違いを比較してください。";

  const layout = document.getElementById("route-layout");
  if (routes.length === 1) layout.classList.add("single-route");

  routes.forEach(({ id, data }) => {
    const panel = document.createElement("article");
    panel.className = "route-panel";

    const heading = document.createElement("div");
    heading.className = "route-heading";
    heading.innerHTML = `<h2>${escapeHtml(data.title || `ルート${id}`)}</h2><span class="route-label">ルート${id}</span>`;
    panel.appendChild(heading);

    const img = document.createElement("img");
    img.className = "route-map";
    img.src = data.image;
    img.alt = `${data.title || `ルート${id}`}の地図`;
    img.loading = "lazy";
    img.addEventListener("click", () => openModal(img.src, img.alt));
    img.addEventListener("error", () => {
      img.alt = "ルート画像が見つかりません。画像ファイル名と配置場所を確認してください。";
      img.classList.add("image-missing");
    });
    panel.appendChild(img);

    const help = document.createElement("p");
    help.className = "map-help";
    help.textContent = "画像をクリックすると拡大できます。";
    panel.appendChild(help);

    const spotTitle = document.createElement("h3");
    spotTitle.className = "section-title";
    spotTitle.textContent = "訪問スポット一覧";
    panel.appendChild(spotTitle);

    const list = document.createElement("ol");
    list.className = "spot-list";
    (data.spots || []).forEach(spot => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = spot.url || "#";
      a.textContent = spot.name || "名称未設定";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      li.appendChild(a);
      if (spot.time) {
        const time = document.createElement("span");
        time.className = "spot-time";
        time.textContent = spot.time;
        li.appendChild(time);
      }
      list.appendChild(li);
    });
    panel.appendChild(list);

    const summary = document.createElement("div");
    summary.className = "route-summary";
    summary.appendChild(summaryItem("総所要時間", data.totalTime || "未設定"));
    summary.appendChild(summaryItem("移動距離", data.distance || "未設定"));
    panel.appendChild(summary);

    layout.appendChild(panel);
  });

  if (!routes.length) {
    layout.textContent = "指定されたルート情報が見つかりません。URLの指定を確認してください。";
  }

  function summaryItem(label, value) {
    const box = document.createElement("div");
    box.className = "summary-item";
    const l = document.createElement("span");
    l.className = "summary-label";
    l.textContent = label;
    const v = document.createElement("span");
    v.className = "summary-value";
    v.textContent = value;
    box.append(l, v);
    return box;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[ch]);
  }

  const modal = document.getElementById("image-modal");
  const modalImage = document.getElementById("modal-image");
  function openModal(src, alt) {
    modalImage.src = src;
    modalImage.alt = alt;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    modalImage.src = "";
    document.body.style.overflow = "";
  }
  modal.addEventListener("click", closeModal);
  document.querySelector(".modal-close").addEventListener("click", closeModal);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });
})();
