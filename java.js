const tabButtons = document.querySelectorAll(".tab-btn");
const tabRight = document.getElementById("tabRight");
const tabBanner = document.getElementById("tabBanner");
const tabDetail = document.getElementById("tabDetail");
const tabPhoto = document.getElementById("tabPhoto");

// รูปประจำแต่ละแท็บ
const tabs = {
  info: {
    banner: "I LOVE KMITL >_<",
    photo: "IMG_8398.jpg",
    html: `
      <p class="info-line"><b>Name:</b> Phanipatsorn Phatthong</p>
      <p class="info-line"><b>Nickname:</b> Neptune</p>
      <p class="info-line"><b>Age :</b> 17</p>
      <p class="info-line"><b>Birthday :</b> 30/05/2009</p>
      <p class="info-line"><b>Nationality :</b> thai</p>
      <p class="info-line"><b>Religion :</b> thai</p>
    `
  },

  education: {
    banner: "Education",
    photo: "IMG_5181.JPG ",
    html: `
      <div class="edu-list">
        <div class="edu-item">
          <div class="edu-level">ระดับอนุบาล (2555 - 2558)</div>
          <div>โรงเรียนดรุณาราชบุรี</div>
        </div>
        <div class="edu-item">
          <div class="edu-level">ระดับประถมศึกษา (2558 - 2564)</div>
          <div>โรงเรียนดรุณาราชบุรี</div>
          <div>เกรดเฉลี่ยสะสม : 3.98</div>
        </div>
        <div class="edu-item">
          <div class="edu-level">ระดับมัธยมศึกษาตอนต้น (2564 - 2567)</div>
          <div>โรงเรียนเบญจมราชูทิศ</div>
          <div>เกรดเฉลี่ยสะสม : 3.51</div>
        </div>
        <div class="edu-item">
          <div class="edu-level">ระดับมัธยมศึกษาตอนปลาย (2567 - ปัจจุบัน)</div>
          <div>โรงเรียนสาธิต มศว ประสานมิตร ฝ่ายมัธยม</div>
          <div>เกรดเฉลี่ยสะสม : 3.78</div>
        </div>
      </div>
    `
  },

  contact: {
    banner: "Feel free to contact me ^_^!!!",
    photo: "IMG_7950.JPG",
    html: `
      <p class="info-line"><a href="https://www.instagram.com/feyshiwei?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw=="><b>Instagram :</b> feyshiwei</a></p>
      <p class="info-line"><b>Line :</b> somnep_23</p>
      <p class="info-line"><b>Email :</b> yunjinindec@gmail.com</p>
      <p class="info-line"><b>Tel :</b> 0958101654</p>
    `
  }
};

function setActiveButton(key) {
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === key);
  });
}

function renderTab(key) {
  const tab = tabs[key];
  tabBanner.textContent = tab.banner;
  tabDetail.innerHTML = tab.html;
  tabPhoto.src = tab.photo;
  tabPhoto.alt = tab.banner;
}

let tabTimer = null;

