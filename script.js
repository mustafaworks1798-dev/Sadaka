let currentLang = 'ar';
let deferredPrompt = null;
let prayerTimesData = null;
let nextPrayerObj = null;

const supportedLangs = ['ar', 'en', 'fr', 'es', 'de', 'ru', 'tr', 'id'];

const translations = {
    ar: {
        prayerTitle: "مواقيت الصلاة",
        qiblaTitle: "اتجاه القبلة",
        hadithTitle: "حديث اليوم النبوي",
        adhkarHeaderTitle: "الأذكار والأدعية",
        settingsTitle: "الإعدادات والتنبيهات",
        notifText: "تفعيل إشعارات الصلاة والأذكار",
        nextPrayer: "الصلاة القادمة:",
        installText: "تثبيت تطبيق Sadaka على هاتفك لسهولة الوصول",
        installBtn: "تثبيت",
        shareText: "تطبيق Sadaka الصدقة الجارية - مواقيت الصلاة، الأذكار، والقبلة: ",
        homeNav: "الرئيسية",
        adhkarNav: "الأذكار",
        narratorLabel: "الراوي",
        sourceLabel: "المصدر",
        home: "المنزل",
        general: "أذكار عامة",
        counterLabel: "التكرار",
        counterAction: "عدّ هذا الذكر",
        resetLabel: "إعادة",
        tabs: { morning: "الصباح", evening: "المساء", sleep: "النوم", wakeup: "الاستيقاظ", travel: "السفر", mosque: "المسجد", ablution: "الوضوء", home: "المنزل", food: "الطعام", general: "أذكار عامة" },
        prayers: { Fajr: "الفجر", Dhuhr: "الظهر", Asr: "العصر", Maghrib: "المغرب", Isha: "العشاء" }
    },
    en: {
        prayerTitle: "Prayer Times",
        qiblaTitle: "Qibla Direction",
        hadithTitle: "Daily Hadith",
        adhkarHeaderTitle: "Adhkar & Supplications",
        settingsTitle: "Settings & Notifications",
        notifText: "Enable Prayer & Adhkar Notifications",
        nextPrayer: "Next prayer:",
        installText: "Install Sadaka app on your phone",
        installBtn: "Install",
        shareText: "Sadaka App - Prayer times, Adhkar and Qibla: ",
        homeNav: "Home",
        adhkarNav: "Adhkar",
        narratorLabel: "Narrator",
        sourceLabel: "Source",
        home: "Home",
        general: "General",
        counterLabel: "Count",
        counterAction: "Count this dhikr",
        resetLabel: "Reset",
        tabs: { morning: "Morning", evening: "Evening", sleep: "Sleep", wakeup: "Waking", travel: "Travel", mosque: "Mosque", ablution: "Ablution", home: "Home", food: "Food", general: "General" },
        prayers: { Fajr: "Fajr", Dhuhr: "Dhuhr", Asr: "Asr", Maghrib: "Maghrib", Isha: "Isha" }
    },
    fr: {
        prayerTitle: "Horaires des prières", qiblaTitle: "Direction de la Qibla", hadithTitle: "Hadith du jour", adhkarHeaderTitle: "Invocations", settingsTitle: "Paramètres", notifText: "Activer les notifications", nextPrayer: "Prochaine prière:", installText: "Installer l'application Sadaka", installBtn: "Installer", shareText: "Application Sadaka: ", homeNav: "Accueil", adhkarNav: "Invocations", narratorLabel: "Rapporteur", sourceLabel: "Source", home: "Maison", general: "Général", counterLabel: "Répétition", counterAction: "Compter cette invocation", resetLabel: "Réinitialiser",
        tabs: { morning: "Matin", evening: "Soir", sleep: "Sommeil", wakeup: "Réveil", travel: "Voyage", mosque: "Mosquée", ablution: "Ablutions", home: "Maison", food: "Nourriture", general: "Général" },
        prayers: { Fajr: "Fajr", Dhuhr: "Dhuhr", Asr: "Asr", Maghrib: "Maghrib", Isha: "Isha" }
    },
    es: {
        prayerTitle: "Horarios de oración", qiblaTitle: "Dirección de la Qibla", hadithTitle: "Hadiz del día", adhkarHeaderTitle: "Adhkar", settingsTitle: "Ajustes", notifText: "Activar notificaciones", nextPrayer: "Próxima oración:", installText: "Instalar la aplicación Sadaka", installBtn: "Instalar", shareText: "App Sadaka: ", homeNav: "Inicio", adhkarNav: "Adhkar", narratorLabel: "Narrador", sourceLabel: "Fuente", home: "Hogar", general: "General", counterLabel: "Repeticiones", counterAction: "Contar este dhikr", resetLabel: "Reiniciar",
        tabs: { morning: "Mañana", evening: "Tarde", sleep: "Dormir", wakeup: "Despertar", travel: "Viaje", mosque: "Mezquita", ablution: "Ablución", home: "Hogar", food: "Comida", general: "General" },
        prayers: { Fajr: "Fajr", Dhuhr: "Dhuhr", Asr: "Asr", Maghrib: "Maghrib", Isha: "Isha" }
    },
    de: {
        prayerTitle: "Gebetszeiten", qiblaTitle: "Qibla-Richtung", hadithTitle: "Hadith des Tages", adhkarHeaderTitle: "Adhkar", settingsTitle: "Einstellungen", notifText: "Benachrichtigungen aktivieren", nextPrayer: "Nächstes Gebet:", installText: "Sadaka App installieren", installBtn: "Installieren", shareText: "Sadaka App: ", homeNav: "Startseite", adhkarNav: "Adhkar", narratorLabel: "Überlieferer", sourceLabel: "Quelle", home: "Zuhause", general: "Allgemein", counterLabel: "Wiederholungen", counterAction: "Dieses Dhikr zählen", resetLabel: "Zurücksetzen",
        tabs: { morning: "Morgen", evening: "Abend", sleep: "Schlaf", wakeup: "Aufwachen", travel: "Reise", mosque: "Moschee", ablution: "Gebetswaschung", home: "Zuhause", food: "Essen", general: "Allgemein" },
        prayers: { Fajr: "Fajr", Dhuhr: "Dhuhr", Asr: "Asr", Maghrib: "Maghrib", Isha: "Isha" }
    },
    ru: {
        prayerTitle: "Время намаза", qiblaTitle: "Направление Киблы", hadithTitle: "Хадис дня", adhkarHeaderTitle: "Азкары", settingsTitle: "Настройки", notifText: "Включить уведомления", nextPrayer: "Следующая молитва:", installText: "Установить приложение Sadaka", installBtn: "Установить", shareText: "Приложение Sadaka: ", homeNav: "Главная", adhkarNav: "Азкары", narratorLabel: "Передатчик", sourceLabel: "Источник", home: "Дом", general: "Общие", counterLabel: "Повторения", counterAction: "Считать этот зикр", resetLabel: "Сбросить",
        tabs: { morning: "Утро", evening: "Вечер", sleep: "Сон", wakeup: "Пробуждение", travel: "Путешествие", mosque: "Мечеть", ablution: "Омовение", home: "Дом", food: "Еда", general: "Общие" },
        prayers: { Fajr: "Фаджр", Dhuhr: "Зухр", Asr: "Аср", Maghrib: "Магриб", Isha: "Иша" }
    },
    tr: {
        prayerTitle: "Namaz Vakitleri", qiblaTitle: "Kıble Yönü", hadithTitle: "Günün Hadisi", adhkarHeaderTitle: "Zikirler", settingsTitle: "Ayarlar", notifText: "Bildirimleri Etkinleştir", nextPrayer: "Sonraki vakit:", installText: "Sadaka uygulamasını yükle", installBtn: "Yükle", shareText: "Sadaka Uygulaması: ", homeNav: "Ana Sayfa", adhkarNav: "Zikirler", narratorLabel: "Ravi", sourceLabel: "Kaynak", home: "Ev", general: "Genel", counterLabel: "Tekrar", counterAction: "Bu zikri say", resetLabel: "Sıfırla",
        tabs: { morning: "Sabah", evening: "Akşam", sleep: "Uyku", wakeup: "Uyanma", travel: "Yolculuk", mosque: "Cami", ablution: "Abdest", home: "Ev", food: "Yemek", general: "Genel" },
        prayers: { Fajr: "İmsak", Dhuhr: "Öğle", Asr: "İkindi", Maghrib: "Akşam", Isha: "Yatsı" }
    },
    id: {
        prayerTitle: "Jadwal Sholat", qiblaTitle: "Arah Kiblat", hadithTitle: "Hadits Harian", adhkarHeaderTitle: "Dzikir & Doa", settingsTitle: "Pengaturan", notifText: "Aktifkan Notifikasi", nextPrayer: "Sholat berikutnya:", installText: "Instal aplikasi Sadaka", installBtn: "Instal", shareText: "Aplikasi Sadaka: ", homeNav: "Beranda", adhkarNav: "Dzikir", narratorLabel: "Perawi", sourceLabel: "Sumber", home: "Rumah", general: "Umum", counterLabel: "Pengulangan", counterAction: "Hitung dzikir ini", resetLabel: "Atur ulang",
        tabs: { morning: "Pagi", evening: "Petang", sleep: "Tidur", wakeup: "Bangun", travel: "Bepergian", mosque: "Masjid", ablution: "Wudu", home: "Rumah", food: "Makanan", general: "Umum" },
        prayers: { Fajr: "Subuh", Dhuhr: "Dzuhur", Asr: "Ashar", Maghrib: "Maghrib", Isha: "Isya" }
    }
};

