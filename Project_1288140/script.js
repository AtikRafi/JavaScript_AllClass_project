const lessons = {
  html: {
    title: "HTML",
    chapters: [
      { title: "Getting to know HTML", file: "book/html/chapter1.html" },
      { title: "Elements and Attributes", file: "book/html/chapter02.html" },
      { title: "HTML Style", file: "book/html/chapter04.html" },
      { title: "HTML Forms", file: "book/html/chapter05.html" },
      { title: "HTML EVENTS", file: "book/html/chapter09.html" },
      
    ],
  },
  css: {
    title: "CSS",
    chapters: [
      { title: "CSS Colors", file: "book/css/chapter1.html" },
      { title: "CSS Texts", file: "book/css/chapter2.html" },
      { title: "CSS Background", file: "book/css/chapter3.html" },
      { title: "CSS Transitions", file: "book/css/chapter4.html" },
      { title: "CSS Animations", file: "book/css/chapter5.html" },

    ],
  },
  js: {
    title: "JavaScript",
    chapters: [
      { title: "JavaScript Data Type", file: "book/JavaScript/c1.html" },
      { title: "JavaScript Arrays", file: "book/JavaScript/c2.html" },
      { title: "JavaScript Function", file: "book/JavaScript/c3.html" },
      { title: "JavaScript Objects and class", file: "book/JavaScript/c4.html" },
      { title: "JavaScript Error And Testing", file: "book/JavaScript/c5.html" },
    ],
  },
};

const lessonBtns = document.querySelectorAll(".btn");
const chapterList = document.getElementById("chapter-list");
const lessonTitleElem = document.getElementById("lesson-title");
const chapterTitleElem = document.getElementById("chapter-title");
const chapterContentElem = document.getElementById("chapter-content");

let currentLesson = null;

function renderChapters(lessonKey) {
  chapterList.innerHTML = "";
  lessons[lessonKey].chapters.forEach((chapter, idx) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.textContent = chapter.title;
    btn.classList.add("chapter-btn");
    btn.addEventListener("click", () => setActiveChapter(lessonKey, idx));
    li.appendChild(btn);
    chapterList.appendChild(li);
  });
}

function setActiveLesson(lessonKey) {
  currentLesson = lessonKey;
  lessonBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lesson === lessonKey);
  });
  renderChapters(lessonKey);
  setActiveChapter(lessonKey, 0);
}

async function setActiveChapter(lessonKey, chapterIndex) {
  const chapterBtns = chapterList.querySelectorAll("button");
  chapterBtns.forEach((btn, idx) => {
    btn.classList.toggle("active", idx === chapterIndex);
  });

  lessonTitleElem.textContent = lessons[lessonKey].title;
  chapterTitleElem.textContent = lessons[lessonKey].chapters[chapterIndex].title;

  try {
    const res = await fetch(lessons[lessonKey].chapters[chapterIndex].file);
    if (!res.ok) throw new Error("Failed to load content");
    const html = await res.text();
    chapterContentElem.innerHTML = html;
  } catch (e) {
    chapterContentElem.innerHTML = "<p>Could not load chapter content.</p>";
    console.error(e);
  }
}

lessonBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const lesson = btn.dataset.lesson;
    if (lesson !== currentLesson) {
      setActiveLesson(lesson);
    }
  });
});

// Optional: Load default lesson
setActiveLesson("html");
