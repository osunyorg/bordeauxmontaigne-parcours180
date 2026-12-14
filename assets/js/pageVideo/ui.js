import { shuffle } from "../helper";

export function initTabs() {
  const parcoursBlocks = document.querySelectorAll(
    ".block-class-explorer-son-parcours li",
  );
  const blocks = [
    document.querySelector(".block-class-le-parcours-universitaire"),
    document.querySelector(".block-class-son-metier"),
    document.querySelector(".block-class-les-competences-a-s-orienter"),
  ];

  const sujetsBlock = document.querySelector(".block-class-les-sujets-abordes");
  sujetsBlock?.style.setProperty("display", "none");

  if (!parcoursBlocks.length) return;

  parcoursBlocks.forEach((el, index) => {
    el.addEventListener("click", () => {
      const isAlreadySelected = el.classList.contains("selected");

      parcoursBlocks.forEach((block) => block.classList.remove("selected"));

      blocks.forEach((sec) => sec?.style.setProperty("display", "none"));

      sujetsBlock?.style.setProperty("display", "none");

      if (!isAlreadySelected) {
        el.classList.add("selected");

        if (blocks[index]) {
          blocks[index].style.display = "block";
        }

        // 3e block
        if (index === 2) {
          sujetsBlock?.style.setProperty("display", "block");
        }
      }
    });
  });
}

let videoTags = [];
let tagButtons = [];
let selectedTag = "";
export const setCurrentTag = (newTag) => {
  selectedTag = newTag;
};

export const initRelatedTags = () => {
  //Populate video tags
  const videoLi = document.querySelectorAll(
    ".taxonomy-tags-videos .taxonomy-children li",
  );
  videoLi.forEach((li) => {
    videoTags.push(li.querySelector("a")?.innerHTML);
  });

  const container = document.querySelector(
    ".block-class-les-videos-associes .block-content",
  );
  container.classList.add("related-videos");
  const videoContainer = document.querySelector(".block-video .block-content");
  videoContainer.appendChild(container);
  // setCurrentTag(videoTags[0]);

  //construct tag buttons
  const topContainer = container.querySelector(".top");
  const tagContainer = document.createElement("div");
  topContainer.appendChild(tagContainer);
  tagContainer.classList.add("tag-container");

  videoTags.forEach((tag, index) => {
    const button = document.createElement("button");
    button.innerHTML = tag;
    button.classList.add("tag-button");
    tagContainer.appendChild(button);
    tagButtons.push(button);
    if (tag === selectedTag) {
      button.classList.add("active");
    }

    //Handle button click
    button.onclick = (e) => {
      button.classList.add("active");
      const newTag = button.innerHTML;
      if (newTag === selectedTag) return;
      setCurrentTag(button.innerHTML);
      filterRelatedVideo();

      tagButtons.forEach((tb) => {
        if (tb.innerHTML !== button.innerHTML) {
          tb.classList.remove("active");
        }
      });
    };
  });
};

export const filterRelatedVideo = () => {
  const container = document.querySelector(".related-videos .pages");
  if (!container) return;

  // 1. NodeList -> tableau, puis mélange
  const pages = shuffle(Array.from(container.children));

  // 2. Réinsertion dans le DOM dans le nouvel ordre
  pages.forEach((page) => container.appendChild(page));
  // console.log("oldPages", pages)

  let pageTitle = document.querySelector(".block-video .block-title").innerHTML;
  pageTitle = pageTitle.replace(/\s/g, "");
  pageTitle = pageTitle.toLowerCase();

  pages.forEach((page) => {
    let title = page.querySelector(".page-title a").innerHTML;
    const displayTitle = title.split(",")[0].trim();
    title = title.replace(/\s/g, "");
    title = title.toLowerCase();
    if (title === pageTitle) {
      page.style.display = "none";
      return;
    }
    page.querySelector(".page-title a").innerHTML = displayTitle;
    const pageLinks = page.querySelectorAll("a");
    let pageTags = [];
    pageLinks.forEach((link) => {
      pageTags.push(link.innerHTML);
    });

    const found = pageTags.some((tag) => {
      //display all if we don't have a selected tag
      if (!selectedTag) return true;

      return tag === selectedTag
    });

    page.style.display = found ? "block" : "none";
  });
};

export const createTagButtons = () => {
  const videoLi = document.querySelectorAll(
    ".taxonomy-tags-videos .taxonomy-children li",
  );
  let videoTags = [];
  videoLi.forEach((li) => {
    videoTags.push(li.querySelector("a")?.innerHTML);
  });

  const pages = document.querySelectorAll(
    ".block-class-les-videos-associes .container .block-content .pages > *",
  );

  pages.forEach((page) => {
    const pageLinks = page.querySelectorAll("a");
    let pageTags = [];
    pageLinks.forEach((link) => {
      pageTags.push(link.innerHTML);
    });

    const found = pageTags.some((tag) => videoTags.includes(tag));

    page.style.display = found ? "block" : "none";
  });
};