// Register Service Worker (required for installability + offline support)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker registered:', reg.scope))
            .catch(err => console.error('Service Worker registration failed:', err));
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguageAndFirstOpen();
    initPWA();
    fetchLocationAndPrayers();
    initCompass();
    loadDailyHadith();
    loadAdhkar('morning');
    setupEventListeners();
    initNotificationsOnStartup();
});

// Theme Logic
function initTheme() {
    const savedTheme = localStorage.getItem('sadaka_theme') || 'dark';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

document.getElementById('themeToggle').addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('sadaka_theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

// Language Initialization (First open detection + fallback to English)
function initLanguageAndFirstOpen() {
    const savedLang = localStorage.getItem('sadaka_lang');
    if (savedLang) {
        currentLang = savedLang;
    } else {
        const browserLang = navigator.language ? navigator.language.slice(0, 2) : 'ar';
        if (supportedLangs.includes(browserLang)) {
            currentLang = browserLang;
        } else {
            currentLang = 'en'; // fallback if not supported
        }
        localStorage.setItem('sadaka_lang', currentLang);
    }

    const langSelect = document.getElementById('langSelect');
    langSelect.value = currentLang;
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    updateStaticTexts();

    langSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        localStorage.setItem('sadaka_lang', currentLang);
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        updateStaticTexts();
        loadDailyHadith();
        const activeTab = document.querySelector('.tab-btn.active');
        loadAdhkar(activeTab.dataset.category);
        if (prayerTimesData) renderPrayerTimes(prayerTimesData);
        calculateQibla(userLat, userLon);
    });
}

