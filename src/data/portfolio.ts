export type Category = 'print' | 'social' | 'men' | 'certs'

export type Project = {
  id: number
  title: string
  client: string
  image: string
  category: Category
  tags: string[]
  width: number
  height: number
  /** Print only: which book this cover belongs to — the page shows one section per book. */
  book?: BookKey
}

export type BookKey = 'majalis' | 'nabd' | 'nujum'
/** Book sections on the Book covers page, in this order. */
export const bookOrder: BookKey[] = ['nabd', 'majalis', 'nujum']

export const categories: { id: Category; label: string; count: number }[] = [
  { id: 'print', label: 'أغلفة الكتب', count: 10 },
  { id: 'social', label: 'السوشيال ميديا', count: 32 },
  { id: 'men', label: 'رجال عظام', count: 9 },
  { id: 'certs', label: 'شهادات التقدير', count: 9 },
]

export const projects: Project[] = [
  {
    id: 1,
    title: 'المجالس العلمية للحلقات النسائية',
    client: 'مركز الفردوس',
    image: 'assets/book-majalis-front.jpg',
    category: 'print',
    tags: ['books'],
    width: 1024,
    height: 768,
    book: 'majalis',
  },
  {
    id: 2,
    title: 'المجالس العلمية — المقدمة والإهداء',
    client: 'مركز الفردوس',
    image: 'assets/book-majalis-back.jpg',
    category: 'print',
    tags: ['books'],
    width: 1024,
    height: 768,
    book: 'majalis',
  },
  {
    id: 3,
    title: 'نبض السيرة — الغلاف الأمامي',
    client: 'د. صلاح أبو مسلم',
    image: 'assets/book-nabd-front.jpg',
    category: 'print',
    tags: ['covers', 'books'],
    width: 1024,
    height: 768,
    book: 'nabd',
  },
  {
    id: 4,
    title: 'نبض السيرة — الغلاف الخلفي',
    client: 'د. صلاح أبو مسلم',
    image: 'assets/book-nabd-back.jpg',
    category: 'print',
    tags: ['covers', 'books'],
    width: 1024,
    height: 768,
    book: 'nabd',
  },
  {
    id: 55,
    title: 'نبض السيرة — الغلاف كاملًا',
    client: 'د. صلاح أبو مسلم',
    image: 'assets/book-nabd-spread.webp',
    category: 'print',
    tags: ['covers', 'books'],
    width: 1600,
    height: 1126,
    book: 'nabd',
  },
  {
    id: 56,
    title: 'المجالس العلمية — الغلاف الأمامي',
    client: 'مركز الفردوس',
    image: 'assets/book-majalis-front-flat.webp',
    category: 'print',
    tags: ['covers', 'books'],
    width: 1127,
    height: 1600,
    book: 'majalis',
  },
  {
    id: 57,
    title: 'المجالس العلمية — الغلاف الخلفي',
    client: 'مركز الفردوس',
    image: 'assets/book-majalis-back-flat.webp',
    category: 'print',
    tags: ['covers', 'books'],
    width: 1127,
    height: 1600,
    book: 'majalis',
  },
  {
    id: 58,
    title: 'نظرة في النجوم — الغلاف الأمامي',
    client: 'د. صلاح أبو مسلم',
    image: 'assets/book-nujum-front.webp',
    category: 'print',
    tags: ['covers', 'books'],
    width: 1130,
    height: 1600,
    book: 'nujum',
  },
  {
    id: 59,
    title: 'نظرة في النجوم — الغلاف الخلفي',
    client: 'د. صلاح أبو مسلم',
    image: 'assets/book-nujum-back.webp',
    category: 'print',
    tags: ['covers', 'books'],
    width: 1131,
    height: 1600,
    book: 'nujum',
  },
  {
    id: 60,
    title: 'نظرة في النجوم — الغلاف كاملًا',
    client: 'د. صلاح أبو مسلم',
    image: 'assets/book-nujum-spread.webp',
    category: 'print',
    tags: ['covers', 'books'],
    width: 1600,
    height: 1082,
    book: 'nujum',
  },
  {
    id: 38,
    title: 'شهادة شكر وعرفان',
    client: 'مركز الفردوس',
    image: 'assets/cert-01.webp',
    category: 'certs',
    tags: ['certificates'],
    width: 1600,
    height: 1131,
  },
  {
    id: 39,
    title: 'شهادة حفظ القرآن الكريم',
    client: 'مركز الفردوس',
    image: 'assets/cert-02.webp',
    category: 'certs',
    tags: ['certificates'],
    width: 1600,
    height: 1131,
  },
  {
    id: 40,
    title: 'شهادة شكر وتقدير للحافظ',
    client: 'مركز الفردوس',
    image: 'assets/cert-03.webp',
    category: 'certs',
    tags: ['certificates'],
    width: 1600,
    height: 1131,
  },
  {
    id: 41,
    title: 'شهادة شكر وتقدير للطالب',
    client: 'مركز الفردوس',
    image: 'assets/cert-04.webp',
    category: 'certs',
    tags: ['certificates'],
    width: 1600,
    height: 1131,
  },
  {
    id: 42,
    title: 'شهادة شكر وتقدير — حضانة الفردوس للغات',
    client: 'أكاديمية الفردوس',
    image: 'assets/cert-05.webp',
    category: 'certs',
    tags: ['certificates'],
    width: 1600,
    height: 1131,
  },
  {
    id: 43,
    title: 'إجازة حفظ القرآن والإذن بالتحفيظ',
    client: 'مركز الفردوس',
    image: 'assets/cert-06.webp',
    category: 'certs',
    tags: ['certificates'],
    width: 1600,
    height: 1131,
  },
  {
    id: 44,
    title: 'شهادة تقدير وتفوق',
    client: 'أكاديمية الفردوس للتدريب',
    image: 'assets/cert-07.webp',
    category: 'certs',
    tags: ['certificates'],
    width: 1600,
    height: 1131,
  },
  {
    id: 45,
    title: 'شهادة حفظ القرآن الكريم — الإصدار الثاني',
    client: 'مركز الفردوس',
    image: 'assets/cert-08.webp',
    category: 'certs',
    tags: ['certificates'],
    width: 1600,
    height: 1131,
  },
  {
    id: 46,
    title: 'شهادة شكر وتقدير للمعلم',
    client: 'مركز الفردوس',
    image: 'assets/cert-09.webp',
    category: 'certs',
    tags: ['certificates'],
    width: 1600,
    height: 1131,
  },
  {
    id: 18,
    title: 'مسجد الفردوس — أسوان الجديدة',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-mosque.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 1081,
    height: 1350,
  },
  {
    id: 19,
    title: 'جمعتكم مباركة — دعاء الجمعة',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-jummah-dua.webp',
    category: 'social',
    tags: ['posts'],
    width: 1080,
    height: 1350,
  },
  {
    id: 20,
    title: 'جمعة مباركة — تقبل الله منا ومنكم',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-jummah-taqabbal.webp',
    category: 'social',
    tags: ['posts'],
    width: 1080,
    height: 1350,
  },
  {
    id: 21,
    title: 'أثر ثواب — من المهارة إلى التمكين',
    client: 'مؤسسة ثواب للتنمية',
    image: 'assets/social-thawab-impact.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 675,
    height: 1350,
  },
  {
    id: 22,
    title: 'جمعة مباركة — الأحزاب ٥٦',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-jummah-ahzab.webp',
    category: 'social',
    tags: ['posts'],
    width: 1080,
    height: 1350,
  },
  {
    id: 23,
    title: '٣٠ معتمراً إلى بيت الله الحرام',
    client: 'مؤسسة ثواب للتنمية',
    image: 'assets/social-thawab-umrah.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 1080,
    height: 1350,
  },
  {
    id: 24,
    title: 'استبيان رواق الفردوس الأزهري',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-riwaq.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 1080,
    height: 1350,
  },
  {
    id: 25,
    title: 'حملة الـ ١٠٠٠ بطانية',
    client: 'مؤسسة ثواب للتنمية',
    image: 'assets/social-thawab-blankets.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 1084,
    height: 1350,
  },
  {
    id: 26,
    title: 'انطلاق رحلة ٢٠ أكتوبر',
    client: 'الفردوس للحج والعمرة',
    image: 'assets/social-firdaws-hajj-trip.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 954,
    height: 1350,
  },
  {
    id: 27,
    title: 'نسعد بتواصلكم',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-contact.webp',
    category: 'social',
    tags: ['posts'],
    width: 1107,
    height: 1350,
  },
  {
    id: 28,
    title: 'بين عقلك وهواك',
    client: 'د. صلاح أبو مسلم',
    image: 'assets/social-salah-mind.webp',
    category: 'social',
    tags: ['posts'],
    width: 759,
    height: 1350,
  },
  {
    id: 29,
    title: 'زاد الداعي — رب زدني علماً',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-zad.webp',
    category: 'social',
    tags: ['posts'],
    width: 1350,
    height: 1350,
  },
  {
    id: 47,
    title: 'رمضان مبارك',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-ramadan.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 1350,
    height: 1350,
  },
  {
    id: 48,
    title: 'عيد مبارك — ثواب',
    client: 'مؤسسة ثواب للتنمية',
    image: 'assets/social-thawab-eid.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 1350,
    height: 1350,
  },
  {
    id: 49,
    title: 'جمعة مباركة — مسجد الفردوس',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-jummah-mosque.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 1166,
    height: 1350,
  },
  {
    id: 50,
    title: 'جمعة مباركة — المصحف',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-jummah-mushaf.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 1350,
    height: 1350,
  },
  {
    id: 51,
    title: 'فصول القراءة والكتابة للنساء',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-literacy.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 1350,
    height: 1350,
  },
  {
    id: 52,
    title: 'قد يخسر فريقك المباراة',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-match.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 1350,
    height: 1350,
  },
  {
    id: 53,
    title: 'وقل رب ارحمهما',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-parents.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 954,
    height: 1350,
  },
  {
    id: 54,
    title: 'حضانة الفردوس — تواصلكم يسعدنا',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-nursery.webp',
    category: 'social',
    tags: ['campaigns'],
    width: 1350,
    height: 1350,
  },
  {
    id: 5,
    title: 'سلسلة جمعة الفردوس',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-jummah.jpg',
    category: 'social',
    tags: ['posts'],
    width: 1024,
    height: 1024,
  },
  {
    id: 6,
    title: 'سلسلة انتيار الفردوس',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-intaziru.jpg',
    category: 'social',
    tags: ['posts'],
    width: 1024,
    height: 1024,
  },
  {
    id: 7,
    title: 'سلسلة لمسات الفردوس',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-lamasat.jpg',
    category: 'social',
    tags: ['posts'],
    width: 1024,
    height: 1024,
  },
  {
    id: 8,
    title: 'سلسلة جمعة الفردوس — الجزء الثاني',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-jummah2.jpg',
    category: 'social',
    tags: ['posts'],
    width: 1024,
    height: 1024,
  },
  {
    id: 9,
    title: 'نصائح الفردوس',
    client: 'مركز الفردوس',
    image: 'assets/social-ferdaws-tips.jpg',
    category: 'social',
    tags: ['posts', 'campaigns'],
    width: 1024,
    height: 1024,
  },
  {
    id: 10,
    title: 'تصميم العيد',
    client: 'مركز الفردوس',
    image: 'assets/social-eid.jpg',
    category: 'social',
    tags: ['campaigns'],
    width: 1024,
    height: 1024,
  },
  {
    id: 11,
    title: 'جمعة',
    client: 'مركز الفردوس',
    image: 'assets/social-jummah.jpg',
    category: 'social',
    tags: ['posts'],
    width: 1024,
    height: 1024,
  },
  {
    id: 12,
    title: 'فرصة',
    client: 'مركز الفردوس',
    image: 'assets/social-forsa.jpg',
    category: 'social',
    tags: ['posts'],
    width: 1024,
    height: 1024,
  },
  {
    id: 13,
    title: 'كفالة',
    client: 'مركز الفردوس',
    image: 'assets/social-kafala.jpg',
    category: 'social',
    tags: ['posts'],
    width: 1024,
    height: 1024,
  },
  {
    id: 14,
    title: 'مسابقة',
    client: 'مركز الفردوس',
    image: 'assets/social-musabaqa.jpg',
    category: 'social',
    tags: ['contests'],
    width: 1024,
    height: 1024,
  },
  {
    id: 15,
    title: 'بوستر سعد بن معاذ',
    client: 'سعد بن معاذ',
    image: 'assets/men-saad.webp',
    category: 'men',
    tags: ['campaigns', 'posts'],
    width: 1012,
    height: 1350,
  },
  {
    id: 30,
    title: 'السفير — مصعب بن عمير',
    client: 'مركز الفردوس',
    image: 'assets/men-musab.webp',
    category: 'men',
    tags: ['posts'],
    width: 1080,
    height: 1350,
  },
  {
    id: 31,
    title: 'الصديق — أبو بكر الصديق',
    client: 'مركز الفردوس',
    image: 'assets/men-abubakr.webp',
    category: 'men',
    tags: ['posts'],
    width: 1080,
    height: 1350,
  },
  {
    id: 32,
    title: 'المؤذن — بلال بن رباح',
    client: 'مركز الفردوس',
    image: 'assets/men-bilal.webp',
    category: 'men',
    tags: ['posts'],
    width: 1080,
    height: 1350,
  },
  {
    id: 33,
    title: 'أسد الله — حمزة بن عبد المطلب',
    client: 'مركز الفردوس',
    image: 'assets/men-hamza.webp',
    category: 'men',
    tags: ['posts'],
    width: 1080,
    height: 1350,
  },
  {
    id: 34,
    title: 'حيدر — علي بن أبي طالب',
    client: 'مركز الفردوس',
    image: 'assets/men-ali.webp',
    category: 'men',
    tags: ['posts'],
    width: 1079,
    height: 1350,
  },
  {
    id: 35,
    title: 'حبر الأمة — عبد الله بن عباس',
    client: 'مركز الفردوس',
    image: 'assets/men-ibn-abbas.webp',
    category: 'men',
    tags: ['posts'],
    width: 1079,
    height: 1350,
  },
  {
    id: 36,
    title: 'الشاعر — حسان بن ثابت',
    client: 'مركز الفردوس',
    image: 'assets/men-hassan.webp',
    category: 'men',
    tags: ['posts'],
    width: 1079,
    height: 1350,
  },
  {
    id: 37,
    title: 'الراوي — أبو هريرة',
    client: 'مركز الفردوس',
    image: 'assets/men-abu-hurayrah.webp',
    category: 'men',
    tags: ['posts'],
    width: 1079,
    height: 1350,
  },
  {
    id: 16,
    title: 'بوستر صحبة طليحة',
    client: 'صحبة طليحة',
    image: 'assets/poster-sohba-saliha.jpg',
    category: 'social',
    tags: ['campaigns', 'posts'],
    width: 1024,
    height: 1024,
  },
  {
    id: 17,
    title: 'بوستر أشدّ العزيمة',
    client: 'مركز الفردوس',
    image: 'assets/poster-ashad-alnas-balaa.jpg',
    category: 'social',
    tags: ['campaigns', 'posts'],
    width: 1024,
    height: 1024,
  },
]

