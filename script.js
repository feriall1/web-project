const nablusRoutes = [
    {
        id: 1,
        number: "١",
        name: "خط رفيديا - جامعة النجاح - دوار الشهداء",
        path: "رفيديا ← دوار بنزيان ← فيصل ← جامعة النجاح ← دوار الشهداء",
        activeBuses: 4,
        avgTime: "15 د",
        color: "#8a9a5b",
        stations: [
            { id: 's1', name: 'مستشفى رفيديا', x: 15, y: 20 },
            { id: 's2', name: 'دوار بنزيان', x: 25, y: 30 },
            { id: 's3', name: 'شارع فيصل', x: 35, y: 40 },
            { id: 's4', name: 'جامعة النجاح - الحرم القديم', x: 45, y: 50 },
            { id: 's5', name: 'دوار الشهداء', x: 55, y: 60 },
            { id: 's6', name: 'سوق البلد', x: 65, y: 65 }
        ]
    },
    {
        id: 2,
        number: "٢",
        name: "خط عسكر - الحرم الجديد - رفيديا",
        path: "عسكر ← المخفية ← الحرم الجديد ← كلية التكنولوجيا ← رفيديا",
        activeBuses: 3,
        avgTime: "20 د",
        color: "#b8860b",
        stations: [
            { id: 's7', name: 'حي عسكر', x: 20, y: 70 },
            { id: 's8', name: 'حي المخفية', x: 30, y: 65 },
            { id: 's9', name: 'جامعة النجاح - الحرم الجديد', x: 55, y: 55 },
            { id: 's10', name: 'كلية التكنولوجيا', x: 65, y: 50 },
            { id: 's11', name: 'مستشفى رفيديا', x: 40, y: 40 }
        ]
    },
    {
        id: 3,
        number: "٣",
        name: "خط بلاطة - رأس العين - دوار المنارة",
        path: "بلاطة ← رأس العين ← دوار المنارة ← وسط البلد",
        activeBuses: 2,
        avgTime: "18 د",
        color: "#d2691e",
        stations: [
            { id: 's12', name: 'بلاطة البلد', x: 25, y: 80 },
            { id: 's13', name: 'رأس العين', x: 40, y: 75 },
            { id: 's14', name: 'دوار المنارة', x: 55, y: 70 },
            { id: 's15', name: 'وسط البلد', x: 65, y: 65 }
        ]
    },
    {
        id: 4,
        number: "٤",
        name: "خط دوار أريحا - الجماعين - سبسطية",
        path: "دوار أريحا ← بيت إيبا ← الجماعين ← سبسطية",
        activeBuses: 3,
        avgTime: "25 د",
        color: "#228b22",
        stations: [
            { id: 's16', name: 'دوار أريحا', x: 10, y: 30 },
            { id: 's17', name: 'بيت إيبا', x: 20, y: 40 },
            { id: 's18', name: 'جماعين', x: 35, y: 50 },
            { id: 's19', name: 'سبسطية', x: 50, y: 60 },
            { id: 's20', name: 'دوار الشهداء', x: 60, y: 65 }
        ]
    }
];

//(Cash or Card only)
const paymentMethods = [
    {
        id: 'cash',
        name: 'الدفع نقداً (كاش)',
        icon: 'fas fa-money-bill',
        description: 'الدفع المباشر للسائق',
        features: [
            'دفع مباشر عند الصعود',
            'لا حاجة لبطاقة أو حساب',
            'مناسب للجميع'
        ],
        details: {
            fare: '3-5 شيكل حسب المسافة',
            available: 'جميع الباصات'
        },
        instructions: [
            'أحضر المبلغ النقدي المطلوب',
            'ادفع للسائق مباشرة عند الصعود',
            'اطلب إيصال إذا لزم الأمر'
        ]
    },
    {
        id: 'card',
        name: 'البطاقة الذكية',
        icon: 'fas fa-credit-card',
        description: 'استخدام البطاقة الذكية',
        features: [
            'خصم 10% على كل رحلة',
            'شحن سهل ومتعدد الطرق',
            'تتبع المصروفات'
        ],
        details: {
            discount: '10% على جميع الرحلات',
            convenience: 'لا حاجة للنقود'
        },
        instructions: [
            'مرر البطاقة على القارئ عند الصعود',
            'سيتم خصم الأجرة تلقائياً',
            'تأكد من وجود رصيد كافي'
        ]
    }
];

// for Smart Card
const chargingMethods = [
    {
        id: 'store',
        name: 'محل قريب',
        icon: 'fas fa-store',
        description: 'شحن من أقرب محل معتمد',
        features: ['أقرب محل لك', 'شحن فوري', 'لا رسوم إضافية'],
        instructions: ['ابحث عن أقرب محل', 'ادفع المبلغ نقداً', 'اطلب شحن البطاقة']
    },
    {
        id: 'reflect',
        name: 'Reflect',
        icon: 'fas fa-mobile-alt',
        description: 'شحن إلكتروني عبر تطبيق Reflect',
        features: ['شحن من المنزل', 'تحويل آمن', 'خصومات حصرية'],
        instructions: ['حمّل تطبيق Reflect', 'اربط البطاقة', 'قم بالشحن إلكترونياً'],
        link: 'https://reflectapp.com/ar/'
    }
];