function updateStaticTexts() {
    const t = translations[currentLang] || translations['en'];
    document.getElementById('prayerTitle').innerText = t.prayerTitle;
    document.getElementById('qiblaTitle').innerText = t.qiblaTitle;
    document.getElementById('hadithTitle').innerText = t.hadithTitle;
    document.getElementById('adhkarHeaderTitle').innerText = t.adhkarHeaderTitle;
    document.getElementById('settingsTitle').innerText = t.settingsTitle;
    document.getElementById('notifSettingText').innerText = t.notifText;
    document.getElementById('nextPrayerLabel').innerText = t.nextPrayer;
    document.getElementById('installText').innerText = t.installText;
    document.getElementById('installBtn').innerText = t.installBtn;
    document.getElementById('homeNav').innerText = t.homeNav;
    document.getElementById('adhkarNav').innerText = t.adhkarNav;
    document.getElementById('tasbihNav').innerText = currentLang === 'ar' ? 'عداد الذكر' : 'Tasbih';

    Object.keys(t.tabs).forEach(key => {
        const btn = document.querySelector(`.tab-btn[data-category="${key}"]`);
        if (btn) btn.innerText = t.tabs[key];
    });
}

// PWA Install Prompt
function initPWA() {
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        document.getElementById('installBanner').classList.remove('hidden');
    });

    document.getElementById('installBtn').addEventListener('click', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            if (outcome === 'accepted') {
                document.getElementById('installBanner').classList.add('hidden');
            }
            deferredPrompt = null;
        }
    });
}