export const filterSubjects = () => {
  const subjects = document.querySelectorAll(
    ".taxonomy-les-sujets-abordes .taxonomy-children li",
  );

  const articles = document.querySelectorAll(
    ".block-class-les-sujets-abordes .container .block-content .categories > *",
  );

  // Liste des titres des suejets
  const subjectTitles = Array.from(subjects).map((competence) =>
    competence.textContent.trim(),
  );

  articles.forEach((article) => {
    const articleTitle =
      article.querySelector("h2, h3, h4, a")?.textContent.trim() || "";

    const found = subjectTitles.some((title) => articleTitle.includes(title));

    article.style.display = found ? "block" : "none";
  });
};

export const filterCompetences = () => {
  const competences = document.querySelectorAll(
    ".taxonomy-les-competences-a-sorienter .taxonomy-children li",
  );

  const articles = document.querySelectorAll(
    ".block-class-les-competences-a-s-orienter .container .block-content .categories > *",
  );

  // Liste des titres de compétences
  const competenceTitles = Array.from(competences).map((competence) =>
    competence.textContent.trim(),
  );

  articles.forEach((article) => {
    const articleTitle =
      article.querySelector("h2, h3, h4, a")?.textContent.trim() || "";

    const found = competenceTitles.some((title) =>
      articleTitle.includes(title),
    );

    article.style.display = found ? "block" : "none";
  });
};

export function applyColors() {
  const articles = document.querySelectorAll(
    ".block-class-les-competences-a-s-orienter li article",
  );
  const subjects = document.querySelectorAll(
    ".block-class-les-sujets-abordes li",
  );
  const couleurs = [
    "#4567AF",
    "#74368B",
    "#059EA0",
    "#DE912C",
    "#1A4FD5",
    "#74368B",
    "#E7242C",
    "#059EA0",
  ];

  const subjectArticles = document.querySelectorAll(
    ".block-class-les-sujets-abordes .container .block-content .categories > *",
  );

  subjects.forEach((subject, index) => {
    const display = window.getComputedStyle(subject).display;
    if (subjectArticles[index].style.display === "none") return;

    const couleur = (Math.random() * (couleurs.length - 1)).toFixed(0);
    subject.style.borderColor = couleurs[couleur];
  });

  articles.forEach((art, index) => {
    if (couleurs[index]) art.style.background = couleurs[index];
  });
}

const badgeDescriptions = {
  horizon: "Ce témoignage présente un parcours avec une mobilité nationale : dans plusieurs villes ou régions de France.",
  parcours: "Ce témoignage présente un parcours construit en partie à l’international : avec une mobilité dans un ou plusieurs pays.",
  reussite: "Ce témoignage présente un parcours construit localement : principalement dans la ville ou la région d'origine.",
};

// Retire le bloc "catégories" qui liste les badges : il n'est pas utile visuellement
const removeBadgeCategoriesBlock = () => {
  document.querySelectorAll(".block-categories").forEach((block) => {
    if (block.querySelector('a[href*="/badges/"]')) block.remove();
  });
};

// Rend l'image du badge cliquable vers la page de sa catégorie
const linkBadgeToCategory = (container) => {
  const categoryLink = document.querySelector(
    ".taxonomy-badges .taxonomy-children a",
  );
  if (!categoryLink) return;

  const link = document.createElement("a");
  link.href = categoryLink.href;
  link.setAttribute(
    "aria-label",
    `Voir toutes les vidéos avec le badge « ${categoryLink.textContent.trim()} »`,
  );
  container.parentNode.insertBefore(link, container);
  link.appendChild(container);
};

export function createBadgeInformation() {
  removeBadgeCategoriesBlock();

  const badge = document.querySelector(
    ".block-class-les-chiffres-cles-de-la-video .with-image",
  );
  if (!badge) return;
  const badgeHTML = badge.querySelector(".key-figure-text");
  const spanToRemove = badge.querySelector(".key-figure-text span");
  badgeHTML.removeChild(spanToRemove);
  const badgeType = badgeHTML.innerHTML;
  const badgeDescription = badgeDescriptions[badgeType];

  const informationElement = document.createElement("div");
  informationElement.innerHTML = badgeDescription;

  const container = badge.querySelector(".is-svg") ?? badge.querySelector(".is-png");
  container.appendChild(informationElement);
  linkBadgeToCategory(container);

  const trigger = container.querySelector("img")

  trigger.addEventListener("mouseenter", (e) => {
    informationElement.style.opacity = 1;
  });
  trigger.addEventListener("mouseleave", (e) => {
    informationElement.style.opacity = 0;
  });

  informationElement.style.backgroundColor = "#FBB53B";
  informationElement.style.position = "absolute";
  informationElement.style.padding = "8px";
  informationElement.style.borderRadius = "8px";
  informationElement.style.fontSize = "18px";
  informationElement.style.left = "230px";
  informationElement.style.bottom = "10px";
  informationElement.style.maxWidth = "320px";
  informationElement.style.opacity = 0;
  // Évite que l'infobulle invisible (dans le lien) capte les clics
  informationElement.style.pointerEvents = "none";
}
