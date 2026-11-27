(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const page = document.body.dataset.page || 'home';
  const storeKey = 'nivoraAppStateV1';
  const windowStatePrefix = 'NIVORA_STATE_V1::';

  const defaultState = {
    session: null,
    accounts: [
      { username: 'areeb.khan', email: 'areeb.khan@example.com', password: 'demo123', name: 'Areeb Khan' }
    ],
    user: {
      username: 'areeb.khan',
      name: 'Areeb Khan',
      bio: 'Front-end developer • Islamabad • Building clean digital experiences ✨',
      website: 'areebkhan.dev',
      avatar: 'images/avatars/demo.jpg',
      posts: 5
    },
    liked: {},
    saved: {},
    followingUsers: { 'mahnoor.ali': true, 'hamza.malik': true, 'ali.raza': true, 'hina.ahmed': true },
    followersUsers: { 'mahnoor.ali': true, 'hamza.malik': true, 'sara.khan': true, 'usman.ahmed': true, 'ayesha.noor': true, 'daniyal.sheikh': true, 'zoya.khan': true },
    stories: [],
    notificationsRead: false,
    createdPosts: [],
    commentsByPost: {},
    settings: { privateAccount: false, pauseNotifications: false, dark: false, activityStatus: true, allowMentions: 'everyone', storyReplies: 'followers', postNotifications: 'following', followerNotifications: 'everyone', messageNotifications: 'primary', callNotifications: 'following', reelNotifications: 'following', emailFeedback: false, emailReminder: true, emailProduct: false, emailNews: false },
    messages: {
      'mahnoor.ali': [
        { from: 'them', text: 'Hey! Loved your latest post 👏', time: '10:12' },
        { from: 'me', text: 'Thank you! Really appreciate it.', time: '10:14' }
      ],
      'hamza.malik': [
        { from: 'them', text: 'Did you finish the new UI?', time: 'Yesterday' }
      ]
    }
  };

  function loadState() {
    const fallback = () => structuredClone(defaultState);
    try {
      if (typeof window.name === 'string' && window.name.startsWith(windowStatePrefix)) {
        const fromWindow = JSON.parse(window.name.slice(windowStatePrefix.length));
        return { ...fallback(), ...fromWindow };
      }
    } catch {}
    try {
      const raw = localStorage.getItem(storeKey);
      if (!raw) return fallback();
      return { ...fallback(), ...JSON.parse(raw) };
    } catch {
      return fallback();
    }
  }

  let state = loadState();
  state.user = { ...structuredClone(defaultState.user), ...(state.user || {}) };
  state.liked = state.liked || {};
  state.saved = state.saved || {};
  state.followingUsers = state.followingUsers || {};
  state.followersUsers = state.followersUsers || structuredClone(defaultState.followersUsers);
  state.stories = Array.isArray(state.stories) ? state.stories : [];
  state.createdPosts = Array.isArray(state.createdPosts) ? state.createdPosts : [];
  state.commentsByPost = state.commentsByPost || {};
  state.messages = state.messages || {};
  state.settings = { ...structuredClone(defaultState.settings), ...(state.settings || {}) };
  try { if (localStorage.getItem('nivoraDark') === '1') state.settings.dark = true; } catch {}
  const purgeExpiredStories = () => { const now=Date.now(); state.stories = state.stories.filter(s => !s.expiresAt || s.expiresAt > now); };
  purgeExpiredStories();
  const saveState = () => { purgeExpiredStories(); const raw=JSON.stringify(state); let stored=false; try{localStorage.setItem(storeKey,raw);stored=true;}catch{} try{window.name=windowStatePrefix+raw;stored=true;}catch{} if(!stored) throw new Error('Browser storage unavailable'); };
  const esc = (s = '') => String(s).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));

  const people = [
    { username: 'mahnoor.ali', name: 'Mahnoor Ali', avatar: 'images/avatars/maya.jpg', verified: true, bio: 'Brand designer · Islamabad cafés, color, and clean layouts.' },
    { username: 'hamza.malik', name: 'Hamza Malik', avatar: 'images/avatars/hamza.jpg', bio: 'Front-end developer · building interfaces that feel fast.' },
    { username: 'sara.khan', name: 'Sara Khan', avatar: 'images/avatars/sarah.jpg', bio: 'Travel photographer · northern roads, mountains, and quiet places.' },
    { username: 'ali.raza', name: 'Ali Raza', avatar: 'images/avatars/alex.jpg', bio: 'Street photographer · Karachi streets, architecture, and city lights.' },
    { username: 'usman.ahmed', name: 'Usman Ahmed', avatar: 'images/avatars/noah.jpg', bio: 'Product creator · ideas, prototypes, and everyday progress from Lahore.' },
    { username: 'hina.ahmed', name: 'Hina Ahmed', avatar: 'images/avatars/lina.jpg', bio: 'Illustrator & visual storyteller · Lahore.' },
    { username: 'ayesha.noor', name: 'Ayesha Noor', avatar: 'images/avatars/emma.jpg', bio: 'Lifestyle creator · chai, food, and everyday moments.' },
    { username: 'daniyal.sheikh', name: 'Daniyal Sheikh', avatar: 'images/avatars/daniel.jpg', bio: 'Motion designer · frames, type, and movement · Karachi.' },
    { username: 'zoya.khan', name: 'Zoya Khan', avatar: 'images/avatars/sophia.jpg', bio: 'UI/UX designer · thoughtful digital products · Islamabad.' },
    { username: 'zain.qureshi', name: 'Zain Qureshi', avatar: 'images/avatars/zayn.jpg', bio: 'Film, music, cricket, and weekend adventures.' }
  ];

  const posts = [
    { id: 'p1', user: 'mahnoor.ali', location: 'F-7, Islamabad', media: 'photo', src: 'images/posts/post-maya-portrait.jpg', likes: 1842, comments: 41, caption: 'A soft start to the day, good light, and nowhere I need to rush to. 🤍', time: '38m' },
    { id: 'p2', user: 'hamza.malik', location: 'Gulberg, Lahore', media: 'photo', src: 'images/posts/post-motorcycle.jpg', likes: 1267, comments: 29, caption: 'Took the long way home today. Sometimes the best reset is just getting outside.', time: '1h' },
    { id: 'p3', user: 'sara.khan', location: 'Islamabad, Pakistan', media: 'photo', src: 'images/posts/post-sarah-portrait.jpg', likes: 3528, comments: 86, caption: 'Weekend light, a full camera roll, and one photo I actually wanted to keep. ✨', time: '2h' },
    { id: 'p4', user: 'ali.raza', location: 'Karachi, Pakistan', media: 'photo', src: 'images/posts/post-alex-portrait.jpg', likes: 934, comments: 18, caption: 'Found a quiet corner and good light after a very long day.', time: '3h' },
    { id: 'p5', user: 'hina.ahmed', location: 'Lahore, Pakistan', media: 'photo', src: 'images/posts/post-lina-portrait.jpg', likes: 2146, comments: 52, caption: 'Quick photo before getting back to sketches, revisions, and too much coffee.', time: '5h' },
    { id: 'p6', user: 'usman.ahmed', location: 'Rawalpindi, Pakistan', media: 'photo', src: 'images/posts/post-cat.jpg', likes: 1689, comments: 37, caption: 'My very serious project manager checking whether I am actually working. 🐾', time: '7h' },
    { id: 'p7', user: 'ayesha.noor', location: 'Blue Area, Islamabad', media: 'photo', src: 'images/posts/post-coffee.jpg', likes: 4021, comments: 104, caption: 'A small ritual that makes slow mornings feel a little better. ☕', time: '10h' },
    { id: 'p8', user: 'zain.qureshi', location: 'Islamabad, Pakistan', media: 'photo', src: 'images/posts/post-zayn-portrait.jpg', likes: 1118, comments: 24, caption: 'Good day, good playlist, and just enough time to disappear for a while.', time: '14h' },
    { id: 'p9', user: 'zoya.khan', location: 'Islamabad, Pakistan', media: 'photo', src: 'images/posts/post-sophia-portrait.jpg', likes: 2760, comments: 63, caption: 'Good light, good coffee, and a clear head before a busy week. 🤍', time: '1d' },
    { id: 'p10', user: 'daniyal.sheikh', location: 'Karachi, Pakistan', media: 'photo', src: 'images/posts/post-daniel-portrait.jpg', likes: 1934, comments: 46, caption: 'One frame from the weekend before getting back to the edit desk.', time: '1d' },
    { id: 'p11', user: 'ayesha.noor', location: 'Islamabad, Pakistan', media: 'photo', src: 'images/posts/post-emma-portrait.jpg', likes: 3214, comments: 78, caption: 'A little dressed up, nowhere urgent to be. 🤍', time: '2d' },
    { id: 'p12', user: 'usman.ahmed', location: 'Pakistan Monument Museum, Islamabad', media: 'photo', src: 'images/posts/post-astronaut.jpg', likes: 5190, comments: 132, caption: 'Still fascinated by how much engineering fits into one frame.', time: '3d' },
    { id: 'p13', user: 'demo_user', location: 'F-8, Islamabad', media: 'photo', src: 'images/posts/post-camera.jpg', likes: 486, comments: 12, caption: 'A few frames from the archive. Still love how much character old cameras have.', time: '4d' },
    { id: 'p14', user: 'demo_user', location: 'Islamabad, Pakistan', media: 'photo', src: 'images/posts/post-clock.jpg', likes: 321, comments: 8, caption: 'Small details, good light, and a quiet workspace.', time: '6d' },
    { id: 'p15', user: 'demo_user', location: 'Lok Virsa, Islamabad', media: 'photo', src: 'images/posts/post-rocket.jpg', likes: 817, comments: 19, caption: 'Found this shot from a museum visit and had to keep it here.', time: '1w' },
    { id: 'p16', user: 'demo_user', location: 'Islamabad, Pakistan', media: 'photo', src: 'images/posts/post-space.jpg', likes: 659, comments: 15, caption: 'Late-night inspiration board. Space photos always win.', time: '1w' },
    { id: 'p17', user: 'demo_user', location: 'Family archive', media: 'photo', src: 'images/misc/sample-photo.jpg', likes: 923, comments: 31, caption: 'Found an old family print while sorting through a box of memories.', time: '2w' }
  ];

  const publicStories = {
    'mahnoor.ali': { src: 'images/stories/maya-carter.jpg', time: '18m', location: 'F-7, Islamabad', text: 'Coffee run before the day starts ☕' },
    'hamza.malik': { src: 'images/stories/hamza-malik.jpg', time: '34m', location: 'Gulberg, Lahore', text: 'Quick break between builds.' },
    'sara.khan': { src: 'images/stories/sarah-wilson.jpg', time: '1h', location: 'Weekend mode', text: 'Keeping this one in the camera roll forever ✨' },
    'ali.raza': { src: 'images/stories/alex-reed.jpg', time: '1h', location: 'Karachi', text: 'Golden hour did not disappoint.' },
    'usman.ahmed': { src: 'images/stories/noah-james.jpg', time: '2h', location: 'Slow Sunday', text: 'A quiet day is still a good day.' },
    'hina.ahmed': { src: 'images/stories/lina-ahmed.jpg', time: '2h', location: 'Islamabad', text: 'Tiny reset before getting back to work.' },
    'ayesha.noor': { src: 'images/stories/emma-brooks.jpg', time: '3h', location: 'Blue Area', text: 'Out for a little walk and something sweet.' },
    'daniyal.sheikh': { src: 'images/stories/daniel-lee.jpg', time: '3h', location: 'Karachi', text: 'Weekend frame.' },
    'zoya.khan': { src: 'images/stories/sophia-khan.jpg', time: '4h', location: 'F-6, Islamabad', text: 'Coffee + conversations = a good afternoon.' },
    'zain.qureshi': { src: 'images/stories/zayn-parker.jpg', time: '5h', location: 'Islamabad', text: 'Good day. Good playlist.' }
  };

  const iconPaths = {
    brand: '<path d="M12 2.8 20.5 7.7v8.6L12 21.2l-8.5-4.9V7.7L12 2.8Z"/><circle cx="12" cy="12" r="3.1"/><path d="M12 6.2v2.1M12 15.7v2.1M6.2 12h2.1M15.7 12h2.1"/>',
    home: '<path d="M3.5 11.1 12 4l8.5 7.1v8.1a1.8 1.8 0 0 1-1.8 1.8h-4.2v-6.1h-5V21H5.3a1.8 1.8 0 0 1-1.8-1.8v-8.1Z"/><path d="M9.5 21v-6.1h5V21"/>',
    search: '<circle cx="10.7" cy="10.7" r="6.8"/><path d="m15.8 15.8 4.7 4.7"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    explore: '<circle cx="12" cy="12" r="9.1"/><path d="M12 6.3c.7 2.8 2.2 4.3 5 5-2.8.7-4.3 2.2-5 5-.7-2.8-2.2-4.3-5-5 2.8-.7 4.3-2.2 5-5Z"/>',
    reels: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8.2h18M8 3l3.8 5.2M15.8 3l3.8 5.2"/><path d="m10.2 12 5 3-5 3v-6Z"/>',
    message: '<path d="M22 2 2.65 9.27c-.82.31-.84 1.45-.03 1.79l7.45 3.05 3.05 7.45c.33.81 1.48.79 1.79-.03L22 2Z"/><path d="M10.08 14.1 22 2"/>',
    messages: '<path d="M22 2 2.65 9.27c-.82.31-.84 1.45-.03 1.79l7.45 3.05 3.05 7.45c.33.81 1.48.79 1.79-.03L22 2Z"/><path d="M10.08 14.1 22 2"/>',
    heart: '<path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 1 0-7.6 7.6L12 21l8.8-8.8a5.4 5.4 0 0 0 0-7.6z"/>',
    plus: '<circle cx="12" cy="12" r="9"/><path d="M12 7.8v8.4M7.8 12h8.4"/>',
    create: '<rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="3.9"/><path d="M12 9.8v4.4M9.8 12h4.4"/>',
    carousel: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M8 2h10a4 4 0 0 1 4 4v10"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    menu: '<path d="M4.5 6.5h15M4.5 12h15M4.5 17.5h15"/><circle cx="7" cy="6.5" r=".8" fill="currentColor" stroke="none"/>',
    bookmark: '<path d="M7 3.5h10a1.5 1.5 0 0 1 1.5 1.5v15.5L12 16.8l-6.5 3.7V5A1.5 1.5 0 0 1 7 3.5Z"/>',
    comment: '<path d="M20.5 12a8.5 8.5 0 1 1-3.2-6.6A8.4 8.4 0 0 1 20.5 12Z"/><path d="m7.2 18.3-2.7 2 .9-3.6"/>',
    send: '<path d="M22 2 2.65 9.27c-.82.31-.84 1.45-.03 1.79l7.45 3.05 3.05 7.45c.33.81 1.48.79 1.79-.03L22 2Z"/><path d="M10.08 14.1 22 2"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1z"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    more: '<circle cx="5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    volume: '<path d="M5 9v6h4l5 4V5L9 9H5Z"/><path d="M18 9.2c1.1 1.55 1.1 4.05 0 5.6"/>',
    volumeoff: '<path d="M5 9v6h4l5 4V5L9 9H5Z"/><path d="m17 9 5 5M22 9l-5 5"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9.2 12 1.8 1.8 3.8-4"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8 2 2-2 2 1.5 1.5-2 2L17 10l-3 3"/>',
    activity: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
    tag: '<path d="M20 13 13 20 4 11V4h7l9 9Z"/><circle cx="8.5" cy="8.5" r="1" fill="currentColor" stroke="none"/>',
    blocked: '<circle cx="12" cy="12" r="9"/><path d="m5.7 5.7 12.6 12.6"/>',
    chevronright: '<path d="m9 18 6-6-6-6"/>',
    verified: '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="m7.7 12.2 2.7 2.7 5.9-6" stroke="white" stroke-width="2" fill="none"/>'
  };

  const iconFilledPaths = {
    home: '<path d="M12 3.1 2.8 10.8v8.5A2.7 2.7 0 0 0 5.5 22h4.2v-6h4.6v6h4.2a2.7 2.7 0 0 0 2.7-2.7v-8.5L12 3.1Z" fill="currentColor" stroke="none"/>',
    compass: '<circle cx="12" cy="12" r="9.3" fill="currentColor" stroke="none"/><path d="m15.8 7.8-2.45 5.55-5.55 2.45 2.45-5.55 5.55-2.45Z" fill="var(--panel)" stroke="var(--panel)"/><circle cx="12" cy="12" r="1.35" fill="currentColor" stroke="none"/>',
    explore: '<circle cx="12" cy="12" r="9.5" fill="currentColor" stroke="none"/><path d="M12 6.1c.75 2.9 2.3 4.45 5.2 5.2-2.9.75-4.45 2.3-5.2 5.2-.75-2.9-2.3-4.45-5.2-5.2 2.9-.75 4.45-2.3 5.2-5.2Z" fill="var(--panel)" stroke="var(--panel)"/>',
    reels: '<rect x="2.7" y="2.7" width="18.6" height="18.6" rx="5" fill="currentColor" stroke="none"/><path d="M3.5 8.2h17M7.4 3.2l3.8 5M15.5 3.2l3.8 5" stroke="var(--panel)" stroke-width="1.7"/><path d="m10.2 11.8 5.3 3.2-5.3 3.2Z" fill="var(--panel)" stroke="none"/>',
    message: '<path d="M22.35 1.65 1.8 9.35l7.6 3.55 3.7 7.85c.25.55 1.05.5 1.25-.07L22.35 1.65Z" fill="currentColor" stroke="none"/><path d="M9.4 12.9 22.1 1.95" stroke="var(--panel)" stroke-width="1.5"/>',
    messages: '<path d="M22.35 1.65 1.8 9.35l7.6 3.55 3.7 7.85c.25.55 1.05.5 1.25-.07L22.35 1.65Z" fill="currentColor" stroke="none"/><path d="M9.4 12.9 22.1 1.95" stroke="var(--panel)" stroke-width="1.5"/>',
    heart: '<path d="M12 21.35 10.55 20C5.4 15.32 2 12.22 2 8.42 2 5.32 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09A6.01 6.01 0 0 1 16.5 3C19.58 3 22 5.32 22 8.42c0 3.8-3.4 6.9-8.55 11.58L12 21.35Z" fill="currentColor" stroke="none"/>',
    plus: '<rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="currentColor" stroke="none"/><path d="M12 7.5v9M7.5 12h9" stroke="var(--panel)" stroke-width="2"/>',
    create: '<rect x="2.7" y="2.7" width="18.6" height="18.6" rx="5.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="4.3" fill="var(--panel)" stroke="none"/><path d="M12 9.7v4.6M9.7 12h4.6" stroke="currentColor" stroke-width="1.7"/>',
    search: '<circle cx="10.8" cy="10.8" r="7.2" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="m16.2 16.2 4.3 4.3" stroke="currentColor" stroke-width="2.6"/>'
  };

  function icon(name, cls = '', filled = false) {
    const path = filled && iconFilledPaths[name] ? iconFilledPaths[name] : (iconPaths[name] || '');
    return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }

  function avatar(user = 'demo_user', size = '') {
    const p = people.find(x => x.username === user);
    const src = user === 'demo_user' ? state.user.avatar : (p?.avatar || 'images/misc/default-avatar.png');
    const label = user === 'demo_user' ? state.user.name : (p?.name || user);
    return `<img class="avatar ${size}" src="${esc(src)}" alt="${esc(label)} profile picture">`;
  }

  const navItems = [
    ['home', 'Stream', 'home.html'], ['explore', 'Discover', 'explore.html'], ['create', 'Publish', 'create.html'],
    ['reels', 'Clips', 'reels.html'], ['messages', 'Chat', 'messages.html'], ['search', 'Find', 'search.html'],
    ['notifications', 'Alerts', 'notifications.html'], ['profile', 'My Space', 'profile.html']
  ];

  function sidebar() {
    return `<header class="sidebar appbar">
      <a class="brand" href="home.html"><img src="images/brand/instant-view-wordmark.svg" alt="Instant View"><span class="brand-mini">${icon('brand')}</span></a>
      <nav class="side-nav">${navItems.map(([id,label,href]) => `<a class="nav-item ${page === id ? 'active' : ''}" href="${href}">${id === 'profile' ? avatar('demo_user','nav-avatar') : icon(id === 'notifications' ? 'bell' : id, '', page === id)}<span>${label}</span>${id === 'notifications' && !state.notificationsRead ? '<b class="notification-dot"></b>' : ''}</a>`).join('')}</nav>
      <a class="nav-item more-link ${page === 'settings' ? 'active' : ''}" href="settings.html">${icon('settings')}<span>Controls</span></a>
    </header>`;
  }

  function mobileHeader(title = 'Instant View', backHref = '') {
    if (backHref) return `<header class="mobile-header compact"><a href="${backHref}" class="icon-btn" aria-label="Back">${icon('back')}</a><strong>${esc(title)}</strong><span class="spacer-icon"></span></header>`;
    if (page === 'profile') {
      const isSelf = title === state.user.username;
      return `<header class="mobile-header profile-mobile-header"><strong>${esc(title)}</strong><div>${isSelf?`<a class="icon-btn" href="create.html" aria-label="Publish">${icon('create')}</a><a class="icon-btn" href="settings.html" aria-label="Controls">${icon('settings')}</a>`:`<button class="icon-btn" data-demo-action="Profile options" aria-label="Profile options">${icon('more')}</button>`}</div></header>`;
    }
    if (page === 'explore') return `<header class="mobile-header explore-mobile-header"><a class="mobile-search-bar" href="search.html">${icon('search')}<span>Find people or topics</span></a></header>`;
    if (page === 'reels') return `<header class="mobile-header reels-mobile-header"><strong>Clips</strong><a class="icon-btn" href="create.html" aria-label="Publish">${icon('create')}</a></header>`;
    return `<header class="mobile-header"><a href="home.html"><img src="images/brand/instant-view-wordmark.svg" alt="Instant View"></a><div><a class="icon-btn" href="notifications.html" aria-label="Alerts">${icon('bell')}</a><a class="icon-btn" href="messages.html" aria-label="Chat">${icon('messages')}</a></div></header>`;
  }

  function mobileNav() {
    return `<nav class="mobile-nav" aria-label="Primary mobile navigation">
      <a href="home.html" class="${page==='home'?'active':''}" aria-label="Stream">${icon('home','',page==='home')}</a>
      <a href="explore.html" class="${page==='explore'||page==='search'?'active':''}" aria-label="Discover">${icon('explore','',page==='explore'||page==='search')}</a>
      <a href="create.html" class="publish-tab ${page==='create'?'active':''}" aria-label="Publish">${icon('plus','',true)}</a>
      <a href="messages.html" class="${page==='messages'?'active':''}" aria-label="Chat">${icon('messages','',page==='messages')}</a>
      <a href="profile.html" class="${page==='profile'?'active':''}" aria-label="My Space">${avatar('demo_user','nav-avatar')}</a>
    </nav>`;
  }

  function shell(content, opts = {}) {
    const app = $('#app');
    app.innerHTML = `${sidebar()}${opts.mobileHeader === false ? '' : mobileHeader(opts.title || 'Instant View', opts.backHref || '')}<main class="main-content ${opts.className || ''}">${content}</main>${mobileNav()}<div id="toast" class="toast"></div>`;
  }

  function showToast(text) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = text;
    t.classList.add('show');
    clearTimeout(showToast.t);
    showToast.t = setTimeout(() => t.classList.remove('show'), 1800);
  }

  function selfFollowerList() { return people.filter(p => !!state.followersUsers[p.username]); }
  function selfFollowingList() { return people.filter(p => !!state.followingUsers[p.username]); }
  function otherFollowersList(username) {
    const base = people.filter(p => p.username !== username).slice(0, 5);
    return state.followingUsers[username] ? [{ username: 'demo_user', name: state.user.name, avatar: state.user.avatar, bio: state.user.bio }, ...base] : base;
  }
  function otherFollowingList(username) { return people.filter(p => p.username !== username).slice(2, 6); }
  function profileCounts(username, isSelf = false) {
    if (isSelf) return { followers: selfFollowerList().length, following: selfFollowingList().length };
    return { followers: otherFollowersList(username).length, following: otherFollowingList(username).length };
  }
  function getPostById(id) { return [...state.createdPosts, ...posts].find(p => p.id === id); }
  function likeBase(id) {
    const post = getPostById(id);
    if (post) return Number(post.likes) || 0;
    if (/^reel\d+$/.test(id)) return 1200 + (Number(id.replace('reel','')) - 1) * 517;
    return 0;
  }
  function likeTotal(id) { return likeBase(id) + (state.liked[id] ? 1 : 0); }
  function commentTotal(post) { return (Number(post?.comments)||0) + ((state.commentsByPost[post?.id]||[]).length); }
  function syncLikeUI(id) {
    $$(`.like-btn[data-id="${CSS.escape(id)}"]`).forEach(btn => {
      const liked = !!state.liked[id];
      btn.classList.toggle('liked', liked);
      const small = $('small', btn);
      btn.innerHTML = icon('heart','',liked) + (small ? `<small>${likeTotal(id)}</small>` : '');
    });
    $$(`[data-like-count="${CSS.escape(id)}"]`).forEach(el => { el.textContent = `${likeTotal(id)} likes`; });
  }
  function activeStories() { purgeExpiredStories(); return state.stories.slice().sort((a,b)=>(a.createdAt||0)-(b.createdAt||0)); }
  function timeAgo(ts) {
    const m = Math.max(0, Math.floor((Date.now() - ts) / 60000));
    if (m < 1) return 'Now'; if (m < 60) return `${m}m`; const h=Math.floor(m/60); return h<24?`${h}h`:`${Math.floor(h/24)}d`;
  }
  function storyComposer() {
    return `<div id="storyModal" class="story-modal" aria-hidden="true"><div class="story-modal-backdrop" data-close-story></div><section class="story-composer" role="dialog" aria-modal="true" aria-label="Create story"><header><button class="icon-btn" data-close-story>${icon('close')}</button><b>Create moment</b><button id="publishStory" class="story-share" disabled>Share</button></header><div class="story-compose-body"><label class="story-upload"><span class="story-upload-icon">${icon('plus')}</span><b>Add a photo or short video</b><small>Images are optimized automatically. Videos up to 2 MB.</small><span class="primary-btn">Select media</span><input id="storyFile" type="file" accept="image/*,video/*" hidden></label><div class="story-or"><span></span>OR<span></span></div><textarea id="storyText" maxlength="140" placeholder="Write something for this moment…"></textarea><div class="story-colors" aria-label="Story background"><button class="g1 active" data-story-gradient="g1" aria-label="Background 1"></button><button class="g2" data-story-gradient="g2" aria-label="Background 2"></button><button class="g3" data-story-gradient="g3" aria-label="Background 3"></button><button class="g4" data-story-gradient="g4" aria-label="Background 4"></button><button class="g5" data-story-gradient="g5" aria-label="Background 5"></button></div><div id="storyPreview" class="story-preview g1"><span>Add media or write a thought</span></div><p id="storyError" class="story-error"></p></div></section></div>`;
  }
  function openStoryComposer() { const m=$('#storyModal'); if(m){m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');} }
  function closeStoryComposer() { const m=$('#storyModal'); if(m){m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');} }
  function compressStoryImage(file) {
    return new Promise((resolve,reject)=>{const r=new FileReader();r.onerror=reject;r.onload=()=>{const img=new Image();img.onerror=reject;img.onload=()=>{let w=img.width,h=img.height;const max=1080;if(Math.max(w,h)>max){const q=max/Math.max(w,h);w=Math.round(w*q);h=Math.round(h*q);}const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');ctx.drawImage(img,0,0,w,h);resolve(c.toDataURL('image/jpeg',.82));};img.src=r.result;};r.readAsDataURL(file);});
  }
  function compressPostImage(file) {
    return new Promise((resolve,reject)=>{const r=new FileReader();r.onerror=reject;r.onload=()=>{const img=new Image();img.onerror=reject;img.onload=()=>{let w=img.width,h=img.height;const max=900;if(Math.max(w,h)>max){const q=max/Math.max(w,h);w=Math.round(w*q);h=Math.round(h*q);}const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');ctx.drawImage(img,0,0,w,h);resolve(c.toDataURL('image/jpeg',.74));};img.src=r.result;};r.readAsDataURL(file);});
  }

  function bindStoryComposer() {
    const modal=$('#storyModal'); if(!modal)return;
    const file=$('#storyFile'), text=$('#storyText'), preview=$('#storyPreview'), publish=$('#publishStory'), err=$('#storyError');
    let draft={type:'text',text:'',src:'',gradient:'g1'};
    const update=()=>{ const hasMedia=!!draft.src, hasText=!!text.value.trim(); publish.disabled=!(hasMedia||hasText); draft.text=text.value.trim(); preview.className=`story-preview ${draft.gradient}`; if(hasMedia){preview.innerHTML=draft.type==='video'?`<video src="${draft.src}" muted autoplay loop playsinline></video>`:`<img src="${draft.src}" alt="Story preview">`;}else{preview.innerHTML=`<span>${esc(draft.text||'Add media or write a thought')}</span>`;} };
    $$('[data-add-story]').forEach(btn=>btn.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openStoryComposer();}));
    $$('[data-close-story]').forEach(btn=>btn.addEventListener('click',closeStoryComposer));
    $$('[data-story-gradient]').forEach(btn=>btn.addEventListener('click',()=>{$$('[data-story-gradient]').forEach(x=>x.classList.remove('active'));btn.classList.add('active');draft.gradient=btn.dataset.storyGradient;update();}));
    text.addEventListener('input',()=>{if(!draft.src)draft.type='text';update();});
    file.addEventListener('change', async()=>{err.textContent='';const f=file.files[0];if(!f)return;try{if(f.type.startsWith('image/')){draft.type='image';draft.src=await compressStoryImage(f);}else if(f.type.startsWith('video/')){if(f.size>2*1024*1024)throw new Error('Video must be 2 MB or smaller for this browser-only demo.');draft.type='video';draft.src=await new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>res(r.result);r.readAsDataURL(f);});}else throw new Error('Choose an image or video file.');update();}catch(ex){err.textContent=ex.message||'Could not load this file.';}});
    publish.addEventListener('click',()=>{if(publish.disabled)return;const now=Date.now();state.stories.push({id:'s'+now,type:draft.src?draft.type:'text',src:draft.src||'',text:text.value.trim(),gradient:draft.gradient,createdAt:now,expiresAt:now+24*60*60*1000});try{saveState();showToast('Moment published');closeStoryComposer();setTimeout(()=>location.href='story.html?mine=1',250);}catch(ex){state.stories.pop();err.textContent='Browser storage is full. Try a smaller media file.';}});
    update();
  }

  function stories() {
    const mine = activeStories();
    const own = `<div class="story own-story"><a href="${mine.length?'story.html?mine=1':'#'}" ${mine.length?'':'data-add-story'}><span class="story-ring ${mine.length?'has-story':'no-story'}">${avatar('demo_user')}<i class="story-add-badge" data-add-story>${icon('plus')}</i></span><small>Your moment</small></a></div>`;
    return `<section class="stories-card">${own}${people.map(p => `<a href="story.html?user=${encodeURIComponent(p.username)}" class="story"><span class="story-ring">${avatar(p.username)}</span><small>${p.username.split('.')[0]}</small></a>`).join('')}</section>`;
  }

  function mediaItems(post) {
    const items = Array.isArray(post.mediaItems) ? post.mediaItems.filter(Boolean) : [];
    if (items.length) return items;
    if (post.media === 'photo' && post.src) return [post.src];
    return [];
  }

  function firstMediaSrc(post) { return mediaItems(post)[0] || post.src || ''; }

  function postMedia(post, detail = false) {
    const items = mediaItems(post);
    if (items.length === 1) {
      const image = `<img class="post-media" src="${esc(items[0])}" alt="Post by ${displayUsername(post.user)}">`;
      return detail ? image : `<a href="post.html?id=${post.id}" class="media-link">${image}</a>`;
    }
    if (items.length > 1) {
      const slides = items.map((src,i) => {
        const image = `<img class="post-media" src="${esc(src)}" alt="Photo ${i+1} of ${items.length} by ${displayUsername(post.user)}">`;
        return detail ? `<div class="carousel-slide ${i===0?'active':''}">${image}</div>` : `<a href="post.html?id=${post.id}" class="carousel-slide ${i===0?'active':''}">${image}</a>`;
      }).join('');
      return `<div class="post-carousel ${detail?'detail-carousel':''}" data-carousel data-index="0"><div class="carousel-slides">${slides}</div><button class="carousel-arrow prev" data-carousel-prev aria-label="Previous photo">‹</button><button class="carousel-arrow next" data-carousel-next aria-label="Next photo">›</button><div class="carousel-count"><span data-carousel-current>1</span>/${items.length}</div><div class="carousel-dots">${items.map((_,i)=>`<button class="${i===0?'active':''}" data-carousel-dot="${i}" aria-label="Show photo ${i+1}"></button>`).join('')}</div></div>`;
    }
    return `<div class="post-media gradient-media ${post.gradient || 'g1'}"><span>${esc((post.caption || 'Post').split('.')[0])}</span></div>`;
  }

  function updateCarousel(carousel, index) {
    const slides = $$('.carousel-slide', carousel);
    if (!slides.length) return;
    const next = (index + slides.length) % slides.length;
    carousel.dataset.index = String(next);
    slides.forEach((slide,i)=>slide.classList.toggle('active', i===next));
    $$('[data-carousel-dot]', carousel).forEach((dot,i)=>dot.classList.toggle('active', i===next));
    const current = $('[data-carousel-current]', carousel);
    if (current) current.textContent = String(next + 1);
  }

  function displayUsername(user) { return user === 'demo_user' ? state.user.username : user; }
  function verifiedMark(user) { return people.find(x => x.username === user)?.verified ? icon('verified','verified-badge') : ''; }

  function postCard(post) {
    const liked = !!state.liked[post.id];
    const saved = !!state.saved[post.id];
    return `<article class="post-card" data-post="${post.id}">
      <header class="post-head"><a href="profile.html?user=${encodeURIComponent(post.user)}" class="user-row">${avatar(post.user)}<span><span class="username-inline"><b>${displayUsername(post.user)}</b>${verifiedMark(post.user)}</span><small>${esc(post.location || '')}</small></span></a><button class="icon-btn" data-demo-action="Post options" aria-label="Post options">${icon('more')}</button></header>
      ${postMedia(post)}
      <div class="post-actions"><div><button class="icon-btn like-btn ${liked?'liked':''}" data-id="${post.id}" aria-label="Like post">${icon('heart','',liked)}</button><a class="icon-btn" href="post.html?id=${post.id}" aria-label="Comment on post">${icon('comment')}</a><a class="icon-btn" href="messages.html?share=${post.id}" aria-label="Share post">${icon('send')}</a></div><button class="icon-btn save-btn ${saved?'saved':''}" data-id="${post.id}" aria-label="Save post">${icon('bookmark')}</button></div>
      <div class="post-copy"><b class="like-count" data-like-count="${post.id}">${likeTotal(post.id)} likes</b><p><strong>${displayUsername(post.user)}</strong> ${esc(post.caption || '')}</p>${commentTotal(post)?`<a href="post.html?id=${post.id}" class="muted">View all ${commentTotal(post)} comments</a>`:``}<small>${post.time}</small></div>
      <form class="comment-form" data-id="${post.id}"><input aria-label="Add a comment" placeholder="Add a comment…"><button>Post</button></form>
    </article>`;
  }

  function suggestions() {
    return `<aside class="suggestions">
      <div class="circle-card current-user">${avatar('demo_user','large')}<div><small>Your space</small><b>${esc(state.user.name)}</b><span>@${esc(state.user.username)}</span></div><a href="profile.html">Open</a></div>
      <div class="trend-card"><div class="suggestion-title"><b>Popular circles</b><span>Fresh today</span></div><div class="topic-chips"><a href="explore.html">#DesignPK</a><a href="explore.html">#Islamabad</a><a href="explore.html">#Creators</a><a href="explore.html">#StreetFrames</a></div></div>
      <div class="people-card"><div class="suggestion-title"><b>People to meet</b><a href="search.html">Browse</a></div>
      ${people.slice(0,4).map(p => `<div class="suggestion-row">${avatar(p.username)}<div><span class="username-inline"><b>${p.name}</b>${verifiedMark(p.username)}</span><span>@${p.username}</span></div><button class="follow-link ${state.followingUsers[p.username]?'following':''}" data-follow="${p.username}">${state.followingUsers[p.username]?'Added':'Connect'}</button></div>`).join('')}</div>
      <footer class="mini-footer">Instant View · Community · Safety · Privacy · Help<br><br>© 2026 Instant View social demo</footer>
    </aside>`;
  }

  function renderHome() {
    shell(`<div class="home-layout"><section class="feed-column"><section class="home-hero"><div><span class="eyebrow">YOUR STREAM</span><h1>Good to see you, ${esc(state.user.name.split(' ')[0])}.</h1><p>Catch up with your circle, discover fresh work, or publish something new.</p></div><div class="hero-actions"><a class="hero-primary" href="create.html">${icon('plus')} Publish</a><a class="hero-secondary" href="explore.html">${icon('explore')} Discover</a></div></section><div class="moments-heading"><div><span class="eyebrow">MOMENTS</span><b>Quick updates from your circle</b></div><button type="button" data-add-story>${icon('plus')} Add moment</button></div>${stories()}<div class="stream-heading"><div><span class="eyebrow">LATEST</span><h2>From people you follow</h2></div><a href="explore.html">Mix it up</a></div>${[...state.createdPosts, ...posts].map(postCard).join('')}</section>${suggestions()}</div>${storyComposer()}`);
    bindStoryComposer();
  }

  function renderExplore() {
    const all = [...state.createdPosts, ...posts, ...posts.map((p,i)=>({...p,id:p.id+'x',gradient:['g4','g5','g6','g1'][i]}))];
    shell(`<section class="page-wrap"><div class="discover-heading"><span class="eyebrow">DISCOVER</span><h1>Find your next inspiration</h1><p>Explore creators, ideas and everyday moments beyond your circle.</p></div><div class="discover-chips"><button>For you</button><button>Design</button><button>Travel</button><button>Food</button><button>Pakistan</button></div><div class="explore-search"><a href="search.html">${icon('search')}<span>Search</span></a></div><div class="explore-grid">${all.slice(0,12).map((p,i)=>`<a href="post.html?id=${p.id.replace('x','')}" class="explore-tile ${i===2||i===7?'tall':''}">${firstMediaSrc(p) ? `<img src="${esc(firstMediaSrc(p))}" alt="Explore post">${mediaItems(p).length>1?`<i class="multi-media-badge">${icon('carousel')}</i>`:''}` : `<div class="tile-gradient ${p.gradient}"></div>`}<span class="tile-overlay">${icon('heart')} ${likeTotal(p.id.replace('x',''))} ${icon('comment')} ${p.comments ?? Math.round(p.likes/23)}</span></a>`).join('')}</div></section>`, {title:'Discover'});
  }

  function renderReels() {
    const reelData = [
      {src:'videos/sample-reel.mp4', user:'mahnoor.ali', caption:'Slow mornings, soft light, and a little room to breathe.', audio:'Original audio · Mahnoor Ali', comments:48},
      {src:'videos/reel-ride.mp4', user:'hamza.malik', caption:'A short ride after work. The long route was worth it.', audio:'Weekend Drive · original audio', comments:64},
      {src:'videos/reel-space.mp4', user:'sara.khan', caption:'Still thinking about this view ✨', audio:'Ambient Nights · original audio', comments:81}
    ];
    shell(`<section class="reels-page">${reelData.map((r,i)=>`<article class="reel-card">
      <video class="reel-video" src="${r.src}" muted loop autoplay playsinline></video>
      <button class="reel-sound" type="button" aria-label="Unmute audio">${icon('volumeoff')}</button>
      <div class="reel-caption"><div class="user-row">${avatar(r.user)}<span class="username-inline"><b>${r.user}</b>${verifiedMark(r.user)}</span><button class="outline-btn" data-follow="${r.user}">${state.followingUsers[r.user]?'Following':'Follow'}</button></div><p>${esc(r.caption)}</p><small class="reel-audio">♪ ${esc(r.audio)}</small></div>
      <div class="reel-actions"><button class="icon-btn like-btn ${state.liked['reel'+(i+1)]?'liked':''}" data-id="reel${i+1}" aria-label="Like reel">${icon('heart','',!!state.liked['reel'+(i+1)])}<small>${likeTotal('reel'+(i+1))}</small></button><button class="icon-btn" data-demo-action="Reel comments" aria-label="Open comments">${icon('comment')}<small>${r.comments}</small></button><button class="icon-btn" data-demo-action="Share reel" aria-label="Share reel">${icon('send')}</button><button class="icon-btn save-btn ${state.saved['reel'+(i+1)]?'saved':''}" data-id="reel${i+1}" aria-label="Save reel">${icon('bookmark')}</button><button class="icon-btn" data-demo-action="Reel options" aria-label="Reel options">${icon('more')}</button><span class="reel-avatar-chip">${avatar(r.user)}</span></div>
    </article>`).join('')}</section>`, {title:'Clips',className:'reels-main'});
  }

  function renderSearch() {
    shell(`<section class="drawer-page"><div class="drawer-head"><span class="eyebrow">FIND</span><h1>Search Instant View</h1></div><div class="search-box">${icon('search')}<input id="peopleSearch" placeholder="People, usernames, interests" autocomplete="off"><button id="clearSearch">×</button></div><div class="search-meta"><b>Recent</b><button id="clearRecent">Clear all</button></div><div id="searchResults" class="people-list"></div></section>`, {title:'Find',backHref:'explore.html'});
    const input = $('#peopleSearch');
    const list = $('#searchResults');
    const draw = () => {
      const q = input.value.trim().toLowerCase();
      const items = q ? people.filter(p => p.username.includes(q) || p.name.toLowerCase().includes(q)) : people.slice(0,4);
      list.innerHTML = items.map(p => `<a class="person-row" href="profile.html?user=${encodeURIComponent(p.username)}">${avatar(p.username,'large')}<span><span class="username-inline"><b>${p.username}</b>${verifiedMark(p.username)}</span><small>${p.name} · ${p.username==='mahnoor.ali'?'Following':'Suggested'}</small></span><span class="chev">›</span></a>`).join('') || '<div class="empty-state">No accounts found.</div>';
    };
    input.addEventListener('input', draw); $('#clearSearch').onclick=()=>{input.value='';draw();}; $('#clearRecent').onclick=()=>{list.innerHTML='<div class="empty-state">No recent searches.</div>';}; draw();
  }

  function renderNotifications() {
    state.notificationsRead = true; saveState();
    const rows = [
      ['mahnoor.ali','liked your photo.','2m','Follow'], ['hamza.malik','started following you.','1h','Follow Back'],
      ['sara.khan','mentioned you in a comment: “Great work!”','3h',''], ['ali.raza','liked your comment.','6h',''],
      ['usman.ahmed','started following you.','1d','Follow']
    ];
    shell(`<section class="drawer-page"><div class="drawer-head"><span class="eyebrow">ACTIVITY</span><h1>Alerts</h1></div><h3 class="section-label">Today</h3><div class="notification-list">${rows.map((r,i)=>`<div class="notification-row">${avatar(r[0],'large')}<p><b>${r[0]}</b> ${r[1]} <span>${r[2]}</span></p>${r[3]?`<button class="primary-small" data-follow="${r[0]}">${state.followingUsers[r[0]]?'Following':r[3]}</button>`:`<img class="mini-post" src="${firstMediaSrc(posts[i%posts.length])}" alt="Post preview">`}</div>`).join('')}</div></section>`, {title:'Alerts',backHref:'home.html'});
  }

  function conversationList(active='mahnoor.ali', shareId='') {
    const shareQuery = shareId ? `&share=${encodeURIComponent(shareId)}` : '';
    return people.slice(0,7).map((p,i)=>`<a href="messages.html?user=${encodeURIComponent(p.username)}${shareQuery}" class="chat-row ${p.username===active?'active':''}">${avatar(p.username,'large')}<div><b>${p.username}</b><span>${state.messages[p.username]?.at(-1)?.text || (i<2?'Active now':'Active recently')} · ${i+1}h</span></div>${i===1?'<i class="unread-dot" aria-label="Unread message"></i>':''}</a>`).join('');
  }

  function renderMessages() {
    const params = new URLSearchParams(location.search);
    const hasUser = params.has('user');
    const shareId = params.get('share') || '';
    const sharedPost = shareId ? getPostById(shareId) : null;
    const who = params.get('user') || 'mahnoor.ali';
    const p = people.find(x=>x.username===who) || people[0];
    const msgs = state.messages[p.username] || [];
    const messageMarkup = msgs.map(m=>{
      const shared = m.shareId ? getPostById(m.shareId) : null;
      if (shared) return `<div class="bubble-row ${m.from==='me'?'me':'them'}">${m.from==='them'?avatar(p.username):''}<div class="shared-message-card"><img src="${esc(firstMediaSrc(shared))}" alt="Shared post"><div><b>@${esc(displayUsername(shared.user))}</b><span>${esc(shared.caption||'Shared a post')}</span></div><a href="post.html?id=${encodeURIComponent(shared.id)}">View post</a><small>${esc(m.time||'Now')}</small></div></div>`;
      return `<div class="bubble-row ${m.from==='me'?'me':'them'}">${m.from==='them'?avatar(p.username):''}<div class="bubble">${esc(m.text)}<small>${m.time}</small></div></div>`;
    }).join('');
    const sharePanel = sharedPost ? `<div class="share-preview-card"><img src="${esc(firstMediaSrc(sharedPost))}" alt="Post to share"><div><small>Share post</small><b>@${esc(displayUsername(sharedPost.user))}</b><span>${esc(sharedPost.caption||'')}</span></div><button id="sendSharedPost" class="primary-small" type="button">Send</button></div>` : '';
    shell(`<section class="messages-layout ${hasUser?'chat-open':''}">
      <aside class="chat-list-panel"><header><div><b>${esc(state.user.username)}</b><span>⌄</span></div><a class="icon-btn" href="search.html" aria-label="New message">${icon('edit')}</a></header><div class="notes-row"><div>${avatar('demo_user','xl')}<small>Your note</small></div></div>${shareId&&!hasUser?'<div class="share-hint">Choose a conversation to share this post.</div>':''}<div class="messages-label"><b>Chats</b><span>Invites</span></div><div class="chat-list">${conversationList(p.username,shareId)}</div></aside>
      <section class="conversation"><header>${avatar(p.username,'large')}<div><b>${p.username}</b><span>Active 1h ago</span></div><a class="icon-btn" href="profile.html?user=${encodeURIComponent(p.username)}" aria-label="Conversation details">${icon('info')}</a></header><div id="messageArea" class="message-area"><div class="conversation-profile">${avatar(p.username,'xxl')}<b>${p.username}</b><span>${p.name} · Instant View</span><a href="profile.html?user=${p.username}" class="secondary-btn">View profile</a></div>${messageMarkup}${sharePanel}</div><form id="messageForm" class="message-form">${icon('heart')}<input id="messageInput" placeholder="Message…" autocomplete="off"><button>Send</button></form></section>
    </section>`, {title:'Chat',mobileHeader:false,className:'messages-main'});
    const form=$('#messageForm'); form.addEventListener('submit',e=>{e.preventDefault(); const input=$('#messageInput'); const text=input.value.trim(); if(!text)return; state.messages[p.username]=state.messages[p.username]||[]; state.messages[p.username].push({from:'me',text,time:'Now'}); saveState(); renderMessages();});
    const shareButton=$('#sendSharedPost'); if(shareButton&&sharedPost) shareButton.onclick=()=>{state.messages[p.username]=state.messages[p.username]||[];state.messages[p.username].push({from:'me',text:`Shared a post from @${displayUsername(sharedPost.user)}`,shareId:sharedPost.id,time:'Now'});saveState();showToast('Post sent');setTimeout(()=>location.href=`messages.html?user=${encodeURIComponent(p.username)}`,180);};
    setTimeout(()=>{const area=$('#messageArea'); if(area) area.scrollTop=area.scrollHeight;},0);
  }

  function profileGrid(isSelf, username) {
    const owner = isSelf ? 'demo_user' : username;
    const seeded = posts.filter(p => p.user === owner);
    const created = isSelf ? state.createdPosts.filter(p => p.user === 'demo_user') : [];
    const gridPosts = [...created, ...seeded].slice(0,12);
    if (!gridPosts.length) return '<div class="empty-state wide profile-empty"><b>No posts yet</b><span>When this account shares photos and videos, they’ll appear here.</span></div>';
    return gridPosts.map((p,i)=>`<a class="profile-tile" href="post.html?id=${p.id}">${firstMediaSrc(p)?`<img src="${esc(firstMediaSrc(p))}" alt="Post by ${displayUsername(p.user)}">${mediaItems(p).length>1?`<i class="multi-media-badge">${icon('carousel')}</i>`:''}`:`<div class="tile-gradient g${(i%6)+1}"></div>`}<span>${icon('heart')} ${likeTotal(p.id)} ${icon('comment')} ${commentTotal(p)}</span></a>`).join('');
  }

  function renderProfile() {
    const params=new URLSearchParams(location.search); const requested=params.get('user'); const isSelf=!requested||requested==='demo_user';
    const p=isSelf?{username:state.user.username,name:state.user.name,bio:state.user.bio,website:state.user.website}:people.find(x=>x.username===requested)||people[0];
    const following=!isSelf&&!!state.followingUsers[p.username];
    const counts=profileCounts(p.username,isSelf);
    const postCount=isSelf ? state.createdPosts.filter(x=>x.user==='demo_user').length + posts.filter(x=>x.user==='demo_user').length : posts.filter(x=>x.user===p.username).length;
    shell(`<section class="profile-page"><div class="profile-header">${isSelf?avatar('demo_user','profile-avatar'):avatar(p.username,'profile-avatar')}<div class="profile-info"><div class="profile-title"><h1><span>${esc(p.username)}</span>${verifiedMark(p.username)}</h1>${isSelf?`<a href="edit-profile.html" class="secondary-btn">Edit space</a><a href="settings.html" class="icon-btn" aria-label="Settings">${icon('settings')}</a>`:`<button class="primary-btn follow-profile ${following?'following':''}" data-follow="${p.username}">${following?'Following':'Follow'}</button><a href="messages.html?user=${p.username}" class="secondary-btn">Chat</a>`}</div><div class="profile-stats"><span><b>${postCount}</b> updates</span><a href="followers.html?user=${encodeURIComponent(p.username)}"><b data-profile-followers="${esc(p.username)}">${counts.followers}</b> connections</a><a href="following.html?user=${encodeURIComponent(p.username)}"><b data-profile-following="${esc(p.username)}">${counts.following}</b> following</a></div><div class="profile-bio"><b>${esc(p.name)}</b><p>${esc(p.bio || 'Digital creator · Visual stories and everyday moments.')}</p>${p.website?`<a href="#">${esc(p.website)}</a>`:''}</div></div></div>
      <div class="highlights">${['Work','Travel','Design','Life'].map((x,i)=>`<div><span class="highlight-circle"><img src="${isSelf ? people[i].avatar : (publicStories[p.username]?.src || people[(i+2)%people.length].avatar)}" alt="${x} highlight"></span><b>${x}</b></div>`).join('')}</div>
      <div class="profile-tabs"><button class="active" data-profile-tab="posts">${icon('grid')} UPDATES</button>${isSelf?`<a href="saved.html">${icon('bookmark')} KEEPS</a>`:''}<button data-profile-tab="tagged">${icon('user')} MENTIONS</button></div><div class="profile-grid">${profileGrid(isSelf,p.username)}</div></section>`, {title:p.username});
    const grid=$('.profile-grid'); const postsMarkup=grid?.innerHTML||'';
    $$('[data-profile-tab]').forEach(btn=>btn.addEventListener('click',()=>{ $$('[data-profile-tab]').forEach(x=>x.classList.remove('active')); btn.classList.add('active'); if(!grid)return; if(btn.dataset.profileTab==='posts') grid.innerHTML=postsMarkup; else grid.innerHTML='<div class="empty-state wide profile-empty"><b>No tagged posts</b><span>Photos and videos this account is tagged in will appear here.</span></div>'; }));
  }

  function renderConnections(kind) {
    const requested=new URLSearchParams(location.search).get('user') || state.user.username;
    const isSelf=requested==='demo_user'||requested===state.user.username;
    const title=kind==='followers'?'Followers':'Following';
    let list;
    if(isSelf) list=kind==='followers'?selfFollowerList():selfFollowingList();
    else list=kind==='followers'?otherFollowersList(requested):otherFollowingList(requested);
    const selfLinkUser=isSelf?state.user.username:requested;
    const rows=list.map(p=>{
      const isMe=p.username==='demo_user';
      const user=p.username==='demo_user'?state.user.username:p.username;
      const name=p.username==='demo_user'?state.user.name:p.name;
      const av=p.username==='demo_user'?avatar('demo_user','large'):avatar(p.username,'large');
      let action='';
      if(isSelf&&kind==='followers') action=`<button class="secondary-btn compact-btn" data-remove-follower="${p.username}">Remove</button>`;
      else if(!isMe) action=`<button class="primary-small ${state.followingUsers[p.username]?'following':''}" data-follow="${p.username}">${state.followingUsers[p.username]?'Following':'Follow'}</button>`;
      return `<div class="person-row">${av}<a href="${isMe?'profile.html':`profile.html?user=${encodeURIComponent(p.username)}`}"><b>${esc(user)}</b><small>${esc(name)}</small></a>${action}</div>`;
    }).join('');
    shell(`<section class="connections-page"><div class="connections-head"><a href="profile.html${isSelf?'':`?user=${encodeURIComponent(requested)}`}" class="icon-btn">${icon('back')}</a><div><b>${esc(selfLinkUser)}</b><h1>${title} <span class="connection-count">${list.length}</span></h1></div></div><div class="connections-tabs"><a class="${kind==='followers'?'active':''}" href="followers.html?user=${encodeURIComponent(requested)}">Followers</a><a class="${kind==='following'?'active':''}" href="following.html?user=${encodeURIComponent(requested)}">Following</a></div><div class="people-list">${rows||'<div class="empty-state">No accounts here yet.</div>'}</div></section>`, {title,backHref:`profile.html${isSelf?'':`?user=${encodeURIComponent(requested)}`}`});
  }

  function renderStory() {
    const params=new URLSearchParams(location.search);
    const mine=params.get('mine')==='1';
    const app=$('#app');
    if(mine){
      const own=activeStories();
      if(!own.length){location.replace('home.html');return;}
      const requestedId=params.get('story');
      const idx=Math.max(0,own.findIndex(x=>x.id===requestedId));
      const story=own[idx>=0?idx:0];
      const prevOwn=own[idx-1];
      const next=own[idx+1];
      let body='';
      if(story.type==='image') body=`<div class="story-content story-media-content"><img src="${story.src}" alt="Your story"></div>`;
      else if(story.type==='video') body=`<div class="story-content story-media-content"><video src="${story.src}" autoplay playsinline controls></video></div>`;
      else body=`<div class="story-content ${story.gradient||'g1'}"><div><p class="own-story-text">${esc(story.text||'Your story')}</p></div></div>`;
      const nextHref=next?`story.html?mine=1&story=${encodeURIComponent(next.id)}`:`story.html?user=${encodeURIComponent(people[0].username)}`;
      const prevHref=prevOwn?`story.html?mine=1&story=${encodeURIComponent(prevOwn.id)}`:'home.html';
      app.innerHTML=`<main class="story-viewer"><a class="story-brand" href="home.html"><img src="images/brand/instant-view-wordmark.svg" alt="Instant View"></a><a href="home.html" class="story-close">${icon('close')}</a><article class="story-frame"><div class="story-progress"><span></span></div><header>${avatar('demo_user')}<b>${esc(state.user.username)}</b><small>${timeAgo(story.createdAt)}</small><span></span><button class="story-delete" data-delete-story="${story.id}">Delete</button></header>${body}<a class="story-prev" href="${prevHref}" aria-label="Previous moment">‹</a><a class="story-next" href="${nextHref}" aria-label="Next moment">›</a><div class="story-reply own-reply"><span>Your moment · available for 24 hours</span></div></article></main>`;
      return;
    }
    const requested=params.get('user') || people[0].username;
    const p=people.find(x=>x.username===requested)||people[0];
    const pIndex=people.indexOf(p);
    const prev=people[(pIndex-1+people.length)%people.length];
    const next=people[(pIndex+1)%people.length];
    const st=publicStories[p.username] || {src:p.avatar,time:'2h',location:'Today',text:'Sharing a moment from today ✨'};
    app.innerHTML=`<main class="story-viewer"><a class="story-brand" href="home.html"><img src="images/brand/instant-view-wordmark.svg" alt="Instant View"></a><a href="home.html" class="story-close">${icon('close')}</a><article class="story-frame"><div class="story-progress"><span></span></div><header>${avatar(p.username)}<span class="username-inline"><b>${p.username}</b>${verifiedMark(p.username)}</span><small>${st.time}</small><span></span>${icon('more')}</header><div class="story-content public-story-photo"><img src="${st.src}" alt="Moment by ${p.username}"><div class="story-photo-shade"></div><span class="story-location-chip">${esc(st.location)}</span><div class="story-caption-card"><b>${esc(p.name)}</b><p>${esc(st.text)}</p></div></div><a class="story-prev" href="story.html?user=${encodeURIComponent(prev.username)}" aria-label="Previous moment">‹</a><a class="story-next" href="story.html?user=${encodeURIComponent(next.username)}" aria-label="Next moment">›</a><form class="story-reply" data-story-reply="${p.username}"><input aria-label="Reply to ${p.username}" placeholder="Reply to ${p.username}…"><button type="button" class="story-like-btn" data-demo-action="Story liked" aria-label="Like story">${icon('heart')}</button><button type="submit" aria-label="Send reply">${icon('send')}</button></form></article></main>`;
  }

  function renderSaved() {
    const savedPosts = [...state.createdPosts, ...posts].filter(p=>state.saved[p.id]);
    const reelAssets = [
      {id:'reel1',src:'videos/sample-reel.mp4'},
      {id:'reel2',src:'videos/reel-ride.mp4'},
      {id:'reel3',src:'videos/reel-space.mp4'}
    ];
    const savedReels = reelAssets.filter(r=>state.saved[r.id]);
    const postGrid = savedPosts.length ? savedPosts.map(p=>`<a class="profile-tile" href="post.html?id=${p.id}">${firstMediaSrc(p)?`<img src="${esc(firstMediaSrc(p))}" alt="Saved post">${mediaItems(p).length>1?`<i class="multi-media-badge">${icon('carousel')}</i>`:''}`:`<div class="tile-gradient ${p.gradient}"></div>`}</a>`).join('') : (!savedReels.length?'<div class="empty-state wide profile-empty"><b>Nothing kept yet</b><span>Use the keep icon on an update or Clip to collect it here.</span></div>':'');
    const reels = savedReels.length ? `<div class="saved-subtitle"><h2>Clips</h2></div><div class="saved-reels-grid">${savedReels.map(r=>`<a href="reels.html#${r.id}" class="saved-reel-tile"><video src="${r.src}" muted playsinline preload="metadata"></video><i>${icon('reels')}</i></a>`).join('')}</div>` : '';
    shell(`<section class="profile-page saved-page"><div class="subpage-head"><a href="profile.html" class="icon-btn">${icon('back')}</a><div><small>${esc(state.user.username)}</small><h1>Keeps</h1></div></div><div class="saved-title"><h2>Your collection</h2><span>Only you can see what you keep</span></div><div class="profile-grid">${postGrid}</div>${reels}</section>`, {title:'Keeps',backHref:'profile.html'});
  }

  function renderCreate() {
    shell(`<section class="create-page"><div class="create-card"><header><a href="home.html" class="icon-btn">${icon('close')}</a><b>Publish an update</b><button id="sharePost" disabled>Publish</button></header><div class="create-body"><label id="uploadZone" class="upload-zone">${icon('create','upload-icon')}<h2>Build a new update</h2><p>Select up to 10 photos. You can create as many separate posts as you want.</p><span class="primary-btn">Select from computer</span><input id="postFile" type="file" accept="image/*" multiple hidden></label><div id="createPreview" class="create-preview hidden"><div class="create-media-panel"><div id="createStage" class="create-stage"></div><button class="carousel-arrow prev create-prev" id="createPrev" type="button" aria-label="Previous photo">‹</button><button class="carousel-arrow next create-next" id="createNext" type="button" aria-label="Next photo">›</button><div id="createCounter" class="carousel-count">1/1</div><div id="createThumbs" class="create-thumbs"></div><button id="addMorePhotos" class="create-add-more" type="button">${icon('create')} Add more photos</button></div><div class="create-details"><div class="user-row">${avatar('demo_user')}<b>${esc(state.user.username)}</b></div><textarea id="postCaption" maxlength="500" placeholder="Write a caption…"></textarea><input id="postLocation" maxlength="80" placeholder="Add location"><div class="create-meta"><span id="selectedCount">0 photos selected</span><small>Maximum 10 photos per post</small></div><p id="createError" class="create-error"></p></div></div></div></div></section>`, {title:'Publish',backHref:'home.html',mobileHeader:false,className:'create-main'});
    const file=$('#postFile'), zone=$('#uploadZone'), preview=$('#createPreview'), stage=$('#createStage'), thumbs=$('#createThumbs'), share=$('#sharePost'), addMore=$('#addMorePhotos'), count=$('#selectedCount'), counter=$('#createCounter'), err=$('#createError');
    let selected=[]; let current=0;
    const draw=()=>{
      share.disabled=!selected.length;
      zone.classList.toggle('hidden',!!selected.length);
      preview.classList.toggle('hidden',!selected.length);
      if(!selected.length){stage.innerHTML='';thumbs.innerHTML='';count.textContent='0 photos selected';return;}
      current=Math.min(current,selected.length-1);
      stage.innerHTML=`<img src="${selected[current]}" alt="Selected photo ${current+1}">`;
      counter.textContent=`${current+1}/${selected.length}`;
      count.textContent=`${selected.length} photo${selected.length===1?'':'s'} selected`;
      thumbs.innerHTML=selected.map((src,i)=>`<button type="button" class="create-thumb ${i===current?'active':''}" data-create-thumb="${i}"><img src="${src}" alt="Photo ${i+1}"><span data-remove-media="${i}" aria-label="Remove photo">×</span></button>`).join('');
      $('#createPrev').hidden=selected.length<2; $('#createNext').hidden=selected.length<2;
    };
    const addFiles=async files=>{
      err.textContent='';
      const incoming=[...files].filter(f=>f.type.startsWith('image/'));
      if(!incoming.length)return;
      const room=10-selected.length;
      if(room<=0){err.textContent='A post can contain up to 10 photos.';return;}
      const chosen=incoming.slice(0,room);
      try{
        addMore.disabled=true; share.disabled=true;
        for(const f of chosen) selected.push(await compressPostImage(f));
        if(incoming.length>room) err.textContent='Only the first 10 photos were added.';
        current=Math.max(0,selected.length-chosen.length);
        draw();
      }catch(ex){err.textContent='One of the selected images could not be processed.';}
      finally{addMore.disabled=false;file.value='';}
    };
    zone.addEventListener('click',e=>{if(e.target.tagName!=='INPUT'){e.preventDefault();file.click();}});
    file.addEventListener('change',()=>addFiles(file.files));
    addMore.onclick=()=>file.click();
    $('#createPrev').onclick=()=>{current=(current-1+selected.length)%selected.length;draw();};
    $('#createNext').onclick=()=>{current=(current+1)%selected.length;draw();};
    thumbs.addEventListener('click',e=>{
      const remove=e.target.closest('[data-remove-media]');
      if(remove){e.preventDefault();e.stopPropagation();const idx=Number(remove.dataset.removeMedia);selected.splice(idx,1);current=Math.max(0,Math.min(current,selected.length-1));draw();return;}
      const thumb=e.target.closest('[data-create-thumb]'); if(thumb){current=Number(thumb.dataset.createThumb);draw();}
    });
    share.onclick=()=>{
      if(!selected.length)return;
      const newPost={id:'u'+Date.now(),user:'demo_user',location:$('#postLocation').value.trim()||'Islamabad, Pakistan',media:'photo',src:selected[0],mediaItems:[...selected],likes:0,comments:0,caption:$('#postCaption').value.trim()||'New post ✨',time:'Now',createdAt:Date.now()};
      state.createdPosts.unshift(newPost); state.user.posts=(Number(state.user.posts)||0)+1;
      try{saveState();showToast('Update published');setTimeout(()=>location.href='home.html',180);}catch(ex){state.createdPosts.shift();state.user.posts=Math.max(0,(Number(state.user.posts)||1)-1);err.textContent='Browser storage is full. Try fewer or smaller photos.';}
    };
    draw();
  }

  function renderPost() {
    const id=new URLSearchParams(location.search).get('id')||'p1'; const post=[...state.createdPosts,...posts].find(p=>p.id===id)||posts[0];
    const localComments=state.commentsByPost[post.id]||[];
    const sampleComments=[{user:'hamza.malik',text:'This looks great 🔥',time:'1h'},{user:'zoya.khan',text:'Love this one ✨',time:'48m'}];
    const commentRows=[{user:post.user,text:post.caption,time:post.time},...sampleComments,...localComments].map(c=>`<div class="comment-item">${avatar(c.user)}<p><b>${displayUsername(c.user)}</b> ${esc(c.text)}<small>${esc(c.time||'Now')}</small></p></div>`).join('');
    shell(`<section class="single-post-page"><a href="javascript:history.back()" class="back-row">${icon('back')} Back</a><div class="single-post">${postMedia(post,true)}<div class="post-detail"><header class="post-head"><div class="user-row">${avatar(post.user)}<span><span class="username-inline"><b>${displayUsername(post.user)}</b>${verifiedMark(post.user)}</span><small>${esc(post.location || '')}</small></span></div><button class="icon-btn" data-demo-action="Post options" aria-label="Post options">${icon('more')}</button></header><div class="comments-list">${commentRows}</div><div class="post-actions"><div><button class="icon-btn like-btn ${state.liked[post.id]?'liked':''}" data-id="${post.id}" aria-label="Like">${icon('heart','',!!state.liked[post.id])}</button><button class="icon-btn" data-focus-comment aria-label="Comment">${icon('comment')}</button><a class="icon-btn" href="messages.html?share=${post.id}" aria-label="Share">${icon('send')}</a></div><button class="icon-btn save-btn ${state.saved[post.id]?'saved':''}" data-id="${post.id}" aria-label="Save">${icon('bookmark')}</button></div><div class="post-copy"><b class="like-count" data-like-count="${post.id}">${likeTotal(post.id)} likes</b><small>${post.time}</small></div><form class="comment-form" data-id="${post.id}"><input aria-label="Add a comment" placeholder="Add a comment…"><button>Post</button></form></div></div></section>`, {title:'Update',backHref:'home.html'});
  }

  function settingsMenu(active = 'account') {
    const item = (key, label, href, iconName) => `<a class="settings-menu-item ${active === key ? 'active' : ''}" href="${href}">${icon(iconName)}<span>${label}</span></a>`;
    return `<aside class="settings-menu"><h2>Controls & preferences</h2>${item('edit','Edit space','edit-profile.html','edit')}${item('account','Account & identity','settings.html?section=account','user')}${item('privacy','Privacy & visibility','settings.html?section=privacy','shield')}${item('notifications','Alerts','settings.html?section=notifications','bell')}</aside>`;
  }

  function settingsMobileTabs(active = 'account') {
    return `<nav class="settings-mobile-tabs" aria-label="Settings sections"><a class="${active==='account'?'active':''}" href="settings.html?section=account">${icon('user')}<span>Account</span></a><a class="${active==='privacy'?'active':''}" href="settings.html?section=privacy">${icon('shield')}<span>Privacy</span></a><a class="${active==='notifications'?'active':''}" href="settings.html?section=notifications">${icon('bell')}<span>Alerts</span></a></nav>`;
  }

  function renderEditProfile() {
    shell(`<section class="settings-layout">${settingsMenu('edit')}<section class="settings-content"><h1>Edit profile</h1><form id="profileForm" class="profile-form"><div class="avatar-edit">${avatar('demo_user','xl')}<div><b>${esc(state.user.username)}</b><label for="avatarFile">Change profile photo</label><input id="avatarFile" type="file" accept="image/*" hidden></div></div><label>Name<input id="profileName" value="${esc(state.user.name)}" maxlength="30"></label><label>Username<input id="profileUsername" value="${esc(state.user.username)}" maxlength="30"></label><label>Website<input id="profileWebsite" value="${esc(state.user.website)}"></label><label>Bio<textarea id="profileBio" maxlength="150">${esc(state.user.bio)}</textarea><small>0 / 150</small></label><button class="primary-btn" type="submit">Submit</button></form></section></section>`, {title:'Edit profile',backHref:'profile.html'});
    const avatarFile=$('#avatarFile'); avatarFile.addEventListener('change',()=>{const f=avatarFile.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{state.user.avatar=r.result;saveState();renderEditProfile();};r.readAsDataURL(f);});
    $('#profileForm').addEventListener('submit',e=>{e.preventDefault(); const oldUsername=state.user.username; state.user.name=$('#profileName').value.trim()||state.user.name; state.user.username=$('#profileUsername').value.trim()||state.user.username; state.user.website=$('#profileWebsite').value.trim(); state.user.bio=$('#profileBio').value.trim(); const account=state.accounts?.find(a=>a.username===oldUsername); if(account){account.username=state.user.username; account.name=state.user.name;} if(state.session){state.session.username=state.user.username;} saveState(); showToast('Profile updated'); setTimeout(()=>location.href='profile.html',500);});
  }

  function renderSettings() {
    const requested = new URLSearchParams(location.search).get('section') || 'account';
    const section = ['account','privacy','notifications'].includes(requested) ? requested : 'account';
    const currentAccount = (state.accounts || []).find(a => a.username === state.user.username) || state.accounts?.[0] || {};
    const row = (iconName, title, subtitle, action = title) => `<button class="settings-link-row" type="button" data-demo-action="${esc(action)}"><span class="setting-icon">${icon(iconName)}</span><span class="settings-row-copy"><b>${esc(title)}</b><small>${esc(subtitle)}</small></span>${icon('chevronright','row-chevron')}</button>`;
    const toggle = (id, key, title, subtitle, iconName, checked = !!state.settings[key]) => `<div class="settings-card"><div><span class="setting-icon">${icon(iconName)}</span><p><b>${esc(title)}</b><small>${esc(subtitle)}</small></p></div><label class="switch" aria-label="${esc(title)}"><input id="${id}" data-setting="${key}" type="checkbox" ${checked?'checked':''}><span></span></label></div>`;
    const notificationIcons = { postNotifications:'heart', followerNotifications:'user', messageNotifications:'messages', callNotifications:'activity', reelNotifications:'reels' };
    const radioGroup = (key, title, subtitle, options) => `<div class="notification-group"><div class="notification-group-head"><span class="setting-icon">${icon(notificationIcons[key] || 'bell')}</span><span><b>${esc(title)}</b><small>${esc(subtitle)}</small></span></div>${options.map(([value,label])=>`<label class="settings-radio"><span>${esc(label)}</span><input type="radio" name="${key}" data-setting="${key}" value="${esc(value)}" ${state.settings[key]===value?'checked':''}><i></i></label>`).join('')}</div>`;

    let title = 'Account & identity';
    let content = '';

    if (section === 'account') {
      content = `${settingsMobileTabs(section)}
        <div class="settings-page-heading"><h1>Account & identity</h1><p>Manage your account information, security and website preferences.</p></div>
        <div class="accounts-center-card"><div class="accounts-center-mark">∞</div><div><b>Accounts Center</b><p>Manage connected experiences, password and security, and personal details.</p><button type="button" data-demo-action="Accounts Center opened">See more in Accounts Center</button></div></div>
        <h2 class="settings-section-title">Your account</h2>
        <div class="settings-list">${row('user','Personal details',currentAccount.email || 'Email, contact details and account information','Personal details opened')}${row('key','Password and security','Change password and review login security','Password and security opened')}${row('shield','Account status','See whether your account follows platform guidelines','Account status opened')}${row('info','Your information and permissions','Download or review the information stored in this demo','Your information opened')}</div>
        <h2 class="settings-section-title">Website preferences</h2>
        ${toggle('darkToggle','dark','Dark mode','Use a dark appearance across the entire clone.','moon',!!state.settings.dark)}
        <div class="settings-actions"><button id="logoutButton" class="danger-btn">Log out</button><button id="resetButton" class="secondary-btn">Reset demo data</button></div>`;
    }

    if (section === 'privacy') {
      title = 'Account privacy';
      content = `${settingsMobileTabs(section)}
        <div class="settings-page-heading"><h1>Account privacy</h1><p>Choose who can see your content and how people can interact with you.</p></div>
        <h2 class="settings-section-title">Account privacy</h2>
        ${toggle('privateToggle','privateAccount','Private account','When your account is private, only people you approve can see your photos and videos.','lock',!!state.settings.privateAccount)}
        ${toggle('activityToggle','activityStatus','Show activity status','Allow accounts you follow and people you message to see when you were last active.','activity',state.settings.activityStatus !== false)}
        <h2 class="settings-section-title">Interactions</h2>
        <div class="settings-select-row"><span class="settings-select-info"><span class="setting-icon">${icon('tag')}</span><span><b>Tags and mentions</b><small>Choose who can @mention you.</small></span></span><select data-setting="allowMentions" aria-label="Who can mention you"><option value="everyone" ${state.settings.allowMentions==='everyone'?'selected':''}>Everyone</option><option value="following" ${state.settings.allowMentions==='following'?'selected':''}>People you follow</option><option value="none" ${state.settings.allowMentions==='none'?'selected':''}>No one</option></select></div>
        <div class="settings-select-row"><span class="settings-select-info"><span class="setting-icon">${icon('messages')}</span><span><b>Moment replies</b><small>Control who can reply to your moments.</small></span></span><select data-setting="storyReplies" aria-label="Who can reply to stories"><option value="everyone" ${state.settings.storyReplies==='everyone'?'selected':''}>Everyone</option><option value="followers" ${state.settings.storyReplies==='followers'?'selected':''}>Followers you follow back</option><option value="none" ${state.settings.storyReplies==='none'?'selected':''}>Off</option></select></div>
        <div class="settings-list settings-list-spaced">${row('message','Chats and moment replies','Control chat invites and moment replies','Message privacy opened')}${row('comment','Comments','Choose who can comment on your posts','Comment controls opened')}${row('tag','Tags and mentions','Review tag and mention controls','Tag controls opened')}${row('blocked','Blocked accounts','Manage accounts you have blocked','Blocked accounts opened')}</div>`;
    }

    if (section === 'notifications') {
      title = 'Alerts';
      content = `${settingsMobileTabs(section)}
        <div class="settings-page-heading"><span class="eyebrow">ACTIVITY</span><h1>Alerts</h1><p>Choose what you want to be notified about.</p></div>
        ${toggle('pauseNotificationsToggle','pauseNotifications','Pause all','Temporarily pause push notifications.','bell',!!state.settings.pauseNotifications)}
        <h2 class="settings-section-title">Push notifications</h2>
        ${radioGroup('postNotifications','Updates, moments and comments','Reactions, comments, mentions and moment activity.',[['off','Off'],['following','From people I follow'],['everyone','From everyone']])}
        ${radioGroup('followerNotifications','Following and followers','New followers, follow requests and account suggestions.',[['off','Off'],['following','From people I follow'],['everyone','From everyone']])}
        ${radioGroup('messageNotifications','Chats','New chats and chat invites.',[['off','Off'],['primary','Primary messages only'],['all','Primary and general']])}
        ${radioGroup('callNotifications','Calls','Audio and video call notifications.',[['off','Off'],['following','From people I follow'],['everyone','From everyone']])}
        ${radioGroup('reelNotifications','Live and clips','Live video, clip activity and recommendations.',[['off','Off'],['following','From people I follow'],['everyone','From everyone']])}
        <h2 class="settings-section-title">Email notifications</h2>
        ${toggle('emailFeedback','emailFeedback','Feedback emails','Get emails asking for feedback about Instant View features.','mail',!!state.settings.emailFeedback)}
        ${toggle('emailReminder','emailReminder','Reminder emails','Get notifications you may have missed.','bell',state.settings.emailReminder !== false)}
        ${toggle('emailProduct','emailProduct','Product emails','Get tips and information about Instant View tools.','mail',!!state.settings.emailProduct)}
        ${toggle('emailNews','emailNews','News emails','Get news about new Instant View features.','mail',!!state.settings.emailNews)}`;
    }

    shell(`<section class="settings-layout">${settingsMenu(section)}<section class="settings-content settings-section-${section}">${content}</section></section>`, {title,backHref:'profile.html'});

    $$('[data-setting]').forEach(control => control.addEventListener('change', e => {
      const key = e.target.dataset.setting;
      const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      state.settings[key] = value;
      if (key === 'dark') {
        try { localStorage.setItem('nivoraDark', value ? '1' : '0'); } catch {}
        document.documentElement.classList.toggle('dark', !!value);
      }
      saveState();
      if (key === 'privateAccount') showToast(value ? 'Private account enabled' : 'Private account disabled');
      else if (key === 'pauseNotifications') showToast(value ? 'Notifications paused' : 'Notifications resumed');
      else showToast('Setting updated');
    }));

    const logoutButton = $('#logoutButton');
    if (logoutButton) logoutButton.onclick = () => { state.session = null; saveState(); location.href = 'index.html'; };
    const resetButton = $('#resetButton');
    if (resetButton) resetButton.onclick = () => { if (confirm('Reset all local demo data?')) { try { localStorage.removeItem(storeKey); localStorage.removeItem('nivoraDark'); } catch {} window.name=''; location.reload(); } };
  }

  function setAuthError(message = '') {
    const box = $('#authError');
    if (!box) return;
    box.textContent = message;
    box.classList.toggle('show', !!message);
  }

  function normalizeLogin(value = '') {
    return String(value).trim().toLowerCase();
  }

  function findAccount(login) {
    const key = normalizeLogin(login);
    return (state.accounts || []).find(a => normalizeLogin(a.username) === key || normalizeLogin(a.email) === key);
  }

  function setPasswordVisibility(button, input) {
    if (!button || !input) return;
    button.addEventListener('click', () => {
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      button.textContent = showing ? 'Show' : 'Hide';
      button.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
    });
  }

  function renderAuth(mode) {
    const signup = mode === 'signup', forgot = mode === 'forgot';
    const app = $('#app');
    app.innerHTML = `<main class="auth-page">
      <section class="auth-visual" aria-hidden="true">
        <div class="phone-mock">
          <div class="phone-bar"></div>
          <div class="mock-story-row"><i></i><i></i><i></i><i></i></div>
          <div class="mock-post"><img src="images/posts/post-coffee.jpg" alt="Instant View stream preview"></div>
          
        </div>
      </section>
      <section class="auth-column">
        <div class="auth-card">
          <img class="auth-logo" src="images/brand/instant-view-wordmark.svg" alt="Instant View"><p class="demo-ribbon">Portfolio demo by Sabahat Atta &middot; not a real social network</p>
          ${signup ? `
            <h2>Create a local demo account</h2>
            <button class="alt-btn" type="button" id="altDemo">Or use the ready-made demo account</button>
            <div id="authError" class="auth-error" role="alert"></div>
            <form id="authForm" novalidate>
              <input id="signupName" required autocomplete="name" placeholder="Display name" aria-label="Display name">
              <input id="signupUsername" required autocomplete="username" placeholder="Demo username" aria-label="Demo username">
              <input id="signupEmail" required type="email" autocomplete="email" placeholder="Any email (stays in this browser)" aria-label="Email">
              <div class="password-wrap"><input id="signupPassword" required minlength="6" type="password" autocomplete="new-password" placeholder="Password" aria-label="Password"><button type="button" id="signupPasswordToggle" class="password-toggle" aria-label="Show password">Show</button></div>
              <p class="terms">This standalone demo stores demo account data only in this browser. Do not use a real password.</p>
              <button class="primary-btn full" type="submit">Create demo account</button>
            </form>` : forgot ? `
            ${icon('lock','forgot-lock')}
            <h2>Forgot your demo password?</h2>
            <p class="forgot-copy">Enter your email or username to verify that a local demo account exists.</p>
            <div id="authError" class="auth-error" role="alert"></div>
            <form id="authForm" novalidate>
              <input id="recoveryLogin" required autocomplete="username" placeholder="Email or Username" aria-label="Email or username">
              <button class="primary-btn full" type="submit">Check account</button>
            </form>
            <a class="strong-link" href="signup.html">Create a local demo account</a>
            <a class="back-login" href="index.html">Back to login</a>` : `
            <div id="authError" class="auth-error" role="alert"></div>
            <form id="authForm" novalidate>
              <input id="loginUser" required type="text" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="Demo username" aria-label="Demo username" value="areeb.khan">
              <div class="password-wrap"><input id="loginPassword" required type="password" autocomplete="current-password" placeholder="Password" aria-label="Password" value="demo123"><button type="button" id="loginPasswordToggle" class="password-toggle" aria-label="Show password">Show</button></div>
              <button class="primary-btn full" type="submit">Enter the demo</button>
            </form>
            <button class="alt-link" id="altDemo" type="button">Use the demo account</button>
            <a class="forgot-link" href="forgot-password.html">Reset a demo password</a>
            <div class="demo-login-box"><span>Demo account</span><b>areeb.khan</b><small>Password: demo123</small></div>`}
        </div>
        ${forgot ? '' : `<p class="switch-line">${signup ? 'Have a demo account?' : 'Want your own test profile?'} <a href="${signup ? 'index.html' : 'signup.html'}">${signup ? 'Sign in' : 'Create a local demo account'}</a></p>`}
        <p class="terms" style="text-align:center">Portfolio demo by Sabahat Atta. Not a real social network: do not use a real password.</p>
      </section>
    </main><footer class="auth-footer"><div><a href="https://sabahatatta200.github.io/Portfolio/">Portfolio</a><a href="https://github.com/sabahatatta200/InstantView">Source code</a></div><div><span>© 2026 Instant View, a portfolio demo by Sabahat Atta</span></div></footer><div id="toast" class="toast"></div>`;

    setPasswordVisibility($('#loginPasswordToggle'), $('#loginPassword'));
    setPasswordVisibility($('#signupPasswordToggle'), $('#signupPassword'));
    const altBtn = $('#altDemo');
    if (altBtn) altBtn.addEventListener('click', () => showToast('Demo access is available with the credentials below'));

    $('#authForm').addEventListener('submit', e => {
      e.preventDefault();
      setAuthError('');

      if (forgot) {
        const login = $('#recoveryLogin').value.trim();
        if (!login) return setAuthError('Enter your email or username.');
        const account = findAccount(login);
        if (!account) return setAuthError('No demo account was found with that email or username.');
        showToast(`Account found for @${account.username}. Use your saved demo password to log in.`);
        return;
      }

      if (signup) {
        const email = $('#signupEmail').value.trim();
        const name = $('#signupName').value.trim();
        const username = $('#signupUsername').value.trim().replace(/^@/, '');
        const password = $('#signupPassword').value;
        if (!email || !name || !username || !password) return setAuthError('Please fill in all fields.');
        if (!/^\S+@\S+\.\S+$/.test(email)) return setAuthError('Enter a valid email address.');
        if (!/^[a-zA-Z0-9._]{3,30}$/.test(username)) return setAuthError('Username must be 3–30 characters using letters, numbers, periods, or underscores.');
        if (password.length < 6) return setAuthError('Password must be at least 6 characters.');
        if (findAccount(username) || findAccount(email)) return setAuthError('An account with that username or email already exists.');
        state.accounts = state.accounts || [];
        state.accounts.push({ username, email, password, name });
        state.user.username = username;
        state.user.name = name;
        state.session = { username, loggedIn: true, at: Date.now() };
        saveState();
        location.href = 'home.html';
        return;
      }

      const login = $('#loginUser').value.trim();
      const password = $('#loginPassword').value;
      if (!login || !password) return setAuthError('Enter your username/email and password.');
      const account = findAccount(login);
      if (!account || account.password !== password) {
        $('#loginPassword').focus();
        $('#loginPassword').select();
        return setAuthError('Sorry, your password was incorrect or this account does not exist. Please check your login details.');
      }
      state.session = { username: account.username, loggedIn: true, at: Date.now() };
      state.user.username = account.username;
      state.user.name = account.name || state.user.name;
      saveState();
      location.href = 'home.html';
    });
  }

  function initGlobalEvents() {
    document.addEventListener('click', e => {
      const sound=e.target.closest('.reel-sound'); if(sound){const video=sound.closest('.reel-card')?.querySelector('.reel-video');if(video){video.muted=!video.muted;sound.innerHTML=icon(video.muted?'volumeoff':'volume');sound.setAttribute('aria-label',video.muted?'Unmute audio':'Mute audio');}return;}
      const reelVideo=e.target.closest('.reel-video'); if(reelVideo){if(reelVideo.paused)reelVideo.play().catch(()=>{});else reelVideo.pause();return;}
      const storyLike=e.target.closest('.story-like-btn'); if(storyLike){storyLike.classList.toggle('liked');storyLike.innerHTML=icon('heart','',storyLike.classList.contains('liked'));showToast(storyLike.classList.contains('liked')?'Story liked':'Like removed');return;}
      const focusComment=e.target.closest('[data-focus-comment]'); if(focusComment){const input=focusComment.closest('.post-detail,.post-card')?.querySelector('.comment-form input');if(input){input.focus();}return;}
      const demoAction=e.target.closest('[data-demo-action]'); if(demoAction){showToast(demoAction.dataset.demoAction||'Done');return;}
      const carouselNav=e.target.closest('[data-carousel-prev],[data-carousel-next],[data-carousel-dot]');
      if(carouselNav){e.preventDefault();e.stopPropagation();const carousel=carouselNav.closest('[data-carousel]');if(carousel){const current=Number(carousel.dataset.index)||0;const dot=carouselNav.dataset.carouselDot;updateCarousel(carousel,dot!==undefined?Number(dot):current+(carouselNav.hasAttribute('data-carousel-next')?1:-1));}return;}
      const like=e.target.closest('.like-btn'); if(like){const id=like.dataset.id; state.liked[id]=!state.liked[id]; saveState(); syncLikeUI(id); return;}
      const save=e.target.closest('.save-btn'); if(save){const id=save.dataset.id; state.saved[id]=!state.saved[id];saveState();save.classList.toggle('saved',state.saved[id]);showToast(state.saved[id]?'Kept':'Removed from keeps');return;}
      const follow=e.target.closest('[data-follow]'); if(follow){const u=follow.dataset.follow;state.followingUsers[u]=!state.followingUsers[u];saveState();if(page==='following'){const requested=new URLSearchParams(location.search).get('user')||state.user.username;if(requested==='demo_user'||requested===state.user.username){renderConnections('following');showToast(state.followingUsers[u]?`Following ${u}`:`Unfollowed ${u}`);return;}}$$(`[data-follow="${CSS.escape(u)}"]`).forEach(btn=>{btn.textContent=state.followingUsers[u]?'Following':'Follow';btn.classList.toggle('following',state.followingUsers[u]);});const profileCount=$(`[data-profile-followers="${CSS.escape(u)}"]`);if(profileCount)profileCount.textContent=profileCounts(u,false).followers;showToast(state.followingUsers[u]?`Following ${u}`:`Unfollowed ${u}`);return;}
      const removeFollower=e.target.closest('[data-remove-follower]'); if(removeFollower){const u=removeFollower.dataset.removeFollower;delete state.followersUsers[u];saveState();showToast(`Removed ${u} from connections`);renderConnections('followers');return;}
      const deleteStory=e.target.closest('[data-delete-story]'); if(deleteStory){const id=deleteStory.dataset.deleteStory;state.stories=state.stories.filter(x=>x.id!==id);saveState();showToast('Moment deleted');setTimeout(()=>location.href=activeStories().length?'story.html?mine=1':'home.html',180);return;}
      const logout=e.target.closest('[data-logout]'); if(logout){e.preventDefault();state.session=null;saveState();location.href='index.html';}
    });
    document.addEventListener('submit',e=>{const f=e.target.closest('[data-story-reply]');if(f){e.preventDefault();const input=$('input',f);const text=input?.value.trim();if(!text)return;const user=f.dataset.storyReply;state.messages[user]=state.messages[user]||[];state.messages[user].push({from:'me',text:`Replied to your moment: ${text}`,time:'Now'});saveState();input.value='';showToast('Reply sent');return;}});
    document.addEventListener('submit',e=>{const f=e.target.closest('.comment-form');if(f&&!f.id){e.preventDefault();const input=$('input',f);const text=input?.value.trim();if(text){const id=f.dataset.id;state.commentsByPost[id]=state.commentsByPost[id]||[];state.commentsByPost[id].push({user:'demo_user',text,time:'Now'});saveState();showToast('Comment added');input.value='';if(page==='post'){renderPost();}else{const post=getPostById(id);const link=f.closest('.post-card')?.querySelector('.post-copy>a.muted');if(link&&post)link.textContent=`View all ${commentTotal(post)} comments`;}}}});
    document.addEventListener('dblclick',e=>{const card=e.target.closest('.post-card');if(card&&e.target.closest('.post-media')){const id=card.dataset.post;if(!state.liked[id]){state.liked[id]=true;saveState();syncLikeUI(id);}const media=e.target.closest('.media-link,.post-carousel')||e.target.parentElement;if(media){const pop=document.createElement('span');pop.className='double-like-pop';pop.innerHTML=icon('heart','',true);media.appendChild(pop);setTimeout(()=>pop.remove(),650);}e.preventDefault();}});
  }

  const authPages = new Set(['login', 'signup', 'forgot']);
  if (!authPages.has(page) && (!state.session || state.session.loggedIn !== true)) {
    location.replace('index.html');
    return;
  }
  if (page === 'login' && state.session?.loggedIn === true) {
    location.replace('home.html');
    return;
  }

  if(state.settings.dark || (()=>{try{return localStorage.getItem('nivoraDark')==='1';}catch{return false;}})()) document.documentElement.classList.add('dark');
  initGlobalEvents();

  const renderers = {
    login:()=>renderAuth('login'), signup:()=>renderAuth('signup'), forgot:()=>renderAuth('forgot'), home:renderHome, explore:renderExplore,
    reels:renderReels, search:renderSearch, notifications:renderNotifications, messages:renderMessages, profile:renderProfile, followers:()=>renderConnections('followers'), following:()=>renderConnections('following'), story:renderStory,
    saved:renderSaved, create:renderCreate, post:renderPost, 'edit-profile':renderEditProfile, settings:renderSettings
  };
  (renderers[page] || renderHome)();
})();
