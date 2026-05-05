
import { LightingStyle, CameraPerspective, AspectRatio, ControllerSlider } from './types';

export const LIGHTING_STYLES: { value: LightingStyle; label: string; arLabel: string }[] = [
  { value: 'Natural Light', label: 'Natural Light', arLabel: 'إضاءة طبيعية' },
  { value: 'Studio Light', label: 'Studio Light', arLabel: 'إضاءة استوديو' },
  { value: 'Golden Hour', label: 'Golden Hour', arLabel: 'الساعة الذهبية' },
  { value: 'Blue Hour', label: 'Blue Hour', arLabel: 'الساعة الزرقاء' },
  { value: 'Cinematic', label: 'Cinematic', arLabel: 'سينمائي' },
  { value: 'Dramatic', label: 'Dramatic', arLabel: 'درامي' },
];

export const CAMERA_PERSPECTIVES: { value: CameraPerspective; label: string; arLabel: string }[] = [
  { value: 'Front View', label: 'Front View', arLabel: 'منظور أمامي' },
  { value: 'Top View', label: 'Top View', arLabel: 'منظور علوي' },
  { value: 'Side View', label: 'Side View', arLabel: 'منظور جانبي' },
  { value: '45° Angle', label: '45° Angle', arLabel: 'زاوية 45 درجة' },
  { value: 'Close-up', label: 'Close-up', arLabel: 'لقطة قريبة' },
  { value: 'Macro Shot', label: 'Macro Shot', arLabel: 'لقطة ماكرو' },
];

export const ASPECT_RATIOS: { value: AspectRatio; label: string; arLabel: string }[] = [
  { value: '16:9', label: 'Landscape (16:9)', arLabel: 'عرضي (16:9)' },
  { value: '9:16', label: 'Portrait (9:16)', arLabel: 'طولي (9:16)' },
  { value: '4:3', label: 'Classic (4:3)', arLabel: 'كلاسيكي (4:3)' },
  { value: '3:4', label: 'Classic Portrait (3:4)', arLabel: 'طولي كلاسيكي (3:4)' },
  { value: '1:1', label: 'Square (1:1)', arLabel: 'ربع (1:1)' },
];

// --- New constants for Photoshoot Director ---
export const MAX_SHOT_SELECTION = 6;