function switchTab(key) {
  setActiveButton(key);
  clearTimeout(tabTimer);
  tabRight.classList.add("is-switching");
  tabPhoto.classList.add("is-fading");

  tabTimer = setTimeout(() => {
    renderTab(key);
    tabRight.classList.remove("is-switching");
    tabPhoto.classList.remove("is-fading");
  }, 200);
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// แสดงข้อมูลส่วนตัวตั้งแต่โหลดหน้า
// (หน้าอื่นที่ไม่มีส่วน About me จะข้ามไป)
if (tabBanner && tabDetail && tabPhoto && tabRight) {
  setActiveButton("info");
  renderTab("info");
}


const SOP_PHOTOS = [
  { src: "IMG_6857.JPG", alt: "Photo 1" },
  { src: "IMG_7053.JPG", alt: "Photo 2" },
  { src: "IMG_7158.JPG", alt: "Photo 3" },
];

// Hall of Frame: every picture has its own name, description and 3 comments
const HALL_ITEMS = [
  {
    src: "Add a heading - 8.png",
    name: "Neptune",
    description: "ดิฉันได้รับการคัดเลือกเป็นหนึ่งในผู้เข้าร่วมกิจกรรมตัวจริง 80 คนสุดท้าย และได้เข้าร่วมกิจกรรมในฝ่าย Web Development ซึ่งทำให้ดิฉันได้รับความรู้พื้นฐานเกี่ยวกับการพัฒนาเว็บไซต์อย่างเป็นระบบ และสามารถนำความรู้ที่ได้รับมาประยุกต์ใช้จริงผ่านการสร้าง Portfolio Website ภายในค่ายภายใต้ระยะเวลาที่จำกัด โดยกิจกรรมดังกล่าวเปิดโอกาสให้ดิฉันได้แสดงความสามารถทั้งด้านการเขียนโค้ด การตกแต่ง และการออกแบบเว็บไซต์ในรูปแบบของตนเอง นอกจากนี้ ดิฉันยังได้นำความรู้และประสบการณ์ที่ได้รับมาต่อยอดในการพัฒนา Personal Portfolio Website ของตนเอง อีกทั้งยังได้พบปะและแลกเปลี่ยนความคิดเห็นกับผู้ที่มีความสนใจในด้านเดียวกัน",
    comments: [
      { user: "mochi_lover", text: "you're the GOAT !!! neptune wow!!!" },
      { user: "cloud.nine",  text: "Yo gurt" },
      { user: "pixelpal",    text: "putting this one on my wall right now" },
    ],
  },
  {
    src: "Add a heading - 5.png",
    name: "Neptune",
    description: "ดิฉันได้รับหน้าที่ในวันงานเป็น Co-head Staff มีหน้าที่หลักๆในการดูแลภาพรวมของงานให้เป็นได้อย่างราบรื่น และแก้ปัญหาเฉพาะหน้า ส่วนหน้าที่รองของดิฉันคือการให้สอนผู้เข้าชมงานเกี่ยวกับวิชาเอกของดิฉันผ่านเกมที่จัดเตรียมไว้ แนะนำผู้ปกครงเกี่ยวกับวิชาเอกของดิฉัน และโปรโมตงาน openhouse นอกจากนี้ก่อนวันงานดิฉันก็ไ้รับหน้าที่ในการจัดเตรียมสถานที่ให้เหมาะสมกับธีมร่วมกับคณะ เซ็ตอุปกรณ์คอมพิวเตอร์สำหรับผู้เข้าชม และดิฉันยังได้จัดทำพวงกุญแจสำหรับแจกในงาน การจัดงานครั้งนี้ทำให้ดิฉันได้ฝึกสกิลในการสอนคนอื่นที่มีความรู้แตกต่างกัน ความมั่นใจในการพูดต่อหน้าสาธารณชน การแก้ปัญหาเฉพาะหน้า การจัดทำสื่อให้มีความน่านใจ และการทำงานร่วมกับผู้อื่น",
    comments: [
      { user: "stardust",    text: "Openhouse is sooooo fun i wish you will come back in 2027" },
      { user: "bunny.bean",  text: "I want a sticker of you ASAP" },
      { user: "lofi_nights", text: "Neptune u lowk good" },
    ],
  },
  {
    src: "Add a heading - 9.png",
    name: "Neptune",
    description: "ในงานนี้ดิฉันได้รับหน้าที่เป็น Head UX/UI designer และ Developer โดยเกมนี้จะเป็นการนำวิชาเอกวิศวกรรดิจิตอลอย่างวิทยาการข้อมูลมาประยุกต์เป็นเกมสำหรับจัดแสดงในงาน Openhouse Spsm 2026 ซึ่เกมจะมีการรับข้อมูลส่วนผสมของขนมมาจากคำใบ้ใน flashcard จากนั้นจะให้ผู้เล่นทำตามเควสของเกมก่อนที่จะนำส่วนผสมไปทำการ prediction และ sorting ข้อมูลที่ตรงกับข้อมูลใน database มากที่สุดจากนั้นก็จะทำการแสดงผลคำตอบที่มีความเป็นได้มากที่สุด 4 อย่าง(โดยที่คำตอบจะถูก/ผิด ขึ้นอยู่กับขั้นตอนใส่ข้อมูล ถ้าผิดตั้งแต่เริ่มต้นจะมีการใส่ตัวเลือกที่ถูกให้เพื่อเป็นการช่วย แต่ถ้าถูกตั้งแต่แรกจะเพิ่มchoice หลอกมาแทน) เมื่อเลือกคำตอบเสร็จแล้วก็จะได้รับฉากจบที่แตกต่างกันไป",
    comments: [
      { user: "tiny_dev",    text: "okay but the energy in this one is unmatched" },
      { user: "paperplane",  text: "can't wait to see the next project!" },
      { user: "mint.tea",    text: "10/10 would frame" },
    ],
  },

  {
    src: "Add a heading - 10.png",      // your 4th photo
    name: "Neptune",
    description: "ดิฉันได้รับหน้าที่เป็น UX/UI Designer และ Researcher สำหรับวิชาเอกวิศวกรรมดิจิตอล งานนี้เป็นเว็บไซต์ที่มีการจัดทำร่วมกับวิชาเอกวิศกรรมคอมพิวเตอร์ ซึ่งเกี่ยวกับข้อมูลวิชาเอกทั้งสอง รวมทั้งมีการแนะนำวิชาต่างๆที่มีการเรียนตลอดมัธยมศึกษาตอนปลาย เมื่อได้รับหน้าที่ดิฉันเลือกการออกแบบให้มีความแตกต่างกับหน้าเว็บไซต์หลักโดยเน้นให้มีความเรียบง่ายและมีความ retro ตามความชอบส่วนตัวของฉัน นอกจากนี้ยังเป็นผู้จัดทำและเรียบเรียงข้อมูลวิชาเรียนต่างๆ รวมถึงงานในอนาคตที่ตรงกับสายการเรียน",
    comments: [
      { user: "mochi_lover", text: "nep you cute" },
      { user: "cloud.nine",  text: "hello love from shiro" },
      { user: "pixelpal",    text: "wow" },
    ],
  },
];

/* ---------------------------------------------------------------------
   2) HELPERS
   --------------------------------------------------------------------- */
const FADE_MS = 220;                       // must match the CSS opacity transition
const AVATAR_COLORS = ["#e384dc", "#6fc3d4", "#9bc86a", "#f0a35e", "#8f8bd6"];

// set an <img> source and call done() once it has loaded (or failed)
function loadInto(img, photo, done) {
  const finish = () => {
    img.onload = img.onerror = null;
    done();
  };
  img.onload = finish;
  img.onerror = finish;
  img.src = photo.src;
  img.alt = photo.alt || "";
  if (img.complete) finish();
}

/* ---------------------------------------------------------------------
   3) CHAT BUBBLES: FADE UP  (starts when the chatroom scrolls into view)
   --------------------------------------------------------------------- */
function initChatFadeUp() {
  const body = document.getElementById("chatBody");
  if (!body) return;

  const messages = Array.from(body.querySelectorAll(".chat-msg"));
  messages.forEach((m) => m.classList.add("fade-up"));

  const reveal = () => {
    messages.forEach((m, i) => {
      setTimeout(() => m.classList.add("show"), 400 + i * 1100);
    });
  };

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    messages.forEach((m) => m.classList.add("show"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        reveal();
      }
    },
    { threshold: 0.4 }
  );
  observer.observe(body);
}

