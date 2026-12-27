// 프로젝트 이미지, 아이콘, 외부 산출물 링크를 한곳(js/projects.js)에서 관리합니다.
const rootPath = document.body.dataset.root || "";
if (typeof PROJECTS !== "undefined") {
  const byId = Object.fromEntries(PROJECTS.map(project => [project.id, project]));
  document.querySelectorAll("[data-project][data-image]").forEach(el => {
    const project = byId[el.dataset.project];
    if (!project) return;
    const key = el.dataset.image;
    if (project[key]) {
      el.src = rootPath + project[key];
      if (key === "image") el.alt = project.imageAlt;
    }
  });
  document.querySelectorAll("[data-project][data-url]").forEach(el => {
    const project = byId[el.dataset.project];
    const url = project?.[el.dataset.url];
    if (url) el.href = url;
  });
}

// 이메일 복사
const copyButton = document.querySelector("#copy-email");
const copyStatus = document.querySelector("#copy-status");
if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    const email = copyButton.dataset.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const field = document.createElement("textarea");
        field.value = email;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.append(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Copy failed");
      }
      copyStatus.textContent = "이메일 주소를 복사했습니다.";
    } catch {
      copyStatus.textContent = "복사하지 못했습니다. " + email + "을 직접 복사해 주세요.";
    }
  });
}