// Smart Cards Data
let smartCards = JSON.parse(localStorage.getItem('smartCards')) || [];
let currentCard = null;

// Reviews Data
let reviews = JSON.parse(localStorage.getItem('reviews')) || [];

//  حالة التطبيق
let selectedRoute = null;
let searchQuery = '';
let busData = [];
let isDarkTheme = false;
let currentTab = 'tracking';
let selectedPaymentMethod = 'cash';
let selectedChargingMethod = 'store';

// Dعناصر واجهة الاماميه
const themeToggle = document.getElementById('themeToggle');
const timeDisplay = document.getElementById('timeDisplay');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const refreshBtn = document.getElementById('refreshBtn');
const routesList = document.getElementById('routesList');
const mapContainer = document.getElementById('mapContainer');
const busesList = document.getElementById('busesList');
const trackingTitle = document.getElementById('trackingTitle');
const navTabs = document.getElementById('navTabs');

// Smart Card Elements
const cardAlert = document.getElementById('cardAlert');
const cardNumberInput = document.getElementById('cardNumber');
const cardBalanceInput = document.getElementById('cardBalance');
const rechargeBtn = document.getElementById('rechargeBtn');
const checkBalanceBtn = document.getElementById('checkBalanceBtn');
const newCardBtn = document.getElementById('newCardBtn');
const newCardForm = document.getElementById('newCardForm');
const purchaseCardBtn = document.getElementById('purchaseCardBtn');
const cardDisplay = document.getElementById('cardDisplay');
const displayCardNumber = document.getElementById('displayCardNumber');
const displayCardName = document.getElementById('displayCardName');
const displayCardExpiry = document.getElementById('displayCardExpiry');
const displayCardBalance = document.getElementById('displayCardBalance');

// Review Elements
const ratingStars = document.getElementById('ratingStars');
const ratingValue = document.getElementById('ratingValue');
const reviewerNameInput = document.getElementById('reviewerName');
const reviewTextInput = document.getElementById('reviewText');
const submitReviewBtn = document.getElementById('submitReviewBtn');
const reviewsList = document.getElementById('reviewsList');

// Payment Elements
const selectedMethodDisplay = document.getElementById('selectedMethod');
const paymentInstructions = document.getElementById('paymentInstructions');

// Charging Elements
const chargingMethodsContainer = document.getElementById('chargingMethods');

// Initialize App
function initApp() {
    // ليل ونهار
    const savedTheme = localStorage.getItem('busTrackerTheme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        isDarkTheme = true;
    }

    const savedPayment = localStorage.getItem('selectedPaymentMethod');
    if (savedPayment) {
        selectedPaymentMethod = savedPayment;
    }

    // bus data
    busData = generateBusData();
    
    // احصائيات
    updateStatistics();
    
    //الخطوط
    renderRoutes();
    
    renderReviews();
    
    //طرق الدفع
    renderPaymentMethods();
    updateSelectedPayment();
    
    //طرق الشحن
    renderChargingMethods();
    updateSelectedCharging();
    
    // الوقف بتحدث كل دقيقه
    updateTime();
    setInterval(updateTime, 60000);
    
    // البايانت كل 30 ثانيه
    setInterval(refreshData, 30000);

    setupEventListeners();
    
    // اختيار اول خط افتراضي
    if (nablusRoutes.length > 0) {
        setTimeout(() => {
            selectRoute(nablusRoutes[0].id);
        }, 500);
    }
}

