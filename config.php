<?php
// ملف تهيئة قاعدة البيانات لنظام تتبع باصات نابلس
class DatabaseConfig {
    // إعدادات اتصال قاعدة البيانات
    const DB_HOST = 'localhost'; // اسم الخادم (مثلاً: localhost)
    const DB_NAME = 'nablus_bus_tracker'; // اسم قاعدة البيانات
    const DB_USER = 'root'; // اسم مستخدم قاعدة البيانات
    const DB_PASS = ''; // كلمة مرور قاعدة البيانات
    
    // إعدادات التطبيق العامة
    const APP_NAME = 'نظام تتبع باصات نابلس'; // اسم التطبيق
    const APP_VERSION = '1.0.0'; // إصدار التطبيق
    const APP_ENV = 'development'; // بيئة التشغيل: development (تطوير), testing (اختبار), production (إنتاج)
    
    // إعدادات بوابة الدفع
    const PAYMENT_CONFIG = [
        'cash' => [ // الدفع النقدي
            'enabled' => true, // مفعل (نعم/لا)
            'minimum_fare' => 3, // الحد الأدنى للأجرة (شيكل)
            'maximum_fare' => 5 // الحد الأقصى للأجرة (شيكل)
        ],
        'bank_transfer' => [ // التحويل البنكي
            'enabled' => true, // مفعل (نعم/لا)
            'banks' => [ // قائمة البنوك المدعومة
                'bank_of_palestine' => [
                    'name' => 'بنك فلسطين',
                    'account_number' => 'PS12 5454 0000 1234 5678 901', // رقم الحساب
                    'swift_code' => 'PALSPS22' // كود سويفت
                ],
                'arab_bank' => [
                    'name' => 'البنك العربي',
                    'account_number' => 'JO94 ARAB 1390 0000 0000 0000 0000',
                    'swift_code' => 'ARABJOAX'
                ],
                'cairo_amman_bank' => [
                    'name' => 'بنك القاهرة عمان',
                    'account_number' => 'JO71 CAAB 1310 0000 0000 0000 0000',
                    'swift_code' => 'CAABJOAX'
                ]
            ],
            'student_discount' => 10 // نسبة خصم الطلاب (%)
        ],
        'Reflect_pay' => [ // نظام الدفع الإلكتروني Reflect
            'enabled' => true, // مفعل (نعم/لا)
            'api_url' => 'https://api.Reflect.pay', // رابط API للخدمة
            'api_key' => 'rf_sk_live_XXXXXXXXXXXXXXXX', // مفتاح API (يجب تغييره في بيئة الإنتاج)
            'first_ride_discount' => 15, // خصم الرحلة الأولى (%)
            'max_discount' => 20 // أقصى نسبة خصم (%)
        ]
    ];
    
    // إعدادات تتبع الباصات
    const TRACKING_SETTINGS = [
        'update_interval' => 30, // الفترة الزمنية لتحديث الموقع (بالثواني)
        'max_buses_per_route' => 5, // الحد الأقصى للباصات في كل خط
        'bus_capacity' => 45, // سعة الباص (عدد الركاب)
        'fare_per_station' => 1 // الأجرة لكل محطة (شيكل)
    ];
    
    // مواقع الجامعات (إحداثيات للخرائط)
    const UNIVERSITY_LOCATIONS = [
        'an_najah_old_campus' => [
            'name' => 'جامعة النجاح - الحرم القديم',
            'latitude' => 32.2222, // خط العرض
            'longitude' => 35.2597, // خط الطول
            'color' => '#8a9a5b' // اللون المستخدم في الخريطة
        ],
        'an_najah_new_campus' => [
            'name' => 'جامعة النجاح - الحرم الجديد',
            'latitude' => 32.2286,
            'longitude' => 35.2625,
            'color' => '#b8860b'
        ],
        'palestinian_academy' => [
            'name' => 'الأكاديمية الفلسطينية',
            'latitude' => 32.2175,
            'longitude' => 35.2578,
            'color' => '#d2691e'
        ]
    ];
    