/* ---------------------------------------------------------------------
   4) PAPER POP-UP  (click the ".file" bubble)
   --------------------------------------------------------------------- */
function initPaper() {
  const fileBtn = document.getElementById("sopFile");
  const overlay = document.getElementById("paperOverlay");
  const closeBtn = document.getElementById("paperClose");
  if (!fileBtn || !overlay || !closeBtn) return;

  let hideTimer = null;

  function open() {
    clearTimeout(hideTimer);
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    // wait one frame so the CSS transition runs
    requestAnimationFrame(() => {
      requestAnimationFrame(() => overlay.classList.add("open"));
    });
    closeBtn.focus();
  }

  function close() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    hideTimer = setTimeout(() => { overlay.hidden = true; }, 350);
    fileBtn.focus();
  }

  fileBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();      // click on the dark background
  });
  document.addEventListener("keydown", (e) => {
    if (overlay.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "Tab") e.preventDefault(); // only one focusable item inside
  });
}

/* ---------------------------------------------------------------------
   5) SOP PHOTO SLIDER  (left card, < > arrows)
   --------------------------------------------------------------------- */
function initSopSlider() {
  const img = document.getElementById("sopPhoto");
  const prev = document.getElementById("sopPrev");
  const next = document.getElementById("sopNext");
  if (!img || !prev || !next || SOP_PHOTOS.length === 0) return;

  let index = 0;
  let timer = null;

  function go(step) {
    index = (index + step + SOP_PHOTOS.length) % SOP_PHOTOS.length;
    clearTimeout(timer);
    img.classList.add("is-fading");
    timer = setTimeout(() => {
      loadInto(img, SOP_PHOTOS[index], () => img.classList.remove("is-fading"));
    }, FADE_MS);
  }

  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));
  loadInto(img, SOP_PHOTOS[0], () => {});
}

/* ---------------------------------------------------------------------
   6) HALL OF FRAME  (picture + name + description + like + comments)
   --------------------------------------------------------------------- */