// بيانات الباص بشكل عشوائي
function generateBusData() {
    const buses = [];
    let busCounter = 1;
    
    // بدنا نمر على كل خط من خطوط الباصات الموجودة في نابلس
nablusRoutes.forEach(route => {
    
    // لكل خط، بدنا نعمل باصات حسب عدد الباصات النشطة في هالخط
    for (let i = 0; i < route.activeBuses; i++) {
        
        // بدنا نعمل تأخير عشوائي للباص من -3 إلى +7 دقائق
        const delay = Math.floor(Math.random() * 11) - 3;
        
        // نحدد حالة الباص حسب التأخير:
        // إذا التأخير أقل من -1 (يعني مبكر) -> حالة "early"
        // إذا التأخير أكبر من 2 (يعني متأخر) -> حالة "delayed"
        // غير هيك -> حالة "ontime"
        const status = delay < -1 ? 'early' : delay > 2 ? 'delayed' : 'ontime';
        
        // نفس الفكرة بس بالعربي للعرض على الشاشة
        const statusText = delay < -1 ? 'مبكر' : delay > 2 ? 'متأخر' : 'في الموعد';
        
        // نختار محطة حالية عشوائية للباص من محطات الخط
        const currentStation = Math.floor(Math.random() * route.stations.length);
        
        // المحطة الجاية بتكون المحطة اللي بعد المحطة الحالية
        // وإذا كانت المحطة الحالية هي الأخيرة، نرجع للمحطة الأولى
        const nextStation = (currentStation + 1) % route.stations.length;
        
        // نسبة تقدم الباص بين المحطة الحالية والمحطة الجاية (من 0 إلى 1)
        const progress = Math.random();
        
        // نجيب إحداثيات المحطة الحالية والمحطة الجاية
        const currentPos = route.stations[currentStation];
        const nextPos = route.stations[nextStation];
        
        // نحسب موقع الباص الحالي على الخريطة:
        // إحداثي X = إحداثي X للمحطة الحالية + (فرق المسافة بين المحطتين * نسبة التقدم)
        const x = currentPos.x + (nextPos.x - currentPos.x) * progress;
        
        // نفس الفكرة لإحداثي Y
        const y = currentPos.y + (nextPos.y - currentPos.y) * progress;
        
        // الآن بنعمل كائن للباص يحوي كل المعلومات
        buses.push({
            id: `bus-${busCounter}`,  // رقم تعريف للباص
            busNumber: `${route.number}/${busCounter}`,  // رقم الباص مثل "١/1"
            routeId: route.id,  // رقم الخط التابع له
            routeName: route.name,  // اسم الخط
            driverName: `السائق ${busCounter}`,  // اسم السائق
            currentStation: route.stations[currentStation].name,  // اسم المحطة الحالية
            nextStation: route.stations[nextStation].name,  // اسم المحطة الجاية
            arrivalMinutes: Math.floor(Math.random() * 15) + 2,  // وقت الوصول عشوائي من 2-16 دقيقة
            passengers: Math.floor(Math.random() * 40) + 5,  // عدد الركاب عشوائي من 5-44
            maxCapacity: 45,  // السعة القصوى للباص
            delay: delay,  // التأخير بالدقائق
            status: status,  // الحالة (early/delayed/ontime)
            statusText: statusText,  // الحالة بالعربي
            x: x,  // موقع X على الخريطة
            y: y,  // موقع Y على الخريطة
            route: route  // معلومات الخط كاملة
        });
        
        // نزيد عداد الباصات عشان الباص الجاي ياخذ رقم جديد
        busCounter++;
    }
});

// بعد ما انتهينا من كل الخطوط والباصات، نرجع مصفوفة الباصات
return buses;
}
// ===========================================
// 1. تحديث الإحصائيات - updateStatistics
// ===========================================
function updateStatistics() {
    // تحديث عدد الباصات النشطة
    document.getElementById('totalBuses').textContent = busData.length;
    
    // تحديث عدد الخطوط الرئيسية
    document.getElementById('totalRoutes').textContent = nablusRoutes.length;
    
    // تحديث عدد المحطات (بتجمع محطات كل الخطوط)
    document.getElementById('totalStations').textContent = 
        nablusRoutes.reduce((sum, route) => sum + route.stations.length, 0);
    
    // تحديث عدد حاملي البطاقات
    document.getElementById('cardUsers').textContent = smartCards.length;
}

// ===========================================
// 2. عرض قائمة الخطوط - renderRoutes
// ===========================================
function renderRoutes() {
    // فلترة الخطوط حسب نص البحث
    let filtered = nablusRoutes;
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(route => 
            route.name.toLowerCase().includes(query) ||
            route.path.toLowerCase().includes(query) ||
            route.number.includes(query) ||
            route.stations.some(station => station.name.toLowerCase().includes(query))
        );
    }

    // تنظيف قائمة الخطوط القديمة
    routesList.innerHTML = '';

    // إنشاء بطاقة لكل خط مفلتر
    filtered.forEach(route => {
        const card = document.createElement('div');
        // إضافة class النشط إذا كان الخط هو المختار
        card.className = `route-card ${selectedRoute && selectedRoute.id === route.id ? 'active' : ''}`;
        
        // بناء محتوى بطاقة الخط
        card.innerHTML = `
            <div class="route-header">
                <div class="route-number" style="background: ${route.color}">${route.number}</div>
                <div class="route-info">
                    <h3 class="route-name">${route.name}</h3>
                    <p class="route-path">${route.path}</p>
                </div>
            </div>
            <div class="route-stats">
                <div class="stat-item">
                    <i class="fas fa-bus"></i>
                    <span>${route.activeBuses} باص</span>
                </div>
                <div class="stat-item">
                    <i class="fas fa-clock"></i>
                    <span>${route.avgTime}</span>
                </div>
                <span class="route-color-indicator" style="background: ${route.color}"></span>
            </div>
        `;
        
        // إضافة حدث النقر على البطاقة
        card.addEventListener('click', () => {
            selectRoute(route.id);
        });
        
        // إضافة البطاقة للقائمة
        routesList.appendChild(card);
    });
}

