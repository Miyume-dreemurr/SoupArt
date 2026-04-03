const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

function switchSection(sectionId) {
  sections.forEach(sec => sec.classList.remove('active-section'));
  const activeSec = document.getElementById(sectionId);
  if (activeSec) activeSec.classList.add('active-section');

  navLinks.forEach(link => {
    const linkSection = link.getAttribute('data-section');
    if (linkSection === sectionId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
  history.pushState(null, null, `#${sectionId}`);
}

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const sectionId = link.getAttribute('data-section');
    if (sectionId) switchSection(sectionId);
  });
});

function checkHash() {
  const hash = window.location.hash.substring(1);
  if (hash && (hash === 'intro' || hash === 'gallery' || hash === 'pricing')) {
    switchSection(hash);
  } else {
    switchSection('intro');
  }
}
window.addEventListener('load', checkHash);
window.addEventListener('hashchange', checkHash);

// ========== ADD ARTS HERE ==========
// Image URLs – filter out any empty strings
// Make sure to keep last "" empty, if you want to add art copy this "", and do it like this "img-url",
const rawImagePool = [
"https://media.discordapp.net/attachments/1042520030799204443/1489642549072232582/20260403_180719.jpg?ex=69d1293b&is=69cfd7bb&hm=e2bf6e2ed527a88e8b923754f42b245f394222fce1ca9403fa8937dea7dfa658&=&format=webp&width=428&height=608",
  "https://media.discordapp.net/attachments/1042520030799204443/1489642550145978501/20260403_180714.jpg?ex=69d1293c&is=69cfd7bc&hm=48758c0fc394afef61b063a60b17416ac706ae01853a35f286ac8e7026e953f2&=&format=webp&width=343&height=608",
  "https://media.discordapp.net/attachments/1042520030799204443/1489642550976581833/20260403_180704.jpg?ex=69d1293c&is=69cfd7bc&hm=ede8e7437f73f597a8f8ac478ad13db85be873ff1b8d1422ba048837976bf6b2&=&format=webp&width=569&height=608",
  "https://media.discordapp.net/attachments/1042520030799204443/1489642551714779337/20260403_180708.jpg?ex=69d1293c&is=69cfd7bc&hm=d002abad7a4756cd18a761089ab3450a0d48f465e47366143b8430380f318675&=&format=webp&width=415&height=608",
  "https://media.discordapp.net/attachments/1042520030799204443/1489642552318628101/20260403_180711.jpg?ex=69d1293c&is=69cfd7bc&hm=124979e4531ac9da0cf3d99ee331a93ce4c0eed80727c104cd4dee7b94883e6a&=&format=webp&width=349&height=608",
  "https://media.discordapp.net/attachments/1042520030799204443/1489642552817619095/20260403_180657.jpg?ex=69d1293c&is=69cfd7bc&hm=0fbaa7c9fc12dc66f7b81b338cf61700851db179c1ccf02fe6c96509e08721a0&=&format=webp&width=454&height=608",
  "https://cdn.discordapp.com/attachments/1042520030799204443/1489642553522524400/20260403_180648.jpg?ex=69d1293c&is=69cfd7bc&hm=022c56feb863fd20cee730a5d5a1d4b90c712d1bad9e81b7963b8db1615a6e01&",
  "https://cdn.discordapp.com/attachments/1042520030799204443/1489642554155860018/20260403_180643.jpg?ex=69d1293d&is=69cfd7bd&hm=5aa3025af9a68c391b82c611e4620ab8a48ddfe2fb4c9328a7993a08f6a716be&",
  "https://cdn.discordapp.com/attachments/1042520030799204443/1489642554571100380/20260403_180622.jpg?ex=69d1293d&is=69cfd7bd&hm=cf8f79e47bfc6c1d057a4af6e6e9ee85ec947488d56fa83858353aeb4276574e&",
  "https://cdn.discordapp.com/attachments/1042520030799204443/1489642555267219546/20260403_180625.jpg?ex=69d1293d&is=69cfd7bd&hm=a8b16d1f372d7cbf8165044512e8d3a47b2cee0a46bdea88c215a34b87ffc22c&",
  "https://cdn.discordapp.com/attachments/1042520030799204443/1489642560187011183/20260403_180633.jpg?ex=69d1293e&is=69cfd7be&hm=ba2cd4260aaa787f07cc0ff7a4dc562bf5c6d11156a6a45d97c5e640b77e4d3e&",
  "https://cdn.discordapp.com/attachments/1042520030799204443/1489642560963215401/20260403_180555.jpg?ex=69d1293e&is=69cfd7be&hm=1b2c90e6f7ca649c5bacb7ac414bc4dc12d04458ce87b661fbabdcfd9cf088c2&",
  "https://cdn.discordapp.com/attachments/1042520030799204443/1489642561399161002/20260403_180611.jpg?ex=69d1293e&is=69cfd7be&hm=6ccb0eb096b079d36334cb5fcc6a32851856dcc00013aeed25c77ce0a812ea94&",
  "",
  "",
  "",
  ""
];