    // الدوارات الرئيسية في نابلس
    const ROUNDABOUTS = [
        'martyrs_roundabout' => [
            'name' => 'دوار الشهداء',
            'latitude' => 32.2219,
            'longitude' => 35.2611
        ],
        'manara_roundabout' => [
            'name' => 'دوار المنارة',
            'latitude' => 32.2200,
            'longitude' => 35.2600
        ],
        'ben_zian_roundabout' => [
            'name' => 'دوار بن زيان',
            'latitude' => 32.2189,
            'longitude' => 35.2589
        ],
        'jericho_roundabout' => [
            'name' => 'دوار أريحا',
            'latitude' => 32.2156,
            'longitude' => 35.2556
        ],
        'najah_roundabout' => [
            'name' => 'دوار النجاح',
            'latitude' => 32.2264,
            'longitude' => 35.2614
        ]
    ];
    
    // تهيئة خطوط الباصات
    public static function getRoutes() {
        return [
            [
                'id' => 1, // المعرف الفريد
                'number' => '١', // رقم الخط (بالعربية)
                'name' => 'خط رفيديا - جامعة النجاح - دوار الشهداء', // اسم الخط
                'path' => 'رفيديا ← دوار بنزيان ← فيصل ← جامعة النجاح ← دوار الشهداء', // مسار الخط
                'active_buses' => 4, // عدد الباصات النشطة حالياً
                'avg_time' => '15 د', // متوسط وقت الرحلة
                'color' => '#8a9a5b', // لون الخط في الخريطة
                'stations' => [ // قائمة المحطات
                    ['id' => 's1', 'name' => 'مستشفى رفيديا', 'x' => 15, 'y' => 20], // x,y إحداثيات على الخريطة
                    ['id' => 's2', 'name' => 'دوار بنزيان', 'x' => 25, 'y' => 30],
                    ['id' => 's3', 'name' => 'شارع فيصل', 'x' => 35, 'y' => 40],
                    ['id' => 's4', 'name' => 'جامعة النجاح - الحرم القديم', 'x' => 45, 'y' => 50],
                    ['id' => 's5', 'name' => 'دوار الشهداء', 'x' => 55, 'y' => 60],
                    ['id' => 's6', 'name' => 'سوق البلد', 'x' => 65, 'y' => 65]
                ]
            ],
            // ... الخطوط الأخرى بنفس الهيكل
            [
                'id' => 2,
                'number' => '٢',
                'name' => 'خط عسكر - الأكاديمية - الحرم الجديد',
                'path' => 'عسكر ← المخفية ← الأكاديمية ← جامعة النجاح الجديدة',
                'active_buses' => 3,
                'avg_time' => '20 د',
                'color' => '#b8860b',
                'stations' => [
                    ['id' => 's7', 'name' => 'حي عسكر', 'x' => 20, 'y' => 70],
                    ['id' => 's8', 'name' => 'حي المخفية', 'x' => 30, 'y' => 65],
                    ['id' => 's9', 'name' => 'الأكاديمية الفلسطينية', 'x' => 45, 'y' => 60],
                    ['id' => 's10', 'name' => 'كلية التكنولوجيا', 'x' => 55, 'y' => 55],
                    ['id' => 's11', 'name' => 'جامعة النجاح - الحرم الجديد', 'x' => 70, 'y' => 50]
                ]
            ],
            [
                'id' => 3,
                'number' => '٣',
                'name' => 'خط بلاطة - رأس العين - دوار المنارة',
                'path' => 'بلاطة ← رأس العين ← دوار المنارة ← وسط البلد',
                'active_buses' => 2,
                'avg_time' => '18 د',
                'color' => '#d2691e',
                'stations' => [
                    ['id' => 's12', 'name' => 'بلاطة البلد', 'x' => 25, 'y' => 80],
                    ['id' => 's13', 'name' => 'رأس العين', 'x' => 40, 'y' => 75],
                    ['id' => 's14', 'name' => 'دوار المنارة', 'x' => 55, 'y' => 70],
                    ['id' => 's15', 'name' => 'وسط البلد', 'x' => 65, 'y' => 65]
                ]
            ],
            [
                'id' => 4,
                'number' => '٤',
                'name' => 'خط دوار أريحا - الجماعين - سبسطية',
                'path' => 'دوار أريحا ← بيت إيبا ← الجماعين ← سبسطية',
                'active_buses' => 3,
                'avg_time' => '25 د',
                'color' => '#228b22',
                'stations' => [
                    ['id' => 's16', 'name' => 'دوار أريحا', 'x' => 10, 'y' => 30],
                    ['id' => 's17', 'name' => 'بيت إيبا', 'x' => 20, 'y' => 40],
                    ['id' => 's18', 'name' => 'جماعين', 'x' => 35, 'y' => 50],
                    ['id' => 's19', 'name' => 'سبسطية', 'x' => 50, 'y' => 60],
                    ['id' => 's20', 'name' => 'دوار الشهداء', 'x' => 60, 'y' => 65]
                ]
            ],
            [
                'id' => 5,
                'number' => '٥',
                'name' => 'خط دوار النجاح - الطوار - الصبّان',
                'path' => 'دوار النجاح ← حي الطوار ← حي الصبّان ← رفيديا',
                'active_buses' => 2,
                'avg_time' => '22 د',
                'color' => '#5d8aa8',
                'stations' => [
                    ['id' => 's21', 'name' => 'دوار جامعة النجاح', 'x' => 50, 'y' => 45],
                    ['id' => 's22', 'name' => 'حي الطوار', 'x' => 40, 'y' => 55],
                    ['id' => 's23', 'name' => 'حي الصبّان', 'x' => 30, 'y' => 65],
                    ['id' => 's24', 'name' => 'رفيديا', 'x' => 20, 'y' => 75]
                ]
            ]
        ];
    }
    