export const SHOT_TYPES: { category: string; arCategory: string; types: { en: string; ar: string }[] }[] = [
  {
    category: 'Shot Angle',
    arCategory: 'زاوية اللقطة',
    types: [
        { en: 'Close-Up', ar: 'لقطة قريبة' },
        { en: 'Medium Shot', ar: 'لقطة متوسطة' },
        { en: 'Full Shot', ar: 'لقطة كاملة' },
        { en: 'High Angle', ar: 'زاوية عالية' },
        { en: 'Low Angle', ar: 'زاوية منخفضة' },
        { en: 'Dutch Angle', ar: 'زاوية مائلة' },
        { en: 'Top-Down Shot', ar: 'لقطة من الأعلى' },
        { en: 'Macro Shot', ar: 'لقطة ماكرو' },
        { en: 'Eye-Level Shot', ar: 'لقطة بمستوى العين' },
        { en: 'Worm\'s-Eye View', ar: 'منظور من الأسفل' },
        { en: 'Detailed Texture Shot', ar: 'لقطة تفصيلية' },
        { en: 'Symmetrical Front-On', ar: 'لقطة أمامية متناظرة' },
        { en: 'Dynamic 3/4 Angle', ar: 'زاوية 3/4 ديناميكية' },
        { en: 'Hero Shot (Slightly Low Angle)', ar: 'لقطة بطل (زاوية منخفضة قليلاً)' }
    ]
  },
  {
    category: 'Product in Action / Use Case',
    arCategory: 'المنتج في العمل / حالة الاستخدام',
    types: [
        { en: 'Lifestyle: Model Interacting with Product', ar: 'نمط الحياة: عارضة تتفاعل مع المنتج' },
        { en: 'Dynamic Motion Shot (Pouring/Spraying)', ar: 'لقطة حركة ديناميكية (صب/رش)' },
        { en: 'Close-up on Product Usage', ar: 'لقطة قريبة لاستخدام المنتج' },
        { en: 'Product in its Intended Setting (e.g., Kitchen, Gym)', ar: 'المنتج في مكانه المخصص (مثل المطعم، النادي)' },
        { en: 'Product as part of a Daily Routine', ar: 'المنتج كجزء من الروتين اليومي' },
        { en: 'With hands, showing usage', ar: 'مع الأيدي، توضح الاستخدام' },
        { en: 'On a creative desk', ar: 'على مكتب إبداعي' },
        { en: 'In a travel setting (e.g., backpack)', ar: 'في وضعية سفر (مثل حقيبة الظهر)' },
        { en: 'As part of a flat lay composition', ar: 'كجزء من تكوين مسطح' },
        { en: 'During a fitness activity', ar: 'أثناء نشاط لياقة' },
        { en: 'In a cozy home environment', ar: 'في بيئة منزلية مريحة' },
        { en: 'Unboxing experience', ar: 'تجربة فتح الصندوق' },
        { en: 'On Cafe Table (Hands Nearby)', ar: 'على طاولة مقهى (يدين قريبتين)' },
        { en: 'Held by Model (Close-up)', ar: 'ممسوك من قبل عارضة (لقطة قريبة)' },
    ]
  },
  {
    category: 'Environment & Style',
    arCategory: 'البيئة والنمط',
    types: [
        { en: 'On a Modern Kitchen Counter', ar: 'على منضدة مطبخ حديثة' },
        { en: 'On a Sandy Beach', ar: 'على شاطئ رملي' },
        { en: 'On a Rustic Wooden Table', ar: 'على طاولة خشبية ريفية' },
        { en: 'In a Lush Green Forest', ar: 'في غابة خضراء مورقة' },
        { en: 'On a windowsill (morning light)', ar: 'على حافة نافذة (ضوء الصباح)' },
        { en: 'In nature (with dew drops)', ar: 'في الطبيعة (مع قطرات الندى)' },
        { en: 'Splash Shot', ar: 'لقطة رشاش' },
        { en: 'Minimalist Studio (Gradient Background)', ar: 'استوديو بسيط (خلفية متدرجة)' },
        { en: 'On a Marble Surface', ar: 'على سطح رخامي' },
        { en: 'Floating in Mid-Air (Surreal)', ar: 'يطفو في الهواء (سريالي)' },
        { en: 'Amidst Urban Cityscape (Bokeh)', ar: 'وسط مناظر المدينة الحضرية (بوكيه)' },
        { en: 'On a bed of flowers', ar: 'على سرير من الزهور' },
        { en: 'With Geometric Shapes & Shadows', ar: 'مع أشكال وظلال هندسية' },
        { en: 'Neon-lit Cyberpunk Setting', ar: 'وضعية سايبربانك بإضاءة نيون' },
        { en: 'Luxury Velvet Background', ar: 'خلفية مخملية فاخرة' },
        { en: 'Submerged in Water', ar: 'مغمور في الماء' },
        { en: 'Industrial Concrete Background', ar: 'خلفية خرسانية صناعية' },
        { en: 'Packaging Shot', ar: 'لقطة التغليف' }
    ]
  }
];

// --- New constants for Voice Over Studio ---
export const VOICES: { value: string; label: string; arLabel: string; description: string; arDescription: string; gender: 'Male' | 'Female' }[] = [
  { value: 'Kore', label: 'Kore', arLabel: 'كور', description: 'Professional & Clear', arDescription: 'احترافي وواضح', gender: 'Female' },
  { value: 'Puck', label: 'Puck', arLabel: 'بوك', description: 'Energetic & Youthful', arDescription: 'نشط وشبابي', gender: 'Male' },
  { value: 'Charon', label: 'Charon', arLabel: 'شارون', description: 'Deep & Authoritative', arDescription: 'عميق وموثوق', gender: 'Male' },
  { value: 'Fenrir', label: 'Fenrir', arLabel: 'فنرير', description: 'Warm & Narrative', arDescription: 'دافئ وسردي', gender: 'Male' },
  { value: 'Zephyr', label: 'Zephyr', arLabel: 'زيفر', description: 'Calm & Soothing', arDescription: 'هادئ ومريح', gender: 'Male' },
  { value: 'Despina', label: 'Despina', arLabel: 'ديسبينا', description: 'Clear & Melodic', arDescription: 'واضح وموسيقي', gender: 'Female' },
  { value: 'Orus', label: 'Orus', arLabel: 'أوروس', description: 'Crisp & Announcer', arDescription: 'هش ومذيع', gender: 'Male' },
  { value: 'Leda', label: 'Leda', arLabel: 'ليدا', description: 'Elegant & Sophisticated', arDescription: 'أنيق ومتطور', gender: 'Female' },
  { value: 'Gacrux', label: 'Gacrux', arLabel: 'جاكروكس', description: 'Powerful & Bold', arDescription: 'قوي وجريء', gender: 'Male' },
  { value: 'Umbriel', label: 'Umbriel', arLabel: 'أومبريل', description: 'Grounded & Natural', arDescription: 'طبيعي ومتزن', gender: 'Female' },
  { value: 'Selima', label: 'Selima (Tunisian)', arLabel: 'سليمة (تونسية)', description: 'Clear & Smooth Tunisian Dialect', arDescription: 'لهجة تونسية واضحة وسلسة', gender: 'Female' },
  { value: 'Yassine', label: 'Yassine (Tunisian)', arLabel: 'ياسين (توني)', description: 'Professional Tunisian Male voice', arDescription: 'صوت ذكر تونسي احترافي', gender: 'Male' },
];