function initHall() {
  const photo = document.getElementById("hallPhoto");
  const info = document.getElementById("hallInfo");
  const nameEl = document.getElementById("hallName");
  const descEl = document.getElementById("hallDesc");
  const countEl = document.getElementById("hallCount");
  const prev = document.getElementById("hallPrev");
  const next = document.getElementById("hallNext");
  const likeBtn = document.getElementById("likeBtn");
  const commentBtn = document.getElementById("commentBtn");
  const commentWrap = document.getElementById("hallComments");
  const commentList = document.getElementById("commentList");
  const commentTitle = document.getElementById("commentsTitle");
  if (!photo || !info || HALL_ITEMS.length === 0) return;

  let index = 0;
  let timer = null;
  const liked = HALL_ITEMS.map(() => false);   // one like state per picture

  function renderComments(item) {
    commentList.textContent = "";
    item.comments.forEach((c, i) => {
      const li = document.createElement("li");
      li.className = "comment";

      const avatar = document.createElement("div");
      avatar.className = "comment-avatar";
      avatar.style.background = AVATAR_COLORS[(index + i) % AVATAR_COLORS.length];
      avatar.textContent = c.user.charAt(0).toUpperCase();

      const bubble = document.createElement("div");
      bubble.className = "comment-bubble";
      const user = document.createElement("span");
      user.className = "comment-user";
      user.textContent = c.user;
      bubble.append(user, document.createTextNode(c.text));

      li.append(avatar, bubble);
      commentList.append(li);
    });
    commentTitle.textContent = "Comments (" + item.comments.length + ")";
  }

  function renderLike() {
    likeBtn.classList.toggle("liked", liked[index]);
    likeBtn.setAttribute("aria-pressed", String(liked[index]));
    likeBtn.setAttribute("aria-label", liked[index] ? "Unlike" : "Like");
  }

  // fill the text parts for the current picture
  function renderText() {
    const item = HALL_ITEMS[index];
    nameEl.textContent = item.name;
    descEl.textContent = item.description;
    countEl.textContent = (index + 1) + " / " + HALL_ITEMS.length;
    renderComments(item);
    renderLike();
  }

  function go(step) {
    index = (index + step + HALL_ITEMS.length) % HALL_ITEMS.length;
    clearTimeout(timer);
    photo.classList.add("is-fading");
    info.classList.add("is-fading");
    timer = setTimeout(() => {
      const item = HALL_ITEMS[index];
      renderText();                       // description changes with the picture
      loadInto(photo, { src: item.src, alt: item.name }, () => {
        photo.classList.remove("is-fading");
        info.classList.remove("is-fading");
      });
    }, FADE_MS);
  }

  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));

  // heart button
  likeBtn.addEventListener("click", () => {
    liked[index] = !liked[index];
    renderLike();
    likeBtn.classList.remove("pop");
    void likeBtn.offsetWidth;             // restart the animation
    likeBtn.classList.add("pop");
  });

  // comment button: open / close the comment section
  commentBtn.addEventListener("click", () => {
    const open = !commentWrap.classList.contains("open");
    commentWrap.classList.toggle("open", open);
    commentWrap.inert = !open;
    commentBtn.setAttribute("aria-expanded", String(open));
    commentBtn.setAttribute("aria-label", open ? "Hide comments" : "Show comments");
  });

  // first render
  renderText();
  loadInto(photo, { src: HALL_ITEMS[0].src, alt: HALL_ITEMS[0].name }, () => {});
}

function initLightbox() {
  const trigger = document.getElementById("hallPhotoBtn");
  const photo = document.getElementById("hallPhoto");
  const box = document.getElementById("lightbox");
  const bigImg = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  if (!trigger || !photo || !box) return;

  let hideTimer = null;

  function open() {
    clearTimeout(hideTimer);
    bigImg.src = photo.src;               // always the picture currently shown
    bigImg.alt = photo.alt;
    caption.textContent = document.getElementById("hallName").textContent;
    box.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => box.classList.add("open"));
    });
    closeBtn.focus();
  }

  function close() {
    box.classList.remove("open");
    document.body.style.overflow = "";
    hideTimer = setTimeout(() => { box.hidden = true; }, 300);
    trigger.focus();
  }

  trigger.addEventListener("click", open);
  trigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  });
  closeBtn.addEventListener("click", close);
  box.addEventListener("click", (e) => {
    if (e.target === box) close();        // click on the dark background
  });
  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "Tab") e.preventDefault();
  });
}

/* ---------------------------------------------------------------------
   7) HALL INSTRUCTION POP-UP  (auto-opens when entering Hall of Fame)
   --------------------------------------------------------------------- */
function initHallGuide() {
  const overlay = document.getElementById("guideOverlay");
  const closeBtn = document.getElementById("guideClose");
  if (!overlay || !closeBtn) return;

  let hideTimer = null;

  function open() {
    clearTimeout(hideTimer);
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => overlay.classList.add("open"));
    });
    closeBtn.focus();
  }

  function close() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    hideTimer = setTimeout(() => {
      overlay.hidden = true;
    }, 300);
  }

  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (!overlay.hidden && e.key === "Escape") close();
  });

  open();
}

/* ---------------------------------------------------------------------
   START
   --------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initChatFadeUp();
  initPaper();
  initSopSlider();
  initHall();
  initLightbox();
  initHallGuide();
});

/* ---------------------------------------------------------------------
   SCROLL FADE-UP FOR PAGE SECTIONS
   --------------------------------------------------------------------- */
function initScrollFade() {
  const targets = document.querySelectorAll(".frame");
  if (!targets.length) return;

  targets.forEach((el) => el.classList.add("scroll-fade"));

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", initScrollFade);