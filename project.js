const projects = [
  {
    number: "01",
    name: "XSMusic",
    type: "INDEPENDENT PRODUCT",
    description: "An independent platform for electronic music, bringing artists, clubs, events and music discovery together.",
    tags: ["Product development", "Full-stack", "Music"],
    url: "https://xsmusic.es",
    linkLabel: "Explore the platform",
    image: "https://raw.githubusercontent.com/josexs/josexs/master/images/xsmusic.png"
  },
  {
    number: "02",
    name: "NoMeControles",
    type: "INDEPENDENT PRODUCT",
    description: "A traffic panel for Spain, built as a product with real users.",
    tags: ["Product development", "Full-stack", "Traffic"],
    url: "https://nomecontroles-web.vercel.app/",
    linkLabel: "Open NoMeControles",
    image: "https://raw.githubusercontent.com/josexs/josexs/master/images/nomecontroles.png"
  },
  {
    number: "03",
    name: "Caos en la Mesa",
    type: "INDEPENDENT PRODUCT",
    description: "A card game for friends, built as a product with real users.",
    tags: ["Product development", "Full-stack", "Game"],
    url: "https://questions-web-zeta.vercel.app/#/",
    linkLabel: "Play Caos en la Mesa",
    image: "https://raw.githubusercontent.com/josexs/josexs/master/images/caos.png"
  }
];

const projectContainer = document.getElementById("project-container");

if (projectContainer) {
  projectContainer.innerHTML = projects.map((project) => {
    const visual = project.image
      ? `<div class="project-visual"><span class="project-number">${project.number} / 03</span><img src="${project.image}" alt="${project.name} preview" loading="lazy"></div>`
      : `<div class="project-visual no-image"><span class="project-number">${project.number} / 03</span><div class="project-mark" aria-hidden="true">${project.mark}</div></div>`;

    return `
      <article class="project-card">
        ${visual}
        <div class="project-body">
          <div class="project-meta"><span class="project-type">${project.type}</span><span>${project.number}</span></div>
          <h3>${project.name}</h3>
          <p>${project.description}</p>
          <div class="project-tags">${project.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
          <a class="project-link" href="${project.url}" target="_blank" rel="noopener noreferrer">${project.linkLabel} <span aria-hidden="true">↗</span></a>
        </div>
      </article>
    `;
  }).join("");
}