export type Teacher = {
  id: number
  name: string
  /** Optional short line under the name — a subject, a circle, a qualification. */
  note?: string
  /** Optional portrait path, e.g. `assets/teachers/name.jpg`. */
  image?: string
}

/**
 * Teachers of the women's Quran circles (حلقات النساء).
 *
 * Add one entry per teacher — the card prints the role label from the
 * dictionary ("معلمة حلقات النساء") directly above her name. While the list is
 * empty the section shows a "coming soon" card instead of an empty grid.
 */
export const teachers: Teacher[] = []

/** Header navigation — labels come from the translation dictionary. */
export const navLinks = [
  { href: '#work', key: 'work' as const },
  { href: '#social', key: 'design' as const },
  { href: '#editing', key: 'video' as const },
  { href: '#web', key: 'web' as const },
  { href: '#contact', key: 'contact' as const },
]

/** WhatsApp link used by every "let's talk" button. */
export const whatsappHref = 'https://wa.me/201153349092'

/** Category pages, in the order of the shelf and the tabs (hash routes: #editing, #ai, #social, #men, #certs, #print, #web). */
export const shelfOrder = ['editing', 'ai', 'social', 'men', 'certs', 'print', 'web'] as const
export type ShelfKey = (typeof shelfOrder)[number]

