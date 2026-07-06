import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'ساعة ذكية رياضية Ultra - إصدار أسود مطفي',
    description: 'ساعة ذكية رياضية متكاملة مقاومة للماء مع شاشة AMOLED قياس 1.96 بوصة ومراقبة نبضات القلب والأكسجين على مدار الساعة مع بطارية تدوم حتى 10 أيام.',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80',
    category: 'electronics',
    createdAt: Date.now() - 500000
  },
  {
    id: 'prod-2',
    title: 'سماعات بلوتوث لاسلكية الراقية - HIFI Sound',
    description: 'سماعات رأس لاسلكية بخاصية إلغاء الضوضاء النشطة الفائقة وصوت محيطي مجسم ثلاثي الأبعاد مع ميكروفون نقي للمكالمات الطويلة وتصميم مريح للأذن.',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    category: 'electronics',
    createdAt: Date.now() - 400000
  },
  {
    id: 'prod-3',
    title: 'عطر الفخامة العربي - العود والمسك الأسود',
    description: 'مزيج ساحر من دهن العود المعتق والمسك الفاخر مع لمحات من خشب الصندل والزعفران لثبات يدوم أكثر من 48 ساعة وإطلالة مهيبة في كل مناسبة.',
    price: 1250,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format&fit=crop&q=80',
    category: 'perfumes',
    createdAt: Date.now() - 300000
  },
  {
    id: 'prod-4',
    title: 'نظارة شمسية كلاسيكية - Black Carbon Frame',
    description: 'نظارة شمسية بعدسات مستقطبة (Polarized) مئة بالمئة تحمي من الأشعة فوق البنفسجية وإطار من ألياف الكربون خفيف الوزن وعالي التحمل.',
    price: 950,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80',
    category: 'accessories',
    createdAt: Date.now() - 200000
  },
  {
    id: 'prod-5',
    title: 'محفظة جلدية ذكية - جلد طبيعي فاخر',
    description: 'محفظة ذكية لحفظ البطاقات والعملات الورقية مزودة بحماية RFID لمنع سرقة بيانات البطاقات الإلكترونية مع زر دفع ميكانيكي سريع للبطاقات.',
    price: 590,
    image: 'https://images.unsplash.com/photo-1627124118123-04e401096670?w=600&auto=format&fit=crop&q=80',
    category: 'accessories',
    createdAt: Date.now() - 100000
  }
];

export const CATEGORIES_LIST = [
  { id: 'all', name: 'كل المنتجات' },
  { id: 'electronics', name: 'إلكترونيات' },
  { id: 'fashion', name: 'ملابس وأزياء' },
  { id: 'perfumes', name: 'عطور وبخور' },
  { id: 'accessories', name: 'إكسسوارات' },
  { id: 'other', name: 'تصنيفات أخرى' }
];

export const WHATSAPP_NUMBER = '01021148192';