// Geolocation & Prayer Times
const PRAYERS = ['Fajr','Dhuhr','Asr','Maghrib','Isha'];
const $ = id => document.getElementById(id);
const tr = (ar, en) => currentLang === 'ar' ? ar : en;
const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
let userLat = 21.3891, userLon = 39.8579, place = 'مكة المكرمة (الافتراضي)', timesDay = '', timer = null, lastTick = Date.now();

function fetchLocationAndPrayers() {
    const saved = JSON.parse(localStorage.getItem('sadaka_place') || 'null');
    $('methodSelect').value = localStorage.getItem('sadaka_method') || '4';
    if (saved) { ({lat: userLat, lon: userLon, name: place} = saved); refresh(); }
    else { refresh(); locate(); }
}
function setPlace(lat, lon, name) {
    userLat = lat; userLon = lon; place = name;
    localStorage.setItem('sadaka_place', JSON.stringify({lat, lon, name}));
    refresh();
}
function locate() {
    navigator.geolocation?.getCurrentPosition(
        p => setPlace(p.coords.latitude, p.coords.longitude, tr('موقعي الحالي','My location')),
        () => { $('locationName').innerText = place; });
}
function refresh() { calculateQibla(userLat, userLon); fetchPrayerTimes(); }
const query = () => `latitude=${userLat}&longitude=${userLon}&method=${$('methodSelect').value}`;

async function fetchPrayerTimes() {
    timesDay = dayKey();
    const d = new Date();
    try {
        const res = await fetch(`https://api.aladhan.com/v1/timings/${d.getDate()}-${d.getMonth()+1}-${d.getFullYear()}?${query()}`);
        prayerTimesData = (await res.json()).data.timings;
        $('locationName').innerText = place;
        clearInterval(timer);
        nextPrayerObj = null; lastTick = Date.now();
        tick(); timer = setInterval(tick, 1000);
    } catch (e) {
        timesDay = '';
        $('locationName').innerText = tr('تعذر جلب المواقيت، تحقق من الاتصال','Could not load times, check connection');
    }
}
function at(time, plusDays = 0) {
    const [h, m] = time.split(':').map(Number), d = new Date();
    d.setDate(d.getDate() + plusDays); d.setHours(h, m, 0, 0);
    return d.getTime();
}
function tick() {
    const now = Date.now();
    const crossed = t => lastTick < t && now >= t && now - t < 120000;
    const names = (translations[currentLang] || translations.en).prayers;
    PRAYERS.forEach(p => {
        const t = at(prayerTimesData[p]);
        if (crossed(t - 600000)) notify(tr('اقتربت الصلاة','Prayer soon'), `${names[p]}: ${tr('بعد 10 دقائق','in 10 minutes')}`);
        if (crossed(t)) triggerAdhanSoundAndNotification(names[p]);
    });
    if (crossed(at(prayerTimesData.Fajr) + 1200000)) notify(tr('أذكار الصباح','Morning adhkar'), tr('لا تنس أذكارك','Time for your adhkar'));
    if (crossed(at(prayerTimesData.Asr) + 1200000)) notify(tr('أذكار المساء','Evening adhkar'), tr('لا تنس أذكارك','Time for your adhkar'));
    lastTick = now;
    let name = PRAYERS.find(p => at(prayerTimesData[p]) > now), target;
    if (name) target = at(prayerTimesData[name]); else { name = 'Fajr'; target = at(prayerTimesData.Fajr, 1); }
    const changed = nextPrayerObj?.name !== name;
    nextPrayerObj = { name, diff: Math.ceil((target - now) / 1000) };
    if (changed) renderPrayerTimes(prayerTimesData);
    updateCountdownDisplay();
    if (timesDay !== dayKey()) { fetchPrayerTimes(); loadDailyHadith(); loadAdhkar(document.querySelector('.tab-btn.active').dataset.category); }
}
function renderPrayerTimes(times) {
    const names = (translations[currentLang] || translations.en).prayers;
    $('prayerTimesGrid').innerHTML = PRAYERS.map(p => `<div class="prayer-card ${nextPrayerObj?.name === p ? 'active' : ''}"><div>${names[p]}</div><div class="time">${times[p]}</div></div>`).join('');
}
function updateCountdownDisplay() {
    const {name, diff} = nextPrayerObj;
    $('nextPrayerName').innerText = (translations[currentLang] || translations.en).prayers[name];
    $('countdownTimer').innerText = [diff/3600, diff%3600/60, diff%60].map(n => String(Math.floor(n)).padStart(2,'0')).join(':');
}