    // دالة الاتصال بقاعدة البيانات
    public static function connect() {
        try {
            // إنشاء DSN (مصدر البيانات)
            $dsn = "mysql:host=" . self::DB_HOST . ";dbname=" . self::DB_NAME . ";charset=utf8mb4";
            
            // إنشاء كائن PDO للاتصال
            $pdo = new PDO($dsn, self::DB_USER, self::DB_PASS);
            
            // تعيين إعدادات PDO
            $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION); // عرض الأخطاء
            $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC); // نمط جلب البيانات الافتراضي
            
            return $pdo;
        } catch (PDOException $e) {
            // في حالة فشل الاتصال، عرض رسالة الخطأ
            die("Connection failed: " . $e->getMessage());
        }
    }
    
    // دالة تهيئة جداول قاعدة البيانات
    public static function initializeDatabase() {
        $pdo = self::connect(); // الاتصال بقاعدة البيانات
        
        // إنشاء جدول المستخدمين
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS users (
                id INT PRIMARY KEY AUTO_INCREMENT, -- المعرف التلقائي
                full_name VARCHAR(100) NOT NULL, -- الاسم الكامل
                phone_number VARCHAR(20) UNIQUE NOT NULL, -- رقم الهاتف (فريد)
                email VARCHAR(100), -- البريد الإلكتروني (اختياري)
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- وقت الإنشاء
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP -- وقت التحديث
            )
        ");
        
        // إنشاء جدول البطاقات الذكية
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS smart_cards (
                id INT PRIMARY KEY AUTO_INCREMENT,
                card_number VARCHAR(16) UNIQUE NOT NULL, -- رقم البطاقة (فريد)
                user_id INT NOT NULL, -- معرف المستخدم المالك
                balance DECIMAL(10,2) DEFAULT 0.00, -- الرصيد
                expiry_date DATE NOT NULL, -- تاريخ الانتهاء
                status ENUM('active', 'inactive', 'blocked') DEFAULT 'active', -- حالة البطاقة
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE -- مفتاح خارجي مع حذف متسلسل
            )
        ");
        
        // إنشاء جدول خطوط الباصات
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS bus_routes (
                id INT PRIMARY KEY AUTO_INCREMENT,
                route_number VARCHAR(10) UNIQUE NOT NULL, -- رقم الخط (فريد)
                route_name VARCHAR(100) NOT NULL, -- اسم الخط
                route_path TEXT NOT NULL, -- مسار الخط
                color VARCHAR(7) DEFAULT '#8a9a5b', -- لون الخط
                is_active BOOLEAN DEFAULT TRUE, -- هل الخط مفعل؟
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ");
        
        // إنشاء جدول محطات الباصات
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS bus_stations (
                id INT PRIMARY KEY AUTO_INCREMENT,
                route_id INT NOT NULL, -- معرف الخط
                station_name VARCHAR(100) NOT NULL, -- اسم المحطة
                station_order INT NOT NULL, -- ترتيب المحطة في الخط
                latitude DECIMAL(10,8), -- خط العرض
                longitude DECIMAL(11,8), -- خط الطول
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (route_id) REFERENCES bus_routes(id) ON DELETE CASCADE
            )
        ");
        
        // إنشاء جدول الباصات
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS buses (
                id INT PRIMARY KEY AUTO_INCREMENT,
                bus_number VARCHAR(20) UNIQUE NOT NULL, -- رقم الباص (فريد)
                route_id INT NOT NULL, -- معرف الخط
                driver_name VARCHAR(100), -- اسم السائق
                current_latitude DECIMAL(10,8), -- الموقع الحالي (خط العرض)
                current_longitude DECIMAL(11,8), -- الموقع الحالي (خط الطول)
                current_passengers INT DEFAULT 0, -- عدد الركاب الحاليين
                max_capacity INT DEFAULT 45, -- السعة القصوى
                status ENUM('active', 'inactive', 'maintenance') DEFAULT 'active', -- حالة الباص
                last_update TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- آخر تحديث
                FOREIGN KEY (route_id) REFERENCES bus_routes(id)
            )
        ");
        
        // إنشاء جدول المعاملات المالية
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS transactions (
                id INT PRIMARY KEY AUTO_INCREMENT,
                user_id INT, -- معرف المستخدم (قد يكون NULL للدفع النقدي)
                card_id INT, -- معرف البطاقة (للدفع الإلكتروني)
                bus_id INT, -- معرف الباص
                amount DECIMAL(10,2) NOT NULL, -- المبلغ
                payment_method ENUM('cash', 'bank', 'Reflect', 'card') NOT NULL, -- طريقة الدفع
                transaction_type ENUM('fare', 'recharge', 'refund') NOT NULL, -- نوع المعاملة
                status ENUM('pending', 'completed', 'failed') DEFAULT 'pending', -- حالة المعاملة
                transaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- تاريخ المعاملة
                FOREIGN KEY (user_id) REFERENCES users(id),
                FOREIGN KEY (card_id) REFERENCES smart_cards(id),
                FOREIGN KEY (bus_id) REFERENCES buses(id)
            )
        ");
        
        // إنشاء جدول التقييمات
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS reviews (
                id INT PRIMARY KEY AUTO_INCREMENT,
                user_id INT, -- معرف المستخدم
                bus_id INT, -- معرف الباص
                route_id INT, -- معرف الخط
                rating INT CHECK (rating >= 1 AND rating <= 5), -- التقييم (من 1 إلى 5)
                review_text TEXT, -- نص التقييم
                categories JSON, -- فئات التقييم (كبيانات JSON)
                is_approved BOOLEAN DEFAULT FALSE, -- هل التقييم معتمد؟
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id),
                FOREIGN KEY (bus_id) REFERENCES buses(id),
                FOREIGN KEY (route_id) REFERENCES bus_routes(id)
            )
        ");
        
        // إنشاء جدول طرق الدفع
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS payment_methods (
                id INT PRIMARY KEY AUTO_INCREMENT,
                method_name VARCHAR(50) UNIQUE NOT NULL, -- اسم طريقة الدفع
                method_icon VARCHAR(50), -- أيقونة الطريقة
                is_active BOOLEAN DEFAULT TRUE, -- هل الطريقة مفعلة؟
                description TEXT, -- وصف الطريقة
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ");
        
        return true; // إرجاع نجاح العملية
    }
    
    // دالة للحصول على إعدادات التطبيق
    public static function getAppSettings() {
        return [
            'name' => self::APP_NAME,
            'version' => self::APP_VERSION,
            'environment' => self::APP_ENV,
            'university_locations' => self::UNIVERSITY_LOCATIONS,
            'roundabouts' => self::ROUNDABOUTS,
            'tracking_settings' => self::TRACKING_SETTINGS
        ];
    }
    
    // دالة للحصول على إعدادات الدفع
    public static function getPaymentConfig() {
        return self::PAYMENT_CONFIG;
    }
}

