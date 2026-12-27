/* ============================================================
   StudentHub Dashboard
   اتصال مباشر بـ Supabase بالمفتاح العام publishable key.
   القراءة تحترم RLS. الكتابة تتطلب تسجيل دخول admin/editor.
   لا يُستخدم service_role key هنا أبداً.
   ============================================================ */

const SUPABASE_URL = 'https://tzdewdqsczyovuzgoans.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_GRIqML7w8wW_77Y7ZlNtbg_DzcDWZEQ';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

/* ---------------- Internationalization (Arabic default / English) ---------------- */
let lang = (() => { try { const v = localStorage.getItem('studenthub_lang'); return v === 'en' ? 'en' : 'ar'; } catch { return 'ar'; } })();
const STR = {
  "نظرة عامة": "Overview",
  "ملخص محتوى StudentHub وصلاحيات التحرير": "Summary of StudentHub content and editing permissions",
  "الجامعات": "Universities",
  "الجامعات المعتمدة في التطبيق": "Approved universities in the app",
  "السكن": "Housing",
  "قوائم السكن الجامعي والخاص": "University and private housing listings",
  "المواصلات": "Transport",
  "خطوط النقل الجامعية وبين المدن": "University and intercity transport routes",
  "العروض والخصومات": "Deals & discounts",
  "عروض المتاجر والمطاعم والخدمات للطلاب": "Store, restaurant and service deals for students",
  "الأحداث": "Events",
  "مؤتمرات وورش وفعاليات طلابية": "Conferences, workshops and student events",
  "المنافع": "Benefits",
  "منافع ومزايا الطلاب الرسمية": "Official student benefits and perks",
  "الكتب والمكتبات": "Books & libraries",
  "كتب وخدمات المكتبات الطلابية": "Student books and library services",
  "العروض الرقمية": "Digital offers",
  "اشتراكات وخدمات رقمية مجانية للطلاب": "Free digital subscriptions and services for students",
  "البرامج التعليمية": "Educational software",
  "برامج مجانية وأدوات تعليمية للطلاب": "Free software and learning tools for students",
  "أضف جامعة جديدة": "Add a new university",
  "أضف قائمة سكن": "Add housing listing",
  "أضف خط مواصلات": "Add transport route",
  "أضف عرضاً جديداً": "Add a new deal",
  "أضف حدثاً جديداً": "Add a new event",
  "أضف منفعة جديدة": "Add a new benefit",
  "أضف كتاباً / خدمة": "Add a book / service",
  "أضف عرضاً رقمياً": "Add a digital offer",
  "أضف برنامجاً جديداً": "Add a new program",
  "المعرّف (ID)": "ID",
  "الاسم بالعربية": "Name in Arabic",
  "الاسم بالإنجليزية": "Name in English",
  "الاسم بالكردية": "Name in Kurdish",
  "الاسم المختصر (عربي)": "Short name (Arabic)",
  "الاسم المختصر (إنجليزي)": "Short name (English)",
  "الاسم المختصر (كردي)": "Short name (Kurdish)",
  "رابط الشعار": "Logo URL",
  "الترتيب": "Sort order",
  "مفعّلة في التطبيق": "Active in the app",
  "الجامعات المرتبطة": "Linked universities",
  "النوع العام": "General type",
  "نوع الوحدة": "Unit type",
  "السعر": "Price",
  "العملة": "Currency",
  "فترة السعر": "Price period",
  "المسافة (دقائق)": "Distance (minutes)",
  "وسيلة الوصول": "How to reach",
  "مناسب لـ": "Suitable for",
  "المرافق": "Amenities",
  "العنوان": "Title",
  "المنطقة": "Area",
  "الوصف": "Description",
  "الشروط": "Terms",
  "روابط الصور (سطر لكل صورة)": "Image URLs (one per line)",
  "هاتف التواصل": "Contact phone",
  "واتساب": "WhatsApp",
  "خط العرض": "Latitude",
  "خط الطول": "Longitude",
  "منشور في التطبيق": "Published in the app",
  "مفعّل (غير محظور)": "Active (not blocked)",
  "الجامعة": "University",
  "النطاق": "Scope",
  "وسيلة النقل": "Transport type",
  "مجاني": "Free",
  "اسم الخط": "Route name",
  "من": "From",
  "إلى": "To",
  "التكرار / الأوقات": "Frequency / times",
  "الجدول": "Schedule",
  "المحطات (سطر لكل محطة)": "Stops (one per line)",
  "مميّز": "Featured",
  "اسم النشاط التجاري": "Business name",
  "التصنيف": "Category",
  "الخصم": "Discount",
  "رابط الصورة": "Image URL",
  "الشروط والأحكام": "Terms & conditions",
  "صالح حتى": "Valid until",
  "الموقع": "Location",
  "طريقة الاستفادة": "How to use",
  "مميّز (يظهر في الرئيسية)": "Featured (shown on home)",
  "تاريخ البدء": "Start date",
  "تاريخ الانتهاء": "End date",
  "وقت البدء": "Start time",
  "وقت الانتهاء": "End time",
  "المدينة": "City",
  "السعر (اختياري)": "Price (optional)",
  "عنوان الحدث": "Event title",
  "وصف الحدث": "Event description",
  "مكان الحدث": "Event location",
  "يتطلب تسجيلاً": "Registration required",
  "رابط التسجيل": "Registration URL",
  "المصدر": "Source",
  "اسم المنفعة": "Benefit name",
  "نوع المنفعة": "Benefit type",
  "الأهلية": "Eligibility",
  "طريقة التفعيل": "How to activate",
  "القيود": "Restrictions",
  "آخر تحقق": "Last verified",
  "النوع": "Type",
  "العلامة / الشعار النصي": "Mark / text logo",
  "الاسم": "Name",
  "المزوّد": "Provider",
  "الخدمات (JSON)": "Services (JSON)",
  "نوع العرض": "Offer type",
  "حالة التحقق": "Verification status",
  "المدة": "Duration",
  "معلومات إضافية": "Additional information",
  "تصنيفات (سطر لكل تصنيف)": "Categories (one per line)",
  "اسم البرنامج": "Program name",
  "العلامة المختصرة": "Short mark",
  "الأنظمة المدعومة": "Supported systems",
  "الوصف (JSON)": "Description (JSON)",
  "الترخيص (JSON)": "License (JSON)",
  "عرض الطلاب (JSON)": "Student offer (JSON)",
  "رابط التحميل": "Download URL",
  "رابط الدليل": "Guide URL",
  "نص إنجليزي قصير مثل zakho_university — لا يتغير بعد الحفظ": "Short English text like zakho_university — cannot be changed after saving",
  "اختياري — اتركه فارغاً لاستخدام شعار التطبيق الافتراضي": "Optional — leave blank to use the app's default logo",
  "مثال: housing-11": "Example: housing-11",
  "ضع رابط كل صورة في سطر مستقل": "Put each image URL on its own line",
  "مثال: route-8": "Example: route-8",
  "مثال: deal-14": "Example: deal-14",
  "مثال: event-11": "Example: event-11",
  "مثال: {\"ar\": \"…\", \"en\": \"…\"} أو قائمة نصوص. اتركه فارغاً إن لم ينطبق": "Example: {\"ar\": \"…\", \"en\": \"…\"} or a list of texts. Leave blank if not applicable",
  "مثال: vscode": "Example: vscode",
  "نص حر أو كائن لغات: {\"ar\":\"…\",\"en\":\"…\"}": "Free text or a language object: {\"ar\":\"…\",\"en\":\"…\"}",
  "مثال: 20%": "Example: 20%",
  "مثال: نهاية 2026": "Example: end of 2026",
  "مثال: VS": "Example: VS",
  "مثال: Windows / macOS / Linux": "Example: Windows / macOS / Linux",
  "سطر لكل عنصر": "One item per line",
  "بدون جامعة محددة": "No university selected",
  "كل الجامعات": "All universities",
  "سكن جامعي": "University housing",
  "سكن خاص": "Private housing",
  "استوديو": "Studio",
  "غرفة مفردة": "Single room",
  "غرفة مشتركة": "Shared room",
  "شقة": "Apartment",
  "شهرياً": "Monthly",
  "لكل فصل": "Per semester",
  "سنوياً": "Yearly",
  "مشياً": "Walking",
  "بالسيارة": "By car",
  "الجميع": "Everyone",
  "ذكور فقط": "Males only",
  "إناث فقط": "Females only",
  "مفروش": "Furnished",
  "شامل الفواتير": "Bills included",
  "إنترنت": "Internet",
  "تكييف": "Air conditioning",
  "مطبخ": "Kitchen",
  "غسيل ملابس": "Laundry",
  "موقف سيارات": "Parking",
  "أمن وحراسة": "Security",
  "داخلي": "Local",
  "بين المدن": "Intercity",
  "حافلة": "Bus",
  "نقل جامعي": "University shuttle",
  "تاكسي": "Taxi",
  "ميني باص": "Minibus",
  "لوحة التحكم": "Dashboard",
  "أقسام لوحة التحكم": "Dashboard sections",
  "ابحث في القسم الحالي…": "Search in this section…",
  "جارٍ الاتصال بـ Supabase…": "Connecting to Supabase…",
  "متصل بـ Supabase": "Connected to Supabase",
  "تعذّر الاتصال — تحقق من الإنترنت": "Could not connect — check your internet",
  "ابحث في المحتوى والقوائم…": "Search content and listings...",
  "Search content and listings...": "Search content and listings...",
  "تصفية حسب الجامعة": "Filter by university",
  "كل الجامعات": "All universities",
  "آخر تحديث: اليوم": "Last updated: today",
  "آخر تحديث: أمس": "Last updated: yesterday",
  "آخر تحديث قبل {n} يوم": "Last updated {n} days ago",
  "آخر تحديث قبل {n} أيام": "Last updated {n} days ago",
  "آخر تحديث قبل يوم واحد": "Last updated 1 day ago",
  "لا توجد تحديثات بعد": "No updates yet",
  "قيد المراجعة": "Pending Review",
  "مسودات غير منشورة بانتظار المراجعة": "Unpublished drafts waiting for review",
  "لا عناصر معلّقة": "No pending items",
  "{n} عناصر بانتظار المراجعة": "{n} items waiting",
  "{n} عنصر بانتظار المراجعة": "{n} items waiting",
  "إضافة سريعة": "Quick Add",
  "+ أضف سكناً": "+ Add Housing",
  "+ أضف حدثاً": "+ Add Event",
  "+ أضف عرضاً": "+ Add Offer",
  "المستخدمون والأدوار": "Users & Roles",
  "أعضاء الفريق وأدوار Admin/Editor": "Team members and Admin/Editor roles",
  "إدارة الفريق": "Team management",
  "أنت": "You",
  "الدور": "Role",
  "الجامعة المرتبطة": "Linked university",
  "الحالة": "Status",
  "آخر تحديث": "Last updated",
  "تم حفظ الدور بنجاح.": "Role saved successfully.",
  "تم حفظ حالة المستخدم.": "User status saved.",
  "مفعّل": "Active",
  "معطّل": "Disabled",
  "مشاهد": "Viewer",
  "لا توجد صلاحية لإدارة المستخدمين. سجّل دخولك كمدير (Admin) لعرض الفريق وتغيير الأدوار.": "You don't have permission to manage users. Sign in as Admin to view the team and change roles.",
  "لا يوجد أعضاء فريق بعد. أنشئ مستخدماً في Supabase Auth ثم أضف صفاً في profiles.": "No team members yet. Create a user in Supabase Auth, then add a row in profiles.",
  "جرّب تغيير البحث أو فلتر الجامعة.": "Try changing your search or university filter.",
  "الوضع الليلي": "Dark mode",
  "الوضع النهاري": "Light mode",
  "تسجيل دخول الإدارة": "Admin login",
  "دخول الإدارة": "Admin login",
  "مدير": "Admin",
  "محرر": "Editor",
  "مشاهد (بدون صلاحية كتابة)": "Viewer (read-only)",
  "تسجيل الخروج": "Sign out",
  "وضع التحرير مفعّل": "Editing enabled",
  "وضع المشاهدة فقط": "View-only mode",
  "تم تسجيل الخروج.": "Signed out.",
  "البريد الإلكتروني": "Email",
  "كلمة المرور": "Password",
  "إلغاء": "Cancel",
  "دخول": "Sign in",
  "جارٍ الدخول…": "Signing in…",
  "جارٍ الحفظ…": "Saving…",
  "جارٍ الحذف…": "Deleting…",
  "حفظ التغييرات": "Save changes",
  "إنشاء العنصر": "Create item",
  "تم حفظ التغييرات بنجاح.": "Changes saved successfully.",
  "تم إنشاء العنصر بنجاح.": "Item created successfully.",
  "تم حذف العنصر.": "Item deleted.",
  "حذف نهائي": "Delete permanently",
  "تأكيد الحذف": "Confirm deletion",
  "إغلاق": "Close",
  "الكل": "All",
  "منشور": "Published",
  "مسودة": "Draft",
  "محظور": "Blocked",
  "مفعّلة": "Active",
  "الحالة": "Status",
  "إجراءات": "Actions",
  "تعديل": "Edit",
  "حذف": "Delete",
  "لا توجد عناصر مطابقة": "No matching items",
  "جرّب تغيير البحث أو التصفية، أو أضف عنصراً جديداً.": "Try changing your search or filter, or add a new item.",
  "لا توجد جامعات": "No universities",
  "العربية": "Arabic",
  "جارٍ التحميل…": "Loading…",
  "تعذّر تحميل البيانات.": "Could not load data.",
  "سجّل دخول الإدارة أولاً": "Sign in as admin first",
  "المعرّف (ID) مطلوب للعناصر الجديدة.": "ID is required for new items.",
  "تاريخ الحدث مطلوب.": "Event date is required.",
  "مرحباً بك! وضع التحرير مفعّل الآن.": "Welcome! Editing is now enabled.",
  "تم الدخول. حسابك مشاهد فقط — يحتاج صف admin/editor في profiles.": "Signed in. Your account is view-only — it needs an admin/editor row in profiles.",
  "لا توجد صلاحية كتابة. سجّل دخولك بحساب Admin (صف admin/editor في profiles) ثم حاول مجدداً.": "You don't have write permission. Sign in with an Admin account (an admin/editor row in profiles), then try again.",
  "يوجد عنصر بنفس المعرّف. غيّر المعرّف ثم حاول مجدداً.": "An item with this ID already exists. Change the ID and try again.",
  "قيمة خارج الخيارات المسموحة في قاعدة البيانات. راجع الحقول المنسدلة.": "A value is outside the allowed options in the database. Check the dropdown fields.",
  "الجامعة المختارة غير موجودة. اختر جامعة من القائمة.": "The selected university doesn't exist. Choose one from the list.",
  "مشكلة في مفتاح الاتصال أو الجلسة. حدّث الصفحة وحاول مجدداً.": "Problem with the connection key or session. Refresh the page and try again.",
  "حدث خطأ غير متوقع. حاول مجدداً.": "Something went wrong. Try again.",
  "{n} عنصر إجمالاً": "{n} items in total",
  "{pub} منشور من {n}": "{pub} published of {n}",
  "جارٍ تحميل {title} من Supabase…": "Loading {title} from Supabase…",
  "{n} عنصر": "{n} items",
  "تعديل: {name}": "Edit: {name}",
  "حقل «{label}» ليس JSON صالحاً.": "The “{label}” field is not valid JSON.",
  "صلاحيات التحرير (RLS)": "Editing permissions (RLS)",
  "القراءة تعمل الآن بالمفتاح العام وتحترم قواعد الأمان: يرى الزائر المنشور والمفعّل فقط. أما الإنشاء والتعديل والحذف فيتطلبان تسجيل دخول بحساب مرتبط بصف دور ": "Reading now works with the publishable key and respects security rules: visitors only see published and active items. Creating, editing and deleting require signing in with an account linked to a role row — ",
  " أو ": " or ",
  " في جدول ": " row in the ",
  "في Supabase: افتح ": "In Supabase: open ",
  " وأنشئ مستخدم الإدارة.": " and create the admin user.",
  "في ": "In the ",
  " أضف صف profiles يربط المستخدم بدور مدير (الاستعلام موجود في ملف المخطط داخل مشروع التطبيق).": " add a profiles row linking the user to an admin role (the query is in the schema file in the app project).",
  "عد إلى اللوحة وسجّل الدخول من زر «تسجيل دخول الإدارة» — سيتفعّل وضع التحرير فوراً.": "Return to the dashboard and sign in using the “Admin login” button — editing mode will be enabled immediately.",
  "كيف تصل التعديلات إلى التطبيق؟": "How do changes reach the app?",
  "عند حفظ أي عنصر وهو «منشور» و«مفعّل» يظهر مباشرة في تطبيق StudentHub عند فتحه، لأن التطبيق يقرأ من نفس قاعدة Supabase. العناصر غير المنشورة تبقى مسودة هنا فقط ولا تظهر للطلاب.": "When you save an item as “published” and “active”, it appears in the StudentHub app as soon as the app is opened, because the app reads from the same Supabase database. Unpublished items stay as drafts here only and are not shown to students.",
  "وضع المشاهدة فقط حالياً.": "You are currently in view-only mode.",
  " يمكنك تصفح كل البيانات والبحث فيها، لكن الحفظ معطّل حتى تسجيل الدخول بحساب إدارة (admin/editor). ": " You can browse and search all data, but saving is disabled until you sign in with an admin account (admin/editor). ",
  "حسابك الحالي بدور مشاهد.": "Your current account has a viewer role.",
  "سجّل دخولك بحساب Supabase Auth المرتبط بصف ": "Sign in with a Supabase Auth account linked to an ",
  " لتفعيل الحفظ. بدون ذلك تعمل اللوحة بوضع المشاهدة.": " table to enable saving. Without it, the dashboard works in view-only mode.",
  "سيتم حذف ": "This will permanently delete ",
  " نهائياً من قاعدة البيانات ولن يظهر في التطبيق. هل أنت متأكد؟": " from the database, and it will no longer appear in the app. Are you sure?",
  "لوحة تحكم عربية لإدارة محتوى تطبيق StudentHub من قاعدة بيانات Supabase: الجامعات، السكن، المواصلات، العروض، الأحداث، المنافع، الكتب والبرامج.": "Arabic dashboard for managing StudentHub app content from Supabase: universities, housing, transport, deals, events, benefits, books and software."
};
function t(s) {
  if (s === null || s === undefined) return s;
  const str = String(s);
  if (lang === 'en') return STR[str] ?? str;
  return str;
}
function tTpl(s, map = {}) {
  let out = t(s);
  for (const [k, v] of Object.entries(map)) out = out.split(`{${k}}`).join(v ?? '');
  return out;
}
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar' ? 'StudentHub Dashboard | لوحة تحكم StudentHub' : 'StudentHub Dashboard';
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', t('لوحة تحكم عربية لإدارة محتوى تطبيق StudentHub من قاعدة بيانات Supabase: الجامعات، السكن، المواصلات، العروض، الأحداث، المنافع، الكتب والبرامج.'));
  const brandSub = $('.brand-sub'); if (brandSub) brandSub.textContent = t('لوحة التحكم');
  const navEl = $('#sideNav'); if (navEl) navEl.setAttribute('aria-label', t('أقسام لوحة التحكم'));
  const searchEl = $('#globalSearch'); if (searchEl) searchEl.placeholder = lang === 'en' ? 'Search content and listings...' : t('ابحث في المحتوى والقوائم…');
  const uniSel = $('#uniFilter'); if (uniSel) uniSel.setAttribute('aria-label', t('تصفية حسب الجامعة'));
  const themeBtn = $('#themeToggle'); if (themeBtn) { themeBtn.setAttribute('aria-label', t(document.documentElement.dataset.theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي')); themeBtn.title = themeBtn.getAttribute('aria-label'); }
  $$('.lang-btn').forEach((b) => { const active = b.dataset.lang === lang; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
}
function setLang(next) {
  if (next !== 'ar' && next !== 'en') return;
  lang = next;
  state.lang = next;
  try { localStorage.setItem('studenthub_lang', next); } catch {}
  applyLang();
  if (state.connTried) setConn(state.connected, t(state.connected ? 'متصل بـ Supabase' : 'تعذّر الاتصال — تحقق من الإنترنت'));
  renderAuth();
  renderRoute();
}

/* ---------------- Icons (inline SVG) ---------------- */
const I = {
  grid: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  building: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M16 9h3a1 1 0 0 1 1 1v11"/><path d="M2 21h20"/><path d="M8 7h2M8 11h2M8 15h2M12 7h.01M12 11h.01M12 15h.01"/></svg>',
  home: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22v-8h6v8"/></svg>',
  bus: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 11h16"/><path d="M8 21v-4M16 21v-4"/><circle cx="8" cy="14" r=".6" fill="currentColor"/><circle cx="16" cy="14" r=".6" fill="currentColor"/></svg>',
  tag: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.6 2.9 21 11.3a2 2 0 0 1 0 2.8l-7.4 7.4a2 2 0 0 1-2.8 0L2.4 13.1A2 2 0 0 1 2 11.7V4a2 2 0 0 1 2-2h7.7c.5 0 1 .2 1.3.6z" transform="translate(0 .5)"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  gift: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8s-4.5.2-4.5-2.2C7.5 3.6 12 4 12 8zm0 0s4.5.2 4.5-2.2C16.5 3.6 12 4 12 8z"/></svg>',
  book: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
  monitor: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
  code: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 8-5 4 5 4M16 8l5 4-5 4"/></svg>',
  plus: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  edit: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  warn: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
  image: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4.4-4.4a2 2 0 0 0-2.8 0L7 17.4"/></svg>',
  info: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
  users: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  clock: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pending: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  moon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
};

/* ---------------- Helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isBlank = (v) => v === null || v === undefined || (typeof v === 'string' && v.trim() === '');
const numOrNull = (v) => (isBlank(v) || Number.isNaN(Number(v)) ? null : Number(v));
const nonNegOr = (v, fallback = 0) => {
  const n = numOrNull(v);
  return n === null || n < 0 ? fallback : n;
};
const sortOrderOf = (r) => nonNegOr(r?.sort_order, 0);

/* ---------------- University filter / pending / last-updated ---------------- */
const CONTENT_KEYS = ['housing', 'transport', 'deals', 'events', 'benefits', 'books', 'digital-offers', 'software'];
function rowMatchesUniversity(key, r) {
  const f = state.uniFilter;
  if (!f || f === 'all') return true;
  if (key === 'universities') return r.id === f;
  if (key === 'housing') return Array.isArray(r.university_ids) && r.university_ids.includes(f);
  return r.university_id === f;
}
function isDraftRow(r) { return 'is_published' in r && r.is_published !== true; }
function filteredCountFor(key) {
  const rows = state.data[key];
  if (!Array.isArray(rows)) return state.counts[SECTIONS[key]?.table] ?? null;
  return rows.filter((r) => rowMatchesUniversity(key, r)).length;
}
function pendingFor(key) {
  const rows = state.data[key];
  if (!Array.isArray(rows)) return null;
  return rows.filter((r) => rowMatchesUniversity(key, r) && isDraftRow(r)).length;
}
function maxUpdatedFor(key, rowsOverride) {
  const rows = rowsOverride || state.data[key];
  if (!Array.isArray(rows)) return state.lastUpdated[key] || null;
  let best = null;
  for (const r of rows) {
    if (!rowMatchesUniversity(key, r)) continue;
    const ts = r.updated_at || r.created_at;
    if (ts && (!best || String(ts) > String(best))) best = ts;
  }
  if (best) return best;
  return state.lastUpdated[key] || null;
}
function daysSince(ts) {
  if (!ts) return null;
  const d = new Date(ts).getTime();
  if (Number.isNaN(d)) return null;
  return Math.max(0, Math.floor((Date.now() - d) / 86400000));
}
function lastUpdatedLabel(ts) {
  const days = daysSince(ts);
  if (days === null) return t('لا توجد تحديثات بعد');
  if (days === 0) return t('آخر تحديث: اليوم');
  if (days === 1) return t('آخر تحديث: أمس');
  if (lang === 'ar') return tTpl('آخر تحديث قبل {n} يوم', { n: fmtNum(days) });
  return tTpl('آخر تحديث قبل {n} يوم', { n: fmtNum(days) });
}
function lastUpdatedIsStale(ts) {
  const days = daysSince(ts);
  return days !== null && days > 14;
}
function uniLabel(u) {
  if (!u) return '';
  return (lang === 'ar' ? (u.name_ar || u.name_en) : (u.name_en || u.name_ar)) || u.id;
}
function renderUniOptions() {
  const sel = $('#uniFilter');
  if (!sel) return;
  const allLabel = lang === 'en' ? 'All universities' : t('كل الجامعات');
  const opts = [`<option value="all">${esc(allLabel)}</option>`];
  for (const u of state.universities) {
    if (u.is_active === false) continue;
    opts.push(`<option value="${esc(u.id)}" ${state.uniFilter === u.id ? 'selected' : ''}>${esc(uniLabel(u))}</option>`);
  }
  sel.innerHTML = opts.join('');
  sel.value = state.uniFilter;
}
function applyTheme(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('studenthub_theme', next); } catch {}
  const btn = $('#themeToggle');
  if (btn) {
    btn.innerHTML = next === 'dark' ? I.sun : I.moon;
    const lab = t(next === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي');
    btn.setAttribute('aria-label', lab); btn.title = lab;
  }
}

function locText(v, l = lang) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string') return v;
  if (typeof v === 'object') return v[l] || v.en || v.ar || v.ku || '';
  return String(v);
}
function locObject(row, prefix) {
  const o = {};
  for (const l of ['ar', 'en', 'ku']) {
    const v = row[`${prefix}_${l}`];
    if (!isBlank(v)) o[l] = v;
  }
  return o;
}
function fmtNum(n) {
  if (n === null || n === undefined) return '—';
  return new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'ar-IQ-u-nu-latn').format(n);
}
function updateStatCount(el, key, target) {
  const previous = statCountAnimations.get(key);
  if (target === null || target === undefined || !Number.isFinite(Number(target))) {
    if (previous && previous.frame !== null) cancelAnimationFrame(previous.frame);
    statCountAnimations.delete(key);
    el.textContent = fmtNum(null);
    return;
  }

  const value = Number(target);
  if (previous && previous.target === value && previous.frame !== null) {
    previous.el = el;
    el.textContent = fmtNum(previous.value);
    return;
  }
  if (previous && previous.frame !== null) cancelAnimationFrame(previous.frame);

  const start = previous && previous.value;
  if (!Number.isFinite(start) || start === value) {
    statCountAnimations.set(key, { value, target: value, frame: null, el });
    el.textContent = fmtNum(value);
    return;
  }

  const animation = { value: start, target: value, start, startedAt: performance.now(), frame: null, el };
  const step = (now) => {
    const progress = Math.min((now - animation.startedAt) / 650, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    animation.value = Math.round(animation.start + (animation.target - animation.start) * eased);
    animation.el.textContent = fmtNum(animation.value);

    if (progress < 1) animation.frame = requestAnimationFrame(step);
    else {
      animation.value = animation.target;
      animation.frame = null;
      animation.el.textContent = fmtNum(animation.target);
    }
  };

  statCountAnimations.set(key, animation);
  animation.frame = requestAnimationFrame(step);
}
function toast(msg, type = 'success') {
  const root = $('#toastRoot');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `${type === 'error' ? I.warn : I.check}<div>${esc(msg)}</div>`;
  root.appendChild(el);
  setTimeout(() => el.remove(), 5200);
}
function friendlyError(err) {
  const m = (err && (err.message || '')) + '';
  if (/row-level security|permission denied|not authorized/i.test(m)) {
    return t('لا توجد صلاحية كتابة. سجّل دخولك بحساب Admin (صف admin/editor في profiles) ثم حاول مجدداً.');
  }
  if (/duplicate key|unique/i.test(m)) return t('يوجد عنصر بنفس المعرّف. غيّر المعرّف ثم حاول مجدداً.');
  if (/violates check constraint|check constraint/i.test(m)) return t('قيمة خارج الخيارات المسموحة في قاعدة البيانات. راجع الحقول المنسدلة.');
  if (/violates foreign key/i.test(m)) return t('الجامعة المختارة غير موجودة. اختر جامعة من القائمة.');
  if (/JWT|invalid.*key|apikey/i.test(m)) return t('مشكلة في مفتاح الاتصال أو الجلسة. حدّث الصفحة وحاول مجدداً.');
  return m || t('حدث خطأ غير متوقع. حاول مجدداً.');
}

/* ---------------- Section definitions ---------------- */
const SECTIONS = {
  overview: { title: 'نظرة عامة', sub: 'ملخص محتوى StudentHub وصلاحيات التحرير', icon: I.grid },
  universities: {
    title: 'الجامعات', sub: 'الجامعات المعتمدة في التطبيق', icon: I.building, table: 'universities',
    addLabel: 'أضف جامعة جديدة', titleField: (r) => r[`name_${lang}`] || r.name_en || r.name_ar || r.name_ku, searchKeys: ['name_ar', 'name_en', 'name_ku', 'id'],
    fields: [
      { key: 'id', label: 'المعرّف (ID)', type: 'text', required: true, hint: 'نص إنجليزي قصير مثل zakho_university — لا يتغير بعد الحفظ', dir: 'ltr' },
      { key: 'name_ar', label: 'الاسم بالعربية', required: true },
      { key: 'name_en', label: 'الاسم بالإنجليزية', dir: 'ltr' },
      { key: 'name_ku', label: 'الاسم بالكردية' },
      { key: 'short_name_ar', label: 'الاسم المختصر (عربي)' },
      { key: 'short_name_en', label: 'الاسم المختصر (إنجليزي)', dir: 'ltr' },
      { key: 'short_name_ku', label: 'الاسم المختصر (كردي)' },
      { key: 'logo_url', label: 'رابط الشعار', type: 'url', dir: 'ltr', hint: 'اختياري — اتركه فارغاً لاستخدام شعار التطبيق الافتراضي' },
      { key: 'sort_order', label: 'الترتيب', type: 'number', default: 0, min: 0, step: 1 },
      { key: 'is_active', label: 'مفعّلة في التطبيق', type: 'check', default: true },
    ],
  },
  housing: {
    title: 'السكن', sub: 'قوائم السكن الجامعي والخاص', icon: I.home, table: 'housing_listings',
    addLabel: 'أضف قائمة سكن', titleField: (r) => locText(r.title), searchKeys: ['id'],
    fields: [
      { key: 'id', label: 'المعرّف (ID)', type: 'text', required: true, hint: 'مثال: housing-11', dir: 'ltr' },
      { key: 'university_ids', label: 'الجامعات المرتبطة', type: 'multiSelect', table: 'universities', labelField: (u) => u[`name_${lang}`] || u.name_en || u.name_ar || u.id },
      { key: 'kind', label: 'النوع العام', type: 'select', options: [['university', 'سكن جامعي'], ['private', 'سكن خاص']], default: 'private' },
      { key: 'type', label: 'نوع الوحدة', type: 'select', options: [['studio', 'استوديو'], ['single_room', 'غرفة مفردة'], ['shared_room', 'غرفة مشتركة'], ['apartment', 'شقة']], default: 'studio' },
      { key: 'price', label: 'السعر', type: 'number', min: 0 },
      { key: 'currency', label: 'العملة', default: 'IQD', dir: 'ltr' },
      { key: 'price_period', label: 'فترة السعر', type: 'select', options: [['monthly', 'شهرياً'], ['semester', 'لكل فصل'], ['yearly', 'سنوياً']], default: 'monthly' },
      { key: 'distance_minutes', label: 'المسافة (دقائق)', type: 'number', min: 0 },
      { key: 'distance_mode', label: 'وسيلة الوصول', type: 'select', options: [['walk', 'مشياً'], ['drive', 'بالسيارة']], default: 'walk' },
      { key: 'gender_type', label: 'مناسب لـ', type: 'select', options: [['any', 'الجميع'], ['male_only', 'ذكور فقط'], ['female_only', 'إناث فقط']], default: 'any' },
      { key: 'amenities', label: 'المرافق', type: 'checks', options: [['furnished', 'مفروش'], ['bills_included', 'شامل الفواتير'], ['internet', 'إنترنت'], ['air_conditioning', 'تكييف'], ['kitchen', 'مطبخ'], ['laundry', 'غسيل ملابس'], ['parking', 'موقف سيارات'], ['security', 'أمن وحراسة']] },
      { key: 'title', label: 'العنوان', type: 'loc' },
      { key: 'area', label: 'المنطقة', type: 'loc' },
      { key: 'description', label: 'الوصف', type: 'loc', full: true },
      { key: 'terms', label: 'الشروط', type: 'loc', full: true },
      { key: 'image_urls', label: 'روابط الصور (سطر لكل صورة)', type: 'lines', full: true, dir: 'ltr', hint: 'ضع رابط كل صورة في سطر مستقل' },
      { key: 'contact_phone', label: 'هاتف التواصل', dir: 'ltr' },
      { key: 'whatsapp_phone', label: 'واتساب', dir: 'ltr' },
      { key: 'latitude', label: 'خط العرض', type: 'number', step: 'any', dir: 'ltr' },
      { key: 'longitude', label: 'خط الطول', type: 'number', step: 'any', dir: 'ltr' },
      { key: 'is_published', label: 'منشور في التطبيق', type: 'check' },
      { key: 'is_active', label: 'مفعّل (غير محظور)', type: 'check', default: true },
      { key: 'sort_order', label: 'الترتيب', type: 'number', default: 0, min: 0, step: 1 },
    ],
  },
  transport: {
    title: 'المواصلات', sub: 'خطوط النقل الجامعية وبين المدن', icon: I.bus, table: 'transport_routes',
    addLabel: 'أضف خط مواصلات', titleField: (r) => r[`name_${lang}`] || r.name_en || r.name_ar || r.name_ku, searchKeys: ['name_ar', 'name_en', 'from_ar', 'to_ar', 'id'],
    fields: [
      { key: 'id', label: 'المعرّف (ID)', type: 'text', required: true, hint: 'مثال: route-8', dir: 'ltr' },
      { key: 'university_id', label: 'الجامعة', type: 'selectRef', table: 'universities', labelField: (u) => u[`name_${lang}`] || u.name_en || u.name_ar || u.id, emptyLabel: 'بدون جامعة محددة' },
      { key: 'scope', label: 'النطاق', type: 'select', options: [['local', 'داخلي'], ['intercity', 'بين المدن']], required: true },
      { key: 'type', label: 'وسيلة النقل', type: 'select', options: [['bus', 'حافلة'], ['shuttle', 'نقل جامعي'], ['taxi', 'تاكسي'], ['minibus', 'ميني باص']], required: true },
      { key: 'price', label: 'السعر', type: 'number', min: 0 },
      { key: 'is_free', label: 'مجاني', type: 'check' },
      { key: 'name', label: 'اسم الخط', type: 'locFlat', full: true },
      { key: 'from', label: 'من', type: 'locFlat' },
      { key: 'to', label: 'إلى', type: 'locFlat' },
      { key: 'frequency', label: 'التكرار / الأوقات', type: 'locFlat', full: true },
      { key: 'schedule', label: 'الجدول', type: 'locFlat', full: true },
      { key: 'stops', label: 'المحطات (سطر لكل محطة)', type: 'lines', full: true },
      { key: 'contact_phone', label: 'هاتف التواصل', dir: 'ltr' },
      { key: 'is_published', label: 'منشور في التطبيق', type: 'check' },
      { key: 'is_active', label: 'مفعّل (غير محظور)', type: 'check', default: true },
      { key: 'is_featured', label: 'مميّز', type: 'check' },
      { key: 'sort_order', label: 'الترتيب', type: 'number', default: 0, min: 0, step: 1 },
    ],
  },
  deals: {
    title: 'العروض والخصومات', sub: 'عروض المتاجر والمطاعم والخدمات للطلاب', icon: I.tag, table: 'deals',
    addLabel: 'أضف عرضاً جديداً', titleField: (r) => r.business_name, searchKeys: ['business_name', 'category', 'discount', 'description'],
    fields: [
      { key: 'id', label: 'المعرّف (ID)', type: 'text', required: true, hint: 'مثال: deal-14', dir: 'ltr' },
      { key: 'university_id', label: 'الجامعة', type: 'selectRef', table: 'universities', labelField: (u) => u[`name_${lang}`] || u.name_en || u.name_ar || u.id, emptyLabel: 'كل الجامعات' },
      { key: 'business_name', label: 'اسم النشاط التجاري', required: true },
      { key: 'category', label: 'التصنيف', default: 'other', dir: 'ltr' },
      { key: 'discount', label: 'الخصم', placeholder: 'مثال: 20%' },
      { key: 'description', label: 'الوصف', type: 'textarea', full: true },
      { key: 'image', label: 'رابط الصورة', type: 'url', dir: 'ltr', full: true },
      { key: 'terms', label: 'الشروط والأحكام', type: 'textarea', full: true },
      { key: 'valid_until', label: 'صالح حتى', placeholder: 'مثال: نهاية 2026', dir: 'ltr' },
      { key: 'location', label: 'الموقع' },
      { key: 'how_to_use', label: 'طريقة الاستفادة', type: 'textarea', full: true },
      { key: 'is_featured', label: 'مميّز (يظهر في الرئيسية)', type: 'check' },
      { key: 'is_published', label: 'منشور في التطبيق', type: 'check' },
      { key: 'is_active', label: 'مفعّل (غير محظور)', type: 'check', default: true },
      { key: 'sort_order', label: 'الترتيب', type: 'number', default: 0, min: 0, step: 1 },
    ],
  },
  events: {
    title: 'الأحداث', sub: 'مؤتمرات وورش وفعاليات طلابية', icon: I.calendar, table: 'events',
    addLabel: 'أضف حدثاً جديداً', titleField: (r) => locText(r.title) || r.id, searchKeys: ['id', 'category', 'city'],
    fields: [
      { key: 'id', label: 'المعرّف (ID)', type: 'text', required: true, hint: 'مثال: event-11', dir: 'ltr' },
      { key: 'university_id', label: 'الجامعة', type: 'selectRef', table: 'universities', labelField: (u) => u[`name_${lang}`] || u.name_en || u.name_ar || u.id, emptyLabel: 'بدون جامعة محددة' },
      { key: 'category', label: 'التصنيف', default: 'other', dir: 'ltr' },
      { key: 'date', label: 'تاريخ البدء', type: 'date', required: true, dir: 'ltr' },
      { key: 'end_date', label: 'تاريخ الانتهاء', type: 'date', dir: 'ltr' },
      { key: 'start_time', label: 'وقت البدء', type: 'time', dir: 'ltr' },
      { key: 'end_time', label: 'وقت الانتهاء', type: 'time', dir: 'ltr' },
      { key: 'city', label: 'المدينة' },
      { key: 'price', label: 'السعر (اختياري)', type: 'number', min: 0, step: 'any', dir: 'ltr' },
      { key: 'image', label: 'رابط الصورة', type: 'url', dir: 'ltr', full: true },
      { key: 'title', label: 'عنوان الحدث', type: 'loc', full: true },
      { key: 'description', label: 'وصف الحدث', type: 'loc', full: true },
      { key: 'location', label: 'مكان الحدث', type: 'loc', full: true },
      { key: 'registration_required', label: 'يتطلب تسجيلاً', type: 'check' },
      { key: 'registration_url', label: 'رابط التسجيل', type: 'url', dir: 'ltr', full: true },
      { key: 'source', label: 'المصدر', dir: 'ltr' },
      { key: 'latitude', label: 'خط العرض', type: 'number', step: 'any', dir: 'ltr' },
      { key: 'longitude', label: 'خط الطول', type: 'number', step: 'any', dir: 'ltr' },
      { key: 'is_featured', label: 'مميّز', type: 'check' },
      { key: 'is_published', label: 'منشور في التطبيق', type: 'check' },
      { key: 'is_active', label: 'مفعّل (غير محظور)', type: 'check', default: true },
      { key: 'sort_order', label: 'الترتيب', type: 'number', default: 0, min: 0, step: 1 },
    ],
  },
  benefits: {
    title: 'المنافع', sub: 'منافع ومزايا الطلاب الرسمية', icon: I.gift, table: 'benefits',
    addLabel: 'أضف منفعة جديدة', titleField: (r) => r.name, searchKeys: ['name', 'category', 'benefit_type', 'description'],
    fields: [
      { key: 'id', label: 'المعرّف (ID)', type: 'text', required: true, dir: 'ltr' },
      { key: 'university_id', label: 'الجامعة', type: 'selectRef', table: 'universities', labelField: (u) => u[`name_${lang}`] || u.name_en || u.name_ar || u.id, emptyLabel: 'كل الجامعات' },
      { key: 'name', label: 'اسم المنفعة', required: true },
      { key: 'category', label: 'التصنيف', dir: 'ltr' },
      { key: 'benefit_type', label: 'نوع المنفعة', dir: 'ltr' },
      { key: 'description', label: 'الوصف', type: 'textarea', full: true },
      { key: 'eligibility', label: 'الأهلية', type: 'textarea', full: true },
      { key: 'how_to_activate', label: 'طريقة التفعيل', type: 'textarea', full: true },
      { key: 'restrictions', label: 'القيود', type: 'textarea', full: true },
      { key: 'last_verified', label: 'آخر تحقق', dir: 'ltr' },
      { key: 'is_featured', label: 'مميّز', type: 'check' },
      { key: 'is_published', label: 'منشور في التطبيق', type: 'check' },
      { key: 'is_active', label: 'مفعّل (غير محظور)', type: 'check', default: true },
      { key: 'sort_order', label: 'الترتيب', type: 'number', default: 0, min: 0, step: 1 },
    ],
  },
  books: {
    title: 'الكتب والمكتبات', sub: 'كتب وخدمات المكتبات الطلابية', icon: I.book, table: 'books',
    addLabel: 'أضف كتاباً / خدمة', titleField: (r) => locText(r.name) || r.id, searchKeys: ['id', 'kind', 'mark'],
    fields: [
      { key: 'id', label: 'المعرّف (ID)', type: 'text', required: true, dir: 'ltr' },
      { key: 'university_id', label: 'الجامعة', type: 'selectRef', table: 'universities', labelField: (u) => u[`name_${lang}`] || u.name_en || u.name_ar || u.id, emptyLabel: 'بدون جامعة محددة' },
      { key: 'kind', label: 'النوع', dir: 'ltr' },
      { key: 'mark', label: 'العلامة / الشعار النصي', dir: 'ltr' },
      { key: 'name', label: 'الاسم', type: 'loc' },
      { key: 'provider', label: 'المزوّد', type: 'loc' },
      { key: 'description', label: 'الوصف', type: 'loc', full: true },
      { key: 'location', label: 'الموقع', full: true },
      { key: 'services', label: 'الخدمات (JSON)', type: 'json', full: true, dir: 'ltr', hint: 'مثال: {"ar": "…", "en": "…"} أو قائمة نصوص. اتركه فارغاً إن لم ينطبق' },
      { key: 'is_featured', label: 'مميّز', type: 'check' },
      { key: 'is_published', label: 'منشور في التطبيق', type: 'check' },
      { key: 'is_active', label: 'مفعّل (غير محظور)', type: 'check', default: true },
      { key: 'sort_order', label: 'الترتيب', type: 'number', default: 0, min: 0, step: 1 },
    ],
  },
  'digital-offers': {
    title: 'العروض الرقمية', sub: 'اشتراكات وخدمات رقمية مجانية للطلاب', icon: I.monitor, table: 'digital_offers',
    addLabel: 'أضف عرضاً رقمياً', titleField: (r) => locText(r.name) || r.id, searchKeys: ['id', 'provider', 'category', 'offer_type'],
    fields: [
      { key: 'id', label: 'المعرّف (ID)', type: 'text', required: true, dir: 'ltr' },
      { key: 'university_id', label: 'الجامعة', type: 'selectRef', table: 'universities', labelField: (u) => u[`name_${lang}`] || u.name_en || u.name_ar || u.id, emptyLabel: 'كل الجامعات' },
      { key: 'provider', label: 'المزوّد', dir: 'ltr' },
      { key: 'category', label: 'التصنيف', dir: 'ltr' },
      { key: 'offer_type', label: 'نوع العرض', dir: 'ltr' },
      { key: 'expiration', label: 'تاريخ الانتهاء', dir: 'ltr' },
      { key: 'last_verified', label: 'آخر تحقق', dir: 'ltr' },
      { key: 'verification_status', label: 'حالة التحقق', dir: 'ltr' },
      { key: 'name', label: 'الاسم', type: 'loc' },
      { key: 'price', label: 'السعر', type: 'loc' },
      { key: 'duration', label: 'المدة', type: 'loc' },
      { key: 'eligibility', label: 'الأهلية', type: 'loc' },
      { key: 'description', label: 'الوصف', type: 'loc', full: true },
      { key: 'activation', label: 'طريقة التفعيل', type: 'textarea', full: true },
      { key: 'information', label: 'معلومات إضافية', type: 'textarea', full: true },
      { key: 'categories', label: 'تصنيفات (سطر لكل تصنيف)', type: 'lines', full: true, dir: 'ltr' },
      { key: 'is_featured', label: 'مميّز', type: 'check' },
      { key: 'is_published', label: 'منشور في التطبيق', type: 'check' },
      { key: 'is_active', label: 'مفعّل (غير محظور)', type: 'check', default: true },
      { key: 'sort_order', label: 'الترتيب', type: 'number', default: 0, min: 0, step: 1 },
    ],
  },
  software: {
    title: 'البرامج التعليمية', sub: 'برامج مجانية وأدوات تعليمية للطلاب', icon: I.code, table: 'software_items',
    addLabel: 'أضف برنامجاً جديداً', titleField: (r) => r.name, searchKeys: ['name', 'category', 'mark', 'systems'],
    fields: [
      { key: 'id', label: 'المعرّف (ID)', type: 'text', required: true, hint: 'مثال: vscode', dir: 'ltr' },
      { key: 'university_id', label: 'الجامعة', type: 'selectRef', table: 'universities', labelField: (u) => u[`name_${lang}`] || u.name_en || u.name_ar || u.id, emptyLabel: 'كل الجامعات' },
      { key: 'name', label: 'اسم البرنامج', required: true, dir: 'ltr' },
      { key: 'mark', label: 'العلامة المختصرة', dir: 'ltr', placeholder: 'مثال: VS' },
      { key: 'category', label: 'التصنيف', dir: 'ltr' },
      { key: 'systems', label: 'الأنظمة المدعومة', dir: 'ltr', placeholder: 'مثال: Windows / macOS / Linux' },
      { key: 'description', label: 'الوصف (JSON)', type: 'json', full: true, dir: 'ltr', hint: 'نص حر أو كائن لغات: {"ar":"…","en":"…"}' },
      { key: 'license', label: 'الترخيص (JSON)', type: 'json', full: true, dir: 'ltr' },
      { key: 'student', label: 'عرض الطلاب (JSON)', type: 'json', full: true, dir: 'ltr' },
      { key: 'download', label: 'رابط التحميل', type: 'url', dir: 'ltr', full: true },
      { key: 'guide', label: 'رابط الدليل', type: 'url', dir: 'ltr', full: true },
      { key: 'is_featured', label: 'مميّز', type: 'check' },
      { key: 'is_published', label: 'منشور في التطبيق', type: 'check' },
      { key: 'is_active', label: 'مفعّل (غير محظور)', type: 'check', default: true },
      { key: 'sort_order', label: 'الترتيب', type: 'number', default: 0, min: 0, step: 1 },
    ],
  },
  users: { title: 'المستخدمون والأدوار', sub: 'أعضاء الفريق وأدوار Admin/Editor', icon: I.users },
};

const OVERVIEW_CARDS = ['universities', 'housing', 'transport', 'deals', 'events', 'benefits', 'books', 'digital-offers', 'software'];
const ROUTE_KEYS = Object.keys(SECTIONS);

/* ---------------- State ---------------- */
const state = {
  lang,
  connTried: false,
  route: 'overview',
  data: {},            // sectionKey -> rows[]
  universities: [],
  counts: {},
  uniFilter: 'all',    // all | <university id>
  lastUpdated: {},     // sectionKey -> max updated_at (ISO string) or null
  pendingCount: null,  // combined unpublished drafts across content types
  filter: 'all',       // all | published | draft
  search: '',
  session: null,
  profile: null,       // { role, full_name, email }
  connected: false,
};
const statCountAnimations = new Map();

/* ---------------- Routing ---------------- */
function routeFromHash() {
  const h = (location.hash || '#/').replace(/^#\/?/, '').split('/')[0].split('?')[0];
  return ROUTE_KEYS.includes(h) ? h : 'overview';
}
function navigate(key) {
  if (location.hash === `#/${key}`) renderRoute();
  else location.hash = `/${key}`;
}
window.addEventListener('hashchange', renderRoute);

function syncUrl(key) {
  // keep clean path URLs in the address bar (hash fallback mirrors the same route)
  const path = key === 'overview' ? '/' : `/${key}`;
  try { history.replaceState(null, '', path); } catch { /* preview proxy may restrict */ }
}

/* ---------------- Auth ---------------- */
async function refreshSession() {
  const { data } = await supabase.auth.getSession();
  state.session = data.session;
  state.profile = null;
  if (state.session?.user) {
    const { data: prof } = await supabase
      .from('profiles')
      .select('role, full_name, email, is_active')
      .eq('id', state.session.user.id)
      .maybeSingle();
    state.profile = prof || null;
  }
  renderAuth();
}

function canWrite() {
  return !!(state.session && state.profile && state.profile.is_active !== false && (state.profile.role === 'admin' || state.profile.role === 'editor'));
}

function renderAuth() {
  const box = $('#authBox');
  const top = $('#topAuth');
  if (!state.session?.user) {
    box.innerHTML = `<button class="btn btn-teal-ghost btn-sm" data-act="login">${I.info} ${t('تسجيل دخول الإدارة')}</button>`;
    top.innerHTML = `<button class="btn btn-primary btn-sm" data-act="login">${t('دخول الإدارة')}</button>`;
    return;
  }
  const email = esc(state.profile?.email || state.session.user.email || '');
  const role = state.profile?.role || 'viewer';
  const roleLabel = role === 'admin' ? t('مدير') : role === 'editor' ? t('محرر') : t('مشاهد (بدون صلاحية كتابة)');
  box.innerHTML = `
    <div class="auth-user">
      <span class="auth-email" dir="ltr">${email}</span>
      <span class="role-badge ${esc(role)}">${esc(roleLabel)}</span>
      <button class="btn btn-teal-ghost btn-sm" data-act="logout">${t('تسجيل الخروج')}</button>
    </div>`;
  top.innerHTML = `<span class="badge ${canWrite() ? 'badge-pub' : 'badge-draft'}">${canWrite() ? t('وضع التحرير مفعّل') : t('وضع المشاهدة فقط')}</span>`;
}

document.addEventListener('click', async (e) => {
  const langBtn = e.target.closest('[data-lang]');
  if (langBtn) { setLang(langBtn.dataset.lang); return; }
  const quick = e.target.closest('[data-quickadd]');
  if (quick) {
    if (!canWrite()) { toast(t('سجّل دخول الإدارة أولاً'), 'error'); return; }
    openEditor(quick.dataset.quickadd, null);
    return;
  }
  const go = e.target.closest('[data-go]');
  if (go) {
    const dest = go.dataset.go;
    if (dest === 'pending-review') { location.hash = '#/pending-review'; renderRoute(); }
    else navigate(dest);
    return;
  }
  const act = e.target.closest('[data-act]');
  if (!act) return;
  if (act.dataset.act === 'login') openLogin();
  if (act.dataset.act === 'logout') {
    await supabase.auth.signOut();
    await refreshSession();
    toast(t('تم تسجيل الخروج.'));
    renderRoute();
  }
});

function openLogin() {
  openModal({
    title: t('تسجيل دخول الإدارة'),
    small: true,
    body: `
      <p class="confirm-text" style="margin-bottom:14px">${t('سجّل دخولك بحساب Supabase Auth المرتبط بصف ')}<span dir="ltr">admin/editor</span>${t(' في جدول ')}<span dir="ltr">profiles</span>${t(' لتفعيل الحفظ. بدون ذلك تعمل اللوحة بوضع المشاهدة.')}</p>
      <form id="loginForm" class="form-grid" style="grid-template-columns:1fr">
        <div class="field"><label>${t('البريد الإلكتروني')}</label><input class="input" name="email" type="email" dir="ltr" required autocomplete="username" /></div>
        <div class="field"><label>${t('كلمة المرور')}</label><input class="input" name="password" type="password" dir="ltr" required autocomplete="current-password" /></div>
      </form>`,
    foot: `
      <button class="btn" data-close>${t('إلغاء')}</button>
      <button class="btn btn-primary" id="loginSubmit">${t('دخول')}</button>`,
    onMount() {
      $('#loginSubmit').addEventListener('click', async () => {
        const f = $('#loginForm');
        const btn = $('#loginSubmit');
        btn.disabled = true; btn.textContent = t('جارٍ الدخول…');
        const { error } = await supabase.auth.signInWithPassword({
          email: f.email.value.trim(),
          password: f.password.value,
        });
        btn.disabled = false; btn.textContent = t('دخول');
        if (error) { toast(friendlyError(error), 'error'); return; }
        closeModal();
        await refreshSession();
        toast(canWrite() ? t('مرحباً بك! وضع التحرير مفعّل الآن.') : t('تم الدخول. حسابك مشاهد فقط — يحتاج صف admin/editor في profiles.'));
        renderRoute();
      });
      $('#loginForm').addEventListener('submit', (ev) => { ev.preventDefault(); $('#loginSubmit').click(); });
    },
  });
}

/* ---------------- Data loading ---------------- */
async function loadUniversities() {
  const { data, error } = await supabase.from('universities').select('*').order('sort_order', { ascending: true });
  if (error) throw error;
  state.universities = data || [];
}

async function loadSection(key) {
  const sec = SECTIONS[key];
  if (!sec.table) return;
  const { data, error } = await supabase.from(sec.table).select('*').order('sort_order', { ascending: true });
  if (error) throw error;
  state.data[key] = data || [];
}

async function loadCounts() {
  const entries = OVERVIEW_CARDS.map((k) => SECTIONS[k]);
  await Promise.all(entries.map(async (sec) => {
    const key = Object.keys(SECTIONS).find((k) => SECTIONS[k].table === sec.table);
    if (state.uniFilter && state.uniFilter !== 'all') {
      let q = supabase.from(sec.table).select('*', { count: 'exact', head: true });
      if (key === 'housing') q = q.contains('university_ids', [state.uniFilter]);
      else if (key !== 'universities') q = q.eq('university_id', state.uniFilter);
      else q = q.eq('id', state.uniFilter);
      const { count, error } = await q;
      state.counts[sec.table] = error ? null : count;
    } else {
      const { count, error } = await supabase.from(sec.table).select('*', { count: 'exact', head: true });
      state.counts[sec.table] = error ? null : count;
    }
  }));
  // Pending review: unpublished drafts across all content types (filtered by university when set).
  // Anon only sees published rows due to RLS, so this is exact for signed-in admins/editors and 0 for anon.
  try {
    const pendings = await Promise.all(CONTENT_KEYS.map(async (k) => {
      const sec = SECTIONS[k];
      let q = supabase.from(sec.table).select('*', { count: 'exact', head: true }).eq('is_published', false);
      if (state.uniFilter && state.uniFilter !== 'all') {
        if (k === 'housing') q = q.contains('university_ids', [state.uniFilter]);
        else q = q.eq('university_id', state.uniFilter);
      }
      const { count, error } = await q;
      return error ? 0 : (count || 0);
    }));
    state.pendingCount = pendings.reduce((a, b) => a + b, 0);
  } catch { state.pendingCount = state.pendingCount ?? 0; }
  // Last updated per section: max(updated_at) via latest row (cheap, respects filter + RLS).
  try {
    await Promise.all(OVERVIEW_CARDS.map(async (k) => {
      const sec = SECTIONS[k];
      let q = supabase.from(sec.table).select('updated_at').order('updated_at', { ascending: false }).limit(1);
      if (state.uniFilter && state.uniFilter !== 'all') {
        if (k === 'housing') q = q.contains('university_ids', [state.uniFilter]);
        else if (k === 'universities') q = q.eq('id', state.uniFilter);
        else q = q.eq('university_id', state.uniFilter);
      }
      const { data, error } = await q;
      if (!error && data && data[0]) state.lastUpdated[k] = data[0].updated_at;
      else if (state.uniFilter && state.uniFilter !== 'all') state.lastUpdated[k] = null;
    }));
  } catch { /* keep previously computed values */ }
}

function setConn(ok, text) {
  const el = $('#connStatus');
  el.innerHTML = `<span class="dot ${ok === true ? 'dot-ok' : ok === false ? 'dot-bad' : ''}"></span><span>${esc(text)}</span>`;
  state.connected = ok === true;
  state.connTried = true;
}

/* ---------------- Sidebar ---------------- */
function renderNav() {
  const nav = $('#sideNav');
  nav.innerHTML = ROUTE_KEYS.map((k) => {
    const s = SECTIONS[k];
    const table = s.table;
    let count = table ? state.counts[table] : null;
    if (k === 'overview') count = null;
    if (k === 'users') count = null;
    const badge = k === 'users' && state.pendingCount ? `<span class="nav-badge">${fmtNum(state.pendingCount)}</span>` : '';
    return `<a class="nav-item ${state.route === k ? 'active' : ''}" href="#/${k}" data-route="${k}">${s.icon}<span>${esc(t(s.title))}</span>${badge}${count !== null && count !== undefined ? `<span class="nav-count">${fmtNum(count)}</span>` : ''}</a>`;
  }).join('');
}

/* ---------------- Overview ---------------- */
function renderOverview() {
  const c = $('#content');
  const writable = canWrite();
  const q = (state.search || '').trim().toLowerCase();
  const cards = OVERVIEW_CARDS.map((k) => {
    const s = SECTIONS[k];
    const n = filteredCountFor(k);
    const rows = state.data[k];
    let hint = t('جارٍ التحميل…');
    if (n !== null && n !== undefined) {
      hint = tTpl('{n} عنصر إجمالاً', { n: fmtNum(n) });
      if (Array.isArray(rows)) {
        const pub = rows.filter((r) => rowMatchesUniversity(k, r) && r.is_published).length;
        hint = tTpl('{pub} منشور من {n}', { pub: fmtNum(pub), n: fmtNum(n) });
      }
    }
    const ts = maxUpdatedFor(k);
    const stale = lastUpdatedIsStale(ts);
    const updatedHtml = `<span class="updated-label ${stale ? 'warn' : ''}">${I.clock}<span>${esc(lastUpdatedLabel(ts))}</span></span>`;
    let dim = '';
    if (q) {
      const hay = `${t(s.title)} ${s.table || ''} ${k}`.toLowerCase();
      const matchRows = Array.isArray(rows) ? rows.some((r) => {
        const title = (s.titleField ? String(s.titleField(r) || '') : '') + ' ' + (s.searchKeys || []).map((kk) => String(r[kk] ?? '')).join(' ') + ' ' + String(r.id || '');
        return title.toLowerCase().includes(q);
      }) : false;
      if (!hay.includes(q) && !matchRows) dim = ' is-dim';
    }
    return `<button class="stat-card${dim}" data-go="${k}">
      <span class="stat-icon">${s.icon}</span>
      <span class="stat-num" data-stat-key="${k}" data-stat-value="${n ?? ''}">${n === null || n === undefined ? '—' : fmtNum(n)}</span>
      <span class="stat-label">${esc(t(s.title))}</span>
      <span class="stat-hint">${esc(hint)}</span>
      ${updatedHtml}
    </button>`;
  }).join('');

  const pending = state.pendingCount;
  const pendingNum = pending === null || pending === undefined ? '—' : fmtNum(pending);
  const pendingHint = pending === null || pending === undefined
    ? t('جارٍ التحميل…')
    : (pending === 0 ? t('لا عناصر معلّقة') : tTpl('{n} عناصر بانتظار المراجعة', { n: fmtNum(pending) }));
  const pendingCard = `<button class="stat-card pending" data-go="pending-review" title="${esc(t('مسودات غير منشورة بانتظار المراجعة'))}">
      <span class="stat-icon">${I.pending}</span>
      <span class="stat-num" data-stat-key="pending" data-stat-value="${pending ?? ''}">${pendingNum}</span>
      <span class="stat-label">${esc(t('قيد المراجعة'))}</span>
      <span class="stat-hint">${esc(pendingHint)}</span>
    </button>`;

  c.innerHTML = `
    ${writeNotice()}
    <div class="quick-add">
      <span class="qa-label">${esc(t('إضافة سريعة'))}</span>
      <button class="btn btn-amber btn-sm" data-quickadd="housing" ${writable ? '' : 'disabled'}>${esc(t('+ أضف سكناً'))}</button>
      <button class="btn btn-amber btn-sm" data-quickadd="events" ${writable ? '' : 'disabled'}>${esc(t('+ أضف حدثاً'))}</button>
      <button class="btn btn-amber btn-sm" data-quickadd="deals" ${writable ? '' : 'disabled'}>${esc(t('+ أضف عرضاً'))}</button>
      <span class="qa-hint">${writable ? '' : esc(t('سجّل دخول الإدارة أولاً'))}</span>
    </div>
    <div class="stats-grid">${cards}${pendingCard}</div>
    <section class="panel">
      <h2>${t('صلاحيات التحرير (RLS)')}</h2>
      <p>${t('القراءة تعمل الآن بالمفتاح العام وتحترم قواعد الأمان: يرى الزائر المنشور والمفعّل فقط. أما الإنشاء والتعديل والحذف فيتطلبان تسجيل دخول بحساب مرتبط بصف دور ')}<code>admin</code>${t(' أو ')}<code>editor</code>${t(' في جدول ')}<code>profiles</code>.</p>
      <ol class="steps">
        <li>${t('في Supabase: افتح ')}<b dir="ltr">${lang === 'ar' ? 'Authentication ← Users ← Add user' : 'Authentication → Users → Add user'}</b>${t(' وأنشئ مستخدم الإدارة.')}</li>
        <li>${t('في ')}<b>SQL Editor</b>${t(' أضف صف profiles يربط المستخدم بدور مدير (الاستعلام موجود في ملف المخطط داخل مشروع التطبيق).')}</li>
        <li>${t('عد إلى اللوحة وسجّل الدخول من زر «تسجيل دخول الإدارة» — سيتفعّل وضع التحرير فوراً.')}</li>
      </ol>
    </section>
    <section class="panel">
      <h2>${t('كيف تصل التعديلات إلى التطبيق؟')}</h2>
      <p>${t('عند حفظ أي عنصر وهو «منشور» و«مفعّل» يظهر مباشرة في تطبيق StudentHub عند فتحه، لأن التطبيق يقرأ من نفس قاعدة Supabase. العناصر غير المنشورة تبقى مسودة هنا فقط ولا تظهر للطلاب.')}</p>
    </section>`;

  c.querySelectorAll('.stat-num[data-stat-key]').forEach((el) => {
    const rawValue = el.dataset.statValue;
    updateStatCount(el, el.dataset.statKey, rawValue === '' ? null : Number(rawValue));
  });
}

function writeNotice() {
  if (canWrite()) return '';
  return `<div class="notice">${I.warn}<div><b>${t('وضع المشاهدة فقط حالياً.')}</b>${t(' يمكنك تصفح كل البيانات والبحث فيها، لكن الحفظ معطّل حتى تسجيل الدخول بحساب إدارة (admin/editor). ')}${state.session ? t('حسابك الحالي بدور مشاهد.') : ''}</div></div>`;
}

/* ---------------- Pending Review ---------------- */
async function renderPendingReview() {
  const c = $('#content');
  c.innerHTML = `<div class="loading"><div class="spinner"></div>${t('جارٍ التحميل…')}</div>`;
  try {
    await Promise.all(CONTENT_KEYS.map((k) => loadSection(k).catch(() => {})));
    await loadCounts();
  } catch { /* fall through with whatever is loaded */ }
  const groups = CONTENT_KEYS.map((k) => {
    const rows = (state.data[k] || []).filter((r) => rowMatchesUniversity(k, r) && isDraftRow(r));
    return { k, sec: SECTIONS[k], rows };
  }).filter((g) => g.rows.length);
  const total = state.pendingCount ?? groups.reduce((a, g) => a + g.rows.length, 0);
  const body = groups.length ? groups.map((g) => `
    <div class="panel" style="margin-top:16px">
      <h2>${esc(t(g.sec.title))} <span class="row-meta">(${fmtNum(g.rows.length)})</span></h2>
      <div class="table-wrap" style="box-shadow:none;border:0;margin-top:10px">
        <table style="min-width:480px"><thead><tr><th>${t('العنوان')}</th><th>${t('الحالة')}</th><th>${t('آخر تحديث')}</th><th>${t('إجراءات')}</th></tr></thead>
        <tbody>${g.rows.map((r) => `<tr>
          <td data-label="${esc(t('العنوان'))}"><div class="row-title">${esc(g.sec.titleField(r) || r.id)}</div><div class="row-meta"><span dir="ltr">${esc(r.id)}</span></div></td>
          <td data-label="${esc(t('الحالة'))}">${statusBadge(r)}</td>
          <td data-label="${esc(t('آخر تحديث'))}"><span class="updated-label ${lastUpdatedIsStale(r.updated_at || r.created_at) ? 'warn' : ''}">${I.clock} ${esc(lastUpdatedLabel(r.updated_at || r.created_at))}</span></td>
          <td data-label="${esc(t('إجراءات'))}"><div class="actions"><button class="btn btn-sm" data-pending-edit="${g.k}" data-pending-id="${esc(r.id)}">${I.edit} ${t('تعديل')}</button></div></td>
        </tr>`).join('')}</tbody></table>
      </div>
    </div>`).join('')
    : `<div class="empty"><div class="big">${esc(t('لا عناصر معلّقة'))}</div><div>${esc(t('لا عناصر معلّقة'))} — ${esc(t('مسودات غير منشورة بانتظار المراجعة'))}</div></div>`;
  c.innerHTML = `
    ${writeNotice()}
    <div class="toolbar"><span class="row-meta">${esc(pendingHintText(total))}</span><span class="spacer"></span><button class="btn" data-go="overview">${t('نظرة عامة')}</button></div>
    ${body}`;
  $$('#content [data-pending-edit]').forEach((b) => b.addEventListener('click', () => {
    const row = (state.data[b.dataset.pendingEdit] || []).find((r) => String(r.id) === b.dataset.pendingId);
    if (row) openEditor(b.dataset.pendingEdit, row);
  }));
  const back = $('#content [data-go="overview"]');
  if (back) back.addEventListener('click', () => navigate('overview'));
}
function pendingHintText(n) {
  if (n === null || n === undefined) return t('جارٍ التحميل…');
  return n === 0 ? t('لا عناصر معلّقة') : tTpl('{n} عناصر بانتظار المراجعة', { n: fmtNum(n) });
}

/* ---------------- Users & Roles ---------------- */
function isAdmin() { return state.profile?.role === 'admin' && state.profile?.is_active !== false; }
async function loadProfiles() {
  const { data, error } = await supabase.from('profiles').select('id, full_name, email, role, university_id, is_active, created_at, updated_at').order('created_at', { ascending: true });
  if (error) throw error;
  return data || [];
}
async function renderUsers() {
  const c = $('#content');
  c.innerHTML = `<div class="loading"><div class="spinner"></div>${t('جارٍ التحميل…')}</div>`;
  if (!state.session?.user) {
    c.innerHTML = `<div class="notice">${I.warn}<div><b>${esc(t('لا توجد صلاحية لإدارة المستخدمين. سجّل دخولك كمدير (Admin) لعرض الفريق وتغيير الأدوار.'))}</b></div></div>
      <button class="btn btn-primary" data-act="login">${t('دخول الإدارة')}</button>`;
    return;
  }
  let rows = [];
  try { rows = await loadProfiles(); }
  catch (err) {
    c.innerHTML = `<div class="notice">${I.warn}<div><b>${t('تعذّر تحميل البيانات.')}</b> ${esc(friendlyError(err))}</div></div>`;
    return;
  }
  const admin = isAdmin();
  const writable = admin;
  const roleOptions = (cur) => ['admin', 'editor', 'viewer'].map((r) => `<option value="${r}" ${r === cur ? 'selected' : ''}>${esc(r === 'admin' ? t('مدير') : r === 'editor' ? t('محرر') : t('مشاهد'))}</option>`).join('');
  const uniName = (id) => { const u = state.universities.find((x) => x.id === id); return u ? uniLabel(u) : (id || '—'); };
  const initials = (r) => {
    const s = (r.full_name || r.email || '?').trim();
    return esc(s.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase() || '?');
  };
  c.innerHTML = `
    ${admin ? '' : `<div class="notice">${I.warn}<div>${esc(t('لا توجد صلاحية لإدارة المستخدمين. سجّل دخولك كمدير (Admin) لعرض الفريق وتغيير الأدوار.'))}</div></div>`}
    <div class="toolbar"><span class="row-meta">${tTpl('{n} عنصر', { n: fmtNum(rows.length) })}</span><span class="spacer"></span><span class="row-meta">${esc(t('إدارة الفريق'))}</span></div>
    <div class="table-wrap">
      ${rows.length ? `<table style="min-width:720px"><thead><tr><th>${t('الاسم')}</th><th>${t('الدور')}</th><th>${t('الجامعة المرتبطة')}</th><th>${t('الحالة')}</th><th>${t('آخر تحديث')}</th></tr></thead>
      <tbody>${rows.map((r) => {
        const isMe = state.session?.user && r.id === state.session.user.id;
        return `<tr>
          <td data-label="${esc(t('الاسم'))}"><div class="user-cell"><span class="avatar">${initials(r)}</span><div><div class="row-title">${esc(r.full_name || r.email || r.id)} ${isMe ? `<span class="badge badge-draft">${esc(t('أنت'))}</span>` : ''}</div><div class="row-meta" dir="ltr">${esc(r.email || '')}</div></div></div></td>
          <td data-label="${esc(t('الدور'))}">${writable ? `<select class="role-select" data-profile-role="${esc(r.id)}" ${isMe ? 'disabled' : ''}>${roleOptions(r.role || 'viewer')}</select>` : `<span class="badge ${r.role === 'admin' ? 'badge-pub' : r.role === 'editor' ? 'badge-neutral' : 'badge-draft'}">${esc(r.role === 'admin' ? t('مدير') : r.role === 'editor' ? t('محرر') : t('مشاهد'))}</span>`}</td>
          <td data-label="${esc(t('الجامعة المرتبطة'))}">${esc(uniName(r.university_id))}</td>
          <td data-label="${esc(t('الحالة'))}">${writable ? `<label class="check-chip"><input type="checkbox" data-profile-active="${esc(r.id)}" ${r.is_active !== false ? 'checked' : ''} ${isMe ? 'disabled' : ''} /> ${esc(r.is_active !== false ? t('مفعّل') : t('معطّل'))}</label>` : `<span class="badge ${r.is_active !== false ? 'badge-pub' : 'badge-off'}">${esc(r.is_active !== false ? t('مفعّل') : t('معطّل'))}</span>`}</td>
          <td data-label="${esc(t('آخر تحديث'))}"><span class="updated-label">${I.clock} ${esc(lastUpdatedLabel(r.updated_at || r.created_at))}</span></td>
        </tr>`;
      }).join('')}</tbody></table>`
      : `<div class="empty"><div class="big">${esc(t('لا توجد عناصر مطابقة'))}</div><div>${esc(t('لا يوجد أعضاء فريق بعد. أنشئ مستخدماً في Supabase Auth ثم أضف صفاً في profiles.'))}</div></div>`}
    </div>
    <section class="panel"><h2>${t('صلاحيات التحرير (RLS)')}</h2><p>${esc(t('إدارة الفريق'))} — <code>admin</code> / <code>editor</code> / <code>viewer</code> · <code>profiles</code></p></section>`;
  $$('#content [data-profile-role]').forEach((sel) => sel.addEventListener('change', async () => {
    const id = sel.dataset.profileRole;
    const prev = rows.find((r) => r.id === id)?.role;
    sel.disabled = true;
    const { error } = await supabase.from('profiles').update({ role: sel.value }).eq('id', id);
    sel.disabled = false;
    if (error) { toast(friendlyError(error), 'error'); sel.value = prev || 'viewer'; return; }
    toast(t('تم حفظ الدور بنجاح.'));
    if (state.session?.user?.id === id) await refreshSession();
    renderUsers();
  }));
  $$('#content [data-profile-active]').forEach((chk) => chk.addEventListener('change', async () => {
    const id = chk.dataset.profileActive;
    chk.disabled = true;
    const { error } = await supabase.from('profiles').update({ is_active: chk.checked }).eq('id', id);
    chk.disabled = false;
    if (error) { toast(friendlyError(error), 'error'); chk.checked = !chk.checked; return; }
    toast(t('تم حفظ حالة المستخدم.'));
    renderUsers();
  }));
}

/* ---------------- Section list ---------------- */
function statusBadge(r) {
  if (r.is_active === false) return `<span class="badge badge-off">${t('محظور')}</span>`;
  if ('is_published' in r) return r.is_published ? `<span class="badge badge-pub">${t('منشور')}</span>` : `<span class="badge badge-draft">${t('مسودة')}</span>`;
  return `<span class="badge badge-neutral">${t('مفعّلة')}</span>`;
}

function thumbFor(key, r) {
  let url = '';
  if (key === 'deals' || key === 'events') url = r.image || '';
  if (key === 'housing') url = Array.isArray(r.image_urls) ? r.image_urls[0] : '';
  if (key === 'universities') url = r.logo_url || '';
  if (url) return `<img class="thumb" src="${esc(url)}" alt="" loading="lazy" onerror="this.outerHTML='<span class=\\'thumb-fallback\\'>${I.image}</span>'" />`;
  return `<span class="thumb-fallback">${I.image}</span>`;
}

function rowMeta(key, r) {
  const parts = [];
  if (key === 'deals') { if (r.discount) parts.push(r.discount); if (r.category) parts.push(r.category); }
  if (key === 'housing') {
    if (r.price !== null && r.price !== undefined) parts.push(`${fmtNum(r.price)} ${esc(r.currency || 'IQD')}`);
    const area = locText(r.area); if (area) parts.push(area);
  }
  if (key === 'transport') { if (r.from_ar || r.to_ar) parts.push(`${esc(r.from_ar || '')} ${lang === 'ar' ? '←' : '→'} ${esc(r.to_ar || '')}`); }
  if (key === 'events') { if (r.date) parts.push(esc(r.date)); if (r.city) parts.push(esc(r.city)); }
  if (key === 'benefits') { if (r.category) parts.push(esc(r.category)); }
  if (key === 'books') { if (r.kind) parts.push(esc(r.kind)); }
  if (key === 'digital-offers') { if (r.provider) parts.push(esc(r.provider)); if (r.offer_type) parts.push(esc(r.offer_type)); }
  if (key === 'software') { if (r.category) parts.push(esc(r.category)); if (r.systems) parts.push(esc(r.systems)); }
  if (key === 'universities') { if (r.name_en) parts.push(`<span dir="ltr">${esc(r.name_en)}</span>`); }
  return parts.join(' · ');
}

function filteredRows(key) {
  const sec = SECTIONS[key];
  let rows = state.data[key] || [];
  rows = rows.filter((r) => rowMatchesUniversity(key, r));
  if (state.filter === 'published') rows = rows.filter((r) => r.is_published === true || (key === 'universities' && r.is_active !== false));
  if (state.filter === 'draft') rows = rows.filter((r) => !('is_published' in r) ? r.is_active === false : r.is_published !== true);
  const q = state.search.trim().toLowerCase();
  if (q) {
    rows = rows.filter((r) => {
      const flat = (v) => {
        if (v === null || v === undefined) return '';
        if (typeof v === 'string' || typeof v === 'number') return String(v);
        if (Array.isArray(v)) return v.map(flat).join(' ');
        if (typeof v === 'object') return Object.values(v).map(flat).join(' ');
        return String(v);
      };
      const hay = [...(sec.searchKeys || []), 'id', 'university_id', 'university_ids', 'title', 'name', 'name_ar', 'name_en', 'name_ku', 'business_name', 'category', 'city', 'area']
        .map((k2) => flat(r[k2])).join(' ').toLowerCase();
      const title = (sec.titleField ? sec.titleField(r) : '') + '';
      return hay.includes(q) || title.toLowerCase().includes(q);
    });
  }
  return rows;
}

async function renderSection(key) {
  const sec = SECTIONS[key];
  const c = $('#content');
  c.innerHTML = `<div class="loading"><div class="spinner"></div>${tTpl('جارٍ تحميل {title} من Supabase…', { title: esc(t(sec.title)) })}</div>`;
  try {
    await loadSection(key);
  } catch (err) {
    c.innerHTML = `<div class="notice">${I.warn}<div><b>${t('تعذّر تحميل البيانات.')}</b> ${esc(friendlyError(err))}</div></div>`;
    return;
  }
  const rows = filteredRows(key);
  const writable = canWrite();
  c.innerHTML = `
    ${writeNotice()}
    <div class="toolbar">
      <div class="seg" role="tablist">
        <button data-filter="all" class="${state.filter === 'all' ? 'active' : ''}">${t('الكل')}</button>
        <button data-filter="published" class="${state.filter === 'published' ? 'active' : ''}">${t('منشور')}</button>
        <button data-filter="draft" class="${state.filter === 'draft' ? 'active' : ''}">${t('مسودة')}</button>
      </div>
      <span class="row-meta">${tTpl('{n} عنصر', { n: fmtNum(rows.length) })}</span>
      <span class="spacer"></span>
      <button class="btn btn-primary" id="addBtn" ${writable ? '' : `disabled title="${t('سجّل دخول الإدارة أولاً')}"`}>${I.plus} ${esc(t(sec.addLabel))}</button>
    </div>
    <div class="table-wrap">
      ${rows.length ? `
      <table>
        <thead><tr><th></th><th>${t('العنوان')}</th><th>${t('الحالة')}</th><th>${t('الترتيب')}</th><th>${t('إجراءات')}</th></tr></thead>
        <tbody>
          ${rows.map((r) => `
          <tr>
            <td data-label="">${thumbFor(key, r)}</td>
            <td data-label="${esc(t('العنوان'))}"><div class="row-title">${esc(sec.titleField(r) || r.id)}</div><div class="row-meta">${rowMeta(key, r) || `<span dir="ltr">${esc(r.id)}</span>`}</div></td>
            <td data-label="${esc(t('الحالة'))}">${statusBadge(r)}</td>
            <td data-label="${esc(t('الترتيب'))}">${sortOrderOf(r)}</td>
            <td data-label="${esc(t('إجراءات'))}"><div class="actions">
              <button class="icon-btn" data-edit="${esc(r.id)}" title="${t('تعديل')}" ${writable ? '' : 'disabled'}>${I.edit}</button>
              <button class="icon-btn danger" data-del="${esc(r.id)}" title="${t('حذف')}" ${writable ? '' : 'disabled'}>${I.trash}</button>
            </div></td>
          </tr>`).join('')}
        </tbody>
      </table>` : `
      <div class="empty"><div class="big">${t('لا توجد عناصر مطابقة')}</div><div>${t('جرّب تغيير البحث أو فلتر الجامعة.')}</div></div>`}
    </div>`;

  $$('#content [data-filter]').forEach((b) => b.addEventListener('click', () => { state.filter = b.dataset.filter; renderSection(key); }));
  const addBtn = $('#addBtn');
  if (addBtn && writable) addBtn.addEventListener('click', () => openEditor(key, null));
  $$('#content [data-edit]').forEach((b) => b.addEventListener('click', () => {
    const row = (state.data[key] || []).find((r) => String(r.id) === b.dataset.edit);
    if (row) openEditor(key, row);
  }));
  $$('#content [data-del]').forEach((b) => b.addEventListener('click', () => {
    const row = (state.data[key] || []).find((r) => String(r.id) === b.dataset.del);
    if (row) confirmDelete(key, row);
  }));
}

/* ---------------- Modal ---------------- */
function openModal({ title, body, foot, small = false, onMount }) {
  const root = $('#modalRoot');
  root.innerHTML = `
    <div class="overlay" id="overlay">
      <div class="modal ${small ? 'small' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <div class="modal-head"><h2>${esc(title)}</h2><button class="icon-btn" data-close aria-label="${t('إغلاق')}">${I.x}</button></div>
        <div class="modal-body">${body}</div>
        ${foot ? `<div class="modal-foot">${foot}</div>` : ''}
      </div>
    </div>`;
  const overlay = $('#overlay');
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  $$('[data-close]', root).forEach((b) => b.addEventListener('click', closeModal));
  if (onMount) onMount();
}
function closeModal() { $('#modalRoot').innerHTML = ''; }

/* ---------------- Editor form ---------------- */
function fieldValue(field, row) {
  if (!row) return field.default !== undefined ? field.default : '';
  const k = field.key;
  if (field.type === 'loc') return row[k] && typeof row[k] === 'object' ? row[k] : {};
  if (field.type === 'locFlat') return locObject(row, k);
  if (field.type === 'json') return row[k] ?? '';
  if (field.type === 'lines') return Array.isArray(row[k]) ? row[k].join('\n') : '';
  if (field.type === 'checks' || field.type === 'multiSelect') return Array.isArray(row[k]) ? row[k] : [];
  if (k === 'sort_order') return sortOrderOf(row);
  return row[k] ?? '';
}

function renderField(field, row, isEdit) {
  const v = fieldValue(field, row);
  const name = `f_${field.key}`;
  const req = field.required ? ' <span class="req">*</span>' : '';
  const disId = field.key === 'id' && isEdit ? 'disabled' : '';
  const hint = field.hint ? `<span class="hint">${esc(t(field.hint))}</span>` : '';
  const dirAttr = field.dir ? `dir="${field.dir}"` : '';
  let control = '';

  if (field.type === 'check') {
    control = `<label class="check-row"><input type="checkbox" name="${name}" ${v ? 'checked' : ''} /> ${esc(t(field.label))}</label>`;
    return `<div class="field">${control}${hint}</div>`;
  }
  if (field.type === 'textarea') {
    control = `<textarea class="input" name="${name}" ${dirAttr}>${esc(v)}</textarea>`;
  } else if (field.type === 'select') {
    control = `<select class="input" name="${name}" ${dirAttr}>${field.options.map(([val, lab]) => `<option value="${esc(val)}" ${String(v) === String(val) ? 'selected' : ''}>${esc(t(lab))}</option>`).join('')}</select>`;
  } else if (field.type === 'selectRef') {
    const opts = state.universities.map((u) => `<option value="${esc(u.id)}" ${String(v) === String(u.id) ? 'selected' : ''}>${esc(field.labelField(u))}</option>`).join('');
    control = `<select class="input" name="${name}"><option value="">${esc(t(field.emptyLabel || '—'))}</option>${opts}</select>`;
  } else if (field.type === 'multiSelect') {
    const sel = Array.isArray(v) ? v : [];
    control = `<div class="checks-wrap">${state.universities.map((u) => `<label class="check-chip"><input type="checkbox" name="${name}" value="${esc(u.id)}" ${sel.includes(u.id) ? 'checked' : ''} /> ${esc(field.labelField(u))}</label>`).join('') || `<span class="hint">${t('لا توجد جامعات')}</span>`}</div>`;
  } else if (field.type === 'checks') {
    const sel = Array.isArray(v) ? v : [];
    control = `<div class="checks-wrap">${field.options.map(([val, lab]) => `<label class="check-chip"><input type="checkbox" name="${name}" value="${esc(val)}" ${sel.includes(val) ? 'checked' : ''} /> ${esc(t(lab))}</label>`).join('')}</div>`;
  } else if (field.type === 'loc') {
    const o = typeof v === 'object' && v ? v : {};
    const cell = (l, t) => `<div class="loc-cell"><span class="loc-tag">${t}</span><input class="input" name="${name}_${l}" value="${esc(o[l] ?? '')}" /></div>`;
    control = `<div class="loc-grid">${cell('ar', t('العربية'))}${cell('en', 'English')}${cell('ku', 'کوردی')}</div>`;
  } else if (field.type === 'locFlat') {
    const o = typeof v === 'object' && v ? v : {};
    const cell = (l, t) => `<div class="loc-cell"><span class="loc-tag">${t}</span><input class="input" name="${name}_${l}" value="${esc(o[l] ?? '')}" /></div>`;
    control = `<div class="loc-grid">${cell('ar', t('العربية'))}${cell('en', 'English')}${cell('ku', 'کوردی')}</div>`;
  } else if (field.type === 'lines') {
    control = `<textarea class="input" name="${name}" ${dirAttr} placeholder="${t('سطر لكل عنصر')}">${esc(v)}</textarea>`;
  } else if (field.type === 'json') {
    const txt = typeof v === 'string' ? v : JSON.stringify(v, null, 2);
    control = `<textarea class="input" name="${name}" dir="ltr" rows="3" placeholder='{"ar": "…", "en": "…"}'>${esc(txt)}</textarea>`;
  } else {
    const type = field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : field.type === 'time' ? 'time' : field.type === 'url' ? 'url' : 'text';
    const extra = [
      field.min !== undefined ? `min="${field.min}"` : '',
      field.step !== undefined ? `step="${field.step}"` : '',
      field.placeholder ? `placeholder="${esc(t(field.placeholder))}"` : '',
      disId,
    ].join(' ');
    control = `<input class="input" type="${type}" name="${name}" value="${esc(v)}" ${extra} ${dirAttr} />`;
  }
  return `<div class="field ${field.full ? 'full' : ''}"><label>${esc(t(field.label))}${req}</label>${control}${hint}</div>`;
}

function collectPayload(secKey, form, isEdit) {
  const sec = SECTIONS[secKey];
  const payload = {};
  const readLoc = (base) => {
    const o = {};
    for (const l of ['ar', 'en', 'ku']) {
      const el = form.elements[`f_${base}_${l}`];
      if (el && !isBlank(el.value)) o[l] = el.value.trim();
    }
    return o;
  };
  for (const f of sec.fields) {
    const k = f.key;
    if (f.type === 'check') {
      payload[k] = !!form.elements[`f_${k}`]?.checked;
    } else if (f.type === 'loc') {
      payload[k] = readLoc(k);
    } else if (f.type === 'locFlat') {
      const o = readLoc(k);
      payload[`${k}_ar`] = o.ar || null;
      payload[`${k}_en`] = o.en || null;
      payload[`${k}_ku`] = o.ku || null;
    } else if (f.type === 'checks' || f.type === 'multiSelect') {
      payload[k] = $$(`input[name="f_${k}"]:checked`, form).map((i) => i.value);
    } else if (f.type === 'lines') {
      payload[k] = form.elements[`f_${k}`].value.split('\n').map((s) => s.trim()).filter(Boolean);
    } else if (f.type === 'json') {
      const raw = form.elements[`f_${k}`].value.trim();
      if (!raw) payload[k] = {};
      else {
        try { payload[k] = JSON.parse(raw); }
        catch { throw new Error(tTpl('حقل «{label}» ليس JSON صالحاً.', { label: t(f.label) })); }
      }
    } else if (f.type === 'number') {
      const rawNum = numOrNull(form.elements[`f_${k}`].value);
      payload[k] = k === 'sort_order' ? nonNegOr(rawNum, 0) : (rawNum !== null && f.min !== undefined && rawNum < f.min ? f.min : rawNum);
    } else if (f.type === 'date' || f.type === 'time') {
      const val = form.elements[`f_${k}`].value;
      payload[k] = isBlank(val) ? null : val;
    } else if (f.type === 'selectRef') {
      const val = form.elements[`f_${k}`].value;
      payload[k] = val || null;
    } else {
      const val = form.elements[`f_${k}`]?.value ?? '';
      if (k === 'id' && isEdit) continue; // id is immutable in edits
      payload[k] = val.trim() === '' ? (f.required ? '' : null) : val.trim();
      if (f.type === 'text' || f.type === 'url') payload[k] = val.trim() === '' ? null : val.trim();
    }
  }
  // events: date is required by the DB
  if (secKey === 'events' && isBlank(payload.date)) throw new Error(t('تاريخ الحدث مطلوب.'));
  // transport: scope/type are NOT NULL in DB
  if (secKey === 'transport') {
    if (!payload.scope) payload.scope = 'local';
    if (!payload.type) payload.type = 'bus';
  }
  if (isEdit) delete payload.id;
  return payload;
}

function openEditor(secKey, row) {
  const sec = SECTIONS[secKey];
  const isEdit = !!row;
  openModal({
    title: isEdit ? tTpl('تعديل: {name}', { name: sec.titleField(row) || row.id }) : t(sec.addLabel),
    body: `<form id="editorForm" class="form-grid">${sec.fields.map((f) => renderField(f, row, isEdit)).join('')}</form>`,
    foot: `<button class="btn" data-close>${t('إلغاء')}</button><button class="btn btn-primary" id="saveBtn">${isEdit ? t('حفظ التغييرات') : t('إنشاء العنصر')}</button>`,
    onMount() {
      $('#saveBtn').addEventListener('click', async () => {
        const form = $('#editorForm');
        let payload;
        try { payload = collectPayload(secKey, form, isEdit); }
        catch (err) { toast(err.message, 'error'); return; }
        const btn = $('#saveBtn');
        btn.disabled = true; btn.textContent = t('جارٍ الحفظ…');
        try {
          if (isEdit) {
            const { error } = await supabase.from(sec.table).update(payload).eq('id', row.id);
            if (error) throw error;
            toast(t('تم حفظ التغييرات بنجاح.'));
          } else {
            if (isBlank(payload.id)) throw new Error(t('المعرّف (ID) مطلوب للعناصر الجديدة.'));
            const { error } = await supabase.from(sec.table).insert(payload);
            if (error) throw error;
            toast(t('تم إنشاء العنصر بنجاح.'));
          }
          closeModal();
          await loadCounts();
          renderNav();
          delete state.data[secKey];
          renderRoute();
        } catch (err) {
          toast(friendlyError(err), 'error');
          btn.disabled = false; btn.textContent = isEdit ? t('حفظ التغييرات') : t('إنشاء العنصر');
        }
      });
    },
  });
}

function confirmDelete(secKey, row) {
  const sec = SECTIONS[secKey];
  openModal({
    title: t('تأكيد الحذف'),
    small: true,
    body: `<p class="confirm-text">${t('سيتم حذف ')}<span class="confirm-name">${lang === 'ar' ? '«' : '“'}${esc(sec.titleField(row) || row.id)}${lang === 'ar' ? '»' : '”'}</span>${t(' نهائياً من قاعدة البيانات ولن يظهر في التطبيق. هل أنت متأكد؟')}</p>`,
    foot: `<button class="btn" data-close>${t('إلغاء')}</button><button class="btn btn-danger" id="delBtn">${I.trash} ${t('حذف نهائي')}</button>`,
    onMount() {
      $('#delBtn').addEventListener('click', async () => {
        const btn = $('#delBtn');
        btn.disabled = true; btn.textContent = t('جارٍ الحذف…');
        const { error } = await supabase.from(sec.table).delete().eq('id', row.id);
        if (error) { toast(friendlyError(error), 'error'); btn.disabled = false; btn.textContent = t('حذف نهائي'); return; }
        closeModal();
        toast(t('تم حذف العنصر.'));
        await loadCounts();
        renderNav();
        delete state.data[secKey];
        renderRoute();
      });
    },
  });
}

/* ---------------- Route rendering ---------------- */
async function renderRoute() {
  const raw = (location.hash || '#/').replace(/^#\/?/, '').split('/')[0].split('?')[0];
  const key = raw === 'pending-review' ? 'pending-review' : routeFromHash();
  state.route = key;
  const sec = SECTIONS[key] || SECTIONS.overview;
  $('#pageTitle').textContent = t(sec.title);
  $('#pageSub').textContent = sec.sub ? t(sec.sub) : '';
  $('#searchWrap').classList.toggle('hidden', key === 'users');
  if (key === 'pending-review') { $('#pageTitle').textContent = t('قيد المراجعة'); $('#pageSub').textContent = t('مسودات غير منشورة بانتظار المراجعة'); }
  renderUniOptions();
  syncUrl(key);
  renderNav();

  if (key === 'pending-review') { renderPendingReview(); return; }
  if (key === 'users') { renderUsers(); return; }
  if (key === 'overview') {
    renderOverview();
    // refresh counts + a light preload of published ratios
    try {
      await loadCounts();
      await Promise.all(OVERVIEW_CARDS.filter((k) => !state.data[k]).map((k) => loadSection(k).catch(() => {})));
      renderNav();
      if (state.route === 'overview') renderOverview();
    } catch { /* overview stays readable with placeholders */ }
    return;
  }
  renderSection(key);
}

/* ---------------- Search ---------------- */
let searchTimer = null;
$('#globalSearch').addEventListener('input', (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.search = e.target.value;
    if (state.route === 'overview') renderOverview();
    else if (state.route === 'pending-review') renderPendingReview();
    else if (state.route !== 'users') renderSection(state.route);
  }, 220);
});

/* ---------------- University filter ---------------- */
$('#uniFilter').addEventListener('change', async (e) => {
  state.uniFilter = e.target.value || 'all';
  renderUniOptions();
  try { await loadCounts(); } catch { /* counts stay as-is on error */ }
  renderNav();
  renderRoute();
});

/* ---------------- Theme ---------------- */
$('#themeToggle').addEventListener('click', () => {
  const cur = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  applyTheme(cur === 'dark' ? 'light' : 'dark');
});

function setMobileSidebarOpen(open) {
  document.body.classList.toggle('sidebar-open', open);
  $('#sidebarToggle').setAttribute('aria-expanded', String(open));
}

$('#sidebarToggle').addEventListener('click', () => {
  setMobileSidebarOpen(!document.body.classList.contains('sidebar-open'));
});
$('#sidebarBackdrop').addEventListener('click', () => setMobileSidebarOpen(false));
$('#sideNav').addEventListener('click', (e) => {
  if (e.target.closest('a')) setMobileSidebarOpen(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMobileSidebarOpen(false);
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 1024) setMobileSidebarOpen(false);
});

/* ---------------- Boot ---------------- */
(async function boot() {
  try { applyTheme(localStorage.getItem('studenthub_theme') || 'light'); } catch { applyTheme('light'); }
  applyLang();
  try {
    await loadUniversities();
    renderUniOptions();
    await loadCounts();
    setConn(true, t('متصل بـ Supabase'));
  } catch (err) {
    setConn(false, t('تعذّر الاتصال — تحقق من الإنترنت'));
    console.error(err);
  }
  supabase.auth.onAuthStateChange(async () => {
    await refreshSession();
  });
  await refreshSession();
  renderNav();
  renderRoute();
})();