// Qibla
let gotHeading = false;
function calculateQibla(lat, lon) {
    const r = Math.PI/180, kLat = 21.4225*r, dLon = (39.8262 - lon)*r;
    const q = Math.atan2(Math.sin(dLon), Math.cos(lat*r)*Math.tan(kLat) - Math.sin(lat*r)*Math.cos(dLon)) / r;
    window.qiblaAngle = (q + 360) % 360;
    $('kaabaOrbit').style.transform = `rotate(${qiblaAngle}deg)`;
    $('qiblaText').innerText = tr(`القبلة ${qiblaAngle.toFixed(0)}° من الشمال`, `Qibla: ${qiblaAngle.toFixed(0)}° from north`);
}
function onOrient(e) {
    let heading = e.webkitCompassHeading;
    if (heading == null) { if (!e.absolute || e.alpha == null) return; heading = 360 - e.alpha; }
    heading = (heading + (screen.orientation?.angle || 0)) % 360;
    gotHeading = true;
    $('compassCircle').style.transform = `rotate(${-heading}deg)`;
    const off = ((qiblaAngle - heading + 540) % 360) - 180;
    $('qiblaText').innerText = Math.abs(off) < 5 ? tr('أنت باتجاه القبلة 🕋','You are facing the Qibla 🕋') : tr('أدر الهاتف حتى تصبح 🕋 تحت السهم','Turn until 🕋 is under the arrow');
}
function listen() {
    window.addEventListener('deviceorientationabsolute', onOrient);
    window.addEventListener('deviceorientation', onOrient);
}
function initCompass() {
    listen();
    $('compassBtn').onclick = async () => {
        try { if (window.DeviceOrientationEvent?.requestPermission) await DeviceOrientationEvent.requestPermission(); } catch (e) {}
        listen();
        setTimeout(() => { if (!gotHeading) $('qiblaText').innerText = tr(`لا توجد بوصلة. القبلة ${qiblaAngle.toFixed(0)}° من الشمال`, `No compass. Qibla is ${qiblaAngle.toFixed(0)}° from north`); }, 1500);
    };
}

// Daily hadith: random order, no repeats until all are shown
function shuffle(n, avoid) {
    const a = [...Array(n).keys()];
    for (let i = n-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; }
    if (a[0] === avoid) a.push(a.shift());
    return a;
}
async function loadDailyHadith() {
    try {
        const list = (await (await fetch('hediths.json')).json()).hadiths;
        let st = JSON.parse(localStorage.getItem('sadaka_hadith') || 'null');
        const today = dayKey();
        if (!st || st.order.length !== list.length) st = {order: shuffle(list.length), pos: 0, day: today};
        else if (st.day !== today) {
            st.day = today;
            if (++st.pos >= st.order.length) { st.order = shuffle(list.length, st.order.at(-1)); st.pos = 0; }
        }
        localStorage.setItem('sadaka_hadith', JSON.stringify(st));
        const h = list[st.order[st.pos]], pick = o => o[currentLang] || o.ar;
        $('hadithContent').innerText = pick(h.text);
        $('hadithReference').innerText = `- ${pick(h.narrator)}`;
        $('hadithMeta').innerText = `الراوي: ${h.narrator.ar}\nالمصدر: ${h.source}\nالدرجة: ${h.grade}`;
        $('hadithLink').href = 'https://dorar.net/hadith/search?q=' + encodeURIComponent(h.text.ar.replace(/[.:]$/,''));
    } catch (e) {
        $('hadithContent').innerText = tr('تعذر تحميل الحديث','Could not load the hadith');
    }
}

