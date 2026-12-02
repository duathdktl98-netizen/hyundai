/* 현대자동차 리디자인 — 화면 맞춤, 메가 메뉴, 바로가기 닫기, 모델 탭 (애니메이션 없음) */
(() => {
  // 1920px 디자인을 화면 너비에 맞춰 축소
  const page = document.getElementById("page");
  const fit = () => page.style.setProperty("--z", Math.min(1, document.documentElement.clientWidth / 1920));
  new ResizeObserver(fit).observe(document.documentElement); fit();

  // 헤더: 스크롤하면 흰 배경
  const hd = document.getElementById("hd");
  const onScroll = () => hd.classList.toggle("solid", scrollY > 10);
  addEventListener("scroll", onScroll, {passive: true}); onScroll();

  // 메가 메뉴: 상단 메뉴에 마우스를 올리면 흰 메뉴판으로 바뀌고, 헤더를 벗어나면 닫힘
  const links = [...document.querySelectorAll("#gnb a")];
  const cols = [...document.querySelectorAll("#mega > ul")];
  const open = i => {
    hd.classList.add("open");
    links.forEach((a, k) => a.classList.toggle("cur", k === i));
    cols.forEach((c, k) => c.classList.toggle("cur", k === i));
  };
  const close = () => { hd.classList.remove("open"); links.concat(cols).forEach(el => el.classList.remove("cur")); };
  links.forEach((a, i) => { a.addEventListener("mouseenter", () => open(i)); a.addEventListener("focus", () => open(i)); });
  cols.forEach((c, i) => c.addEventListener("mouseenter", () => open(i)));
  hd.addEventListener("mouseleave", close);
  hd.addEventListener("focusout", e => { if (!hd.contains(e.relatedTarget)) close(); });
  addEventListener("keydown", e => { if (e.key === "Escape") close(); });

  // 플로팅 메뉴: 마우스를 올리면 펼쳐짐(CSS). 터치·키보드용으로 버튼 클릭 시 열림/닫힘 고정
  const flo = document.getElementById("float"), x = document.getElementById("sideX");
  x.addEventListener("click", () => {
    const on = flo.classList.toggle("open");
    x.setAttribute("aria-expanded", on);
    x.setAttribute("aria-label", on ? "바로가기 메뉴 닫기" : "바로가기 메뉴 열기");
  });

  // Best Models 탭: 선택 표시
  const tabs = [...document.querySelectorAll("#tabs button")];
  tabs.forEach(b => b.addEventListener("click", () => tabs.forEach(t => {
    t.classList.toggle("on", t === b); t.setAttribute("aria-selected", t === b);
  })));
})();