// --- Constants for Controller Studio ---
export const CONTROLLER_SLIDERS: ControllerSlider[] = [
    // Face Category
    { id: 'smile', label: 'Smile', arLabel: 'ابتسامة', value: 0, min: -1, max: 1, step: 0.1, category: 'Face', arCategory: 'الوجه' },
    { id: 'frown', label: 'Frown', arLabel: 'عبوس', value: 0, min: 0, max: 1, step: 0.1, category: 'Face', arCategory: 'الوجه' },
    { id: 'mouth_open', label: 'Mouth Open', arLabel: 'فتح الفم', value: 0, min: 0, max: 1, step: 0.1, category: 'Face', arCategory: 'الوجه' },
    { id: 'wink_left', label: 'Wink Left', arLabel: 'غمزة يسار', value: 0, min: 0, max: 1, step: 0.1, category: 'Face', arCategory: 'الوجه' },
    { id: 'wink_right', label: 'Wink Right', arLabel: 'غمزة يمين', value: 0, min: 0, max: 1, step: 0.1, category: 'Face', arCategory: 'الوجه' },
    { id: 'eyebrow_raise', label: 'Eyebrow Raise', arLabel: 'رفع الحاجب', value: 0, min: -1, max: 1, step: 0.1, category: 'Face', arCategory: 'الوجه' },
    { id: 'squint', label: 'Squint', arLabel: 'تضييق العين', value: 0, min: 0, max: 1, step: 0.1, category: 'Face', arCategory: 'الوجه' },
    { id: 'eye_direction', label: 'Eye Direction', arLabel: 'اتجاه العين', value: 0, min: -1, max: 1, step: 0.1, category: 'Face', arCategory: 'الوجه' },
    { id: 'age', label: 'Age', arLabel: 'العمر', value: 0, min: -1, max: 1, step: 0.1, category: 'Face', arCategory: 'الوجه' },
    
    // Head Category
    { id: 'head_pitch', label: 'Head Pitch (Up/Down)', arLabel: 'إمالة الرأس (أعلى/أسفل)', value: 0, min: -1, max: 1, step: 0.1, category: 'Head', arCategory: 'الرأس' },
    { id: 'head_yaw', label: 'Head Yaw (Left/Right)', arLabel: 'دوران الرأس (يسار/يمين)', value: 0, min: -1, max: 1, step: 0.1, category: 'Head', arCategory: 'الرأس' },
    { id: 'head_roll', label: 'Head Roll', arLabel: 'تمايل الرأس', value: 0, min: -1, max: 1, step: 0.1, category: 'Head', arCategory: 'الرأس' },

    // Body Category
    { id: 'body_turn', label: 'Body Turn', arLabel: 'دوران الجسم', value: 0, min: -1, max: 1, step: 0.1, category: 'Body', arCategory: 'الجسم' },
    { id: 'shoulder_shrug', label: 'Shoulder Shrug', arLabel: 'هز الأكتاف', value: 0, min: 0, max: 1, step: 0.1, category: 'Body', arCategory: 'الجسم' },

    // Retouch Category
    { id: 'skin_smooth', label: 'Skin Smoothing', arLabel: 'تنعيم البشرة', value: 0, min: 0, max: 1, step: 0.1, category: 'Retouch', arCategory: 'التحسين' },
    { id: 'brightness', label: 'Brightness', arLabel: 'السطوع', value: 0, min: -1, max: 1, step: 0.1, category: 'Retouch', arCategory: 'التحسين' },
    { id: 'contrast', label: 'Contrast', arLabel: 'التباين', value: 0, min: -1, max: 1, step: 0.1, category: 'Retouch', arCategory: 'التحسين' },
    { id: 'sharpness', label: 'Sharpness', arLabel: 'الحدة', value: 0, min: 0, max: 1, step: 0.1, category: 'Retouch', arCategory: 'التحسين' },
];