export const brandsList = [
  { name: 'Red Bull', tag: 'Energy Drink', bg: 'bg-[#12151e]', border: 'border-zinc-800' },
  { name: 'Creative Studio', tag: 'Design Agency', bg: 'bg-purple-900/60', border: 'border-purple-700/50' },
  { name: 'Studio Cube', tag: '3D & Motion', bg: 'bg-[#10141d]', border: 'border-zinc-800' },
  { name: 'Vision X', tag: 'Tech Media', bg: 'bg-[#0e3b75]', border: 'border-blue-600/40' },
]

export const creatorsList = [
  { name: 'Coach Nada Zaki', color: 'bg-emerald-400' },
  { name: 'Dr. Anas Kino', color: 'bg-red-400' },
  { name: 'Karim Yelaab', color: 'bg-blue-400' },
  { name: 'Hazem Ragheb', color: 'bg-amber-400' },
  { name: 'Malak Dahshan', color: 'bg-emerald-400' },
  { name: 'مركز الفردوس', color: 'bg-cyan-400' },
  { name: 'د. صلاح أبو مسلم', color: 'bg-purple-400' },
]

export const socials = [
  { key: 'whatsapp' as const, href: 'https://wa.me/201153349092' },
  { key: 'email' as const, href: 'mailto:alibnahmed82@gmail.com' },
  { key: 'behance' as const, href: 'https://www.behance.net/aliahmed824' },
  { key: 'facebook' as const, href: 'https://www.facebook.com/alyahmeed7' },
]