// Load Adhkar with redesigned modern cards
async function loadAdhkar(category) {
    try {
        const response = await fetch('adhkar.json');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        const adhkarListContainer = document.getElementById('adhkarList');
        adhkarListContainer.innerHTML = '';

        const filtered = data.adhkar.filter(item => item.category === category);

        if (filtered.length === 0) {
            adhkarListContainer.innerHTML = `<p style="text-align:center; color: var(--text-muted);">لا توجد أذكار مضافة لهذا القسم بعد.</p>`;
            return;
        }

        const t = translations[currentLang] || translations.en;
        filtered.forEach(item => {
            const contentObj = item.content || {};
            const refObj = item.reference || {};
            
            const content = contentObj.ar || "";
            const translation = currentLang === 'ar' ? "" : contentObj[currentLang] || "";
            const ref = refObj[currentLang] || refObj['ar'] || Object.values(refObj)[0] || "";
            const narrator = item.narrator || "";
            const repeat = Number.isInteger(item.repeat) && item.repeat > 0 ? item.repeat : 1;
            const date = new Date();
            const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
            const progressKey = `sadaka_dhikr_${dateKey}_${category}_${item.id}`;
            const savedCount = Number(localStorage.getItem(progressKey));
            let count = Number.isInteger(savedCount) ? Math.min(Math.max(savedCount, 0), repeat) : 0;

            const div = document.createElement('div');
            div.className = 'dhikr-card';
            const text = document.createElement('div');
            text.className = 'dhikr-text';
            text.lang = 'ar';
            text.dir = 'rtl';
            text.textContent = content;

            const translatedText = document.createElement('div');
            translatedText.className = 'dhikr-translation';
            translatedText.lang = currentLang;
            translatedText.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
            translatedText.textContent = translation;

            const bottom = document.createElement('div');
            bottom.className = 'dhikr-bottom';
            const reference = document.createElement('span');
            reference.textContent = `${t.sourceLabel}: ${ref}`;
            if (narrator) {
                const narratorText = document.createElement('span');
                narratorText.className = 'dhikr-narrator';
                narratorText.textContent = `${t.narratorLabel}: ${narrator}`;
                bottom.appendChild(narratorText);
            }

            const actions = document.createElement('div');
            actions.className = 'dhikr-actions';
            const countButton = document.createElement('button');
            countButton.type = 'button';
            countButton.className = 'counter-badge dhikr-count';
            countButton.setAttribute('aria-label', t.counterAction);
            const countText = document.createElement('span');
            const resetButton = document.createElement('button');
            resetButton.type = 'button';
            resetButton.className = 'dhikr-reset';
            resetButton.textContent = t.resetLabel;
            resetButton.setAttribute('aria-label', t.resetLabel);

            const updateCount = () => {
                countText.textContent = `${t.counterLabel}: ${count}/${repeat}`;
                countButton.setAttribute('aria-label', `${t.counterAction}: ${count}/${repeat}`);
                countButton.disabled = count >= repeat;
                countButton.classList.toggle('complete', count >= repeat);
            };
            countButton.appendChild(countText);
            countButton.addEventListener('click', () => {
                count = Math.min(count + 1, repeat);
                localStorage.setItem(progressKey, String(count));
                updateCount();
            });
            resetButton.addEventListener('click', () => {
                count = 0;
                localStorage.removeItem(progressKey);
                updateCount();
            });

            updateCount();
            actions.append(countButton, resetButton);
            bottom.append(actions, reference);
            div.append(text);
            if (translation) div.appendChild(translatedText);
            div.append(bottom);
            adhkarListContainer.appendChild(div);
        });
    } catch (error) {
        console.error("Error loading adhkar:", error);
        document.getElementById('adhkarList').innerHTML = `<p style="text-align:center; color: var(--text-muted);">تعذر تحميل الأذكار. تأكد من ملف adhkar.json.</p>`;
    }
}