const imagePool = rawImagePool.filter(url => url && url.trim() !== "");

let currentItemCount = 6;        
let masonryItems = [];           
let isLayoutPending = false;

const galleryContainer = document.getElementById('galleryGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');

function createGalleryItems(count) {
  const startIdx = masonryItems.length;
  for (let i = startIdx; i < count && i < imagePool.length; i++) {
    const url = imagePool[i];
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.style.opacity = '0';
    const img = document.createElement('img');
    img.src = url;
    img.alt = "Soupy artwork";
    img.loading = "lazy";
    img.onload = () => {
      if (!isLayoutPending) {
        isLayoutPending = true;
        requestAnimationFrame(() => {
          layoutMasonry();
          isLayoutPending = false;
        });
      }
    };
    item.appendChild(img);
    galleryContainer.appendChild(item);
    masonryItems.push(item);    
  }
}

function layoutMasonry() {
  const containerWidth = galleryContainer.clientWidth;
  if (containerWidth === 0) return;

  let columns = 3;
  if (containerWidth <= 900) columns = 2;
  if (containerWidth <= 600) columns = 1;

  const gap = 24;
  const itemWidth = (containerWidth - (columns - 1) * gap) / columns;

  masonryItems.forEach(item => {
    item.style.width = `${itemWidth}px`;
  });

  let colHeights = new Array(columns).fill(0);

  masonryItems.forEach(item => {
    let minHeight = Math.min(...colHeights);
    let colIndex = colHeights.indexOf(minHeight);
    const top = colHeights[colIndex];
    const left = colIndex * (itemWidth + gap);
    item.style.position = 'absolute';
    item.style.top = `${top}px`;
    item.style.left = `${left}px`;
    item.style.opacity = '1';
    const itemHeight = item.offsetHeight;
    colHeights[colIndex] += itemHeight + gap;
  });

  const maxHeight = Math.max(...colHeights);
  galleryContainer.style.height = `${maxHeight}px`;
}

function loadMore() {
  const newCount = Math.min(currentItemCount + 4, imagePool.length);
  if (newCount > currentItemCount) {
    currentItemCount = newCount;
    createGalleryItems(currentItemCount);
    layoutMasonry();
    if (currentItemCount >= imagePool.length) {
      loadMoreBtn.textContent = "no more imgs for now";
      loadMoreBtn.disabled = true;
      loadMoreBtn.style.opacity = '0.6';
      loadMoreBtn.style.cursor = 'default';
    }
  }
}

createGalleryItems(currentItemCount);
window.addEventListener('load', () => {
  layoutMasonry();
});
window.addEventListener('resize', () => {
  layoutMasonry();
});

loadMoreBtn.addEventListener('click', loadMore);

const scrollBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) scrollBtn.classList.add('visible');
  else scrollBtn.classList.remove('visible');
});
scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const contactForm = document.getElementById('demo-contact');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('✨ Thank you! (demo mode — your message would be sent directly to Soupy)');
    contactForm.reset();
  });
}