function selectRoute(routeId) {
    // البحث عن الخط باستخدام الـ ID
    selectedRoute = nablusRoutes.find(r => r.id === routeId);
    
    // إعادة عرض الخطوط لتحديث النشط
    renderRoutes();
    
    // إعادة رسم الخريطة مع الخط الجديد
    renderMap();
    
    // إعادة عرض الباصات الخاصة بالخط
    renderBuses();
    
    // تحديث عنوان التتبع
    if (selectedRoute) {
        trackingTitle.textContent = `خط ${selectedRoute.number}: ${selectedRoute.name}`;
    }
}

//رسم الخريطه
function renderMap() {
    // إذا ما في خط مختار، عرض رسالة
    if (!selectedRoute) {
        mapContainer.innerHTML = `
            <div class="map-grid"></div>
            <div class="empty-state">
                <div class="empty-icon">🗺</div>
                <p class="empty-text">اختر خط من القائمة لعرض موقع الباصات</p>
            </div>
        `;
        return;
    }

    // بداية بناء الخريطة
    let mapHTML = '<div class="map-grid"></div>';

    // رسم خطوط المسار بين المحطات
    for (let i = 0; i < selectedRoute.stations.length - 1; i++) {
        const start = selectedRoute.stations[i];
        const end = selectedRoute.stations[i + 1];
        // حساب طول وزاوية الخط
        const length = Math.sqrt(Math.pow(end.x - start.x, 2) + Math.pow(end.y - start.y, 2));
        const angle = Math.atan2(end.y - start.y, end.x - start.x) * 180 / Math.PI;
        
        mapHTML += `
            <div class="map-route" style="
                left: ${start.x}%;
                top: ${start.y}%;
                width: ${length}%;
                transform: rotate(${angle}deg);
                background: ${selectedRoute.color};
            "></div>
        `;
    }

    // رسم المحطات كعلامات على الخريطة
    selectedRoute.stations.forEach((station, index) => {
        mapHTML += `
            <div class="map-station" style="left: ${station.x}%; top: ${station.y}%;">
                <i class="fas fa-map-marker-alt"></i>
                <div class="station-tooltip">${station.name} (المحطة ${index + 1})</div>
            </div>
        `;
    });

    // رسم الباصات على الخريطة
    const routeBuses = busData.filter(bus => bus.routeId === selectedRoute.id);
    routeBuses.forEach(bus => {
        mapHTML += `
            <div class="map-bus" style="left: ${bus.x}%; top: ${bus.y}%;">
                <i class="fas fa-bus"></i>
                <div class="bus-tooltip">
                    <strong>باص ${bus.busNumber}</strong><br>
                    ${bus.arrivalMinutes} دقيقة للوصول<br>
                    ${bus.statusText}
                </div>
            </div>
        `;
    });

    // إضافة مواقع مهمة على الخريطة
    mapHTML += `
        <div class="map-special-location" style="left: 45%; top: 50%;">
            <i class="fas fa-university" style="color: #8a9a5b;"></i>
            <div class="location-tooltip">جامعة النجاح - الحرم القديم</div>
        </div>
        <div class="map-special-location" style="left: 55%; top: 55%;">
            <i class="fas fa-university" style="color: #b8860b;"></i>
            <div class="location-tooltip">جامعة النجاح - الحرم الجديد</div>
        </div>
        <div class="map-special-location" style="left: 55%; top: 60%;">
            <i class="fas fa-circle" style="color: #228b22;"></i>
            <div class="location-tooltip">دوار الشهداء</div>
        </div>
    `;

    // تعبئة الخريطة بالـ HTML المبنى
    mapContainer.innerHTML = mapHTML;
}