export const contactCards = [
  { key: 'whatsapp' as const, value: '01153349092', href: 'https://wa.me/201153349092' },
  { key: 'email' as const, value: 'alibnahmed82@gmail.com', href: 'mailto:alibnahmed82@gmail.com' },
  { key: 'behance' as const, value: 'aliahmed824', href: 'https://www.behance.net/aliahmed824' },
]

/** Skill identifiers — the visible names live in the translation dictionary. */
export const skills = [
  'photoshop',
  'illustrator',
  'indesign',
  'premiere',
  'afterEffects',
  'arabicTypography',
  'printPrep',
  'bookLayout',
] as const

export const heroMarqueeRows = [
  {
    duration: '70s',
    reverse: false,
    images: [
      'assets/social-ferdaws-jummah.jpg',
      'assets/social-ferdaws-intaziru.jpg',
      'assets/poster-saad-bin-moaaz.jpg',
      'assets/social-ferdaws-lamasat.jpg',
      'assets/social-ferdaws-jummah2.jpg',
      'assets/social-ferdaws-tips.jpg',
      'assets/social-eid.jpg',
    ],
  },
  {
    duration: '80s',
    reverse: true,
    images: [
      'assets/book-majalis-front.jpg',
      'assets/book-majalis-back.jpg',
      'assets/book-nabd-front.jpg',
      'assets/book-nabd-back.jpg',
      'assets/poster-sohba-saliha.jpg',
      'assets/social-jummah.jpg',
      'assets/social-forsa.jpg',
    ],
  },
  {
    duration: '65s',
    reverse: false,
    images: [
      'assets/social-eid.jpg',
      'assets/poster-sohba-saliha.jpg',
      'assets/social-jummah.jpg',
      'assets/social-forsa.jpg',
      'assets/poster-ashad-alnas-balaa.jpg',
      'assets/social-kafala.jpg',
      'assets/social-musabaqa.jpg',
    ],
  },
]