// صنف مساعد للردود عبر API
class APIResponse {
    // دالة الرد الناجح
    public static function success($data = null, $message = 'تمت العملية بنجاح') {
        header('Content-Type: application/json'); // تعيين نوع المحتوى
        echo json_encode([
            'success' => true, // نجاح العملية
            'message' => $message, // رسالة النجاح
            'data' => $data, // البيانات المرجعة
            'timestamp' => time() // الطابع الزمني
        ]);
        exit; // إنهاء التنفيذ
    }
    
    // دالة الرد بالفشل
    public static function error($message = 'حدث خطأ', $code = 400) {
        http_response_code($code); // تعيين كود حالة HTTP
        header('Content-Type: application/json');
        echo json_encode([
            'success' => false, // فشل العملية
            'message' => $message, // رسالة الخطأ
            'error_code' => $code, // كود الخطأ
            'timestamp' => time()
        ]);
        exit;
    }
    
    // دالة الرد بأخطاء التحقق
    public static function validationError($errors) {
        self::error('خطأ في التحقق من البيانات', 422); // كود 422: Unprocessable Entity
    }
}

// صنف مساعد للمصادقة
class Auth {
    // دالة إنشاء توكن للمستخدم
    public static function generateToken($userId) {
        $payload = [
            'user_id' => $userId, // معرف المستخدم
            'iat' => time(), // وقت الإنشاء (issued at)
            'exp' => time() + (86400 * 7) // وقت الانتهاء (7 أيام)
        ];
        
        // في التطبيق الحقيقي، استخدم مكتبة JWT مثل firebase/php-jwt
        // هذا مثال مبسط للتوضيح فقط
        return base64_encode(json_encode($payload));
    }
    
    // دالة التحقق من صحة التوكن
    public static function validateToken($token) {
        try {
            $decoded = json_decode(base64_decode($token), true);
            
            // التحقق من وجود التوكن وانتهاء الصلاحية
            if (!$decoded || !isset($decoded['exp']) || $decoded['exp'] < time()) {
                return false; // التوكن غير صالح أو منتهي الصلاحية
            }
            
            return $decoded['user_id']; // إرجاع معرف المستخدم
        } catch (Exception $e) {
            return false; // في حالة حدوث أي خطأ
        }
    }
}

// تهيئة قاعدة البيانات عند التشغيل الأول
// يمكن استدعاء هذه الدالة عن طريق زيارة الرابط: ?init_db=true
if (isset($_GET['init_db']) && $_GET['init_db'] === 'true') {
    if (DatabaseConfig::initializeDatabase()) {
        echo "Database initialized successfully!";
    } else {
        echo "Database initialization failed!";
    }
    exit;
}
?>