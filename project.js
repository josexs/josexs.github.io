const projects = [
  {
    number: "01",
    name: "XSMusic",
    type: "INDEPENDENT PRODUCT",
    description: "An independent platform for electronic music, bringing artists, clubs, events and music discovery together.",
    tags: ["Product development", "Full-stack", "Music"],
    url: "https://xsmusic.es",
    linkLabel: "Explore the platform",
    mark: "XS<span>MUSIC</span>"
  },
  {
    number: "02",
    name: "XSTheme",
    type: "DEVELOPER TOOL",
    description: "A dark Visual Studio Code theme built around deep tones, clean contrast and a distinctive red accent.",
    tags: ["VS Code", "Theme design", "Open source"],
    url: "https://marketplace.visualstudio.com/items?itemName=JoseXS.xstheme",
    linkLabel: "View on Marketplace",
    image: "assets/img/vscode-xstheme.png"
  },
  {
    number: "03",
    name: "JoseXS CLI",
    type: "NPM PACKAGE",
    description: "A small command-line project published to npm — making useful developer utilities available straight from the terminal.",
    tags: ["Node.js", "CLI", "npm"],
    url: "https://www.npmjs.com/package/josexs",
    linkLabel: "View npm package",
    image: "assets/img/orange-cli.png"
  },
  {
    number: "04",
    name: "Router CLI",
    type: "OPEN SOURCE TOOL",
    description: "A terminal utility to manage a TP-Link AX3000 / Archer AX55 router without relying on the web interface.",
    tags: ["CLI", "Automation", "Networking"],
    url: "https://github.com/josexs/router-cli",
    linkLabel: "View source on GitHub",
    mark: "ROUTER<span>_</span>"
  }
];

const projectContainer = document.getElementById("project-container");

if (projectContainer) {
  projectContainer.innerHTML = projects.map((project) => {
    const visual = project.image
      ? `<div class="project-visual"><span class="project-number">${project.number} / 04</span><img src="${project.image}" alt="${project.name} preview" loading="lazy"></div>`
      : `<div class="project-visual no-image"><span class="project-number">${project.number} / 04</span><div class="project-mark">${project.mark}</div></div>`;

    return `
      <article class="project-card">
        ${visual}
        <div class="project-body">
          <div class="project-meta"><span class="project-type">${project.type}</span><span>0${project.number}</span></div>
          <h3>${project.name}</h3>
          <p>${project.description}</p>
          <div class="project-tags">${project.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
          <a class="project-link" href="${project.url}" target="_blank" rel="noopener noreferrer">${project.linkLabel}<span>↗</span></a>
        </div>
      </article>
    `;
  }).join("");
}