/**
 * 16:9 video slots. The real files are hosted on Google Drive and get dropped
 * in through `src` — the titles below only label the placeholders.
 */
export const videoSlots = [
  { key: 'showreel', aspect: 'aspect-video md:col-span-2' },
  { key: 'promo', aspect: 'aspect-video' },
  { key: 'episode', aspect: 'aspect-video' },
  { key: 'ad', aspect: 'aspect-video' },
] as const

/** 9:16 reel slots — same deal, waiting for the Drive links. */
export const reelSlots = [
  { key: 'ferdaws' },
  { key: 'occasions' },
  { key: 'sohba' },
  { key: 'saad' },
  { key: 'tips' },
  { key: 'kafala' },
] as const

/** Web projects for the Web development page. Titles and descriptions live in translations (t.dev). */
export const devProjects = [
  {
    id: 'fixly' as const,
    image: 'assets/web-fixly.webp',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    live: 'https://fixly-frontend-iota.vercel.app',
    repo: 'https://github.com/alyahmeed/fixly-frontend',
  },
  {
    id: 'foodie' as const,
    image: 'assets/web-foodie.webp',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    live: 'https://foodie-app-topaz.vercel.app',
    repo: 'https://github.com/alyahmeed/foodie-depi',
  },
]

/** Video editing page: compressed 720p MP4s with a cover frame each. Titles live in translations (t.videos). */
export const videos = Array.from({ length: 10 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0')
  return { id: i + 1, video: `assets/video-${n}.mp4`, poster: `assets/video-${n}.webp` }
})