//عرض قائمه الباصات
function renderBuses() {
    // إذا ما في خط مختار، لا تعرض شي
    if (!selectedRoute) {
        busesList.innerHTML = '';
        return;
    }

    // فلترة الباصات الخاصة بالخط المختار
    const routeBuses = busData.filter(bus => bus.routeId === selectedRoute.id);
    
    // إذا ما في باصات على الخط، عرض رسالة
    if (routeBuses.length === 0) {
        busesList.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="empty-icon">🚌</div>
                <p class="empty-text">لا توجد باصات نشطة على هذا الخط حالياً</p>
            </div>
        `;
        return;
    }

    // بناء بطاقات الباصات
    const busesHTML = routeBuses.map(bus => `
        <div class="bus-card">
            <div class="bus-card-header">
                <div class="bus-number">
                    <i class="fas fa-bus bus-icon"></i>
                    <span>باص ${bus.busNumber}</span>
                </div>
                <div class="status-badge ${bus.status}">${bus.statusText}</div>
            </div>
            <div class="bus-details">
                <div class="detail-row">
                    <span class="detail-label"><i class="fas fa-user"></i> السائق:</span>
                    <span class="detail-value">${bus.driverName}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label"><i class="fas fa-map-marker-alt"></i> الموقع الحالي:</span>
                    <span class="detail-value">${bus.currentStation}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label"><i class="fas fa-arrow-right"></i> المحطة القادمة:</span>
                    <span class="detail-value">${bus.nextStation}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label"><i class="fas fa-users"></i> الركاب:</span>
                    <span class="detail-value">
                        <span style="color: ${bus.passengers > 40 ? 'var(--danger-color)' : 'var(--success-color)'}">
                            ${bus.passengers}/${bus.maxCapacity}
                        </span>
                    </span>
                </div>
                ${bus.delay !== 0 ? `
                    <div class="detail-row">
                        <span class="detail-label"><i class="fas fa-clock"></i> التأخير:</span>
                        <span class="detail-value" style="color: ${bus.delay > 0 ? 'var(--warning-color)' : 'var(--success-color)'}">
                            ${bus.delay > 0 ? '+' : ''}${bus.delay} دقيقة
                        </span>
                    </div>
                ` : ''}
            </div>
            <div class="arrival-time">
                <span class="arrival-time-large">${bus.arrivalMinutes} دقيقة</span>
                <span class="arrival-time-label">الوقت المتوقع للوصول للمحطة التالية</span>
            </div>
        </div>
    `).join('');

    // تعبئة قائمة الباصات
    busesList.innerHTML = busesHTML;
}

function refreshData() {
    // إعادة توليد بيانات الباصات (مواقع جديدة)
    busData = generateBusData();
    
    // تحديث الإحصائيات
    updateStatistics();
    
    // إذا كان هناك خط مختار، إعادة رسم الخريطة والباصات
    if (selectedRoute) {
        renderMap();
        renderBuses();
    }
    
    // إضافة تأثير التحميل على زر التحديث
    refreshBtn.classList.add('loading');
    setTimeout(() => {
        refreshBtn.classList.remove('loading');
    }, 500);
    
    // طباعة رسالة في الـ console للتأكيد
    console.log('تم تحديث البيانات بنجاح ' + new Date().toLocaleTimeString());
}

function updateTime() {
    const now = new Date();
    // تنسيق الوقت بالعربية
    const timeString = now.toLocaleTimeString('ar-SA', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    // تنسيق التاريخ بالعربية
    const dateString = now.toLocaleDateString('ar-SA', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // تحديث عرض الوقت
    timeDisplay.innerHTML = `
        <div style="text-align: center;">
            <i class="fas fa-clock"></i>
            <span style="margin: 0 5px;">${timeString}</span>
            <br>
            <small style="display: block; margin-top: 5px; color: var(--primary-color);">
                ${dateString}
            </small>
        </div>
    `;
}

//تبديل الثيم
function toggleTheme() {
    isDarkTheme = !isDarkTheme;
    
    if (isDarkTheme) {
        document.body.classList.add('dark-theme');
        localStorage.setItem('busTrackerTheme', 'dark');
    } else {
        document.body.classList.remove('dark-theme');
        localStorage.setItem('busTrackerTheme', 'light');
    }
    
    // إضافة تأثير انتقال سلس
    document.body.style.transition = 'background-color 0.5s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 500);
}

//رساله التنبيه
function showAlert(message, type = 'success') {
    // بناء رسالة التنبيه حسب النوع
    cardAlert.innerHTML = `
        <div class="alert alert-${type}">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // إخفاء الرسالة بعد 5 ثواني
    setTimeout(() => {
        cardAlert.innerHTML = '';
    }, 5000);
}
//رقم بطاقه عشوائي
function generateCardNumber() {
    return '5' + Array.from({length: 15}, () => Math.floor(Math.random() * 10)).join('');
}

//تنسيقه لاربع اقسام كل قسم اربعه
function formatCardNumber(number) {
    return number.replace(/(\d{4})/g, '$1 ').trim();
}

//شحن البطاقه
function rechargeCard() {
    const cardNumber = cardNumberInput.value.trim();
    const amount = parseInt(cardBalanceInput.value);
    
    // التحقق من صحة البيانات
    if (!cardNumber || cardNumber.length !== 16) {
        showAlert('يرجى إدخال رقم بطاقة صحيح مكون من 16 رقم', 'error');
        return;
    }
    
    if (!amount || amount < 5 || amount > 500) {
        showAlert('يرجى إدخال مبلغ بين 5 و 500 شيكل', 'error');
        return;
    }
    
    // البحث عن البطاقة
    const card = smartCards.find(c => c.number === cardNumber);
    if (!card) {
        showAlert('رقم البطاقة غير مسجل في النظام', 'error');
        return;
    }
    
    // تحديث الرصيد
    card.balance += amount;
    card.lastRecharge = new Date().toISOString();
    
    // حفظ التغييرات
    localStorage.setItem('smartCards', JSON.stringify(smartCards));
    showAlert(`تم شحن ${amount} شيكل بنجاح! الرصيد الجديد: ${card.balance} شيكل`);
    
    // تحديث العرض إذا كانت هذه البطاقة معروضة
    if (currentCard && currentCard.number === cardNumber) {
        displayCardBalance.textContent = `${card.balance.toFixed(2)} ₪`;
    }
    
    // مسح حقل المبلغ
    cardBalanceInput.value = '';
    updateStatistics();
}

// فحص الرصيد
function checkCardBalance() {
    const cardNumber = cardNumberInput.value.trim();
    
    // التحقق من رقم البطاقة
    if (!cardNumber || cardNumber.length !== 16) {
        showAlert('يرجى إدخال رقم بطاقة صحيح مكون من 16 رقم', 'error');
        return;
    }
    
    // البحث عن البطاقة
    const card = smartCards.find(c => c.number === cardNumber);
    if (!card) {
        showAlert('رقم البطاقة غير مسجل في النظام', 'error');
        return;
    }
    
    // عرض بيانات البطاقة
    currentCard = card;
    displayCardNumber.textContent = formatCardNumber(card.number);
    displayCardName.textContent = card.name;
    displayCardExpiry.textContent = card.expiry;
    displayCardBalance.textContent = `${card.balance.toFixed(2)} ₪`;
    
    cardDisplay.style.display = 'block';
    showAlert(`الرصيد المتوفر: ${card.balance} شيكل`);
}

// شراء بطاقه
function purchaseNewCard() {
    // جمع بيانات المستخدم
    const userName = document.getElementById('userName').value.trim();
    const userPhone = document.getElementById('userPhone').value.trim();
    const initialBalance = parseInt(document.getElementById('initialBalance').value);
    
    // التحقق من صحة البيانات
    if (!userName || userName.length < 3) {
        showAlert('يرجى إدخال اسم صحيح', 'error');
        return;
    }
    
    if (!userPhone || !/^05\d{8}$/.test(userPhone)) {
        showAlert('يرجى إدخال رقم هاتف صحيح (05XXXXXXXX)', 'error');
        return;
    }
    
    if (!initialBalance || initialBalance < 20) {
        showAlert('الحد الأدنى للرصيد الابتدائي هو 20 شيكل', 'error');
        return;
    }
    
    // إنشاء بيانات البطاقة الجديدة
    const now = new Date();
    const expiry = new Date(now);
    expiry.setFullYear(expiry.getFullYear() + 3); // صلاحية 3 سنوات
    
    const card = {
        number: generateCardNumber(),
        name: userName,
        phone: userPhone,
        balance: initialBalance,
        expiry: `${(expiry.getMonth() + 1).toString().padStart(2, '0')}/${expiry.getFullYear().toString().slice(2)}`,
        created: now.toISOString(),
        lastRecharge: now.toISOString(),
        cardFee: 10
    };
    
    // إضافة البطاقة للقائمة
    smartCards.push(card);
    localStorage.setItem('smartCards', JSON.stringify(smartCards));
    
    // عرض البطاقة الجديدة
    currentCard = card;
    displayCardNumber.textContent = formatCardNumber(card.number);
    displayCardName.textContent = card.name;
    displayCardExpiry.textContent = card.expiry;
    displayCardBalance.textContent = `${card.balance.toFixed(2)} ₪`;
    
    cardDisplay.style.display = 'block';
    newCardForm.style.display = 'none';
    
    showAlert(`تم شراء البطاقة بنجاح! رقم بطاقتك: ${formatCardNumber(card.number)}. تم خصم 10 شيكل رسوم بطاقة.`);
    
    // إعادة تعيين الحقول
    document.getElementById('userName').value = '';
    document.getElementById('userPhone').value = '';
    document.getElementById('initialBalance').value = '';
    
    updateStatistics();
}

// عرض التقييميات
function renderReviews() {
    // إذا ما في تقييمات، عرض رسالة
    if (reviews.length === 0) {
        reviewsList.innerHTML = `
            <div class="empty-state" style="padding: 40px 20px;">
                <div class="empty-icon">💬</div>
                <p class="empty-text">لا توجد تقييمات بعد. كن أول من يشارك رأيه!</p>
            </div>
        `;
        return;
    }
    
    // ترتيب التقييمات من الأحدث للأقدم
    const sortedReviews = [...reviews].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // بناء التقييمات
    const reviewsHTML = sortedReviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <div class="reviewer-name">${review.name || 'مستخدم'}</div>
                <div class="review-date">${new Date(review.date).toLocaleDateString('ar-SA')}</div>
            </div>
            <div class="review-stars">
                ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
            </div>
            <p style="margin: 10px 0;">${review.text}</p>
            ${review.categories && review.categories.length > 0 ? `
                <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;">
                    ${review.categories.map(cat => `<span style="background: var(--primary-light); color: white; padding: 4px 10px; border-radius: 15px; font-size: 12px;">${cat}</span>`).join('')}
                </div>
            ` : ''}
        </div>
    `).join('');
    
    reviewsList.innerHTML = reviewsHTML;
}

// ارسال التقييم بشكل افتراضي
function submitReview() {
    const rating = parseInt(ratingValue.value);
    const name = reviewerNameInput.value.trim();
    const text = reviewTextInput.value.trim();
    
    // التحقق من البيانات
    if (rating === 0) {
        showAlert('يرجى اختيار تقييم', 'error');
        return;
    }
    
    if (!text || text.length < 10) {
        showAlert('يرجى كتابة تعليق مفيد (10 أحرف على الأقل)', 'error');
        return;
    }
    
    // جمع الفئات المختارة
    const categoryCheckboxes = document.querySelectorAll('.review-category:checked');
    const categories = Array.from(categoryCheckboxes).map(cb => cb.value);
    
    // إنشاء التقييم
    const review = {
        rating: rating,
        name: name || 'مستخدم',
        text: text,
        categories: categories,
        date: new Date().toISOString()
    };
    
    // حفظ التقييم
    reviews.push(review);
    localStorage.setItem('reviews', JSON.stringify(reviews));
    
    // إعادة تعيين النموذج
    ratingValue.value = 0;
    reviewerNameInput.value = '';
    reviewTextInput.value = '';
    document.querySelectorAll('.review-category').forEach(cb => cb.checked = false);
    document.querySelectorAll('.star').forEach(star => star.classList.remove('active'));
    
    // عرض رسالة النجاح
    showAlert('شكراً لك! تم إرسال تقييمك بنجاح.', 'success');
    
    // إعادة عرض التقييمات
    renderReviews();
}

// عرض طرق الدفع
function renderPaymentMethods() {
    const paymentMethodsContainer = document.querySelector('.payment-methods');
    
    // إضافة مستمعات الأحداث لطرق الدفع
    paymentMethods.forEach(method => {
        const methodElement = document.getElementById(`${method.id}Method`);
        if (methodElement) {
            methodElement.addEventListener('click', () => {
                selectPaymentMethod(method.id);
            });
        }
    });
}

// اختيار طرق الدفع
function selectPaymentMethod(methodId) {
    selectedPaymentMethod = methodId;
    localStorage.setItem('selectedPaymentMethod', methodId);
    
    // تحديث الواجهة
    document.querySelectorAll('.payment-method').forEach(method => {
        method.classList.remove('active');
    });
    document.getElementById(`${methodId}Method`).classList.add('active');
    
    updateSelectedPayment();
}

// تحديث عرض طريقه الدفع
function updateSelectedPayment() {
    const method = paymentMethods.find(m => m.id === selectedPaymentMethod);
    
    if (method) {
        // تحديث عرض الطريقة المختارة
        selectedMethodDisplay.innerHTML = `
            <div class="selected-icon">
                <i class="${method.icon}"></i>
            </div>
            <div class="selected-info">
                <h4>${method.name}</h4>
                <p>${method.description}</p>
            </div>
        `;
        
        // تحديث التعليمات
        paymentInstructions.innerHTML = `
            <h4>تعليمات الدفع:</h4>
            ${method.instructions.map(instruction => `<p>✅ ${instruction}</p>`).join('')}
        `;
    }
}

// عرض طرق الشحن
function renderChargingMethods() {
    const chargingMethodsHTML = chargingMethods.map(method => `
        <div class="charging-method ${selectedChargingMethod === method.id ? 'active' : ''}" 
             id="${method.id}Charging" data-method="${method.id}">
            <div class="charging-header">
                <div class="charging-icon">
                    <i class="${method.icon}"></i>
                </div>
                <div class="charging-title">
                    <h4>${method.name}</h4>
                    <p>${method.description}</p>
                </div>
                <div class="charging-select">
                    <div class="select-circle"></div>
                </div>
            </div>
            <div class="charging-details">
                <div class="charging-features">
                    ${method.features.map(feature => `
                        <div class="feature">
                            <i class="fas fa-check-circle"></i>
                            <span>${feature}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="charging-instructions">
                    ${method.instructions.map(instruction => `<p>📌 ${instruction}</p>`).join('')}
                </div>
                ${method.link ? `
                    <button class="charging-action-btn" onclick="window.open('${method.link}', '_blank')">
                        <i class="fas fa-download"></i>
                        <span>تحميل التطبيق</span>
                    </button>
                ` : ''}
            </div>
        </div>
    `).join('');
    
    if (chargingMethodsContainer) {
        chargingMethodsContainer.innerHTML = chargingMethodsHTML;
        
        // إضافة مستمعات الأحداث لطرق الشحن
        chargingMethods.forEach(method => {
            const methodElement = document.getElementById(`${method.id}Charging`);
            if (methodElement) {
                methodElement.addEventListener('click', () => {
                    selectChargingMethod(method.id);
                });
            }
        });
    }
}

// اخيار طريقه الشحن
function selectChargingMethod(methodId) {
    selectedChargingMethod = methodId;
    localStorage.setItem('selectedChargingMethod', methodId);
    
    // تحديث الواجهة
    document.querySelectorAll('.charging-method').forEach(method => {
        method.classList.remove('active');
    });
    document.getElementById(`${methodId}Charging`).classList.add('active');
    
    updateSelectedCharging();
}

// تحديث عرض طريقه الشحن
function updateSelectedCharging() {
    const method = chargingMethods.find(m => m.id === selectedChargingMethod);
    const selectedChargingDisplay = document.getElementById('selectedCharging');
    
    if (method && selectedChargingDisplay) {
        selectedChargingDisplay.innerHTML = `
            <div class="selected-charging">
                <div class="selected-icon">
                    <i class="${method.icon}"></i>
                </div>
                <div class="selected-info">
                    <h4>${method.name}</h4>
                    <p>${method.description}</p>
                </div>
            </div>
        `;
    }
}

// تبديل التبويب
function switchTab(tabId) {
    currentTab = tabId;
    
    // تحديث التبويب النشط
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    
    // إظهار محتوى التبويب النشط
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tabId}Tab`).classList.add('active');
    
    // إعادة تعيين عرض البطاقة عند التبديل لتبويب البطاقة الذكية
    if (tabId === 'smartcard') {
        cardDisplay.style.display = 'none';
        newCardForm.style.display = 'none';
        cardAlert.innerHTML = '';
    }
}

// المستمعات
function setupEventListeners() {
    // تبديل الثيم
    themeToggle.addEventListener('click', toggleTheme);
    
    // البحث
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderRoutes();
    });
    
    searchBtn.addEventListener('click', () => {
        renderRoutes();
    });
    
    // زر التحديث
    refreshBtn.addEventListener('click', refreshData);
    
    // التبويبات
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            switchTab(tab.dataset.tab);
        });
    });
    
    // أحداث البطاقة الذكية
    rechargeBtn.addEventListener('click', rechargeCard);
    checkBalanceBtn.addEventListener('click', checkCardBalance);
    newCardBtn.addEventListener('click', () => {
        newCardForm.style.display = newCardForm.style.display === 'none' ? 'block' : 'none';
    });
    purchaseCardBtn.addEventListener('click', purchaseNewCard);
    
    // أحداث التقييمات
    ratingStars.querySelectorAll('.star').forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.dataset.rating);
            ratingValue.value = rating;
            
            // تحديث عرض النجوم
            ratingStars.querySelectorAll('.star').forEach(s => {
                s.classList.remove('active');
                if (parseInt(s.dataset.rating) <= rating) {
                    s.classList.add('active');
                }
            });
        });
    });
    
    submitReviewBtn.addEventListener('click', submitReview);
    
    // اختصارات لوحة المفاتيح
    document.addEventListener('keydown', (e) => {
        // Ctrl + R لتحديث البيانات
        if (e.ctrlKey && e.key === 'r') {
            e.preventDefault();
            refreshData();
        }
        
        // Ctrl + D لتبديل الثيم
        if (e.ctrlKey && e.key === 'd') {
            e.preventDefault();
            toggleTheme();
        }
        
        // Escape لمسح البحث
        if (e.key === 'Escape') {
            searchInput.value = '';
            searchQuery = '';
            renderRoutes();
        }
        
        // Ctrl + أرقام للتنقل بين التبويبات
        if (e.key === '1' && e.ctrlKey) {
            e.preventDefault();
            switchTab('tracking');
        }
        if (e.key === '2' && e.ctrlKey) {
            e.preventDefault();
            switchTab('smartcard');
        }
        if (e.key === '3' && e.ctrlKey) {
            e.preventDefault();
            switchTab('payment');
        }
        if (e.key === '4' && e.ctrlKey) {
            e.preventDefault();
            switchTab('reviews');
        }
    });
}

// لما استدعي الصفحه يتم تهيئتها تلقائيا
function initApp() {
    // تحميل الثيم المحفوظ
    const savedTheme = localStorage.getItem('busTrackerTheme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        isDarkTheme = true;
    }

    // تحميل طريقة الدفع المحفوظة
    const savedPayment = localStorage.getItem('selectedPaymentMethod');
    if (savedPayment) {
        selectedPaymentMethod = savedPayment;
    }

    // توليد بيانات الباصات الأولية
    busData = generateBusData();
    
    // تحديث الإحصائيات
    updateStatistics();
    
    // عرض الخطوط
    renderRoutes();
    
    // عرض التقييمات
    renderReviews();
    
    // عرض طرق الدفع
    renderPaymentMethods();
    updateSelectedPayment();
    
    // عرض طرق الشحن
    renderChargingMethods();
    updateSelectedCharging();
    
    // تحديث الوقت
    updateTime();
    setInterval(updateTime, 60000); // كل دقيقة
    
    // تحديث تلقائي كل 30 ثانية
    setInterval(refreshData, 30000);
    
    // إعداد مستمعات الأحداث
    setupEventListeners();
    
    // اختيار أول خط افتراضي
    if (nablusRoutes.length > 0) {
        setTimeout(() => {
            selectRoute(nablusRoutes[0].id);
        }, 500);
    }
}

// تشغيل الموقع عند تحميل الصفحه
document.addEventListener('DOMContentLoaded', initApp);