// Event Listeners & Share Button & Notifications Setup
function setupEventListeners() {
    document.querySelectorAll('.view-tab').forEach(button => {
        button.addEventListener('click', () => {
            ['homeView','adhkarView','tasbihView'].forEach(v => $(v).hidden = v !== button.dataset.view);
            document.querySelectorAll('.view-tab').forEach(tab => {
                const active = tab === button;
                tab.classList.toggle('active', active);
                tab.setAttribute('aria-pressed', String(active));
            });
        });
    });

    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(btn => {
        btn.addEventListener('click', (e) => {
            tabs.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            loadAdhkar(e.target.dataset.category);
        });
    });

    // Share Button ("مشاركة الاجر والصدقة")
    document.getElementById('shareBtn').addEventListener('click', async () => {
        const t = translations[currentLang] || translations['en'];
        const shareData = {
            title: 'Sadaka App',
            text: t.shareText,
            url: window.location.href
        };
        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(window.location.href);
                alert("تم نسخ رابط موقع الصدقة الجارية بنجاح! جزاك الله خيراً.");
            }
        } catch (err) {
            console.log("Error sharing:", err);
        }
    });

    // Notifications, location, tasbih
    const toggle = $('notifToggle');
    toggle.onchange = async () => {
        if (toggle.checked) {
            const ok = 'Notification' in window && await Notification.requestPermission() === 'granted';
            toggle.checked = ok;
            if (ok) { notify('Sadaka', tr('تم تفعيل الإشعارات','Notifications enabled'), true); }
            else alert(tr('الإشعارات غير مسموحة أو غير مدعومة','Notifications are blocked or unsupported'));
        }
        localStorage.setItem('sadaka_notif', String(toggle.checked));
    };
    $('icsBtn').onclick = exportCalendar;
    $('gpsBtn').onclick = locate;
    $('methodSelect').onchange = e => { localStorage.setItem('sadaka_method', e.target.value); fetchPrayerTimes(); };
    $('cityBtn').onclick = async () => {
        const city = $('cityInput').value.trim();
        if (!city) return;
        try {
            const m = (await (await fetch(`https://api.aladhan.com/v1/timingsByAddress?address=${encodeURIComponent(city)}`)).json()).data.meta;
            setPlace(m.latitude, m.longitude, city);
        } catch (e) { alert(tr('لم أجد المدينة','City not found')); }
    };
    let tb = JSON.parse(localStorage.getItem('sadaka_tasbih') || '{"count":0,"total":0}');
    const draw = () => {
        $('tasbihCount').innerText = tb.count;
        $('tasbihTotal').innerText = `${tr('المجموع الكلي','Total')}: ${tb.total}`;
        localStorage.setItem('sadaka_tasbih', JSON.stringify(tb));
    };
    $('tasbihBtn').onclick = () => {
        const goal = +$('tasbihGoal').value;
        if (goal && tb.count >= goal) tb.count = 0;
        tb.count++; tb.total++; draw();
        navigator.vibrate?.(tb.count === goal ? [200,100,200] : 30);
    };
    $('tasbihReset').onclick = () => { tb.count = 0; draw(); };
    $('tasbihPhrase').onchange = () => { tb.count = 0; draw(); };
    draw();
}

function initNotificationsOnStartup() {
    $('notifToggle').checked = localStorage.getItem('sadaka_notif') === 'true' && window.Notification?.permission === 'granted';
}
async function notify(title, body, force) {
    if (!force && localStorage.getItem('sadaka_notif') !== 'true') return;
    if (window.Notification?.permission !== 'granted') return;
    const reg = await navigator.serviceWorker?.ready;
    reg?.showNotification(title, {body, icon: 'icon-192.png', badge: 'icon-192.png', silent: true});
}
function triggerAdhanSoundAndNotification(name) {
    if (localStorage.getItem('sadaka_notif') !== 'true') return;
    notify(tr('حان الآن وقت الصلاة','Prayer time'), tr(`حان وقت صلاة ${name}`, `It is time for ${name}`));
}
async function exportCalendar() {
    try {
        const d = new Date();
        const days = (await (await fetch(`https://api.aladhan.com/v1/calendar/${d.getFullYear()}/${d.getMonth()+1}?${query()}`)).json()).data;
        const out = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Sadaka//AR'];
        days.forEach(day => PRAYERS.forEach(p => {
            const [dd,mm,yy] = day.date.gregorian.date.split('-');
            const start = `${yy}${mm}${dd}T${day.timings[p].slice(0,5).replace(':','')}00`;
            out.push('BEGIN:VEVENT',`UID:${start}-${p}@sadaka`,`DTSTAMP:${start}Z`,`DTSTART:${start}`,'DURATION:PT10M',`SUMMARY:${translations.ar.prayers[p]}`,'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Sadaka','END:VALARM','END:VEVENT');
        }));
        out.push('END:VCALENDAR');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([out.join('\r\n')], {type: 'text/calendar'}));
        a.download = 'sadaka-prayers.ics'; a.click();
    } catch (e) { alert(tr('تعذر إنشاء التقويم','Could not create calendar')); }
}