/** AI videos page: films built in code with Claude, 720p copies. Text lives in translations (t.aiFilms). */
export const aiFilms = [
  { id: 'thawab' as const, time: '2:14', ar: 16 / 9, stack: ['Claude Code', 'Three.js', 'ElevenLabs'] },
  { id: 'digilians' as const, time: '2:03', ar: 16 / 9, stack: ['Claude Code', 'Three.js', 'ElevenLabs'] },
  { id: 'liabih' as const, time: '0:48', ar: 9 / 16, stack: ['Claude Code', 'HTML / CSS', 'Premiere Pro'] },
  { id: 'bowling' as const, time: '0:40', ar: 16 / 9, stack: ['Claude Code', 'C++', 'OpenGL'] },
].map((f) => ({ ...f, video: `assets/ai-${f.id}.mp4`, poster: `assets/ai-${f.id}.webp` }))

/** Most-watched reels on Facebook (numbers as Facebook showed them, Dec 2026). Titles live in translations (t.reels). */
export const fbReels = [
  { id: 'kuttab' as const, views: 1_100_000, reactions: 16_000, url: 'https://www.facebook.com/reel/1452153303393128/' },
  { id: 'forget' as const, views: 37_000, reactions: 1_400, url: 'https://www.facebook.com/reel/2371650966977912/' },
  { id: 'envy' as const, views: 34_000, reactions: 777, url: 'https://www.facebook.com/reel/28618890124408067/' },
  { id: 'gift' as const, views: 16_000, reactions: 312, url: 'https://www.facebook.com/reel/1078351755185552/' },
]
