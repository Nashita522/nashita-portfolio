const GITHUB_USER = "Nashita522";
const grid = document.querySelector("#repo-grid");
const count = document.querySelector("#repo-count");
const error = document.querySelector("#repo-error");

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

async function loadRepositories() {
  try {
    const all = [];
    let page = 1;
    while (page <= 5) {
      const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?type=owner&sort=updated&direction=desc&per_page=100&page=${page}`);
      if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
      const batch = await response.json();
      all.push(...batch);
      if (batch.length < 100) break;
      page++;
    }
    const repos = all.filter(repo => !repo.archived).sort((a,b) => new Date(b.updated_at) - new Date(a.updated_at));
    count.textContent = `${repos.length} PUBLIC REPOSITORIES · AUTO-SYNCED FROM GITHUB`;
    if (!repos.length) {
      grid.innerHTML = '<div class="repo-loading">No public repositories found yet.</div>';
      return;
    }
    grid.innerHTML = repos.map(repo => {
      const description = repo.description || "A project from my GitHub workspace. Open the repository to explore the code.";
      const language = repo.language || "Code";
      const demo = repo.homepage && /^https?:\/\//i.test(repo.homepage) ? `<a href="${escapeHTML(repo.homepage)}" target="_blank" rel="noreferrer">LIVE ↗</a>` : "";
      return `<article class="repo-card">
        <div class="repo-top"><span class="mono">${escapeHTML(language)}</span><span class="repo-icon">↗</span></div>
        <h3>${escapeHTML(repo.name.replace(/[-_]/g," "))}</h3>
        <p>${escapeHTML(description)}</p>
        <div class="repo-bottom"><span class="repo-stats">★ ${repo.stargazers_count} &nbsp;⑂ ${repo.forks_count}</span><div class="repo-links">${demo}<a href="${escapeHTML(repo.html_url)}" target="_blank" rel="noreferrer">SOURCE ↗</a></div></div>
      </article>`;
    }).join("");
  } catch (err) {
    grid.innerHTML = "";
    count.textContent = "GITHUB REPOSITORIES";
    error.hidden = false;
    console.warn("Could not fetch GitHub repositories:", err);
  }
}
loadRepositories();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

document.querySelector("#year").textContent = new Date().getFullYear();

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".topbar nav");
menu.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}));

// Magnetic hover is intentionally subtle and disabled on touch devices.
if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  let mouseX = -100, mouseY = -100, ringX = -100, ringY = -100;
  document.addEventListener("mousemove", e => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.opacity = ring.style.opacity = "1";
    dot.style.left = `${mouseX}px`; dot.style.top = `${mouseY}px`;
  });
  function animateRing() {
    ringX += (mouseX-ringX)*.16; ringY += (mouseY-ringY)*.16;
    ring.style.left = `${ringX}px`; ring.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }
  animateRing();
  document.querySelectorAll("a,button,.repo-card,.skill-card").forEach(el => {
    el.addEventListener("mouseenter", () => ring.classList.add("hover"));
    el.addEventListener("mouseleave", () => ring.classList.remove("hover"));
  });
  document.querySelectorAll(".magnetic").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX-r.left-r.width/2)*.12;
      const dy = (e.clientY-r.top-r.height/2)*.12;
      el.style.transform = `translate(${dx}px,${dy}px)`;
    });
    el.addEventListener("mouseleave", () => el.style.transform = "");
  });
}

// A restrained glass-flash detail on major section changes (not every scroll tick).
const shatter = document.querySelector(".shatter-overlay");
let lastSection = "";
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && entry.target.id && entry.target.id !== lastSection) {
      lastSection = entry.target.id;
      shatter.classList.remove("active");
      void shatter.offsetWidth;
      shatter.classList.add("active");
    }
  });
}, {threshold:.55});
document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));
