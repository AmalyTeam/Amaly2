

const AMALY_LANG = (() => {
 const lang = (navigator.language || navigator.userLanguage || 'ar').toLowerCase();
 return lang.startsWith('ar') ? 'ar' : 'en';
})();


const DIR = AMALY_LANG === 'ar' ? 'rtl' : 'ltr';
const ALIGN = AMALY_LANG === 'ar' ? 'right' : 'left';
const ALIGN_OPP = AMALY_LANG === 'ar' ? 'left' : 'right';


const T = {
 // Auth
 appName: { ar: 'أملي', en: 'Amaly' },
 appTagline: { ar: 'اكتشف مسارك', en: 'Discover Your Path' },
 enterName: { ar: 'اكتب اسمك ثلاثي (الاسم + اسم الأب + العيلة)', en: 'Enter your full name (first, middle, last)' },
 enterNameLabel: { ar: 'الاسم الثلاثي', en: 'Full Name' },
 enterPhone: { ar: '01xxxxxxxxx', en: 'Phone number' },
 loginBtn: { ar: 'ابدأ', en: 'Get Started' },
 googleBtn: { ar: 'تسجيل الدخول بـ Google', en: 'Continue with Google' },
 savePhone: { ar: 'حفظ', en: 'Save' },
 skipPhone: { ar: 'تخطي', en: 'Skip' },
 phoneLabel: { ar: 'رقم الموبايل', en: 'Phone' },

 // Home
 hello: { ar: 'أهلاً،', en: 'Hello,' },
 homeSubtitle: { ar: 'خطوتك الأولى لمستقبلك', en: 'Your first step to the future' },
 startCollegeTest: { ar: ' اختار قسمك', en: ' Find Your Major' },
 startSkillsTest: { ar: ' اختبار القدرات', en: ' Skills Assessment' },
 viewGuide: { ar: ' دليل التخصصات', en: ' Study Guide' },
 viewProfile: { ar: ' بروفايلي', en: ' My Profile' },

 // Quiz
 questionOf: { ar: (c,t) => `سؤال ${c} من ${t}`, en: (c,t) => `Question ${c} of ${t}` },
 nextBtn: { ar: 'التالي ←', en: 'Next →' },
 finishBtn: { ar: 'إنهاء', en: 'Finish' },
 prevBtn: { ar: '→ السابق', en: '← Previous' },
 rateWeak: { ar: 'ضعيف', en: 'Weak' },
 rateExcellent: { ar: 'ممتاز', en: 'Excellent' },

 // Results
 yourMajor: { ar: 'قسمك الأنسب', en: 'Your Best Major' },
 yourSkills: { ar: 'مجالك في سوق العمل', en: 'Your Career Field' },
 shareResult: { ar: 'شارك نتيجتك', en: 'Share Result' },
 retakeTest: { ar: 'خد الاختبار تاني', en: 'Retake Test' },
 goHome: { ar: 'الرئيسية', en: 'Home' },
 strengths: { ar: 'نقاط قوتك', en: 'Your Strengths' },
 aiAnalysis: { ar: 'التحليل الذكي', en: 'AI Analysis' },
 advice: { ar: 'نصيحة لك', en: 'Advice For You' },
 yourSkillMap: { ar: 'خريطة مهاراتك', en: 'Your Skill Map' },
 nextSteps: { ar: 'خطواتك القادمة', en: 'Next Steps' },

 // Profile
 myProfile: { ar: 'بروفايلي', en: 'My Profile' },
 academicPath: { ar: 'المسار الأكاديمي', en: 'Academic Path' },
 careerPath: { ar: 'المسار المهني', en: 'Career Path' },
 fullPicture: { ar: 'الصورة الكاملة', en: 'Full Picture' },
 testHistory: { ar: 'سجل الاختبارات', en: 'Test History' },
 changePhoto: { ar: 'تغيير الصورة', en: 'Change Photo' },
 logout: { ar: 'خروج', en: 'Log Out' },
 completeTests: { ar: 'أكمل الاختبارين الأول عشان تشوف بروفايلك الكامل!', en: 'Complete both tests to unlock your full profile!' },
 noHistory: { ar: 'لسه ما عملتش أي اختبار ', en: "You haven't taken any tests yet " },
 noHistorySub: { ar: 'ابدأ اختبار من الرئيسية', en: 'Start a test from home' },

 // Guide
 byUniversity: { ar: ' بالجامعة', en: ' By University' },
 byField: { ar: ' بمجال العمل', en: ' By Career Field' },
 studyPlan: { ar: ' المسار الدراسي', en: ' Study Plan' },
 topCourses: { ar: ' أهم الكورسات التقنية', en: ' Top Technical Courses' },
 trainingPlaces: { ar: ' أماكن التدريب', en: ' Training Opportunities' },
 jobsField: { ar: ' مجالات الشغل', en: ' Career Opportunities' },
 companiesEG: { ar: ' شركات في مصر', en: ' Companies in Egypt' },
 companiesINT: { ar: ' شركات خارج مصر', en: ' International Companies' },
 requiredCourses: { ar: ' الكورسات المطلوبة', en: ' Required Courses' },
 trainingPrograms: { ar: ' برامج التدريب', en: ' Training Programs' },
 openCourse: { ar: ' افتح الكورس ←', en: ' Open Course →' },
 salary: { ar: 'الراتب التقريبي', en: 'Estimated Salary' },
 duration4y: { ar: '4 سنين (2 + 2)', en: '4 Years (2 + 2)' },
 first2y: { ar: 'أول سنتين', en: 'First 2 Years' },
 first2ySub: { ar: 'دبلوم مهني تكنولوجي', en: 'Professional Technology Diploma' },
 after4y: { ar: 'بعد 4 سنين', en: 'After 4 Years' },
 after4ySub: { ar: 'بكالوريوس مهني في التكنولوجيا', en: 'Professional Technology Bachelor' },
 feesTotal: { ar: 'الإجمالي التقريبي', en: 'Total Estimate' },
 fees4y: { ar: '~70,000 جنيه', en: '~70,000 EGP' },
 fees1n2: { ar: 'السنة 1 و 2', en: 'Year 1 & 2' },
 fees3n4: { ar: 'السنة 3 و 4', en: 'Year 3 & 4' },
 feesPerYear1: { ar: '~15,000 جنيه / سنة', en: '~15,000 EGP / year' },
 feesPerYear2: { ar: '~20,000 جنيه / سنة', en: '~20,000 EGP / year' },
 studyDuration: { ar: ' مدة الدراسة', en: ' Study Duration' },
 approxFees: { ar: ' المصاريف التقريبية خلال 4 سنين', en: ' Estimated Fees (4 Years)' },
 feesMayVary: { ar: 'ممكن تختلف من جامعة للتانية', en: 'May vary by university' },
 enLang: { ar: 'اللغة الإنجليزية', en: 'English Language' },
 deLang: { ar: 'اللغة الألمانية', en: 'German Language' },
 enRequired: { ar: 'مطلوبة في سوق العمل', en: 'Required in the Job Market' },
 deCompetitive: { ar: 'ميزة تنافسية', en: 'Competitive Advantage' },

 // AI Loading
 aiReading: { ar: 'بيقرأ إجاباتك بعناية...', en: 'Reading your answers carefully...' },
 aiAnalyzing: { ar: 'بيحلل شخصيتك ومصالحك...', en: 'Analyzing your personality...' },
 aiComparing: { ar: 'بيقارن بين التخصصات المختلفة...', en: 'Comparing specializations...' },
 aiPreparing: { ar: 'بيجهز تقريرك الشخصي...', en: 'Preparing your personal report...' },

 // Share
 shareTitle: { ar: 'شارك نتيجتك', en: 'Share Your Result' },
 saveImage: { ar: ' احفظ الصورة على جهازك', en: ' Save Image' },
 whatsapp: { ar: ' واتساب', en: ' WhatsApp' },
 moreApps: { ar: ' شارك على تطبيقات أخرى', en: ' Share to Other Apps' },
 shareOnSocial: { ar: 'شارك نتيجتك على السوشيال ميديا وحمّس أصحابك يجربوا!', en: 'Share your result and inspire your friends!' },
 preparingImg: { ar: 'جاري تحضير الصورة...', en: 'Preparing image...' },
 imageSaved: { ar: ' اتحفظت', en: ' Saved!' },
 shareError: { ar: 'حصل خطأ، جرب تاني', en: 'Error, please try again' },

 // Section select
 selectCollege: { ar: 'اختار الكلية', en: 'Select College' },
 selectBranch: { ar: 'اختار شعبتك', en: 'Select Your Track' },
 industryCollege: { ar: 'كلية تكنولوجيا الصناعة والطاقة', en: 'College of Industrial & Energy Technology' },
 healthCollege: { ar: 'كلية تكنولوجيا العلوم الصحية', en: 'College of Health Sciences Technology' },
 tourismCollege: { ar: 'كلية تكنولوجيا الخدمات الفندقية والسياحية', en: 'College of Hotel & Tourism Services Technology' },

 // Misc
 back: { ar: '→ رجوع', en: '← Back' },
 confirmLogout: { ar: 'هتمسح بياناتك ونتايجك المحفوظة. متأكد؟', en: 'This will erase your data and results. Are you sure?' },
 joinedOn: { ar: 'انضممت', en: 'Joined' },
 profileFor: { ar: 'البروفايل الكامل لـ', en: 'Full Profile for' },
 didBothTests: { ar: 'عملت الاختبارين وده ملخص شخصيتك', en: 'Completed both tests — here\'s your summary' },
 shareProfile: { ar: 'شارك بروفايلك', en: 'Share Profile' },
 googleLoginMsg: { ar: 'جاري التسجيل...', en: 'Signing in...' },
 historyCollegeLabel: { ar: 'اختار قسمك', en: 'Find Your Major' },
 historySkillsLabel: { ar: 'اختبار القدرات', en: 'Skills Assessment' },
 historyAICollegeLabel: { ar: 'AI اختار قسمك', en: 'AI Find Your Major' },
 historyAISkillsLabel: { ar: 'AI اختبار القدرات', en: 'AI Skills Assessment' },
};


function t(key, ...args) {
 const entry = T[key];
 if (!entry) return key;
 const val = entry[AMALY_LANG] ?? entry['ar'];
 return (typeof val === 'function') ? val(...args) : val;
}


document.addEventListener('DOMContentLoaded', () => {
 document.documentElement.lang = AMALY_LANG;
 document.documentElement.dir = DIR;
 
 document.querySelectorAll('[data-t]').forEach(el => {
 const key = el.getAttribute('data-t');
 if (T[key]) el.innerText = t(key);
 });

 // زرار الفيدباك العائم (FAB)
 const fab = document.createElement('button');
 fab.id = 'feedback-fab';
 fab.title = AMALY_LANG === 'ar' ? 'أرسل ملاحظة' : 'Send Feedback';
 fab.innerHTML = '';
 fab.style.cssText = `
 position:fixed;
 bottom:80px;
 ${DIR === 'rtl' ? 'left:18px' : 'right:18px'};
 width:52px;height:52px;border-radius:50%;
 background:linear-gradient(135deg,#3b82f6,#6366f1);
 border:none;font-size:22px;cursor:pointer;
 box-shadow:0 4px 20px rgba(59,130,246,0.45);
 display:flex;align-items:center;justify-content:center;
 z-index:9999;transition:transform 0.2s,box-shadow 0.2s;
 `;
 fab.onmouseover = () => { fab.style.transform='scale(1.12)'; fab.style.boxShadow='0 6px 28px rgba(59,130,246,0.6)'; };
 fab.onmouseout = () => { fab.style.transform='scale(1)'; fab.style.boxShadow='0 4px 20px rgba(59,130,246,0.45)'; };
 fab.onclick = () => openFeedback();
 document.body.appendChild(fab);
});






const TECH_A = {
 mechatronics: { name: "تكنولوجيا الميكاترونيك" },
 autotronic: { name: "تكنولوجيا الأوتوترونيك" },
 it: { name: "تكنولوجيا المعلومات" },
 energy: { name: "تكنولوجيا الطاقة الجديدة والمتجددة" },
 cooling: { name: "تكنولوجيا التبريد والتكييف" },
 railway: { name: "تكنولوجيا السكك الحديدية" },
 gas: { name: "تكنولوجيا الغاز والبترول" },
 electric: { name: "تكنولوجيا الكهرباء والإلكترونيات" },
 maritime: { name: "تكنولوجيا النقل البحري والموانئ" },
 production: { name: "تكنولوجيا الصناعات والإنتاج" },
 textile: { name: "تكنولوجيا الغزل والنسيج" },
 agri: { name: "تكنولوجيا الجرارات والمعدات الزراعية" },
};


const TECH_B = {
 health: { name: "تكنولوجيا العلوم الصحية" },
 dental: { name: "تكنولوجيا تركيبات الأسنان" },
 pharma: { name: "تكنولوجيا إنتاج الأدوية" },
 prosthetics: { name: "تكنولوجيا الأطراف الصناعية" },
 food: { name: "تكنولوجيا التصنيع الغذائي" },
 records: { name: "إدارة السجلات الطبية" },
};


const TECH_TOURISM = {
 travel: { name: "تكنولوجيا السياحة والسفر" },
 hotel: { name: "تكنولوجيا الخدمات الفندقية" },
 fnb: { name: "تكنولوجيا الأغذية والمشروبات" },
};


const CQ_MATH = [
 
 {
 q: "في حصة الفيزياء، الأستاذ شرح موضوع 'المجال الكهربي والمكثفات'… إيه أول حاجة راحت في بالك؟",
 type: "choice",
 options: [
 { text: "أفكر: ده أساس شغل الترانزستور والدوائر الإلكترونية كلها", scores: { electric:3, mechatronics:2 } },
 { text: "أفكر: المكثفات دي بتخزن طاقة — ممكن تشغّل حاجة بيها!", scores: { energy:3, electric:2 } },
 { text: "أفكر: إزاي أبرمج نظام تحكم يستخدم الإشارة الكهربية دي", scores: { mechatronics:3, it:2 } },
 { text: "أفكر: المعادلات جميلة لكن مش شايف تطبيق حقيقي قريب مني", scores: { it:2, production:1 } },
 ],
 },
 
 {
 q: "مسألة الرياضيات: 'جسم بيتحرك بتسارع ثابت 5 م/ث² لمدة 10 ثواني' — إيه اللي بيجي في بالك فوراً؟",
 type: "choice",
 options: [
 { text: "أحل المعادلة وأطلع الإجابة الصح", scores: { mechatronics:2, production:2 } },
 { text: "أفكر في محرك كهربي بيتحكم في سرعة ماكينة", scores: { electric:3, mechatronics:2 } },
 { text: "أفكر: ده يشبه برمجة حركة روبوت أو ذراع ميكانيكية", scores: { mechatronics:3, it:2 } },
 { text: "أفكر في حسابات استهلاك الطاقة اللازمة لتحريك الجسم ده", scores: { energy:3, gas:2 } },
 ],
 },
 
 {
 q: "في مختبر الكيمياء، درستوا 'احتراق الهيدروكربونات'. أنت بتفكر في…",
 type: "choice",
 options: [
 { text: "كيف الاحتراق ده بيولّد طاقة في محطات الكهرباء والغاز", scores: { gas:3, energy:2 } },
 { text: "كيف محركات السيارة بتستغل الاحتراق وتحوّله لحركة", scores: { autotronic:3, mechatronics:1 } },
 { text: "حسابات الكفاءة والحرارة والطاقة الضائعة", scores: { energy:3, electric:1 } },
 { text: "مش مرتبطة بيا — أنا شايف نفسي في البرمجة والتقنية", scores: { it:3, mechatronics:1 } },
 ],
 },
 
 {
 q: "في بيتك انقطعت الكهرباء فجأة. إيه أول حاجة هتعملها قبل ما تنادي فني؟",
 type: "choice",
 options: [
 { text: "أفحص القواطع الكهربية (Circuit Breakers) في لوحة التوزيع", scores: { electric:3, mechatronics:1 } },
 { text: "أحاول أفهم الخطأ من التطبيق أو النظام الذكي للمنزل", scores: { it:3, mechatronics:2 } },
 { text: "مش موضوعي — بتصل بالفني مباشرة", scores: { production:1, maritime:1 } },
 { text: "أفكر لو كان عندنا ألواح شمسية ما كنتش في المشكلة دي", scores: { energy:3, electric:1 } },
 ],
 },
 
 {
 q: "لو اشتريت سيارة إلكترونية جديدة، أكتر حاجة هتفضّلك أول ما تنزل من الوكيل؟",
 type: "choice",
 options: [
 { text: "أفتح كابونة المحرك وأتفرج على الموتور الكهربي والبطارية", scores: { autotronic:3, electric:2 } },
 { text: "أتصل بالنظام الذكي والشاشة وإزاي أبرمجها", scores: { it:3, mechatronics:2 } },
 { text: "أحسب معدل الشحن والاستهلاك ومدة البطارية", scores: { energy:3, electric:2 } },
 { text: "مش شايف نفسي في السيارات — أنا ميكاترونيك وروبوتات", scores: { mechatronics:3 } },
 ],
 },
 
 {
 q: "أستاذ الفيزياء قالك: 'اختار موضوع بحث حر'. هتختار إيه؟",
 type: "choice",
 options: [
 { text: "الشبكات الكهربية الذكية (Smart Grid) وكيف بتوفر الطاقة", scores: { energy:3, electric:2 } },
 { text: "الروبوتات الجراحية وكيف بتستخدم الحساسات", scores: { mechatronics:3, it:1 } },
 { text: "أنظمة الـ SCADA في محطات الغاز والبترول", scores: { gas:3, electric:2 } },
 { text: "كيف يتطور الذكاء الاصطناعي في صناعة السيارات", scores: { autotronic:3, it:2 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتحب تحل مسائل رياضيات وتلاقي قيمة مجهولة؟", type: "rating", ratingKey: "mechatronics" },
 
 { q: "على مقياس 1-5: قد إيه بتحب تفك أجهزة عشان تعرف جوّاها إيه؟", type: "rating", ratingKey: "electric" },
 
 {
 q: "في إجازة الصيف عملت إيه آخر مرة؟",
 type: "choice",
 options: [
 { text: "اتعلمت برمجة أو بنيت حاجة على Arduino أو Raspberry Pi", scores: { mechatronics:3, it:2 } },
 { text: "شاهدت فيديوهات عن السيارات أو عملت تعديل في سيارة أهلي", scores: { autotronic:3 } },
 { text: "تابعت أخبار الطاقة الشمسية وحاولت أحسب توفير كهرباء البيت", scores: { energy:3 } },
 { text: "قرأت عن الذكاء الاصطناعي أو جربت أكواد Python", scores: { it:3 } },
 ],
 },
 
 {
 q: "لو هتشتغل في المستقبل في مصنع، أنهي دور يحمسك أكتر؟",
 type: "choice",
 options: [
 { text: "مبرمج أنظمة تحكم — أبرمج الآلات تشتغل لوحدها", scores: { mechatronics:3, it:2 } },
 { text: "كهرباء — أضمن إن التيار الكهربي وصال لكل حتة صح", scores: { electric:3, energy:1 } },
 { text: "طاقة — أحوّل الطاقة الشمسية لكهرباء وأشيل فاتورة المصنع", scores: { energy:3, electric:2 } },
 { text: "إنتاج — أتابع خطوط الإنتاج وأضمن الجودة", scores: { production:3, mechatronics:1 } },
 ],
 },
 
 {
 q: "صاحبك بعتلك فيديو: قطار فائق السرعة بيشتغل بمغناطيس (Maglev). تعليقك؟",
 type: "choice",
 options: [
 { text: "ده كهرباء وفيزياء — أعمل بحث عن نظام تغذيته الكهربية", scores: { electric:3, railway:2 } },
 { text: "ده برمجة — ابحث عن كيف نظام التحكم والحساسات شغّال", scores: { mechatronics:3, it:2 } },
 { text: "ده طاقة — يا ترى بيستهلك قد إيه ومن فين جاي الكهرباء؟", scores: { energy:3, electric:1 } },
 { text: "ده مستقبل — خليني أفكر كيف أطبق ده في مصر على شبكة السكك", scores: { railway:3, mechatronics:1 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتهتم بأخبار الطاقة المتجددة والتغير المناخي؟", type: "rating", ratingKey: "energy" },
 
 {
 q: "اتفرجت على فيلم عن ذراع روبوت بتجمّع سيارات في مصنع. أول إحساس جاك؟",
 type: "choice",
 options: [
 { text: "حبيت أعرف: إيه اللي بيبرمج الذراع دي وكيف بتحس بالمحيط؟", scores: { mechatronics:3, it:2 } },
 { text: "فكرت: أنا مش ذراع روبوت — أنا عايز أصمم خط الإنتاج كله", scores: { production:3, mechatronics:1 } },
 { text: "حبيت أعرف: الذراع دي بتاخد كام كيلو كهرباء وازاي بتتغذى؟", scores: { electric:3, energy:1 } },
 { text: "اتحمست وبدأت أبحث عن كورسات روبوتات أونلاين", scores: { mechatronics:3 } },
 ],
 },
 
 {
 q: "لو لازم تختار مشروع تخرج، أنهي فكرة تحمسك أكتر؟",
 type: "choice",
 options: [
 { text: "نظام ذكي لمراقبة استهلاك الكهرباء في المنازل وتوفيرها", scores: { energy:3, electric:2, it:1 } },
 { text: "ذراع روبوت مبرمجة تجمّع قطع صغيرة بدقة", scores: { mechatronics:3, production:1 } },
 { text: "تطبيق موبايل يشخّص أعطال السيارة بالـ OBD", scores: { autotronic:3, it:2 } },
 { text: "محطة طاقة شمسية كاملة مع بطارية تخزين للمبنى", scores: { energy:3, electric:2 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتحب تتعامل مع البرمجة والكود؟", type: "rating", ratingKey: "it" },
 
 {
 q: "لو سافرت تشتغل في الخليج، في أنهي شركة تحلم تشتغل؟",
 type: "choice",
 options: [
 { text: "أرامكو أو أدنوك — الشركات العملاقة في البترول والغاز", scores: { gas:3, energy:2 } },
 { text: "سيمنز أو ABB — أنظمة صناعية وكهرباء وأتمتة", scores: { electric:3, mechatronics:2 } },
 { text: "شركات سيارات زي تويوتا أو BMW في مراكزهم الإقليمية", scores: { autotronic:3 } },
 { text: "NEOM أو شركات تقنية ومشاريع المستقبل", scores: { it:3, energy:2 } },
 ],
 },
 
 {
 q: "أنهي جملة بتوصف أسلوبك في التفكير أكتر؟",
 type: "choice",
 options: [
 { text: "بحوّل الأفكار المجردة لأنظمة حقيقية شغّالة", scores: { mechatronics:3, electric:2 } },
 { text: "بشوف الصورة الكبيرة — من فين جاية الطاقة وفين رايحة", scores: { energy:3, gas:2 } },
 { text: "بفكر في الحلول الرقمية والبرمجية لكل مشكلة", scores: { it:3, mechatronics:1 } },
 { text: "بحلم أصمم وأبني الآلات والأنظمة الميكانيكية", scores: { autotronic:3, production:2 } },
 ],
 },
];


const CQ_ELEC = [
 
 {
 q: "في التدريب العملي، الأستاذ طلب منك تعمل 'توصيلة Star-Delta' لموتور. إيه أول خطوة بتعملها؟",
 type: "choice",
 options: [
 { text: "أرسم المخطط الكهربي الأول وأحدد أطراف الموتور", scores: { electric:3, mechatronics:1 } },
 { text: "أفكر في برمجة الـ Timer والـ Contactor على الـ PLC", scores: { mechatronics:3, it:2 } },
 { text: "أحسب الحمل والتيار والقاطع المناسب قبل أي حاجة", scores: { electric:3, energy:1 } },
 { text: "أسأل الأستاذ أولاً عن معدل الاستهلاك والكفاءة", scores: { energy:2, electric:2 } },
 ],
 },
 
 {
 q: "إيه أكتر موضوع دراسي كنت بتتشوق ليه في الكهرباء؟",
 type: "choice",
 options: [
 { text: "الترانزستورات والـ IC والإلكترونيات الدقيقة", scores: { electric:3, mechatronics:2 } },
 { text: "الـ PLC وبرمجة أنظمة التحكم الآلي", scores: { mechatronics:3, it:2 } },
 { text: "الماكينات الكهربية (موتورات + محولات + مولدات)", scores: { electric:3, energy:2 } },
 { text: "الشبكات الكهربية وتوزيع القوى", scores: { electric:3, energy:2 } },
 ],
 },
 
 {
 q: "شغلت ملتيميتر على سخان كهربي وطلع 220 فولت صح، لكن السخان مش بيسخّن. المشكلة فين؟",
 type: "choice",
 options: [
 { text: "العنصر الحرارة (Heating Element) محروق — أقيس مقاومته", scores: { electric:3 } },
 { text: "مشكلة في الثرموستات أو دائرة التحكم", scores: { mechatronics:3, electric:1 } },
 { text: "مش موضوعي — ده شغل فني كهرباء عادي", scores: { production:1 } },
 { text: "هفحص التيار اللي بيسحبه الجهاز بالـ Clamp Meter", scores: { electric:3, mechatronics:1 } },
 ],
 },
 
 {
 q: "في مكان التدريب، شوفت مصنع فيه PLC بيتحكم في 50 ماكينة. أكتر حاجة لفت نظرك؟",
 type: "choice",
 options: [
 { text: "شاشة الـ SCADA وكيف بتعرض حالة كل ماكينة في لحظة", scores: { mechatronics:3, it:2 } },
 { text: "لوحات التوزيع والكابلات ومحولات الطاقة اللي بتغذي المصنع", scores: { electric:3, energy:1 } },
 { text: "كيف الـ Inverters بتتحكم في سرعة الموتورات", scores: { electric:3, mechatronics:2 } },
 { text: "الخطوط الإنتاجية نفسها ومعدلات الإنتاج", scores: { production:3, mechatronics:1 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتحب برمجة الـ PLC وأنظمة التحكم الآلي؟", type: "rating", ratingKey: "mechatronics" },
 
 {
 q: "حصل قصر دائرة (Short Circuit) في لوحة التوزيع. القاطع اشتغل وقطع الكهرباء. إيه اللي هتعمله؟",
 type: "choice",
 options: [
 { text: "أتتبع الدائرة خطوة خطوة بالملتيميتر لتحديد مكان العطل", scores: { electric:3 } },
 { text: "أشوف أوامر الـ PLC وأحدد الـ Output اللي سبب المشكلة", scores: { mechatronics:3, it:1 } },
 { text: "أغيّر القاطع فوراً وأرجع الكهرباء", scores: { electric:1 } },
 { text: "أتصل بمسؤول الصيانة — ده موضوع كبير", scores: { production:1 } },
 ],
 },
 
 {
 q: "لو شوفت ألواح طاقة شمسية على سطح مبنى، أكتر حاجة هتسألها؟",
 type: "choice",
 options: [
 { text: "العاكس (Inverter) ده بيحوّل DC لـ AC ازاي؟ وكفاءته كام؟", scores: { energy:3, electric:3 } },
 { text: "في نظام تحكم ذكي بيراقب أداء كل لوح لوحده؟", scores: { mechatronics:3, it:2 } },
 { text: "وفروا كام فاتورة كهرباء؟ والتكلفة اترجعت في أد إيه؟", scores: { energy:3 } },
 { text: "مش شايل بالي — أنا متخصص في الكهرباء الصناعية مش الشمسية", scores: { electric:2, production:1 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتحب توصيل وتركيب لوحات الكهرباء والكابلات؟", type: "rating", ratingKey: "electric" },
 
 {
 q: "أستاذك قالك: 'عايزك تصمم نظام تبريد مركزي لمصنع.' أول حاجة هتعملها؟",
 type: "choice",
 options: [
 { text: "أحسب الحمل الحراري للمصنع وأختار قدرة الضاغط", scores: { cooling:3, electric:2 } },
 { text: "أفكر في نظام التحكم الذكي اللي هيدير درجات الحرارة أوتوماتيك", scores: { mechatronics:3, it:2 } },
 { text: "أختار نوع الغاز وأصمم دائرة التبريد", scores: { cooling:3, electric:1 } },
 { text: "أحسب استهلاك الكهرباء ومصدرها — هنستخدم طاقة شمسية؟", scores: { energy:3, cooling:1 } },
 ],
 },
 
 {
 q: "في شغل كهرباء، إيه اللي بيعمله أكتر حاجة فرق؟",
 type: "choice",
 options: [
 { text: "إتقان القراءة الصحيحة للرسومات الكهربية (Schematics)", scores: { electric:3, mechatronics:1 } },
 { text: "إتقان برمجة الـ PLC وربطها بالحساسات", scores: { mechatronics:3, it:2 } },
 { text: "معرفة معايير السلامة الكهربية وحماية الأجهزة", scores: { electric:3, energy:1 } },
 { text: "القدرة على تحليل وتشخيص الأعطال بسرعة", scores: { electric:3, mechatronics:2 } },
 ],
 },
 
 {
 q: "اتعملت تدريب في شركة. في اليوم الأول شوفت غرفة ضخمة فيها محولات وأجهزة حماية. إيه اللي حسيت بيه؟",
 type: "choice",
 options: [
 { text: "اتحمست جداً — ده الكهرباء الحقيقية اللي بتغذي مبنى أو مصنع بالكامل", scores: { electric:3, energy:2 } },
 { text: "تسائلت: في نظام تحكم ذكي بيراقب ده كله لوحده؟", scores: { mechatronics:3, it:2 } },
 { text: "فضلت أفكر: طيب لو وضعنا طاقة شمسية نقدر نوفر قد إيه؟", scores: { energy:3, electric:1 } },
 { text: "شعرت إن ده مش مجالي — بفضّل التبريد والتكييف", scores: { cooling:3 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتهتم بمجال الطاقة المتجددة والشمسية؟", type: "rating", ratingKey: "energy" },
 
 {
 q: "لو عندك 6 أشهر وعايز تخد كورس واحد بيفيدك جداً في شغلك، هتختار؟",
 type: "choice",
 options: [
 { text: "PLC Siemens TIA Portal — أبقى محترف في برمجة الأتمتة", scores: { mechatronics:3, it:2 } },
 { text: "شهادة Solar PV تركيب وصيانة (PVGCS أو NABCEP)", scores: { energy:3, electric:2 } },
 { text: "AutoCAD Electrical — أبقى محترف في رسم لوحات الكهرباء", scores: { electric:3 } },
 { text: "شهادة HVAC تبريد وتكييف مركزي", scores: { cooling:3 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتهتم بأنظمة التبريد والتكييف والثلاجات الصناعية؟", type: "rating", ratingKey: "cooling" },
 
 {
 q: "أنهي وظيفة تحلم بيها؟",
 type: "choice",
 options: [
 { text: "صيانة كهرباء في مصنع أو محطة كهرباء كبيرة", scores: { electric:3, production:2 } },
 { text: "مبرمج أنظمة تحكم وأتمتة صناعية (PLC + SCADA)", scores: { mechatronics:3 } },
 { text: "طاقة شمسية وصاحب شركة تركيبات", scores: { energy:3 } },
 { text: "تكييف مركزي وغرف التبريد الصناعية", scores: { cooling:3 } },
 ],
 },
 
 {
 q: "الجملة دي بتوصفك أكتر؟",
 type: "choice",
 options: [
 { text: "أنا اللي بيخلي الكهرباء توصل لكل حتة بأمان وبدون انقطاع", scores: { electric:3, energy:1 } },
 { text: "أنا اللي بيخلي الآلات تشتغل بالأوامر وتتحكم في نفسها", scores: { mechatronics:3 } },
 { text: "أنا اللي بيحوّل الشمس والرياح لطاقة نظيفة حقيقية", scores: { energy:3 } },
 { text: "أنا اللي بيضمن إن المكان بارد وشغّال في الصيف والشتا", scores: { cooling:3 } },
 ],
 },
];


const CQ_MECH = [
 
 {
 q: "في ورشة الدبلوم، الأستاذ طلب منك تشغّل مخرطة عشان تعمل قطعة معدنية بقطر محدد. إيه أول حاجة بتعملها؟",
 type: "choice",
 options: [
 { text: "أختار أداة القطع المناسبة وأضبط سرعة الدوران", scores: { production:3, mechatronics:1 } },
 { text: "أحسب معدل التغذية وعمق القطعة الأول قبل ما أبدأ", scores: { mechatronics:3, production:2 } },
 { text: "أرسم القطعة على ورق أو AutoCAD أولاً وأتأكد من الأبعاد", scores: { mechatronics:3, production:2 } },
 { text: "أجرب مباشرة وأعدّل حسب الناتج", scores: { production:2 } },
 ],
 },
 
 {
 q: "في مادة 'مقاومة المواد'، درستوا تحليل الإجهاد والانفعال. الموضوع ده…",
 type: "choice",
 options: [
 { text: "أهم حاجة — لازم تفهمها عشان تعمل قطعة مش هتاخد فلقة", scores: { production:3, mechatronics:2 } },
 { text: "مفيدة عشان تصمم ذراع روبوت تتحمل الحمل الصح", scores: { mechatronics:3, production:1 } },
 { text: "صعبة ومش حاسس بيها — بفضّل التشغيل العملي على الأوراق", scores: { production:2, agri:1 } },
 { text: "بستخدمها في حساب هياكل المعدات الثقيلة زي الحفارات", scores: { agri:3, production:2 } },
 ],
 },
 
 {
 q: "شوفت ماكينة CNC بتقطع قطع معدنية بدقة 0.01 مم. أكتر حاجة لفت نظرك؟",
 type: "choice",
 options: [
 { text: "الكود G-Code اللي بيتحكم في مسار الأداة — أحبه أشوفه أكتر", scores: { production:3, mechatronics:2 } },
 { text: "الدقة دي بتوصل كيف؟ محتاج أعرف عن Servo Motors والحساسات", scores: { mechatronics:3, it:1 } },
 { text: "متخصصش في ده — أنا ميكانيكا تقليدية ومخارط", scores: { production:2 } },
 { text: "أفكر: لو ربطت ده بذراع روبوت ممكن يبقى خط إنتاج كامل أوتوماتيك", scores: { mechatronics:3, production:2 } },
 ],
 },
 
 {
 q: "الأستاذ طلب منك تصلح مضخة هيدروليكية بيها تسريب ضغط. أول حاجة؟",
 type: "choice",
 options: [
 { text: "أفحص كل الوصلات والـ Seals والـ O-Rings بالترتيب", scores: { mechatronics:3, production:2 } },
 { text: "أفك المضخة الأول وأشوف الـ Valves والـ Piston جوّاها", scores: { mechatronics:3, agri:1 } },
 { text: "أقيس الضغط بمانيميتر وأحدد من فين الضغط بيوقع", scores: { mechatronics:3, production:2 } },
 { text: "أشوف الـ manual بتاع المضخة وأتبع خطوات الصيانة", scores: { production:2, mechatronics:2 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتحب تشغيل ماكينات CNC والمخارط والتفريز؟", type: "rating", ratingKey: "production" },
 
 {
 q: "في مكان التدريب، شوفت خط إنتاج فيه ذراع روبوت بيلحم. إيه اللي راح في بالك؟",
 type: "choice",
 options: [
 { text: "ده ميكاترونيك — برمجة + ميكانيكا + كهرباء في حاجة واحدة", scores: { mechatronics:3, it:1 } },
 { text: "ده ماكينة إنتاج متقدمة — محتاج أعرف سرعتها ومعدل إنتاجها", scores: { production:3, mechatronics:1 } },
 { text: "محتاج أعرف: المفاصل دي بتتحرك بهيدروليك ولا سيرفو موتور؟", scores: { mechatronics:3, agri:1 } },
 { text: "مش ده اللي بحبه — أنا بفضّل الشغل اليدوي على المخارط الدقيقة", scores: { production:2 } },
 ],
 },
 
 {
 q: "صاحبك ميكانيكا طلب مساعدتك في صيانة عربية نقل ثقيل. محركها ديزل بيدي دخان أسود. إيه السبب المرجح؟",
 type: "choice",
 options: [
 { text: "مشكلة في نظام حقن الوقود — شايل بالي الـ Injectors", scores: { agri:3, production:2 } },
 { text: "ضغط هواء منخفض في الـ Turbocharger", scores: { agri:3, mechatronics:1 } },
 { text: "الـ Air Filter مسدود وبيخلي الخليط غني جداً", scores: { agri:3, production:2 } },
 { text: "مش متأكد — هستشير بالـ Manual أو الـ OBD Scanner", scores: { mechatronics:2, agri:2 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتهتم بالروبوتات والأذرع الصناعية الأوتوماتيكية؟", type: "rating", ratingKey: "mechatronics" },
 
 {
 q: "لو هتشتغل في مشروع ضخم زي محطة كهرباء أو سد، إيه دورك اللي هيحمسك؟",
 type: "choice",
 options: [
 { text: "صيانة المضخات والتوربينات والمعدات الميكانيكية الثقيلة", scores: { agri:3, production:2 } },
 { text: "برمجة ومراقبة الأنظمة الأوتوماتيكية اللي بتشغّل المشروع", scores: { mechatronics:3, it:2 } },
 { text: "تشغيل وضبط ماكينات التصنيع الدقيق لصنع قطع الغيار", scores: { production:3, mechatronics:1 } },
 { text: "الإشراف على خطوط التجميع وضمان الجودة", scores: { production:3 } },
 ],
 },
 
 {
 q: "أنهي مادة في الدبلوم كانت الأقرب لقلبك؟",
 type: "choice",
 options: [
 { text: "الرسم الهندسي والتصميم — أحب أرسم قطع وأتخيلها في الفراغ", scores: { mechatronics:3, production:2 } },
 { text: "الهيدروليك والنيوماتيك — الضغط والقوة ده حاجة ملموسة", scores: { mechatronics:3, agri:2 } },
 { text: "تشغيل الماكينات — أنا بيحمسني الإنتاج الفعلي", scores: { production:3, mechatronics:1 } },
 { text: "الجرارات والمعدات الزراعية — الشغل في الهواء الطلق", scores: { agri:3 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتحب المعدات الثقيلة (لودر / حفار / رافعة)؟", type: "rating", ratingKey: "agri" },
 
 {
 q: "قطعة ميكانيكية في ماكينة اتكسرت وعايز تصنع واحدة زيها. إيه خطواتك؟",
 type: "choice",
 options: [
 { text: "أقيس الأبعاد الأصلية بالـ Vernier وأرسمها على AutoCAD", scores: { production:3, mechatronics:2 } },
 { text: "أحسب الإجهاد اللي الجزء بيتعرضله وأختار المادة المناسبة", scores: { mechatronics:3, production:1 } },
 { text: "أبرمج الـ CNC مباشرة وأنتج القطعة", scores: { production:3, mechatronics:2 } },
 { text: "أبحث عن الـ Spare Part أسرع من ما أصنّعها", scores: { agri:2, production:1 } },
 ],
 },
 
 {
 q: "لو اتعرضت على شغل في مصنع سيارات، أنهي دور يحمسك أكتر؟",
 type: "choice",
 options: [
 { text: "مشغّل خط تجميع ومسؤول جودة القطع الميكانيكية", scores: { production:3, mechatronics:1 } },
 { text: "مسؤول صيانة الروبوتات وخط الإنتاج الأوتوماتيك", scores: { mechatronics:3 } },
 { text: "مبرمج CNC لصناعة قطع المحرك بدقة عالية", scores: { production:3, mechatronics:2 } },
 { text: "صيانة المعدات الثقيلة في خط الختم والكبس", scores: { agri:3, production:2 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتهتم بصناعة السيارات والمركبات؟", type: "rating", ratingKey: "autotronic" },
 
 {
 q: "لو عندك 6 أشهر وعايز تخد كورس واحد، هتختار؟",
 type: "choice",
 options: [
 { text: "CNC Programming وماستركام — أبقى محترف في التصنيع الدقيق", scores: { production:3, mechatronics:2 } },
 { text: "Robotics وبرمجة أذرع صناعية — مستقبل الصناعة", scores: { mechatronics:3 } },
 { text: "SolidWorks أو CATIA — تصميم ثلاثي الأبعاد لقطع حقيقية", scores: { mechatronics:3, production:2 } },
 { text: "صيانة المعدات الثقيلة Caterpillar — شغل ميداني حقيقي", scores: { agri:3, production:2 } },
 ],
 },
 
 {
 q: "الجملة دي بتوصفك أكتر؟",
 type: "choice",
 options: [
 { text: "أنا اللي بيشغّل الآلات ويخليها تنتج بدقة وكفاءة", scores: { production:3, mechatronics:1 } },
 { text: "أنا اللي بيصمم ويبرمج الأنظمة الميكانيكية الذكية", scores: { mechatronics:3 } },
 { text: "أنا اللي بيصلح المعدات الضخمة ويخليها تعدّي أصعب ظروف", scores: { agri:3, production:2 } },
 { text: "أنا اللي بيضمن إن كل قطعة طالعة من المصنع مثالية", scores: { production:3 } },
 ],
 },
];


const CQ_A = CQ_MATH;


const CQ_B = [
 
 {
 q: "في حصة الأحياء، الأستاذة شرحت 'الجهاز المناعي وكيف الجسم بيحارب الميكروبات'. إيه أول حاجة راحت في بالك؟",
 type: "choice",
 options: [
 { text: "أفكر: ده أساس فهم الأدوية والمضادات الحيوية — عايز أعرف أكتر", scores: { pharma:3, health:1 } },
 { text: "أفكر: الجهاز المناعي ده بيأثر على الأطراف الاصطناعية لما بيرفضها", scores: { prosthetics:3, health:1 } },
 { text: "أفكر: لازم نسجّل كل ده في ملف المريض بدقة عشان يفيد الدكتور", scores: { records:3 } },
 { text: "أفكر: إزاي ممكن أساعد مريض يتعافى بسرعة أكتر", scores: { health:3, dental:1 } },
 ],
 },
 
 {
 q: "في مختبر الكيمياء، عملتوا تجربة 'تحليل مكونات دواء بالكروماتوغرافيا'. ردة فعلك؟",
 type: "choice",
 options: [
 { text: "اتحمست جداً — ده بالظبط اللي بيحصل في مصانع الأدوية الكبيرة", scores: { pharma:3 } },
 { text: "وجدتها ممتعة لكن بفضّل شغل أقرب للمريض مباشرة", scores: { health:3, dental:1 } },
 { text: "فكرت: إزاي أوثّق النتايج دي في نظام بيانات طبية صح", scores: { records:3 } },
 { text: "فكرت في تطبيقها في فحص المواد الغذائية وسلامتها", scores: { food:3, pharma:1 } },
 ],
 },
 
 {
 q: "جدك عنده أسنان متعبة والدكتور قاله محتاج تركيبة. اهتمامك الأكبر؟",
 type: "choice",
 options: [
 { text: "أعرف: التركيبة دي بتتصنع إزاي ومن أنهي مواد؟", scores: { dental:3, prosthetics:1 } },
 { text: "أهتم براحته وكيف يعدّي الفترة دي بأقل ألم", scores: { health:3 } },
 { text: "أفكر: مين المسؤول عن ملف علاجه والتنسيق بين الأطباء؟", scores: { records:3 } },
 { text: "أفكر في تأثير الغذاء على صحة الأسنان وتركيبة العظام", scores: { food:3, health:1 } },
 ],
 },
 
 {
 q: "في بيتك، حد من أهلك محتاج يمشي بعكاز بعد عملية. إيه اللي يشغل تفكيرك؟",
 type: "choice",
 options: [
 { text: "أفكر: في أطراف صناعية أو دعامات ممكن تساعده يمشي أحسن؟", scores: { prosthetics:3 } },
 { text: "أهتم بمتابعة الأدوية والجرعات الصح بعد العملية", scores: { pharma:3, health:1 } },
 { text: "أتأكد إن كل تقارير العملية والمتابعة موثقة صح", scores: { records:3 } },
 { text: "أركز على تغذيته عشان يتعافى أسرع", scores: { food:3, health:1 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتحب تتعامل مع المرضى مباشرة وتساعدهم؟", type: "rating", ratingKey: "health" },
 
 {
 q: "أستاذة الكيمياء قالت: 'اختاروا موضوع بحث حر في الكيمياء الحيوية'. هتختار؟",
 type: "choice",
 options: [
 { text: "كيف بيتم تصنيع المضادات الحيوية ولماذا بعضها بيفقد فاعليته", scores: { pharma:3 } },
 { text: "تطور مواد الأطراف الاصطناعية من معدن لكربون ليفي", scores: { prosthetics:3 } },
 { text: "أثر التغذية على الشفاء بعد العمليات والجراحات", scores: { food:3, health:1 } },
 { text: "كيف تحليل الدم والبول بيساعد في التشخيص المبكر", scores: { health:3, pharma:1 } },
 ],
 },
 
 {
 q: "شوفت برنامج عن مصنع أدوية بيصنع لقاحات. أكتر حاجة لفتت نظرك؟",
 type: "choice",
 options: [
 { text: "خطوط الإنتاج المعقمة ومعايير الـ GMP — عايز أشتغل هناك", scores: { pharma:3 } },
 { text: "كيف بيتم توثيق كل دُفعة إنتاج وأرقام التتبع", scores: { records:3, pharma:1 } },
 { text: "جودة المواد الخام والاختبارات قبل التصنيع", scores: { pharma:3, food:1 } },
 { text: "مش ده اللي بيشدني — أنا أقرب للمريض مباشرة", scores: { health:3, dental:1 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتهتم بصناعة الأدوية والمستحضرات الطبية؟", type: "rating", ratingKey: "pharma" },
 
 {
 q: "لو اشتغلت في مستشفى كبير، أنهي دور يحمسك أكتر؟",
 type: "choice",
 options: [
 { text: "أجهزة طبية — أشغّل وأعتني بأجهزة ICU والأشعة", scores: { health:3, prosthetics:1 } },
 { text: "تركيبات أسنان — أصنع تيجان وجسور وطاقم أسنان", scores: { dental:3 } },
 { text: "أخصائي سجلات طبية — أنظّم ملفات المرضى وأحللها", scores: { records:3 } },
 { text: "صيدلية — أحضّر وأصرف الأدوية بدقة", scores: { pharma:3 } },
 ],
 },
 
 {
 q: "صاحبتك سألتك: 'فيه فرق بين فني أسنان وطبيب أسنان؟' إيه ردك؟",
 type: "choice",
 options: [
 { text: "أيوه — الفني بيصنع التركيبات والأطقم في المعمل بدقة عالية", scores: { dental:3 } },
 { text: "أيوه — وده مجال بيحتاج مهارة يدوية عالية ودراسة تخصصية", scores: { dental:3, prosthetics:1 } },
 { text: "مش متخصص في الأسنان — أنا بفضّل الأدوية أو الأجهزة الطبية", scores: { pharma:3, health:2 } },
 { text: "الاتنين بيشتغلوا مع بعض — المهم التوثيق الطبي الصح", scores: { records:3 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتهتم بطب الأسنان والتركيبات السنية؟", type: "rating", ratingKey: "dental" },
 
 {
 q: "قرأت إن في ناس بيعيشوا حياة طبيعية بعد بتر بسبب أطراف صناعية ذكية. ردة فعلك؟",
 type: "choice",
 options: [
 { text: "اتحمست — عايز أتعلم أصنع وأركّب الأطراف الاصطناعية دي", scores: { prosthetics:3 } },
 { text: "فكرت: الأدوية المساندة لعملية التأهيل مهمة جداً", scores: { pharma:3, health:1 } },
 { text: "فكرت: لازم ملف متابعة دقيق لكل خطوة في رحلة المريض", scores: { records:3 } },
 { text: "فكرت: التغذية والبروتين دوره أساسي في قبول الطرف الاصطناعي", scores: { food:3, prosthetics:1 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتهتم بالأطراف الاصطناعية وإعادة التأهيل؟", type: "rating", ratingKey: "prosthetics" },
 
 {
 q: "لو هتشتغل في مجال الغذاء والتغذية، أنهي دور يناسبك أكتر؟",
 type: "choice",
 options: [
 { text: "مراقب جودة في مصنع أغذية — أضمن إن المنتج آمن وصحي", scores: { food:3 } },
 { text: "أخصائي تغذية علاجية في مستشفى", scores: { food:3, health:2 } },
 { text: "مش ده مجالي — أنا أقرب للدواء أو الأسنان أو الأطراف", scores: { pharma:2, dental:1, prosthetics:1 } },
 { text: "مسؤول توثيق معايير الجودة والسلامة الغذائية", scores: { records:3, food:1 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتهتم بسلامة الغذاء وصناعة المنتجات الصحية؟", type: "rating", ratingKey: "food" },
 
 {
 q: "لو سافرت تشتغل في الخليج في المجال الصحي، في أنهي مكان تحلم؟",
 type: "choice",
 options: [
 { text: "مستشفى Cleveland Clinic أبوظبي أو مستشفى الملك فيصل", scores: { health:3, dental:1 } },
 { text: "شركة Pfizer أو Novartis أو AstraZeneca للأدوية", scores: { pharma:3 } },
 { text: "شركة Ottobock أو Össur للأطراف الاصطناعية", scores: { prosthetics:3 } },
 { text: "وزارة الصحة أو مركز بيانات صحية حكومي", scores: { records:3 } },
 ],
 },
 
 {
 q: "أنهي جملة بتوصفك أكتر؟",
 type: "choice",
 options: [
 { text: "أنا اللي بيساعد الناس تتعافى وتحيا أفضل بيدي", scores: { health:3, dental:2 } },
 { text: "أنا اللي بيصنع الدواء اللي بيشفي ويخلّص من المرض", scores: { pharma:3 } },
 { text: "أنا اللي بيرجّع الحياة لجسم فقد جزء منه", scores: { prosthetics:3 } },
 { text: "أنا اللي بيضمن إن البيانات والتوثيق يخدم العلاج الصح", scores: { records:3 } },
 ],
 },
];


const CQ_TOURISM = [
 
 {
 q: "لو دخلت فندق خمس نجوم لأول مرة، أكتر حاجة بتشدك؟",
 type: "choice",
 options: [
 { text: "طريقة استقبال الضيوف والـ Check-in وأسلوب التعامل", scores: { hotel:3, travel:1 } },
 { text: "المطعم والأكل وطريقة تقديم الأطباق", scores: { fnb:3 } },
 { text: "إزاي بيتم تنسيق الرحلات والأنشطة للنزلاء", scores: { travel:3, hotel:1 } },
 { text: "الاتنين — الخدمة والأكل بيتكملوا بعض", scores: { hotel:2, fnb:2 } },
 ],
 },
 
 {
 q: "صاحبك بيقولك: 'السياحة مش شغل كويس'. ردك؟",
 type: "choice",
 options: [
 { text: "غلط — الفنادق العالمية بتدفع مرتبات ضخمة وفيها ترقي سريع", scores: { hotel:3 } },
 { text: "غلط — شركات السياحة والحجوزات شغلها على مدار الساعة وربحها كبير", scores: { travel:3 } },
 { text: "غلط — قطاع الأغذية والمطاعم من أكبر القطاعات في العالم", scores: { fnb:3 } },
 { text: "بفضّل ما أتكلمش — كل ناس ونظرتها", scores: { hotel:1, travel:1 } },
 ],
 },
 
 {
 q: "اتعينت في فندق وأول يوم طلبوا منك تساعد في الاستقبال. ضيف غاضب بيشكي من غرفته. هتعمل إيه؟",
 type: "choice",
 options: [
 { text: "أسمعه كويس، أعتذر، وأعرض عليه غرفة بديلة فوراً", scores: { hotel:3 } },
 { text: "أحاول أهدّيه وأعرف إيه اللي ينفع يعوّضه", scores: { hotel:3, travel:1 } },
 { text: "أجيب المسؤول — أنا لسه جديد ومش من اختصاصي", scores: { fnb:1 } },
 { text: "أسجّل الشكوى بدقة وأضمن إنها توصل للمسؤول الصح فوراً", scores: { hotel:2, travel:2 } },
 ],
 },
 
 {
 q: "في درس التاريخ، درستوا الحضارة الفرعونية. أنت بتفكر؟",
 type: "choice",
 options: [
 { text: "ده كنز سياحي — كيف نصمم رحلات تجذب السياح لمصر؟", scores: { travel:3 } },
 { text: "لو عملنا فندق قريب من المعالم دي هيبقى استثمار ممتاز", scores: { hotel:3 } },
 { text: "السياح اللي بييجوا محتاجين أكل مصري أصيل — فرصة لمطاعم", scores: { fnb:3 } },
 { text: "مثير للاهتمام لكن مش بيربطني بالشغل اللي عايزه", scores: { travel:1, hotel:1 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتحب تتعامل مع الناس وتخليهم يحسوا بالترحيب؟", type: "rating", ratingKey: "hotel" },
 
 {
 q: "أنهي برنامج تليفزيوني بتحب تتفرج عليه؟",
 type: "choice",
 options: [
 { text: "برامج السفر واكتشاف الأماكن والثقافات المختلفة", scores: { travel:3 } },
 { text: "برامج الطبخ والشيفات والمطاعم العالمية", scores: { fnb:3 } },
 { text: "برامج عن إدارة الفنادق والـ Hospitality", scores: { hotel:3 } },
 { text: "مش بتفرج كتير — بفضّل أقرأ أو أتعلم أونلاين", scores: { travel:1, fnb:1 } },
 ],
 },
 
 {
 q: "أصحابك عايزين يسافروا رحلة. مين اللي بيطلع ينظّم كل حاجة؟",
 type: "choice",
 options: [
 { text: "أنا طبعاً — بحجز الفنادق والطيران وبعمل البرنامج كامل", scores: { travel:3, hotel:1 } },
 { text: "أنا — بس تخصصي في أنهي مطاعم وأكل لازم نجرب", scores: { fnb:3 } },
 { text: "بساعد في التنظيم — بس مش بحب أاخد المسؤولية كاملة", scores: { hotel:2, travel:1 } },
 { text: "بتبع مع الجماعة — التنظيم مش موضوعي", scores: { fnb:1 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتحب الطبخ وتجربة أكلات جديدة؟", type: "rating", ratingKey: "fnb" },
 
 {
 q: "لو اشتغلت في شركة سياحة، أنهي دور يحمسك؟",
 type: "choice",
 options: [
 { text: "موظف حجوزات — أنسّق رحلات وأحجز طيران وفنادق للعملاء", scores: { travel:3 } },
 { text: "مسؤول تسويق — أصمم برامج سياحية وأجذب عملاء جدد", scores: { travel:3, hotel:1 } },
 { text: "مرشد سياحي — أصحب المجموعات وأشرح المعالم", scores: { travel:3 } },
 { text: "مش شغلتي — أنا بفضّل جوه الفندق أو في المطعم", scores: { hotel:2, fnb:2 } },
 ],
 },
 
 {
 q: "في فندق، الضيف طلب وجبة خاصة بسبب حساسية طعام. إيه أهم حاجة؟",
 type: "choice",
 options: [
 { text: "أبلّغ المطبخ فوراً وأتأكد إن الطلب وصل صح قبل التحضير", scores: { fnb:3, hotel:2 } },
 { text: "أسجّل الطلب في ملف الضيف عشان تُراعى في كل وجباته", scores: { hotel:3, fnb:1 } },
 { text: "أعتذر وأقول مافيش بديل — ده مش في المنيو", scores: { fnb:1 } },
 { text: "أسأل الشيف الأول وأرجع للضيف بإجابة واضحة", scores: { fnb:3, hotel:2 } },
 ],
 },
 
 {
 q: "شوفت فيديو عن شيف عالمي بيطبخ في مطعم Michelin. ردة فعلك؟",
 type: "choice",
 options: [
 { text: "اتحمست — عايز أتعلم فنون الطبخ وأوصل لمستوى عالمي", scores: { fnb:3 } },
 { text: "جميل — بس أنا أكتر اهتمامي بإدارة المطعم مش المطبخ", scores: { hotel:3, fnb:1 } },
 { text: "فكرت في السياح اللي بييجوا بالذات عشان المطاعم دي", scores: { travel:3, fnb:1 } },
 { text: "مثير للاهتمام لكن مش مجالي", scores: { travel:2, hotel:1 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتحب السفر واكتشاف أماكن وثقافات جديدة؟", type: "rating", ratingKey: "travel" },
 
 {
 q: "لو بتصمم برنامج سياحي لمجموعة أجانب في مصر، أكتر حاجة بتركز عليها؟",
 type: "choice",
 options: [
 { text: "اختيار فنادق مناسبة وتنسيق الانتقالات بين الأماكن", scores: { travel:3, hotel:2 } },
 { text: "المطاعم والأكل المصري الأصيل — ده جزء من التجربة", scores: { fnb:3, travel:1 } },
 { text: "البرنامج السياحي والمعالم والتوقيتات والمرشدين", scores: { travel:3 } },
 { text: "كل ده مهم — التفاصيل الصغيرة بتفرق مع السياح الأجانب", scores: { travel:2, hotel:2, fnb:2 } },
 ],
 },
 
 {
 q: "أنهي لغة بتفكر تتعلمها عشان تفيدك في الشغل؟",
 type: "choice",
 options: [
 { text: "الإنجليزية أولاً — لغة السياحة الأولى في العالم", scores: { travel:3, hotel:2 } },
 { text: "الفرنسية أو الإيطالية — لغة الضيافة والمطاعم الراقية", scores: { fnb:3, hotel:2 } },
 { text: "الصينية أو الروسية — لأن السياح منهم كتير بييجوا مصر", scores: { travel:3 } },
 { text: "بدأت بالإنجليزية وبفكر في الألمانية بعدها", scores: { hotel:2, travel:2 } },
 ],
 },
 
 { q: "على مقياس 1-5: قد إيه بتحب تنظيم الفعاليات والرحلات وتفاصيلها الدقيقة؟", type: "rating", ratingKey: "travel" },
 
 {
 q: "لو سافرت تشتغل في الخليج في السياحة والضيافة، في أنهي مكان تحلم؟",
 type: "choice",
 options: [
 { text: "فندق Burj Al Arab أو Four Seasons دبي", scores: { hotel:3 } },
 { text: "شركة Emirates أو Rotana Hotels في قسم الضيافة", scores: { hotel:3, travel:1 } },
 { text: "مطعم Nobu أو Zuma — المطاعم العالمية في الخليج", scores: { fnb:3 } },
 { text: "شركة سياحة كبيرة زي dnata أو TUI في دبي", scores: { travel:3 } },
 ],
 },
 
 {
 q: "أنهي جملة بتوصفك أكتر؟",
 type: "choice",
 options: [
 { text: "أنا اللي بيخلي الضيف يحس إنه في بيته بس أحسن", scores: { hotel:3 } },
 { text: "أنا اللي بيصمم رحلات ولحظات مش هينساها طول عمره", scores: { travel:3 } },
 { text: "أنا اللي بيحوّل الأكل لتجربة وفن ومتعة حقيقية", scores: { fnb:3 } },
 { text: "أنا اللي بيضمن إن كل تفصيلة في رحلة الضيف تمام", scores: { hotel:2, travel:2 } },
 ],
 },
];



const SL = {
 tech_skill: 'المهارة التقنية',
 thinking: 'التفكير والقرار',
 social: 'التواصل والقيادة',
 professionalism: 'الاحترافية',
 growth: 'النمو الذاتي',
 financial: 'الذكاء المالي',
 english: t('enLang'),
 german: t('deLang'),
};

const SBC = {
 tech_skill: '#3b82f6',
 thinking: '#a855f7',
 social: '#06b6d4',
 professionalism: '#f59e0b',
 growth: '#10b981',
 financial: '#f97316',
 english: '#ef4444',
 german: '#f59e0b',
};

const SR = {
 tech_skill: {
 title: 'صانع الحلول التقنية',
 sub: 'Technical Problem Solver',
 color: '#3b82f6',
 desc: 'أنت شخص بيحوّل الأدوات والأجهزة والكود لحلول حقيقية. قدرتك التقنية هي سلاحك الأقوى في سوق العمل، وده بيخليك مرشح مميز في أي بيئة صناعية أو تكنولوجية.',
 skills: ['تطبيق المهارات التقنية بدقة', 'إتقان الأدوات الرقمية', 'التفكير التطبيقي', 'حل المشكلات التقنية', 'تعلم تقنيات جديدة بسرعة', 'تنفيذ المشاريع من الفكرة للواقع'],
 tips: ['اعمل مشاريع حقيقية وحطها في بورتفوليو', 'خد شهادة تقنية معتمدة في مجالك', 'تعلم أداة جديدة كل 3 شهور وطبّقها على مشروع حقيقي'],
 },
 thinking: {
 title: 'المحلل الاستراتيجي',
 sub: 'Strategic Analyst',
 color: '#a855f7',
 desc: 'عقلك بيشوف الصورة الكاملة قبل ما تتحرك. بتحلل المشاكل بعمق وبتاخد قرارات مدروسة. ده بيخليك قيمة مضافة في أي فريق أو مشروع.',
 skills: ['تحليل المشكلات المعقدة', 'اتخاذ قرارات مدروسة', 'التفكير النقدي', 'رؤية البدائل والمخاطر', 'المرونة في تغيير الخطط', 'التخطيط قبل التنفيذ'],
 tips: ['تدرّب على حل حالات Case Studies في مجالك', 'اتعلم أساسيات تحليل البيانات (Excel أو Python)', 'اقرأ كتاب واحد في التفكير الاستراتيجي كل شهر'],
 },
 social: {
 title: 'قائد الفريق والمؤثر',
 sub: 'Team Leader & Influencer',
 color: '#06b6d4',
 desc: 'عندك قدرة طبيعية على التواصل وتجميع الناس حواليك. سواء في فريق أو مع عملاء، بتخلي الجو أحسن والنتايج أفضل.',
 skills: ['التواصل الفعّال', 'العمل الجماعي', 'القيادة وتحفيز الآخرين', 'التفاوض وحل الخلافات', 'الذكاء العاطفي', 'التأثير في القرارات'],
 tips: ['قود مشروع أو فريق صغير دلوقتي حتى لو تطوعي', 'تعلم أساسيات التفاوض (كورس Negotiation)', 'اشتغل على مهارة الاستماع الفعّال'],
 },
 professionalism: {
 title: 'المحترف الذي يُعتمد عليه',
 sub: 'The Reliable Professional',
 color: '#f59e0b',
 desc: 'الانضباط والالتزام والسلوك المهني هي علامتك التجارية. أصحاب العمل بيدوروا على ناس زيّك لأنهم يضمنوا الشغل يتخلص صح وفي وقته.',
 skills: ['الانضباط وإدارة الوقت', 'الاحترافية في التعامل', 'فهم بيئة العمل وقواعدها', 'الالتزام بالمواعيد والجودة', 'تقديم نفسك بثقة', 'إدارة الضغوط باحترافية'],
 tips: ['استخدم أداة لإدارة المهام (Notion أو Trello)', 'ابن روتين يومي واثبت عليه لمدة 30 يوم', 'اتعلم كيف تكتب إيميل احترافي وكيف تقدم تقارير'],
 },
 growth: {
 title: 'صاحب العقلية التنموية',
 sub: 'Growth Mindset Professional',
 color: '#10b981',
 desc: 'أنت مش بتنتظر الفرصة — أنت بتصنعها. عندك دايفر داخلي للتعلم والتطوير والمبادرة، وده أهم مهارة في سوق العمل المتغيّر.',
 skills: ['التعلم الذاتي المستمر', 'المبادرة وأخذ الخطوة الأولى', 'بناء العلامة الشخصية', 'الريادة والتفكير في الفرص', 'التكيف مع التغيير', 'إدارة الضغوط والصحة النفسية'],
 tips: ['ابدأ مشروع جانبي صغير في مجالك', 'ابني حضورك على LinkedIn وشارك محتوى في تخصصك', 'اشترك في دورة تدريبية جديدة كل شهرين'],
 },
 financial: {
 title: 'الشخص الذكي مالياً',
 sub: 'Financially Smart Professional',
 color: '#f97316',
 desc: 'بتفهم الأرقام وبتحسب التكاليف والعوائد قبل ما تاخد أي قرار. ده بيخليك مختلف عن أقرانك لأن معظم الناس بتتجاهل الجانب المالي.',
 skills: ['حساب التكاليف والأرباح (ROI)', 'إدارة الميزانيات', 'الادخار والاستثمار الشخصي', 'قراءة الأرقام في بيئة العمل', 'اتخاذ قرارات مالية ذكية', 'فهم العروض المالية والعقود'],
 tips: ['ابدأ بكورس أساسيات المحاسبة المالية', 'اعمل ميزانية شخصية شهرية وتابعها', 'اتعلم إزاي تحسب الـ ROI لأي قرار في شغلك'],
 },
 english: {
 title: 'متحدث الإنجليزية المحترف',
 sub: 'Professional English Speaker',
 color: '#ef4444',
 desc: 'اللغة الإنجليزية هي مفتاح سوق العمل العالمي. مستواك بيخليك تتواصل مع شركات دولية وتفتح لنفسك أبواب مش متاحة لغيرك.',
 skills: ['التواصل المهني بالإنجليزية', 'كتابة إيميلات وتقارير احترافية', 'فهم المصطلحات التقنية', 'التحدث بثقة في اجتماعات دولية', 'قراءة الـ documentation والمصادر الأجنبية', 'الاستماع الفعّال لمحتوى إنجليزي'],
 tips: ['اشترك في كورس B2/C1 مثل British Council أو Coursera', 'تابع podcast تقني إنجليزي يومياً 20 دقيقة', 'اكتب 3 إيميلات إنجليزية أسبوعياً وراجعها بـ ChatGPT'],
 },
 german: {
 title: 'المتميز بالألمانية',
 sub: 'German Language Achiever',
 color: '#f59e0b',
 desc: 'اللغة الألمانية ميزة تنافسية نادرة في سوق العمل المصري. بتفتح لك فرص في شركات ألمانية كبرى زي Siemens وBMW وBosch الشغّالة في مصر.',
 skills: ['التواصل الأساسي والمتوسط بالألمانية', 'فهم المصطلحات الصناعية بالألمانية', 'التعامل مع الأنظمة والوثائق الألمانية', 'التحدث في بيئة عمل ألمانية', 'قراءة التعليمات التقنية الألمانية', 'فهم الثقافة والبيئة المهنية الألمانية'],
 tips: ['ابدأ بكورس A1/A2 مجاني على Deutsche Welle (dw.com)', 'اتعلم 10 كلمات ألمانية تقنية يومياً في مجالك', 'جرّب التقديم على برامج التدريب في شركات ألمانية في مصر زي Siemens'],
 },
};

const SQ = [
 // المحور 1: المهارة التقنية والرقمية
 {
 q: "دخلت شغل جديد واتعطيتلك أداة تقنية ما اشتغلتيش معاها قبل كده. إيه أول حاجة بتعملها؟",
 type: "choice",
 options: [
 { text: "ابحث عن الـ documentation أو tutorial وابدأ أتعلم لوحدي", scores: { tech_skill:3, growth:1 } },
 { text: "أجرب الأداة مباشرة وأكتشفها بنفسي عن طريق التجربة والخطأ", scores: { tech_skill:2, growth:2 } },
 { text: "أسأل زميل أكثر خبرة يشرحلي إزاي بتشتغل", scores: { social:2, tech_skill:1 } },
 { text: "أحاول أفهم هي ضرورية فعلاً أم في طريقة أسهل أحقق بيها نفس النتيجة", scores: { thinking:3, tech_skill:1 } },
 ],
 },
 {
 q: "طُلب منك تسلّم مشروع رقمي وإنت لقيت إن الملفات والبيانات مش منظمة خالص. إيه اللي هتعمله؟",
 type: "choice",
 options: [
 { text: "أنظّم كل حاجة الأول في فولدرات وملفات واضحة قبل ما أبدأ أشتغل", scores: { tech_skill:3, professionalism:1 } },
 { text: "أشتغل على الموجود وأنظّم على طول في نفس الوقت", scores: { tech_skill:2, professionalism:2 } },
 { text: "أتفاهم مع الفريق إزاي كل واحد هيتعامل مع الملفات عشان نتفق على نظام", scores: { social:2, tech_skill:2 } },
 { text: "أبحث عن أداة أوتوماتيك تساعدني في التنظيم أسرع", scores: { tech_skill:3, growth:1 } },
 ],
 },
 { q: "على مقياس 1-5: قد إيه بتحب تتعلم أدوات وبرامج جديدة في مجالك؟", type: "rating", ratingKey: "tech_skill" },
 {
 q: "في الشغل، الشبكة وقعت وكل الناس وقفت. أنت شايف نفسك هتعمل إيه؟",
 type: "choice",
 options: [
 { text: "أفحص الـ router والـ settings وأحاول أصلح المشكلة بنفسي", scores: { tech_skill:3 } },
 { text: "أتواصل مع الـ IT support وأوصف المشكلة بدقة عشان يحلوها بسرعة", scores: { professionalism:2, social:1 } },
 { text: "أستغل الوقت في شغل مش محتاج إنترنت وأستنى انحل", scores: { thinking:2, professionalism:2 } },
 { text: "أنبّه الفريق وأنظّم مين هيشتغل على إيه في غياب الشبكة", scores: { social:3, thinking:1 } },
 ],
 },
 // المحور 2: التفكير والقرار
 {
 q: "المدير طلب منك رأيك في مشكلة وعندك معلومات ناقصة. إيه اللي بتعمله؟",
 type: "choice",
 options: [
 { text: "أقوله بصراحة إن عندي معلومات ناقصة وأطلب وقت أكمّل البحث", scores: { thinking:3, professionalism:2 } },
 { text: "أبني رأيي على المعلومات الموجودة وأوضّح إن ده رأي مبدئي وممكن يتغيّر", scores: { thinking:3, social:1 } },
 { text: "أسأل أسئلة إضافية عشان أفهم المشكلة أحسن قبل ما أجاوب", scores: { thinking:2, social:2 } },
 { text: "أقول أي رأي عشان ما أبانش ما عنديش إجابة", scores: { professionalism:0 } },
 ],
 },
 {
 q: "اتعملك اجتماع مفاجئ وطُلب منك قرار في وقت قصير. إيه ردة فعلك؟",
 type: "choice",
 options: [
 { text: "بحدد أهم معاملين في القرار وبختار بسرعة بناءً عليهم", scores: { thinking:3, professionalism:1 } },
 { text: "بطلب 5 دقايق عشان أفكر وأكتب خياراتي على ورقة", scores: { thinking:3 } },
 { text: "بسأل رأي شخص تاني في الغرفة قبل ما أقرر", scores: { social:2, thinking:1 } },
 { text: "بأجّل القرار لو ممكن — القرارات المتسرعة بتجيب نتايج وحشة", scores: { thinking:2 } },
 ],
 },
 { q: "على مقياس 1-5: قد إيه بتحب تحلل المشاكل وتدوّر على الأسباب الجذرية قبل ما تحل؟", type: "rating", ratingKey: "thinking" },
 {
 q: "لقيت إن خطتك للمشروع غلط بعد ما بدأت التنفيذ. إيه اللي بتعمله؟",
 type: "choice",
 options: [
 { text: "أوقف وأراجع الخطة كاملة وأصلح الأساس الغلط حتى لو هياخد وقت", scores: { thinking:3, professionalism:1 } },
 { text: "أكمّل وأحاول أتغلب على المشكلة في السكة من غير ما أرجع للأول", scores: { growth:1 } },
 { text: "أشاور الفريق وأاتفق على تعديل سريع يخلينا نكمّل", scores: { social:3, thinking:1 } },
 { text: "أقيّم الوضع — لو التعديل بسيط أعمله، لو كبير أوقف وأخطط من أول", scores: { thinking:3, professionalism:2 } },
 ],
 },
 // المحور 3: التواصل والقيادة
 {
 q: "في اجتماع، زميلك بيقول رأي غلط وكل الناس موافقة عليه. إيه اللي بتعمله؟",
 type: "choice",
 options: [
 { text: "بقول رأيي بأدب وبشرح ليه بفكر بطريقة مختلفة", scores: { social:3, thinking:2 } },
 { text: "بانتظر لحد ما الاجتماع يخلص وبكلمه على انفراد", scores: { social:2, professionalism:2 } },
 { text: "بسكت — ما محبش أعمل موقف أمام الكل", scores: { professionalism:1 } },
 { text: "بطرح سؤال يخلي الكل يفكر تاني في الموضوع بدون ما أواجه حد مباشرة", scores: { social:3, thinking:2 } },
 ],
 },
 {
 q: "اتعطيتلك مشروع وأنت المسؤول عنه مع 3 أشخاص. أول حاجة بتعملها؟",
 type: "choice",
 options: [
 { text: "بقسّم الشغل بناءً على قوة كل واحد وبحدد المواعيد بوضوح", scores: { social:3, professionalism:2 } },
 { text: "بعمل اجتماع سريع نتفق فيه على الهدف وطريقة الشغل مع بعض", scores: { social:3, thinking:1 } },
 { text: "بدأ أشتغل في حتتي وأترك كل واحد يشتغل براحته", scores: { tech_skill:1 } },
 { text: "بحدد مكانيزم تواصل (جروب / تقرير يومي) عشان متعدّيش علينا حاجة", scores: { professionalism:2, social:2 } },
 ],
 },
 { q: "على مقياس 1-5: قد إيه بتحس إنك مريح ومؤثر في الكلام مع ناس جديدة أو في بيئات مختلفة؟", type: "rating", ratingKey: "social" },
 {
 q: "فيه خلاف في الفريق بين عضوين ومش قادرين يكملوا شغل. أنت مش مديرهم. هتعمل إيه؟",
 type: "choice",
 options: [
 { text: "أتكلم مع كل واحد لوحده وأحاول أفهم وجهة نظره الأول", scores: { social:3, thinking:1 } },
 { text: "أقترح اجتماع قصير يشوفوا فيه الهدف المشترك بدل ما يتخانقوا", scores: { social:3 } },
 { text: "أقول للمدير عشان هو اللي مسؤول", scores: { professionalism:1 } },
 { text: "ما أتدخلش — الخلافات دي بتتحل لوحدها مع الوقت", scores: {} },
 ],
 },
 // المحور 4: الاحترافية وبيئة العمل
 {
 q: "عندك موعد تسليم بكره وإنت لسه في النص. حصل حاجة غير متوقعة أخرت شغلك. إيه اللي بتعمله؟",
 type: "choice",
 options: [
 { text: "أبلّغ مسؤولي على طول وأشرحله الوضع وأقترح حل بديل", scores: { professionalism:3, social:2 } },
 { text: "أسهر وأخلص حتى لو الموعد متأخر — الالتزام بالتسليم أهم", scores: { professionalism:3, growth:1 } },
 { text: "أسلّم اللي خلصته وأشرح إن فيه باقي", scores: { professionalism:1 } },
 { text: "أطلب تمديد الموعد وأشرح السبب بشكل واضح ومحترم", scores: { professionalism:2, social:2 } },
 ],
 },
 {
 q: "في أول أسبوع في شغل جديد، لقيت إن فيه عادة في الشركة بتحسّها غلط أو ممكن تتعمل أحسن. إيه اللي بتعمله؟",
 type: "choice",
 options: [
 { text: "أستنى أتعلم أكتر عن الشركة وأثبت نفسي الأول قبل ما أقترح تغيير", scores: { professionalism:3, thinking:2 } },
 { text: "أقترح التغيير على طول لأن الأفكار الجديدة بتجيب من برّا", scores: { growth:2, social:1 } },
 { text: "أسأل زملائي إيه رأيهم وأفهم ليه الأمور بتتعمل كده", scores: { social:3, thinking:2 } },
 { text: "أتعامل مع العادة وأشتغل بيها — أنا جديد ومش مكاني أغيّر", scores: { professionalism:1 } },
 ],
 },
 { q: "على مقياس 1-5: قد إيه بتحافظ على مواعيدك والتزاماتك حتى لو مافيش حد بيراقبك؟", type: "rating", ratingKey: "professionalism" },
 {
 q: "المدير بيقولك إنك بتعمل حاجة بطريقة أقل كفاءة، وإنت مقتنع إن طريقتك صح. إيه ردك؟",
 type: "choice",
 options: [
 { text: "أسأله يشرحلي إيه اللي بيشوفه ناقص في طريقتي وأسمع منه بجدية", scores: { professionalism:3, thinking:2 } },
 { text: "أشرحله ليه بفكر إن طريقتي صح بهدوء واحترام", scores: { social:2, professionalism:2 } },
 { text: "أعمل اللي بيطلبه وأنا شايل رأيي لنفسي", scores: { professionalism:2 } },
 { text: "أقترح نجرب الطريقتين ونقيس النتايج", scores: { thinking:3, professionalism:2 } },
 ],
 },
 // المحور 5: النمو الذاتي والمبادرة
 {
 q: "خلصت شغلك بكير النهارده وعندك ساعة فاضية في الشركة. بتعمل إيه؟",
 type: "choice",
 options: [
 { text: "أقرأ مقال أو أشوف فيديو يطوّر مهارة في شغلي", scores: { growth:3, tech_skill:1 } },
 { text: "أراجع شغلي وأشوف لو فيه حاجة ممكن أتحسنها", scores: { professionalism:2, thinking:2 } },
 { text: "أبدأ على حاجة جاية في شغلي بدل ما أستنى", scores: { growth:2, professionalism:2 } },
 { text: "أتكلم مع زملائي وأشوف لو ممكن أساعد حد في حاجة", scores: { social:3, growth:1 } },
 ],
 },
 { q: "على مقياس 1-5: قد إيه بتدوّر على فرص تعلم جديدة بدون ما حد يطلب منك؟", type: "rating", ratingKey: "growth" },
 {
 q: "لاحظت إن فيه مشكلة في الشغل ومحدش شايلها بالة. إيه اللي بتعمله؟",
 type: "choice",
 options: [
 { text: "أرفع بيها للمدير وأقترح حل", scores: { growth:3, professionalism:2 } },
 { text: "أحاول أحلها بنفسي الأول لو في قدرتي", scores: { growth:3, tech_skill:1 } },
 { text: "أتكلم مع زملائي وأشوف لو حد لاحظها وإزاي نتعامل معاها مع بعض", scores: { social:2, growth:2 } },
 { text: "مش شغلتي — لو مفيش حد شايلها بالة يبقى مش مشكلة كبيرة", scores: {} },
 ],
 },
 {
 q: "حصلت معاك تجربة صعبة في الشغل (غلطة كبيرة أو فشل في مشروع). إيه أول تفكيرك بعدها؟",
 type: "choice",
 options: [
 { text: "أحاول أفهم إيه اللي حصل بالضبط وأستخلص منه درس واضح", scores: { growth:3, thinking:2 } },
 { text: "أتأثر جداً وبياخد وقت أتعافى منها نفسياً", scores: { growth:1 } },
 { text: "أمشي للأمام وما أفضلش بفكر فيها — الاسترسال مش مفيد", scores: { professionalism:1, growth:1 } },
 { text: "أتكلم مع حد موثوق يساعدني أشوف الموضوع من زاوية تانية", scores: { growth:2, social:2 } },
 ],
 },
 // المحور 6: الذكاء المالي
 {
 q: "عرضوا عليك شغلين: الأول مرتبه أعلى بس مافيش تطور. التاني مرتبه أقل بس فيه تدريب وترقي. إيه اللي هتختاره؟",
 type: "choice",
 options: [
 { text: "الثاني — الاستثمار في نفسي دلوقتي يجيب مرتب أعلى بكتير بعدين", scores: { financial:3, growth:3 } },
 { text: "الأول — المرتب الأعلى دلوقتي أقدر أستثمره بنفسي برّا الشغل", scores: { financial:2, thinking:2 } },
 { text: "بحسب التفاصيل — بشوف الفرق في المرتب والمدة اللازمة للترقي وبقيّم", scores: { financial:3, thinking:3 } },
 { text: "الشغل الأقرب لبيتي أو الأريح — المرتب مش كل حاجة", scores: { growth:1 } },
 ],
 },
 { q: "على مقياس 1-5: قد إيه بتحسب تكاليف وعوائد الحاجات قبل ما تاخد قرار مالي (حتى لو صغير)؟", type: "rating", ratingKey: "financial" },
 {
 q: "خلّصت أول راتب في شغلك. إيه أول حاجة بتعملها بيه؟",
 type: "choice",
 options: [
 { text: "بخلّص الالتزامات الأول وبحجز نسبة ثابتة للادخار قبل أي حاجة تانية", scores: { financial:3, professionalism:1 } },
 { text: "بشتري حاجة حلمت بيها — أنا اشتغلت وبستاهل", scores: {} },
 { text: "بفكر أستثمره أو أحطه في حاجة بتكبّر", scores: { financial:3, thinking:2 } },
 { text: "بعمل ميزانية الشهر الجاي بناءً على الراتب ده", scores: { financial:3, professionalism:2 } },
 ],
 },
 {
 q: "مديرك بيقولك هتاخد زيادة أو مشروع إضافي بأجر إضافي. إيه اللي بتفكر فيه؟",
 type: "choice",
 options: [
 { text: "بحسب الوقت والجهد الإضافي مقابل الأجر — هل يستاهل فعلاً؟", scores: { financial:3, thinking:3 } },
 { text: "بوافق على طول — زيادة دخل دايماً ضرورية", scores: { financial:1 } },
 { text: "بسأل هيأثر إزاي على شغلي الأساسي وعلى مساري على المدى البعيد", scores: { thinking:3, growth:2 } },
 { text: "بقيّم هل المشروع هيطوّر مهاراتي بالإضافة للفلوس", scores: { financial:2, growth:3 } },
 ],
 },

 // المحور 7: اللغة الإنجليزية
 {
 q: "في شغلك أو دراستك، لما بتيجي تقرأ حاجة إنجليزي (manual أو تعليمات أو مقال)، بتحس بإيه؟",
 type: "choice",
 options: [
 { text: "مريح جداً — بفهم كل حاجة من غير ما أحتاج قاموس", scores: { english:3 } },
 { text: "بفهم معظمه لكن في كلمات بتوقفني أحياناً", scores: { english:2 } },
 { text: "بفهم الفكرة العامة بس التفاصيل صعبة عليّ", scores: { english:1 } },
 { text: "صعب جداً — بلاقي نفسي بترجمه جملة جملة", scores: { english:0 } },
 ],
 },
 {
 q: "لو اتعرضت على شغل في شركة إنجليزية اللغة الرسمية فيها إنجليزي. إيه ردة فعلك؟",
 type: "choice",
 options: [
 { text: "ممتاز — أنا مستعد ومتحمس للتحدي ده", scores: { english:3, growth:1 } },
 { text: "هقبل وهشتغل على لغتي في نفس الوقت", scores: { english:2, growth:2 } },
 { text: "محتاج وقت أحسّن الإنجليزي الأول قبل ما أقبل", scores: { english:1, growth:1 } },
 { text: "هرفض — اللغة عقبة كبيرة دلوقتي", scores: { english:0 } },
 ],
 },
 { q: "على مقياس 1-5: قد إيه بتحس بارتياح وأنت بتتكلم أو بتكتب بالإنجليزي في سياق مهني؟", type: "rating", ratingKey: "english" },

 // المحور 8: اللغة الألمانية
 {
 q: "عندك معرفة باللغة الألمانية؟",
 type: "choice",
 options: [
 { text: "أيوه — بتكلم وبكتب ألماني (A2 أو أكتر)", scores: { german:3 } },
 { text: "بفهم كلمات وجمل بسيطة — بدأت أتعلم", scores: { german:2 } },
 { text: "ما اتعلمتش الألماني لكن نفسي أتعلمه", scores: { german:1, growth:1 } },
 { text: "لأ ومش في حساباتي دلوقتي", scores: { german:0 } },
 ],
 },
 {
 q: "لو قولتلك إن شركة Siemens أو BMW في مصر بتدي أولوية لناس بيتكلموا ألماني. إيه ردك؟",
 type: "choice",
 options: [
 { text: "ده بالظبط اللي بيحفزني أتعلم الألماني — فرصة حقيقية", scores: { german:2, growth:2, financial:1 } },
 { text: "أنا شايف نفسي فيها — ألمانيتي كويسة والفرصة دي ليّا", scores: { german:3, financial:2 } },
 { text: "فكرة جيدة لكن محتاج وقت طويل عشان أوصل للمستوى ده", scores: { german:1, growth:1 } },
 { text: "مش أولوية عندي — في طرق تانية أوصل للشركات دي", scores: { german:0, thinking:1 } },
 ],
 },
 { q: "على مقياس 1-5: قد إيه عندك اهتمام بتعلم اللغة الألمانية كميزة تنافسية في سوق العمل؟", type: "rating", ratingKey: "german" },

];


const JOBS_DETAIL = {
 "Web Developer": {
 title: "Web Developer",
 desc: "بيبني مواقع الإنترنت وتطبيقات الويب من الصفر — Frontend وBackend.",
 salary: "8,000 — 30,000 جنيه",
 topCourses: [
 { name: "The Odin Project", link: "https://www.theodinproject.com" },
 { name: "CS50 Web Programming", link: "https://cs50.harvard.edu/web" },
 { name: "Full Stack Bootcamp", link: "https://udemy.com" },
 { name: "React & Node.js", link: "https://coursera.org" },
 ],
 trainings: ["تدريب ITIDA — وزارة الاتصالات","Amazon AWS re/Start","تدريب NTI","مشاريع مفتوحة على GitHub"],
 companiesEG: [{ name:"Instabug", type:"Startup" },{ name:"Swvl", type:"Tech" },{ name:"ITWorx", type:"Software" },{ name:"Paymob", type:"Fintech" }],
 companiesINT: [{ name:"Google", flag:"" },{ name:"Amazon", flag:"" },{ name:"Shopify", flag:"" },{ name:"Careem", flag:"" }],
 },
 "Mobile Developer": {
 title: "Mobile Developer",
 desc: "بيطور تطبيقات الموبايل على Android وiOS باستخدام Flutter أو Kotlin أو Swift.",
 salary: "10,000 — 35,000 جنيه",
 topCourses: [
 { name: "Flutter & Dart — Angela Yu / Udemy", link: "https://udemy.com" },
 { name: "Android Development with Kotlin", link: "https://developer.android.com" },
 { name: "iOS & Swift Bootcamp", link: "https://udemy.com" },
 ],
 trainings: ["Google Developer Student Clubs (GDSC)","تدريب صيفي EGABI","برنامج Google Summer of Code"],
 companiesEG: [{ name:"Fawry", type:"Fintech" },{ name:"Vodafone Digital", type:"Telecom" },{ name:"Breadfast", type:"E-commerce" }],
 companiesINT: [{ name:"Meta", flag:"" },{ name:"Spotify", flag:"" },{ name:"Noon", flag:"" }],
 },
 "Data Scientist": {
 title: "Data Scientist",
 desc: "بيحلل البيانات الضخمة ويبني نماذج لاتخاذ قرارات ذكية.",
 salary: "15,000 — 55,000 جنيه",
 topCourses: [
 { name: "Machine Learning Specialization — Andrew Ng", link: "https://coursera.org" },
 { name: "IBM Data Science Professional Certificate", link: "https://coursera.org" },
 { name: "Python for Data Science", link: "https://kaggle.com" },
 ],
 trainings: ["Kaggle Competitions","تدريب Orange Innovation Egypt","Microsoft AI Skills Initiative"],
 companiesEG: [{ name:"Microsoft Egypt", type:"Tech" },{ name:"Oracle Egypt", type:"Tech" },{ name:"CIB Innovation", type:"Banking" }],
 companiesINT: [{ name:"Google DeepMind", flag:"" },{ name:"Microsoft Azure", flag:"" },{ name:"McKinsey Analytics", flag:"" }],
 },
 "Security Analyst": {
 title: "Security Analyst",
 desc: "بيحمي الأنظمة والشبكات من الاختراق والهجمات الإلكترونية.",
 salary: "12,000 — 45,000 جنيه",
 topCourses: [
 { name: "CompTIA Security+", link: "https://udemy.com" },
 { name: "TryHackMe Platform", link: "https://tryhackme.com" },
 { name: "Cybersecurity Specialization", link: "https://coursera.org" },
 ],
 trainings: ["برنامج MCIT للأمن السيبراني","تدريب EG-CERT","Bug Bounty على HackerOne"],
 companiesEG: [{ name:"EG-CERT", type:"Government" },{ name:"IBM Egypt", type:"Tech" },{ name:"Telecom Egypt", type:"Telecom" }],
 companiesINT: [{ name:"CrowdStrike", flag:"" },{ name:"Palo Alto Networks", flag:"" },{ name:"Aramco Digital", flag:"" }],
 },
 "صيانة": {
 title: "صيانة ميكاترونيك",
 desc: "مسؤول عن صيانة وإصلاح الأنظمة الآلية والروبوتية في المصانع.",
 salary: "7,000 — 18,000 جنيه",
 topCourses: [
 { name: "PLC Programming (Siemens S7)", link: "https://udemy.com" },
 { name: "Industrial Automation", link: "https://coursera.org" },
 { name: "MATLAB & Simulink", link: "https://mathworks.com" },
 ],
 trainings: ["تدريب Siemens Egypt","تدريب في مجمع الألومنيوم بنجع حمادي","برنامج SEMAF"],
 companiesEG: [{ name:"Siemens Egypt", type:"Industrial" },{ name:"El Sewedy Electric", type:"Electric" },{ name:"SEMAF", type:"Railway" }],
 companiesINT: [{ name:"Bosch", flag:"" },{ name:"ABB", flag:"" },{ name:"SABIC", flag:"" }],
 },
 "روبوتات": {
 title: "روبوتات وأتمتة",
 desc: "بيبرمج ويشغل أذرع الروبوت والأنظمة الآلية في خطوط الإنتاج.",
 salary: "9,000 — 22,000 جنيه",
 topCourses: [
 { name: "Robotics Specialization — UPenn / Coursera", link: "https://coursera.org" },
 { name: "ROS (Robot Operating System)", link: "https://udemy.com" },
 ],
 trainings: ["تدريب ABB Egypt","برنامج FANUC Robot Training","مشاريع Maker spaces"],
 companiesEG: [{ name:"ABB Egypt", type:"Automation" },{ name:"Valeo Egypt", type:"Automotive" }],
 companiesINT: [{ name:"KUKA Robotics", flag:"" },{ name:"Fanuc Japan", flag:"" },{ name:"Boston Dynamics", flag:"" }],
 },
 "هيدروليك ونيوماتيك": {
 title: "هيدروليك ونيوماتيك",
 desc: "متخصص في تشغيل وصيانة أنظمة الضغط الهيدروليكي والهوائي في المصانع والمعدات الثقيلة.",
 salary: "7,000 — 18,000 جنيه",
 topCourses: [
 { name: "Hydraulics & Pneumatics", link: "https://udemy.com" },
 { name: "Festo Pneumatics Certification", link: "https://festo.com" },
 ],
 trainings: ["تدريب Festo Egypt","تدريب Parker Hannifin Middle East","تدريب Egyptian Iron & Steel"],
 companiesEG: [{ name:"Festo Egypt", type:"Automation" },{ name:"Orascom Construction", type:"Construction" }],
 companiesINT: [{ name:"Parker Hannifin", flag:"" },{ name:"Bosch Rexroth", flag:"" },{ name:"ADNOC", flag:"" }],
 },
 "مبرمج CNC": {
 title: "مبرمج CNC",
 desc: "بيبرمج ويشغّل ماكينات CNC للتصنيع الدقيق للمعادن والمواد المختلفة.",
 salary: "8,000 — 20,000 جنيه",
 topCourses: [
 { name: "CNC Programming G-Code", link: "https://udemy.com" },
 { name: "Mastercam Training", link: "https://mastercam.com" },
 ],
 trainings: ["تدريب وزارة الصناعة","تدريب Siemens Machine Tools","مشاريع SEMAF"],
 companiesEG: [{ name:"SEMAF", type:"Manufacturing" },{ name:"Olympic Group", type:"Manufacturing" }],
 companiesINT: [{ name:"DMG Mori", flag:"" },{ name:"Haas Automation", flag:"" }],
 },
 "سيارات كهربائية": {
 title: "سيارات كهربائية",
 desc: "متخصص في صيانة وتشخيص أعطال السيارات الكهربائية والهجينة.",
 salary: "8,000 — 22,000 جنيه",
 topCourses: [
 { name: "Electric Vehicle Technology", link: "https://coursera.org" },
 { name: "EV & Hybrid Training", link: "https://udemy.com" },
 ],
 trainings: ["وكالات تويوتا وBMW في مصر","تدريب BYD Egypt","مراكز Mercedes Benz Egypt"],
 companiesEG: [{ name:"Toyota Egypt", type:"Automotive" },{ name:"BYD Egypt", type:"EV" },{ name:"Ghabbour Group", type:"Automotive" }],
 companiesINT: [{ name:"Tesla", flag:"" },{ name:"BYD", flag:"" },{ name:"BMW Group", flag:"" }],
 },
 "برمجة ECU": {
 title: "برمجة ECU وتشخيص إلكتروني",
 desc: "متخصص في برمجة وحدات التحكم الإلكتروني للسيارات وتشخيص الأعطال بالكمبيوتر.",
 salary: "9,000 — 25,000 جنيه",
 topCourses: [
 { name: "ECU Tuning & Remapping", link: "https://udemy.com" },
 { name: "Automotive CAN Bus & OBD", link: "https://udemy.com" },
 ],
 trainings: ["مراكز Bosch Car Service","تدريب Ghabbour Group"],
 companiesEG: [{ name:"Ghabbour Group", type:"Automotive" },{ name:"Bosch Car Service Egypt", type:"Automotive" }],
 companiesINT: [{ name:"Robert Bosch", flag:"" },{ name:"Continental AG", flag:"" }],
 },
 "طاقة شمسية": {
 title: "طاقة شمسية",
 desc: "بيصمم ويركب ويصون أنظمة الطاقة الشمسية للمنازل والمشاريع الكبيرة.",
 salary: "8,000 — 20,000 جنيه",
 topCourses: [
 { name: "Solar Energy Systems", link: "https://coursera.org" },
 { name: "PVsyst Software Training", link: "https://pvsyst.com" },
 ],
 trainings: ["تدريب NREA","تدريب Scatec Solar Egypt","برنامج GIZ للطاقة المتجددة"],
 companiesEG: [{ name:"NREA", type:"Government" },{ name:"El Sewedy Electric", type:"Electric" }],
 companiesINT: [{ name:"ACWA Power", flag:"" },{ name:"Masdar", flag:"" },{ name:"Siemens Energy", flag:"" }],
 },
 "HVAC": {
 title: "HVAC",
 desc: "بيصمم وينفذ أنظمة التدفئة والتهوية والتكييف للمباني والمنشآت الصناعية.",
 salary: "8,000 — 22,000 جنيه",
 topCourses: [
 { name: "HVAC Design & Engineering", link: "https://udemy.com" },
 { name: "BMS Building Automation", link: "https://udemy.com" },
 ],
 trainings: ["تدريب Carrier Egypt","تدريب Trane Middle East","برنامج ASHRAE"],
 companiesEG: [{ name:"Carrier Egypt", type:"HVAC" },{ name:"York — Johnson Controls", type:"HVAC" }],
 companiesINT: [{ name:"Carrier Global", flag:"" },{ name:"Daikin Middle East", flag:"" }],
 },
 "كهرباء": {
 title: "كهرباء",
 desc: "مسؤول عن تصميم وصيانة شبكات الكهرباء والمنشآت الصناعية.",
 salary: "7,000 — 20,000 جنيه",
 topCourses: [
 { name: "Electrical Power Systems", link: "https://coursera.org" },
 { name: "AutoCAD Electrical", link: "https://udemy.com" },
 ],
 trainings: [
 "السويدي إليكتريك (El Sewedy Electric) — العاشر من رمضان",
 "مجموعة العربي (EL-ARABY Group) — قويسنا وبنها",
 "مجموعة فريش (Fresh Electric) — العاشر من رمضان",
 "عز الدخيلة للصلب (Ezz Steel) — الإسكندرية والسادات",
 "إل جي (LG Electronics) — العاشر من رمضان",
 "تدريب Schneider Electric Egypt",
 ],
 companiesEG: [{ name:"El Sewedy Electric", type:"Electric" },{ name:"Schneider Electric Egypt", type:"Electric" }],
 companiesINT: [{ name:"ABB", flag:"" },{ name:"GE Power", flag:"" },{ name:"DEWA", flag:"" }],
 },
 "عمليات غاز": {
 title: "عمليات غاز وبترول",
 desc: "بيشتغل في محطات الغاز وخطوط الأنابيب وعمليات الضخ والمعالجة.",
 salary: "12,000 — 35,000 جنيه",
 topCourses: [
 { name: "Oil & Gas Operations", link: "https://coursera.org" },
 { name: "Process Safety Management", link: "https://edx.org" },
 ],
 trainings: [
 "تدريب GASCO",
 "تدريب إيني مصر (Eni Egypt)",
 "برنامج BP Egypt",
 "السويدي إليكتريك (El Sewedy Electric) — منشآت الغاز",
 "سيمنس للطاقة (Siemens Energy) — محطات الضخ والشبكات",
 ],
 companiesEG: [{ name:"GASCO", type:"Gas" },{ name:"BP Egypt", type:"Oil & Gas" },{ name:"EGAS", type:"Gas" }],
 companiesINT: [{ name:"Saudi Aramco", flag:"" },{ name:"ADNOC", flag:"" },{ name:"Shell", flag:"" }],
 },
 "إشارات سكك": {
 title: "إشارات سكك حديدية",
 desc: "بيصمم ويشغّل أنظمة الإشارة والتحكم في القطارات والمترو.",
 salary: "8,000 — 22,000 جنيه",
 topCourses: [
 { name: "Railway Engineering", link: "https://edx.org" },
 { name: "SCADA for Railway", link: "https://udemy.com" },
 ],
 trainings: ["تدريب هيئة السكك الحديد المصرية","تدريب مترو القاهرة","برنامج Alstom Egypt"],
 companiesEG: [{ name:"هيئة السكك الحديد المصرية", type:"Government" },{ name:"SEMAF", type:"Railway" }],
 companiesINT: [{ name:"Alstom", flag:"" },{ name:"Siemens Mobility", flag:"" },{ name:"RTA Dubai", flag:"" }],
 },
 "ملاحة بحرية": {
 title: "ملاحة بحرية وموانئ",
 desc: "بيشتغل في تشغيل السفن وإدارة عمليات الموانئ والشحن البحري.",
 salary: "10,000 — 30,000 جنيه",
 topCourses: [
 { name: "Maritime Safety", link: "https://coursera.org" },
 { name: "Port Management", link: "https://www.imo.org" },
 ],
 trainings: ["أكاديمية العلوم البحرية بأبو قير","هيئة قناة السويس","تدريب Maersk Egypt"],
 companiesEG: [{ name:"هيئة قناة السويس", type:"Maritime" },{ name:"Maersk Egypt", type:"Shipping" }],
 companiesINT: [{ name:"DP World", flag:"" },{ name:"MSC Shipping", flag:"" },{ name:"Maersk", flag:"" }],
 },
 "إنتاج دوائي": {
 title: "إنتاج دوائي",
 desc: "بيشتغل في خطوط تصنيع الأدوية ويتأكد من الجودة والمواصفات المطلوبة.",
 salary: "7,000 — 18,000 جنيه",
 topCourses: [
 { name: "Good Manufacturing Practice GMP", link: "https://coursera.org" },
 { name: "Pharmaceutical Manufacturing", link: "https://edx.org" },
 ],
 trainings: ["إيفا فارما (Eva Pharma) — طريق الهرم والسادات","إيبيكو (EIPICO) — العاشر من رمضان","فاركو للأدوية (Pharco) — الإسكندرية","جلوبال نابي (Global Napi) — مدينة 6 أكتوبر"],
 companiesEG: [{ name:"EVA Pharma", type:"Pharma" },{ name:"EIPICO", type:"Pharma" },{ name:"Pharco", type:"Pharma" }],
 companiesINT: [{ name:"Pfizer", flag:"" },{ name:"Novartis", flag:"" },{ name:"AstraZeneca", flag:"" }],
 },
 "رعاية صحية": {
 title: "رعاية صحية",
 desc: "بيقدم الرعاية المباشرة للمرضى ويشغّل أجهزة العلاج والرصد في المستشفيات.",
 salary: "5,000 — 14,000 جنيه",
 topCourses: [
 { name: "Basic Life Support BLS — American Heart Assoc.", link: "https://cpr.heart.org" },
 { name: "Patient Care Technician", link: "https://udemy.com" },
 ],
 trainings: ["مجموعة مستشفيات كليوباترا — أكبر سلسلة مستشفيات خاصة","فيليبس هيلث كير (Philips Healthcare) — مكتب مصر","برنامج وزارة الصحة الإكلينيكي","تدريب في المستشفيات الجامعية"],
 companiesEG: [{ name:"مستشفى كليوباترا", type:"Hospital" },{ name:"Andalusia Hospitals", type:"Hospital" }],
 companiesINT: [{ name:"Cleveland Clinic Abu Dhabi", flag:"" },{ name:"NHS UK", flag:"" }],
 },
 "تركيبات أسنان": {
 title: "تركيبات أسنان",
 desc: "بيصنع ويركب التيجان والجسور والأطقم الأسنان بأعلى دقة.",
 salary: "7,000 — 22,000 جنيه",
 topCourses: [
 { name: "Dental Technology", link: "https://coursera.org" },
 { name: "CAD/CAM Dentistry", link: "https://udemy.com" },
 ],
 trainings: ["مجموعة مستشفيات كليوباترا — قسم الأسنان","أوتوبوك مصر (Ottobock) — أجهزة طبية","مراكز أسنان متخصصة بالقاهرة","تدريب Straumann للزراعة"],
 companiesEG: [{ name:"مراكز أسنان Smile Design", type:"Dental" },{ name:"سلسلة Dentalink", type:"Dental" }],
 companiesINT: [{ name:"Straumann Group", flag:"" },{ name:"Dentsply Sirona", flag:"" }],
 },
 "أطراف اصطناعية": {
 title: "أطراف اصطناعية",
 desc: "بيصمم ويصنع الأطراف الصناعية والدعامات التعويضية للمرضى.",
 salary: "7,000 — 20,000 جنيه",
 topCourses: [
 { name: "Prosthetics & Orthotics", link: "https://edx.org" },
 { name: "3D Printing for Medical Devices", link: "https://udemy.com" },
 ],
 trainings: ["أوتوبوك مصر (Ottobock) — شركة ألمانية رائدة في الأطراف الصناعية","مجموعة مستشفيات كليوباترا","فيليبس هيلث كير (Philips Healthcare) — مصر","تدريب مستشفى الأطراف الاصطناعية — وزارة الصحة"],
 companiesEG: [{ name:"Ottobock Egypt", type:"Prosthetics" },{ name:"مستشفى الأطراف الاصطناعية القومي", type:"Hospital" }],
 companiesINT: [{ name:"Ottobock", flag:"" },{ name:"Össur", flag:"" }],
 },
 "مراقب جودة أغذية": {
 title: "مراقب جودة أغذية",
 desc: "بيضمن سلامة وجودة المنتجات الغذائية في المصانع والشركات.",
 salary: "6,000 — 15,000 جنيه",
 topCourses: [
 { name: "Food Safety & Quality", link: "https://coursera.org" },
 { name: "HACCP Certification", link: "https://udemy.com" },
 ],
 trainings: ["جهينة (Juhayna) — مدينة 6 أكتوبر","إيديتا (Edita) — السادات والـ6 من أكتوبر","بيتي (Beyti - Almarai) — طريق إسكندرية الصحراوي","دانون مصر (Danone)","أمريكانا مصر (Americana)"],
 companiesEG: [{ name:"Juhayna", type:"Food" },{ name:"Edita Food Industries", type:"Food" },{ name:"Americana Group", type:"Food" }],
 companiesINT: [{ name:"Nestlé", flag:"" },{ name:"Unilever", flag:"" },{ name:"PepsiCo", flag:"" }],
 },
 "أخصائي سجلات طبية": {
 title: "أخصائي سجلات طبية",
 desc: "بيدير قواعد بيانات المرضى وأنظمة المعلومات الصحية.",
 salary: "5,000 — 12,000 جنيه",
 topCourses: [
 { name: "Health Informatics", link: "https://coursera.org" },
 { name: "Electronic Health Records (EHR)", link: "https://coursera.org" },
 ],
 trainings: ["تدريب وزارة الصحة — نظام HIS","تدريب مستشفى جامعة القاهرة"],
 companiesEG: [{ name:"وزارة الصحة المصرية", type:"Government" },{ name:"مستشفيات جامعة القاهرة", type:"Academic" }],
 companiesINT: [{ name:"Cleveland Clinic", flag:"" },{ name:"MOH Saudi Arabia", flag:"" },{ name:"DHA Dubai", flag:"" }],
 },
 "موظف سياحة وحجوزات": {
 title: "موظف سياحة وحجوزات",
 desc: "بيدير حجوزات الطيران والفنادق والبرامج السياحية إلكترونياً ويخدم العملاء.",
 salary: "5,000 — 12,000 جنيه",
 topCourses: [
 { name: "Amadeus GDS Training", link: "https://amadeus.com" },
 { name: "Tourism Management", link: "https://coursera.org" },
 ],
 trainings: [
 "ترافكو (Travco) — أكبر شركة سياحة وحجوزات في مصر",
 "مجموعة ماريوت الدولية (Marriott) — قسم السياحة",
 "إعمار للضيافة (Emaar Hospitality) — مراسي والعلمين",
 "برنامج الهيئة المصرية للتنشيط السياحي",
 "تدريب IATA Foundation",
 ],
 companiesEG: [{ name:"Emeco Travel", type:"Tourism" },{ name:"Travco Group", type:"Tourism" }],
 companiesINT: [{ name:"Booking Holdings", flag:"" },{ name:"dnata UAE", flag:"" }],
 },
 "موظف استقبال فندقي": {
 title: "موظف استقبال فندقي — Front Office",
 desc: "مسؤول عن استقبال الضيوف وتسجيل الوصول والمغادرة وتقديم خدمات متميزة.",
 salary: "5,000 — 13,000 جنيه",
 topCourses: [
 { name: "Hotel Front Office Operations", link: "https://coursera.org" },
 { name: "Opera Hotel System PMS Training", link: "https://udemy.com" },
 ],
 trainings: [
 "مجموعة ماريوت الدولية (Marriott) — أكبر سلسلة فنادق في مصر",
 "إعمار للضيافة (Emaar Hospitality) — فنادق مراسي والعلمين",
 "تدريب Hilton Cairo",
 "المعهد القومي للسياحة والفنادق",
 ],
 companiesEG: [{ name:"Marriott Egypt", type:"Hotel" },{ name:"Hilton Cairo", type:"Hotel" },{ name:"Four Seasons Cairo", type:"Hotel" }],
 companiesINT: [{ name:"Marriott International", flag:"" },{ name:"Rotana Hotels UAE", flag:"" }],
 },
 "شيف تقني — F&B": {
 title: "شيف تقني — Food & Beverage",
 desc: "مسؤول عن إعداد وتقديم الأطعمة وضمان جودة الخدمات الغذائية في الفنادق والمطاعم.",
 salary: "6,000 — 18,000 جنيه",
 topCourses: [
 { name: "Professional Chef Training", link: "https://coursera.org" },
 { name: "ServSafe Food Safety Certification", link: "https://servsafe.com" },
 ],
 trainings: [
 "أمريكانا مصر (Americana) — قطاع الأغذية والمشروبات F&B",
 "مجموعة ماريوت الدولية (Marriott) — Culinary Program",
 "إعمار للضيافة (Emaar Hospitality) — مراسي والعلمين",
 "المعهد القومي للسياحة والفنادق",
 "تدريب Four Seasons Cairo",
 ],
 companiesEG: [{ name:"Marriott Hotels Egypt", type:"Hotel" },{ name:"Four Seasons Nile Plaza", type:"Hotel" }],
 companiesINT: [{ name:"Burj Al Arab Dubai", flag:"" },{ name:"Jumeirah Group", flag:"" }],
 },
 "مصمم أثاث CAD/CAM": {
 title: "مصمم أثاث CAD/CAM",
 desc: "بيصمم قطع الأثاث ببرامج التصميم ثلاثي الأبعاد ويحوّلها لملفات CNC للتصنيع.",
 salary: "7,000 — 18,000 جنيه",
 topCourses: [
 { name: "AutoCAD 3D for Furniture", link: "https://udemy.com" },
 { name: "SketchUp for Interior Design", link: "https://udemy.com" },
 ],
 trainings: [
 "موبيكا (Mobica) — أكبر مصنع أثاث في مصر",
 "مصانع إيكيا المتعاقدة في مصر (IKEA Contractors)",
 "تدريب Biesse Group Egypt — ماكينات خشب إيطالية",
 "مصانع الأثاث بالعاشر من رمضان",
 ],
 companiesEG: [{ name:"مصانع أثاث العاشر من رمضان", type:"Furniture" },{ name:"Mobica Furniture", type:"Furniture" }],
 companiesINT: [{ name:"IKEA", flag:"" },{ name:"Hafele UAE", flag:"" }],
 },
 "مشغل CNC خشب": {
 title: "مشغل ماكينات CNC خشب",
 desc: "بيشغّل ماكينات CNC الراوتر والحفر وقطع الأخشاب بدقة عالية لتصنيع الأثاث.",
 salary: "6,000 — 15,000 جنيه",
 topCourses: [
 { name: "CNC Router Operation", link: "https://udemy.com" },
 { name: "VCarve / Aspire Software Training", link: "https://vectric.com" },
 ],
 trainings: ["تدريب Biesse Group Egypt","مراكز تدريب مصانع الأثاث في دمياط"],
 companiesEG: [{ name:"مصانع أثاث دمياط", type:"Furniture" },{ name:"Olympic Furniture", type:"Furniture" }],
 companiesINT: [{ name:"IKEA Factories", flag:"" },{ name:"Biesse Group", flag:"" }],
 },

 

 "صيانة خطوط إنتاج": {
 title: "صيانة خطوط الإنتاج الآلية",
 desc: "مسؤول عن صيانة وتشغيل خطوط الإنتاج الآلية وأنظمة التحكم PLC في المصانع الحديثة.",
 salary: "8,000 — 22,000 جنيه",
 topCourses: [
 { name: "PLC Programming Siemens S7", link: "https://udemy.com" },
 { name: "Industrial Automation", link: "https://coursera.org" },
 { name: "SCADA & HMI Systems", link: "https://udemy.com" },
 { name: "Preventive Maintenance", link: "https://edx.org" },
 ],
 trainings: ["تدريب Siemens Egypt — برنامج أتمتة الصناعة","تدريب ABB Egypt","برنامج ITIDA للصناعة الذكية","مجمع الألومنيوم — نجع حمادي"],
 companiesEG: [{ name:"Siemens Egypt", type:"Industrial" },{ name:"Olympic Group", type:"Manufacturing" },{ name:"El Sewedy Electric", type:"Industrial" },{ name:"Ghabbour Group", type:"Automotive" }],
 companiesINT: [{ name:"Bosch Manufacturing", flag:"" },{ name:"ABB Group", flag:"" },{ name:"SABIC", flag:"" },{ name:"ADNOC Refining", flag:"" }],
 },

 "مبرمج PLC": {
 title: "مبرمج PLC وأنظمة تحكم",
 desc: "بيبرمج وحدات التحكم المنطقي PLC ويصمم أنظمة الأتمتة الصناعية لخطوط الإنتاج.",
 salary: "10,000 — 30,000 جنيه",
 topCourses: [
 { name: "PLC Programming — Allen Bradley / Rockwell", link: "https://udemy.com" },
 { name: "Siemens TIA Portal", link: "https://udemy.com" },
 { name: "Industrial IoT", link: "https://coursera.org" },
 ],
 trainings: ["تدريب Siemens Egypt","تدريب Rockwell Automation","برنامج Festo Didactic Egypt"],
 companiesEG: [{ name:"Siemens Egypt", type:"Industrial" },{ name:"ABB Egypt", type:"Automation" },{ name:"Schneider Electric Egypt", type:"Electric" }],
 companiesINT: [{ name:"Rockwell Automation", flag:"" },{ name:"Siemens AG", flag:"" },{ name:"Emerson Electric", flag:"" }],
 },

 "صيانة سيارات بنزين": {
 title: "صيانة سيارات (بنزين/كهرباء)",
 desc: "متخصص في صيانة محركات السيارات التقليدية والكهربائية وتشخيص الأعطال بأحدث الأجهزة.",
 salary: "7,000 — 20,000 جنيه",
 topCourses: [
 { name: "Automotive Mechanics", link: "https://coursera.org" },
 { name: "Electric Vehicle Maintenance", link: "https://udemy.com" },
 { name: "OBD-II Diagnostics", link: "https://udemy.com" },
 ],
 trainings: ["وكالات تويوتا وBMW وMercedes بمصر","تدريب BYD Egypt","مراكز Bosch Car Service","تدريب Ghabbour Group"],
 companiesEG: [{ name:"Toyota Egypt", type:"Automotive" },{ name:"Ghabbour Group", type:"Automotive" },{ name:"BYD Egypt", type:"EV" },{ name:"Mansour Group", type:"Automotive" }],
 companiesINT: [{ name:"Toyota Middle East", flag:"" },{ name:"BMW Group", flag:"" },{ name:"Tesla Service", flag:"" },{ name:"Al-Futtaim Auto UAE", flag:"" }],
 },

 "تشخيص أعطال إلكتروني": {
 title: "تشخيص أعطال إلكتروني للسيارات",
 desc: "يستخدم أجهزة الـ Scanner وسوفتوير التشخيص لاكتشاف وإصلاح أعطال وحدات التحكم الإلكتروني.",
 salary: "9,000 — 25,000 جنيه",
 topCourses: [
 { name: "Advanced Automotive Diagnostics", link: "https://udemy.com" },
 { name: "CAN Bus & OBD Systems", link: "https://udemy.com" },
 { name: "ECU Remapping & Tuning", link: "https://udemy.com" },
 ],
 trainings: ["تدريب Bosch Car Service Egypt","مراكز وكالات السيارات المعتمدة","تدريب Snap-on Tools"],
 companiesEG: [{ name:"Bosch Car Service Egypt", type:"Automotive" },{ name:"Ghabbour Group", type:"Automotive" },{ name:"مراكز صيانة معتمدة", type:"Automotive" }],
 companiesINT: [{ name:"Robert Bosch", flag:"" },{ name:"Continental AG", flag:"" },{ name:"Bosch Middle East", flag:"" }],
 },

 "كهرباء ولوحات توزيع": {
 title: "كهرباء ولوحات توزيع",
 desc: "يركب ويصون لوحات توزيع الكهرباء في المباني والمنشآت الصناعية ويضمن سلامة الشبكات الكهربائية.",
 salary: "7,000 — 18,000 جنيه",
 topCourses: [
 { name: "Electrical Wiring & Distribution", link: "https://udemy.com" },
 { name: "AutoCAD Electrical", link: "https://udemy.com" },
 { name: "Electrical Safety & NEC Code", link: "https://coursera.org" },
 ],
 trainings: ["تدريب El Sewedy Electric","تدريب Schneider Electric Egypt","برنامج ICEA للكهرباء"],
 companiesEG: [{ name:"El Sewedy Electric", type:"Electric" },{ name:"Schneider Electric Egypt", type:"Electric" },{ name:"Legrand Egypt", type:"Electric" }],
 companiesINT: [{ name:"Schneider Electric", flag:"" },{ name:"ABB", flag:"" },{ name:"Legrand", flag:"" },{ name:"DEWA Dubai", flag:"" }],
 },

 "إلكترونيات وأجهزة": {
 title: "إلكترونيات وصيانة أجهزة",
 desc: "يصمم ويصون الدوائر الإلكترونية ويصلح الأجهزة المنزلية والصناعية.",
 salary: "6,000 — 16,000 جنيه",
 topCourses: [
 { name: "Electronics Fundamentals", link: "https://coursera.org" },
 { name: "Arduino & Raspberry Pi", link: "https://udemy.com" },
 { name: "PCB Design with KiCad", link: "https://udemy.com" },
 ],
 trainings: ["تدريب Samsung Egypt","تدريب LG Electronics Egypt","مراكز صيانة معتمدة"],
 companiesEG: [{ name:"Samsung Egypt", type:"Electronics" },{ name:"LG Egypt", type:"Electronics" },{ name:"El Arabi Group", type:"Electronics" }],
 companiesINT: [{ name:"Samsung", flag:"" },{ name:"LG Electronics", flag:"" },{ name:"Philips Middle East", flag:"" }],
 },

 "مراقب جودة صناعي": {
 title: "مراقب جودة وتخطيط تصنيعي",
 desc: "مسؤول عن مراقبة جودة المنتجات وتخطيط العمليات التصنيعية وتطبيق معايير الـ ISO في المصانع.",
 salary: "8,000 — 20,000 جنيه",
 topCourses: [
 { name: "Quality Management — Six Sigma (Coursera)", link: "https://coursera.org" },
 { name: "ISO 9001 Quality Management Systems", link: "https://udemy.com" },
 { name: "Lean Manufacturing", link: "https://edx.org" },
 ],
 trainings: ["تدريب Egyptian Quality Organization","تدريب SGS Egypt","برنامج ITAC للجودة"],
 companiesEG: [{ name:"Olympic Group", type:"Manufacturing" },{ name:"Ceramica Cleopatra", type:"Manufacturing" },{ name:"Edita Food Industries", type:"Food" }],
 companiesINT: [{ name:"SGS Group", flag:"" },{ name:"Bureau Veritas", flag:"" },{ name:"SABIC", flag:"" }],
 },

 "مدير خط إنتاج": {
 title: "مدير خط إنتاج وتجميع",
 desc: "يشرف على خطوط التجميع والإنتاج ويضمن تحقيق الطاقة الإنتاجية المستهدفة بأعلى جودة.",
 salary: "10,000 — 25,000 جنيه",
 topCourses: [
 { name: "Production & Operations Management", link: "https://coursera.org" },
 { name: "Supply Chain Management", link: "https://edx.org" },
 { name: "Lean Six Sigma Green Belt", link: "https://udemy.com" },
 ],
 trainings: ["تدريب Egyptian Junior Business Association","برنامج ITAC للمديرين","تدريب المصانع الكبرى في 10 رمضان"],
 companiesEG: [{ name:"Ghabbour Group", type:"Automotive" },{ name:"Olympic Group", type:"Manufacturing" },{ name:"El Sewedy", type:"Industrial" }],
 companiesINT: [{ name:"General Motors", flag:"" },{ name:"Procter & Gamble", flag:"" },{ name:"Unilever Middle East", flag:"" }],
 },

 "تركيب طاقة شمسية": {
 title: "تركيب وصيانة طاقة شمسية",
 desc: "يركب ويصون الألواح الشمسية والعاكسات وأنظمة تسخين المياه بالطاقة الشمسية.",
 salary: "7,000 — 18,000 جنيه",
 topCourses: [
 { name: "Solar PV Installation", link: "https://coursera.org" },
 { name: "Inverter Maintenance & Troubleshooting", link: "https://udemy.com" },
 { name: "Solar Water Heating Systems", link: "https://udemy.com" },
 ],
 trainings: ["تدريب NREA — هيئة الطاقة الجديدة","تدريب Scatec Solar Egypt","برنامج GIZ للطاقة المتجددة","تدريب SMA Solar Egypt"],
 companiesEG: [{ name:"NREA", type:"Government" },{ name:"Scatec Solar Egypt", type:"Solar" },{ name:"Solarize Egypt", type:"Solar" },{ name:"El Sewedy Solar", type:"Solar" }],
 companiesINT: [{ name:"ACWA Power", flag:"" },{ name:"Masdar Abu Dhabi", flag:"" },{ name:"SunPower", flag:"" },{ name:"SMA Solar", flag:"" }],
 },

 "توربينات رياح": {
 title: "توربينات الرياح",
 desc: "يركب ويصون توربينات الرياح العملاقة ويشغّل محطات طاقة الرياح.",
 salary: "9,000 — 22,000 جنيه",
 topCourses: [
 { name: "Wind Energy Engineering", link: "https://coursera.org" },
 { name: "Wind Turbine Maintenance", link: "https://udemy.com" },
 ],
 trainings: ["تدريب Vestas Egypt","تدريب SIEMENS Gamesa","برنامج NREA للطاقة المتجددة"],
 companiesEG: [{ name:"Vestas Egypt", type:"Wind Energy" },{ name:"NREA", type:"Government" },{ name:"Engie Egypt", type:"Energy" }],
 companiesINT: [{ name:"Vestas", flag:"" },{ name:"Siemens Gamesa", flag:"" },{ name:"GE Renewable Energy", flag:"" }],
 },

 "تكييف مركزي": {
 title: "تكييف مركزي وغرف تبريد",
 desc: "يصون التكييفات المركزية وغرف التبريد والتجميد في المصانع ومراكز التسوق والمستشفيات.",
 salary: "8,000 — 20,000 جنيه",
 topCourses: [
 { name: "Commercial HVAC/R", link: "https://udemy.com" },
 { name: "Chiller Maintenance & Troubleshooting", link: "https://udemy.com" },
 { name: "Cold Chain Management", link: "https://coursera.org" },
 ],
 trainings: ["تدريب Carrier Egypt","تدريب York — Johnson Controls","تدريب Trane Middle East","برنامج ASHRAE Egypt"],
 companiesEG: [{ name:"Carrier Egypt", type:"HVAC" },{ name:"York Egypt", type:"HVAC" },{ name:"Copeland Egypt", type:"Refrigeration" }],
 companiesINT: [{ name:"Carrier Global", flag:"" },{ name:"Daikin Middle East", flag:"" },{ name:"Trane Technologies", flag:"" }],
 },

 "تبريد شحن دولي": {
 title: "تبريد شحن دولي (Reefer)",
 desc: "متخصص في صيانة وحدات التبريد في الحاويات وشاحنات الشحن الدولي.",
 salary: "9,000 — 24,000 جنيه",
 topCourses: [
 { name: "Refrigerated Transport Systems", link: "https://udemy.com" },
 { name: "Thermo King Reefer Maintenance", link: "https://udemy.com" },
 ],
 trainings: ["تدريب Carrier Transicold Egypt","تدريب Thermo King Egypt","تدريب Maersk للحاويات"],
 companiesEG: [{ name:"Maersk Egypt", type:"Shipping" },{ name:"CMA CGM Egypt", type:"Shipping" },{ name:"شركات الشحن الدولي", type:"Logistics" }],
 companiesINT: [{ name:"Maersk", flag:"" },{ name:"DP World", flag:"" },{ name:"Thermo King", flag:"" }],
 },

 "حفر آبار بترول": {
 title: "تشغيل آبار الحفر والبترول",
 desc: "يعمل في منصات حفر آبار البترول والغاز ويشغّل معدات الحفر والاستخراج.",
 salary: "15,000 — 45,000 جنيه",
 topCourses: [
 { name: "Drilling Engineering", link: "https://coursera.org" },
 { name: "Well Control — IWCF Certification", link: "https://udemy.com" },
 { name: "Petroleum Engineering Fundamentals", link: "https://edx.org" },
 ],
 trainings: ["تدريب GUPCO","تدريب إيني مصر (Eni)","تدريب BP Egypt","تدريب Schlumberger Egypt"],
 companiesEG: [{ name:"GUPCO", type:"Oil & Gas" },{ name:"Eni Egypt", type:"Oil & Gas" },{ name:"BP Egypt", type:"Oil & Gas" },{ name:"Apache Corporation Egypt", type:"Oil & Gas" }],
 companiesINT: [{ name:"Saudi Aramco", flag:"" },{ name:"ADNOC", flag:"" },{ name:"Schlumberger (SLB)", flag:"" },{ name:"Halliburton", flag:"" }],
 },

 "تكرير بترول": {
 title: "صيانة محطات تكرير البترول",
 desc: "يشغّل ويصون وحدات التقطير والتكرير في مصافي البترول وينفذ خطط الصيانة الوقائية.",
 salary: "12,000 — 35,000 جنيه",
 topCourses: [
 { name: "Refinery Operations", link: "https://coursera.org" },
 { name: "Process Equipment Maintenance", link: "https://udemy.com" },
 { name: "Process Safety (HAZOP)", link: "https://edx.org" },
 ],
 trainings: ["تدريب الشركة المصرية لتكرير البترول (MIDOR)","تدريب SUCO","برنامج Petrojet"],
 companiesEG: [{ name:"MIDOR", type:"Refinery" },{ name:"Suez Oil Company", type:"Oil & Gas" },{ name:"Petrojet", type:"Industrial" }],
 companiesINT: [{ name:"Saudi Aramco Refining", flag:"" },{ name:"ADNOC Refining", flag:"" },{ name:"Shell Downstream", flag:"" }],
 },

 "أنابيب غاز طبيعي": {
 title: "خطوط نقل الغاز الطبيعي",
 desc: "يشغّل ويصون خطوط أنابيب نقل الغاز الطبيعي ومحطات التحكم والضخ.",
 salary: "10,000 — 28,000 جنيه",
 topCourses: [
 { name: "Natural Gas Pipeline Operations", link: "https://udemy.com" },
 { name: "Gas Compression & Pipeline Safety", link: "https://coursera.org" },
 ],
 trainings: ["تدريب GASCO","تدريب EGAS","برنامج Gasnalec"],
 companiesEG: [{ name:"GASCO", type:"Gas" },{ name:"EGAS", type:"Gas" },{ name:"Gasnalec", type:"Gas" }],
 companiesINT: [{ name:"Saudi Aramco Gas", flag:"" },{ name:"ADNOC Gas Processing", flag:"" },{ name:"ENGIE", flag:"" }],
 },

 "صيانة قطارات": {
 title: "صيانة قطارات كهربائية ومونوريل",
 desc: "يصون ويشغّل القطارات الكهربائية والمونوريل وأنظمة تغذيتها الكهربائية.",
 salary: "8,000 — 20,000 جنيه",
 topCourses: [
 { name: "Railway Traction & Rolling Stock", link: "https://edx.org" },
 { name: "Electric Train Maintenance", link: "https://udemy.com" },
 { name: "Train Control Systems", link: "https://udemy.com" },
 ],
 trainings: ["تدريب هيئة السكك الحديد المصرية","تدريب مترو القاهرة","برنامج Alstom Egypt","برنامج SEMAF"],
 companiesEG: [{ name:"هيئة السكك الحديد المصرية", type:"Government" },{ name:"مترو القاهرة", type:"Transit" },{ name:"SEMAF", type:"Railway" }],
 companiesINT: [{ name:"Alstom", flag:"" },{ name:"Siemens Mobility", flag:"" },{ name:"RTA Dubai", flag:"" },{ name:"SNCF France", flag:"" }],
 },

 "إشارات وتحكم سكك": {
 title: "أنظمة إشارات وتحكم السكك",
 desc: "يركب ويصون أنظمة الإشارات والتحكم الآلي في السكك الحديدية لضمان سلامة حركة القطارات.",
 salary: "9,000 — 22,000 جنيه",
 topCourses: [
 { name: "Railway Signaling Systems", link: "https://edx.org" },
 { name: "ETCS / ERTMS Training", link: "https://udemy.com" },
 { name: "SCADA for Railway", link: "https://udemy.com" },
 ],
 trainings: ["تدريب هيئة السكك الحديد المصرية","تدريب Thales Egypt","برنامج Alstom Signaling"],
 companiesEG: [{ name:"هيئة السكك الحديد المصرية", type:"Government" },{ name:"Thales Egypt", type:"Signaling" }],
 companiesINT: [{ name:"Thales Group", flag:"" },{ name:"Alstom", flag:"" },{ name:"Siemens Mobility", flag:"" }],
 },

 "أوناش وموانئ": {
 title: "تشغيل أوناش الرصيف وموانئ",
 desc: "يشغّل أوناش الرصيف العملاقة لتحميل وتفريغ الحاويات ويدير عمليات اللوجستيات في الموانئ.",
 salary: "10,000 — 28,000 جنيه",
 topCourses: [
 { name: "Port Equipment Operation — IMO Training", link: "https://www.imo.org" },
 { name: "Container Terminal Operations", link: "https://coursera.org" },
 { name: "Crane Operation Safety", link: "https://udemy.com" },
 ],
 trainings: ["تدريب ميناء الإسكندرية","تدريب DP World Sokhna","تدريب Hutchison Ports Egypt"],
 companiesEG: [{ name:"ميناء الإسكندرية", type:"Port" },{ name:"DP World Sokhna", type:"Port" },{ name:"Hutchison Ports Egypt", type:"Port" }],
 companiesINT: [{ name:"DP World", flag:"" },{ name:"APM Terminals", flag:"" },{ name:"Hutchison Ports", flag:"" }],
 },

 "مدير لوجستيات وحاويات": {
 title: "مدير لوجستيات وحاويات",
 desc: "يخطط ويدير عمليات الشحن والحاويات والمستودعات ويضمن سلاسة سلسلة التوريد.",
 salary: "10,000 — 25,000 جنيه",
 topCourses: [
 { name: "Supply Chain & Logistics", link: "https://coursera.org" },
 { name: "Container Logistics Management", link: "https://udemy.com" },
 { name: "Freight & Shipping Operations", link: "https://udemy.com" },
 ],
 trainings: ["تدريب Maersk Egypt","تدريب DHL Egypt","هيئة قناة السويس"],
 companiesEG: [{ name:"Maersk Egypt", type:"Shipping" },{ name:"DHL Egypt", type:"Logistics" },{ name:"هيئة قناة السويس", type:"Maritime" }],
 companiesINT: [{ name:"Maersk", flag:"" },{ name:"DHL", flag:"" },{ name:"DP World", flag:"" }],
 },

 "معدات زراعية ثقيلة": {
 title: "صيانة معدات ثقيلة وجرارات",
 desc: "يصون ويشغّل المعدات الثقيلة (لودر/حفار/جرافة) والجرارات الزراعية وأنظمة الري الحديثة.",
 salary: "8,000 — 22,000 جنيه",
 topCourses: [
 { name: "Heavy Equipment Maintenance", link: "https://udemy.com" },
 { name: "Agricultural Machinery", link: "https://coursera.org" },
 { name: "Modern Irrigation Systems", link: "https://edx.org" },
 ],
 trainings: ["مانتراك (Mantrac - Caterpillar) — الوحش في المعدات الثقيلة","تدريب John Deere Egypt","تدريب وزارة الزراعة","السويدي إليكتريك (El Sewedy Electric) — معدات زراعية"],
 companiesEG: [{ name:"Caterpillar Egypt", type:"Heavy Equipment" },{ name:"وزارة الزراعة", type:"Government" },{ name:"شركات المشاريع الكبرى", type:"Construction" }],
 companiesINT: [{ name:"Caterpillar", flag:"" },{ name:"John Deere", flag:"" },{ name:"CASE Construction", flag:"" },{ name:"Abu Dhabi Agriculture", flag:"" }],
 },

 "أجهزة طبية": {
 title: "صيانة أجهزة طبية",
 desc: "يصون ويعايّر الأجهزة الطبية المتخصصة كأجهزة الأشعة والغسيل الكلوي والتنفس الصناعي.",
 salary: "9,000 — 25,000 جنيه",
 topCourses: [
 { name: "Biomedical Equipment Technology", link: "https://coursera.org" },
 { name: "Medical Device Maintenance", link: "https://edx.org" },
 { name: "Dialysis Machine Maintenance", link: "https://udemy.com" },
 ],
 trainings: ["تدريب Philips Healthcare Egypt","تدريب GE Healthcare Egypt","تدريب Siemens Healthineers","مستشفيات جامعة القاهرة والقصر العيني"],
 companiesEG: [{ name:"Philips Healthcare Egypt", type:"Medical" },{ name:"GE Healthcare Egypt", type:"Medical" },{ name:"مستشفيات جامعة القاهرة", type:"Hospital" }],
 companiesINT: [{ name:"Philips Healthcare", flag:"" },{ name:"GE Healthcare", flag:"" },{ name:"Siemens Healthineers", flag:"" },{ name:"Cleveland Clinic Abu Dhabi", flag:"" }],
 },

 "معايرة أدوات طبية": {
 title: "معايرة وتحقق الأدوات الطبية",
 desc: "يتحقق من دقة وسلامة الأجهزة والأدوات الطبية ويصدر شهادات المعايرة وفق المعايير الدولية.",
 salary: "8,000 — 20,000 جنيه",
 topCourses: [
 { name: "Medical Device Calibration — ACCE", link: "https://acce.org" },
 { name: "ISO 13485 Medical Devices QMS", link: "https://udemy.com" },
 ],
 trainings: ["تدريب هيئة الدواء المصرية (EDA)","تدريب وزارة الصحة","تدريب المعهد القومي للقياس"],
 companiesEG: [{ name:"هيئة الدواء المصرية", type:"Government" },{ name:"Cleopatra Hospitals", type:"Hospital" },{ name:"Andalusia Hospitals", type:"Hospital" }],
 companiesINT: [{ name:"Fluke Biomedical", flag:"" },{ name:"MOH Saudi Arabia", flag:"" },{ name:"DHA Dubai", flag:"" }],
 },

 "مدير شبكات IT": {
 title: "مدير شبكات وبنية تحتية IT",
 desc: "يدير الشبكات والخوادم ويضمن أمان وأداء البنية التحتية التقنية للشركات.",
 salary: "12,000 — 40,000 جنيه",
 topCourses: [
 { name: "CCNA — Cisco Networking Academy", link: "https://netacad.com" },
 { name: "CompTIA Network+", link: "https://udemy.com" },
 { name: "AWS Cloud Practitioner", link: "https://aws.amazon.com/training" },
 ],
 trainings: ["برنامج Cisco Networking Academy Egypt","تدريب Microsoft Egypt","تدريب ITIDA","Amazon AWS re/Start"],
 companiesEG: [{ name:"TE Data", type:"ISP" },{ name:"Vodafone Egypt", type:"Telecom" },{ name:"Raya IT", type:"IT Services" },{ name:"IBM Egypt", type:"Tech" }],
 companiesINT: [{ name:"Cisco Systems", flag:"" },{ name:"Microsoft Azure", flag:"" },{ name:"Amazon AWS", flag:"" },{ name:"STC Saudi", flag:"" }],
 },

 "دعم تقني": {
 title: "دعم تقني للشركات",
 desc: "يقدم الدعم الفني للمستخدمين ويحل مشاكل الأجهزة والشبكات والبرامج في الشركات.",
 salary: "6,000 — 15,000 جنيه",
 topCourses: [
 { name: "CompTIA A+", link: "https://udemy.com" },
 { name: "IT Support Professional", link: "https://coursera.org" },
 { name: "Help Desk & ITIL Foundation", link: "https://udemy.com" },
 ],
 trainings: ["برنامج Google IT Support Certificate","تدريب Microsoft Egypt","تدريب HP Egypt"],
 companiesEG: [{ name:"Raya IT", type:"IT Services" },{ name:"Vodafone Egypt", type:"Telecom" },{ name:"Xceed Contact Center", type:"IT" }],
 companiesINT: [{ name:"Google", flag:"" },{ name:"Microsoft", flag:"" },{ name:"Amazon", flag:"" }],
 },

 "متخصص أمن سيبراني": {
 title: "متخصص أمن سيبراني وحماية الشبكات",
 desc: "يحمي البنية التحتية الرقمية للشركات من الهجمات الإلكترونية ويضمن أمان البيانات والشبكات.",
 salary: "15,000 — 50,000 جنيه",
 topCourses: [
 { name: "CompTIA Security+", link: "https://udemy.com" },
 { name: "TryHackMe — Ethical Hacking", link: "https://tryhackme.com" },
 { name: "CEH — Certified Ethical Hacker", link: "https://eccouncil.org" },
 ],
 trainings: ["برنامج MCIT للأمن السيبراني","تدريب EG-CERT","Bug Bounty على HackerOne وBugcrowd"],
 companiesEG: [{ name:"EG-CERT", type:"Government" },{ name:"Vodafone Egypt", type:"Telecom" },{ name:"CIB Bank", type:"Banking" },{ name:"Orange Egypt", type:"Telecom" }],
 companiesINT: [{ name:"CrowdStrike", flag:"" },{ name:"Palo Alto Networks", flag:"" },{ name:"STC Saudi", flag:"" },{ name:"Aramco Digital", flag:"" }],
 },

 "غزل ونسيج": {
 title: "صيانة ماكينات غزل ونسيج",
 desc: "يصون ويشغّل ماكينات الغزل والنسيج والصبغ ويضبط جودة الخيوط والأقمشة.",
 salary: "6,000 — 14,000 جنيه",
 topCourses: [
 { name: "Textile Technology & Manufacturing", link: "https://edx.org" },
 { name: "Fabric Quality Control", link: "https://udemy.com" },
 { name: "Technical Textiles", link: "https://coursera.org" },
 ],
 trainings: ["تدريب شركات الغزل في المحلة الكبرى","تدريب كونتيكس للنسيج","تدريب وزارة الصناعة"],
 companiesEG: [{ name:"شركة مصر للغزل والنسيج — المحلة", type:"Textile" },{ name:"كونتيكس", type:"Textile" },{ name:"Olympic Spinning", type:"Textile" }],
 companiesINT: [{ name:"Coats Group", flag:"" },{ name:"USTER Technologies", flag:"" },{ name:"مصانع نسيج الإمارات", flag:"" }],
 },

 "مطور أقمشة تقنية": {
 title: "مطور أقمشة تقنية وأتمتة نسيج",
 desc: "يطور أقمشة تقنية لتطبيقات صناعية وطبية ويعمل على أتمتة خطوط الإنتاج النسيجي.",
 salary: "8,000 — 18,000 جنيه",
 topCourses: [
 { name: "Smart & Technical Textiles", link: "https://edx.org" },
 { name: "Textile Engineering", link: "https://coursera.org" },
 ],
 trainings: ["تدريب مراكز البحث والتطوير في المحلة","تدريب كونتيكس R&D"],
 companiesEG: [{ name:"كونتيكس للنسيج", type:"Textile" },{ name:"مصر للغزل والنسيج", type:"Textile" }],
 companiesINT: [{ name:"Freudenberg", flag:"" },{ name:"Schoeller Textil", flag:"" }],
 },

 "مشرف إنتاج غذائي": {
 title: "مشرف إنتاج وتعقيم غذائي",
 desc: "يشرف على خطوط التعقيم والتغليف ويطبق معايير سلامة الغذاء HACCP وISO 22000 في المصانع.",
 salary: "8,000 — 18,000 جنيه",
 topCourses: [
 { name: "HACCP & Food Safety Management", link: "https://coursera.org" },
 { name: "Food Processing Technology", link: "https://edx.org" },
 { name: "ISO 22000 Internal Auditor", link: "https://udemy.com" },
 ],
 trainings: ["جهينة (Juhayna) — مدينة 6 أكتوبر","إيديتا (Edita) — السادات والـ6 من أكتوبر","بيتي (Beyti - Almarai) — طريق إسكندرية الصحراوي","أمريكانا مصر (Americana) — F&B","دانون مصر (Danone)"],
 companiesEG: [{ name:"Juhayna", type:"Food" },{ name:"Edita Food Industries", type:"Food" },{ name:"Americana Group", type:"Food" },{ name:"PepsiCo Egypt", type:"Food" }],
 companiesINT: [{ name:"Nestlé", flag:"" },{ name:"Unilever", flag:"" },{ name:"PepsiCo Middle East", flag:"" }],
 },

 "مدير عمليات فندقية": {
 title: "مدير عمليات فندقية",
 desc: "يشرف على جميع عمليات الفندق اليومية من استقبال وخدمة غرف وطعام وضمان رضا الضيوف.",
 salary: "8,000 — 20,000 جنيه",
 topCourses: [
 { name: "Hotel Operations Management", link: "https://coursera.org" },
 { name: "Hospitality Management", link: "https://edx.org" },
 { name: "Opera PMS Advanced Training", link: "https://udemy.com" },
 ],
 trainings: ["تدريب Marriott Egypt","تدريب Hilton Cairo","تدريب Four Seasons Cairo","المعهد القومي للسياحة والفنادق"],
 companiesEG: [{ name:"Marriott Egypt", type:"Hotel" },{ name:"Hilton Cairo", type:"Hotel" },{ name:"Four Seasons Cairo", type:"Hotel" },{ name:"Kempinski Nile", type:"Hotel" }],
 companiesINT: [{ name:"Marriott International", flag:"" },{ name:"Rotana Hotels", flag:"" },{ name:"Jumeirah Group", flag:"" },{ name:"Accor Hotels", flag:"" }],
 },

 "مسؤول تسويق سياحي رقمي": {
 title: "مسؤول تسويق سياحي رقمي",
 desc: "يدير الحملات الرقمية للشركات السياحية ويحجز الرحلات إلكترونياً عبر أنظمة GDS.",
 salary: "6,000 — 15,000 جنيه",
 topCourses: [
 { name: "Digital Marketing for Tourism", link: "https://coursera.org" },
 { name: "Amadeus GDS Advanced Training", link: "https://amadeus.com" },
 { name: "Social Media Marketing — Meta Blueprint", link: "https://facebook.com/business/learn" },
 ],
 trainings: ["تدريب IATA Foundation","تدريب Emeco Travel","برنامج الهيئة المصرية للتنشيط السياحي"],
 companiesEG: [{ name:"Emeco Travel", type:"Tourism" },{ name:"Travco Group", type:"Tourism" },{ name:"Thomas Cook Egypt", type:"Tourism" }],
 companiesINT: [{ name:"Booking Holdings", flag:"" },{ name:"Expedia Group", flag:"" },{ name:"dnata UAE", flag:"" }],
 },
};


const UNIVERSITIES = [
 { name:"جامعة الدلتا التكنولوجية", colleges:[{ name:"كلية تكنولوجيا الصناعة والطاقة", color:"#3b82f6", specs:["تكنولوجيا الميكاترونيك","تكنولوجيا الأوتوترونيك","تكنولوجيا المعلومات","تكنولوجيا الطاقة الجديدة والمتجددة","تكنولوجيا التبريد والتكييف","تكنولوجيا تصنيع القوالب والاسطمبات"]}]},
 { name:"جامعة القاهرة الجديدة التكنولوجية", colleges:[{ name:"كلية تكنولوجيا الصناعة والطاقة", color:"#3b82f6", specs:["تكنولوجيا الميكاترونيك","تكنولوجيا الأوتوترونيك","تكنولوجيا المعلومات","تكنولوجيا الغاز والبترول","طاقة شمسية — جامعة القاهرة الجديدة التكنولوجية","طاقة رياح — جامعة القاهرة الجديدة التكنولوجية","محطات مائية — جامعة القاهرة الجديدة التكنولوجية"]},{ name:"كلية تكنولوجيا العلوم الصحية", color:"#f59e0b", specs:["تكنولوجيا الأطراف الصناعية"]}]},
 { name:"جامعة بني سويف التكنولوجية", colleges:[{ name:"الكلية المصرية الكورية لتكنولوجيا الصناعة والطاقة", color:"#3b82f6", specs:["تكنولوجيا الميكاترونيك","تكنولوجيا الأوتوترونيك","تكنولوجيا المعلومات","طاقة شمسية — جامعة بني سويف التكنولوجية","طاقة رياح — جامعة بني سويف التكنولوجية","محطات مائية — جامعة بني سويف التكنولوجية"]},{ name:"كلية تكنولوجيا العلوم الصحية", color:"#f59e0b", specs:["تكنولوجيا الأطراف الصناعية"]}]},
 { name:"جامعة برج العرب التكنولوجية", colleges:[{ name:"كلية تكنولوجيا الصناعة والطاقة", color:"#3b82f6", specs:["تكنولوجيا السكك الحديدية","تكنولوجيا المعلومات","تكنولوجيا الغزل والنسيج","تكنولوجيا التصنيع الغذائي","تكنولوجيا الجرارات والمعدات الزراعية"]},{ name:"كلية تكنولوجيا العلوم الصحية التطبيقية", color:"#f59e0b", specs:["تكنولوجيا الأجهزة الطبية","تكنولوجيا إنتاج الأدوية","إدارة السجلات الطبية","تكنولوجيا الرعاية الصحية"]}]},
 { name:"جامعة 6 أكتوبر التكنولوجية", colleges:[{ name:"كلية تكنولوجيا الصناعة والطاقة", color:"#3b82f6", specs:["تكنولوجيا الميكاترونيك","تكنولوجيا المعلومات"]},{ name:"كلية تكنولوجيا العلوم الصحية", color:"#f59e0b", specs:["تكنولوجيا الرعاية الصحية","تكنولوجيا الأجهزة الطبية","تكنولوجيا الأشعة الطبية","إدارة السجلات الطبية"]}]},
 { name:"جامعة سمنود التكنولوجية", colleges:[{ name:"كلية تكنولوجيا الصناعة والطاقة", color:"#3b82f6", specs:["تكنولوجيا التصنيع الغذائي","تكنولوجيا الغزل والنسيج","تكنولوجيا الصناعات الخشبية"]}]},
 { name:"جامعة طيبة التكنولوجية", colleges:[{ name:"كلية تكنولوجيا الصناعة والطاقة", color:"#3b82f6", specs:["تكنولوجيا التصنيع الغذائي","تكنولوجيا الصناعات الخشبية"]},{ name:"كلية تكنولوجيا الخدمات الفندقية والسياحية", color:"#a855f7", specs:["تكنولوجيا السياحة والسفر","تكنولوجيا الخدمات الفندقية","تكنولوجيا الأغذية والمشروبات"]}]},
 { name:"جامعة أسيوط الجديدة التكنولوجية", colleges:[{ name:"كلية تكنولوجيا الصناعة والطاقة", color:"#3b82f6", specs:["تكنولوجيا الكهرباء والإلكترونيات","تكنولوجيا المعلومات"]},{ name:"كلية تكنولوجيا العلوم الصحية", color:"#f59e0b", specs:["تكنولوجيا تركيبات الأسنان","تكنولوجيا الرعاية الصحية","إدارة السجلات الطبية"]}]},
 { name:"جامعة شرق بورسعيد التكنولوجية", colleges:[{ name:"كلية تكنولوجيا الصناعة والطاقة", color:"#3b82f6", specs:["تكنولوجيا النقل البحري والموانئ","تكنولوجيا الصناعات الخشبية"]}]},
 { name:"جامعة مصر الدولية التكنولوجية", colleges:[{ name:"كلية تكنولوجيا الصناعة والطاقة", color:"#3b82f6", specs:["تكنولوجيا الكهرباء والإلكترونيات","تكنولوجيا الصناعات والإنتاج","تكنولوجيا الأوتوترونيك","تكنولوجيا المعلومات"]}]},
 { name:"جامعة أسيوط التكنولوجية الدولية", colleges:[{ name:"كلية تكنولوجيا الصناعة والطاقة", color:"#3b82f6", specs:["تكنولوجيا الكهرباء والإلكترونيات","تكنولوجيا الصناعات والإنتاج","تكنولوجيا المعلومات"]}]},
 { name:"جامعة الفيوم التكنولوجية الدولية", colleges:[{ name:"كلية تكنولوجيا الصناعة والطاقة", color:"#3b82f6", specs:["تكنولوجيا الصناعات والإنتاج","تكنولوجيا الكهرباء والإلكترونيات","تكنولوجيا المعلومات"]}]},
];


const SPEC_GUIDE_MAP = {
 "تكنولوجيا الميكاترونيك": { guideKey:"تكنولوجيا الميكاترونيك" },
 "تكنولوجيا الأوتوترونيك": { guideKey:"تكنولوجيا الأوتوترونيك" },
 "تكنولوجيا المعلومات": { guideKey:"تكنولوجيا المعلومات" },
 "تكنولوجيا الطاقة الجديدة والمتجددة": { guideKey:"تكنولوجيا الطاقة الجديدة والمتجددة", specFilter:"جامعة الدلتا التكنولوجية" },
 "تكنولوجيا التبريد والتكييف": { guideKey:"تكنولوجيا التبريد والتكييف" },
 "تكنولوجيا الغاز والبترول": { guideKey:"تكنولوجيا الغاز والبترول" },
 "تكنولوجيا السكك الحديدية": { guideKey:"تكنولوجيا السكك الحديدية" },
 "تكنولوجيا الكهرباء والإلكترونيات": { guideKey:"تكنولوجيا الكهرباء والإلكترونيات" },
 "تكنولوجيا النقل البحري والموانئ": { guideKey:"تكنولوجيا النقل البحري والموانئ" },
 "تكنولوجيا الغزل والنسيج": { guideKey:"تكنولوجيا الغزل والنسيج" },
 "تكنولوجيا تركيبات الأسنان": { guideKey:"تكنولوجيا تركيبات الأسنان" },
 "تكنولوجيا الرعاية الصحية": { guideKey:"تكنولوجيا العلوم الصحية" },
 "تكنولوجيا إنتاج الأدوية": { guideKey:"تكنولوجيا إنتاج الأدوية" },
 "تكنولوجيا الصناعات الدوائية": { guideKey:"تكنولوجيا إنتاج الأدوية" },
 "تكنولوجيا قطاع الأسنان": { guideKey:"تكنولوجيا تركيبات الأسنان" },
 "إدارة السجلات الطبية": { guideKey:"إدارة السجلات الطبية" },
 "تكنولوجيا التصنيع الغذائي": { guideKey:"تكنولوجيا التصنيع الغذائي" },
 "تكنولوجيا الصناعات الخشبية": { guideKey:"تكنولوجيا الصناعات الخشبية" },
 "تكنولوجيا السياحة والسفر": { guideKey:"تكنولوجيا السياحة والسفر" },
 "تكنولوجيا الخدمات الفندقية": { guideKey:"تكنولوجيا الخدمات الفندقية" },
 "تكنولوجيا الأغذية والمشروبات": { guideKey:"تكنولوجيا الأغذية والمشروبات" },
 "تكنولوجيا الصناعات والإنتاج": { guideKey:"تكنولوجيا الصناعات والإنتاج" },
 "تكنولوجيا الجرارات والمعدات الزراعية": { guideKey:"تكنولوجيا الجرارات والمعدات الزراعية" },
 "تكنولوجيا الأجهزة الطبية": { guideKey:"تكنولوجيا الأجهزة الطبية" },
 "تكنولوجيا الأطراف الصناعية": { guideKey:"تكنولوجيا الأطراف الصناعية" },
 "تكنولوجيا الأطراف التعويضية": { guideKey:"تكنولوجيا الأطراف الصناعية" },
 
 "تكنولوجيا تصنيع القوالب والاسطمبات": { guideKey:"تكنولوجيا الصناعات والإنتاج" },
 "تكنولوجيا الأشعة الطبية": { guideKey:"تكنولوجيا الأجهزة الطبية" },

 
 "طاقة شمسية — جامعة القاهرة الجديدة التكنولوجية": { guideKey:"تكنولوجيا الطاقة الجديدة والمتجددة", specKey:"طاقة شمسية — جامعة القاهرة الجديدة التكنولوجية" },
 "طاقة رياح — جامعة القاهرة الجديدة التكنولوجية": { guideKey:"تكنولوجيا الطاقة الجديدة والمتجددة", specKey:"طاقة رياح — جامعة القاهرة الجديدة التكنولوجية" },
 "محطات مائية — جامعة القاهرة الجديدة التكنولوجية": { guideKey:"تكنولوجيا الطاقة الجديدة والمتجددة", specKey:"محطات مائية — جامعة القاهرة الجديدة التكنولوجية" },

 
 "طاقة شمسية — جامعة بني سويف التكنولوجية": { guideKey:"تكنولوجيا الطاقة الجديدة والمتجددة", specKey:"طاقة شمسية — جامعة بني سويف التكنولوجية" },
 "طاقة رياح — جامعة بني سويف التكنولوجية": { guideKey:"تكنولوجيا الطاقة الجديدة والمتجددة", specKey:"طاقة رياح — جامعة بني سويف التكنولوجية" },
 "محطات مائية — جامعة بني سويف التكنولوجية": { guideKey:"تكنولوجيا الطاقة الجديدة والمتجددة", specKey:"محطات مائية — جامعة بني سويف التكنولوجية" },
};


const GUIDE = {
 "تكنولوجيا الميكاترونيك": {
 color: "#3b82f6", section: "sci_math",
 specs: {
 "ميكاترونيك صناعي — جامعة الدلتا التكنولوجية": {
 desc: "تخصص يجمع الميكانيكا والكهرباء والبرمجة لتصميم وتشغيل الأنظمة الأوتوماتيكية والروبوتية في المصانع الحديثة. المنهج معتمد من جامعة الدلتا التكنولوجية.",
 years: 4, salary: "8,000 - 22,000 جنيه",
 path: [
 {
 phase: "Year 1 — Semester 1",
 items: [
 "Technical English at Work Place I",
 "Mathematics for Technicians",
 "Physics for Technicians",
 "Communication Skills in Technology",
 "Application of Math and Science in Technology",
 "Health, Safety and Risk Assessment in Workplaces",
 ],
 },
 {
 phase: "Year 1 — Semester 2",
 items: [
 "Technical English at Work Place II",
 "Environmental Studies",
 "Basic Mechatronics Workshop",
 "Computer Technology",
 "Electric Circuits",
 "CAD for Technicians",
 "Computer-Aided Kinematics",
 ],
 },
 {
 phase: "Year 2 — Semester 1",
 items: [
 "Pneumatics and Hydraulics Practice",
 "Programming for Mechatronics Applications",
 "Material Selection for Technical Applications",
 "Fundamentals of PC-based Control",
 "PLC",
 ],
 },
 {
 phase: "Year 2 — Semester 2",
 items: [
 "Electrical and Electronics Workshop",
 "Electromechanical Systems Maintenance",
 "Capstone Design",
 "Mechatronic Systems for Technologists",
 "Selective Course I",
 "Enterprise & Entrepreneurship I",
 ],
 },
 {
 phase: "Year 3 — Semester 1",
 items: [
 "Mathematics for Technologist",
 "3D CAD and Mechanical Modeling",
 "Automatic Control",
 "Robotic Systems",
 "Sensors and Instrumentation",
 ],
 },
 {
 phase: "Year 3 — Semester 2",
 items: [
 "Power Electronics and Drives",
 "CNC Technology",
 "Mechanism Design for Technologists",
 "Microprocessor Technology",
 "Production System Planning & Control",
 ],
 },
 {
 phase: "Year 4 — Semester 1",
 items: [
 "Business Communication and Ethics & Employability Skills",
 "Embedded Systems",
 "Digital Signal Processing",
 "Dynamic Systems: Modeling & Design",
 "Metrology and Quality Control for Technologists",
 "Human-Machine Interface Technology",
 ],
 },
 {
 phase: "Year 4 — Semester 2",
 items: [
 "Selective Course II",
 "Enterprise & Entrepreneurship II",
 "Advanced PLC",
 "Graduation Project",
 ],
 },
 ],
 courses: [
 "PLC Programming (Siemens S7 / TIA Portal)",
 "Fundamentals of Robotics & Industrial Automation",
 "Robotics Specialization",
 "AutoCAD — The Complete Guide",
 "SolidWorks: Become a Certified Associate",
 "Industrial Automation & Industry 4.0",
 "CNC Programming G-Code for Beginners",
 "MATLAB & Simulink Onramp",
 "__LANG__ Technical English for Engineering [ متوسط]",
 "__LANG__ Deutsch für Techniker [ أساسي]",
 ],
 trainings: [
 "مجموعة العربي (EL-ARABY Group) — قويسنا وبنها",
 "مجموعة فريش (Fresh Electric) — العاشر من رمضان",
 "ABB Egypt — الروبوتات والتحكم",
 "عز الدخيلة للصلب (Ezz Steel) — الإسكندرية والسادات",
 "سيراميكا كليوباترا / بريما — السادات والعاشر",
 "تدريب Siemens Egypt — أتمتة صناعية",
 "تدريب Festo Egypt — هيدروليك ونيوماتيك",
 ],
 jobs: ["صيانة","روبوتات","مبرمج PLC","مبرمج CNC","هيدروليك ونيوماتيك","صيانة خطوط إنتاج"],
 },
 },
 },
 "تكنولوجيا الأوتوترونيك": {
 color: "#6366f1", section: "sci_math",
 specs: {
 "أوتوترونيك — جامعة الدلتا التكنولوجية": {
 desc: "تخصص متكامل في إلكترونيات السيارات وأنظمة التحكم الآلي والمركبات الذكية والهجينة. المنهج معتمد من جامعة الدلتا التكنولوجية.",
 years: 4, salary: "9,000 - 22,000 جنيه",
 path: [
 {
 phase: "Year 1 — Semester 1",
 items: [
 "English Language (1)",
 "Mathematics (1)",
 "Physics",
 "Information Technology",
 "Graphics",
 "Basics of Workshops",
 ],
 },
 {
 phase: "Year 1 — Semester 2",
 items: [
 "English Language (2)",
 "Mathematics (2)",
 "Occupational Safety and Health",
 "Hydraulics Basics",
 "Automotive Engines (1)",
 "Principles of Electricity and Auto Electronics",
 "Practical Training",
 ],
 },
 {
 phase: "Year 2 — Semester 1",
 items: [
 "English (3)",
 "Thermodynamics",
 "Engineering Materials and Tests",
 "Automotive Engines (2)",
 "Traditional Transmission Systems",
 "Electrical Systems of Motor Vehicle",
 ],
 },
 {
 phase: "Year 2 — Semester 2",
 items: [
 "Writing Technical Reports",
 "Functional Behavior and Communication Skills",
 "Guidance and Entrepreneurship",
 "Brake Systems",
 "Suspension and Steering Systems",
 "Maintenance and Repair of Engine",
 ],
 },
 {
 phase: "Year 3 — Semester 1",
 items: [
 "English",
 "Fluid Mechanics",
 "Electronic Ignition Circuits",
 "Gasoline and Diesel Fuel Systems",
 "Vehicle Dynamics (1)",
 ],
 },
 {
 phase: "Year 3 — Semester 2",
 items: [
 "English",
 "Electric Circuits and Luxury Vehicles",
 "Vehicle Security and Safety Systems",
 "Automatic Transmission",
 "Air Conditioning and Heating Systems",
 "Vehicle Dynamics (2)",
 ],
 },
 {
 phase: "Year 4 — Semester 1",
 items: [
 "English",
 "Electronic Motor Control Systems",
 "Electronic Control Systems for Suspension, Steering and Brake",
 "Management of Transport and Traffic Systems",
 "Computer Graphic",
 ],
 },
 {
 phase: "Year 4 — Semester 2",
 items: [
 "English",
 "Integrated Electronic Systems",
 "Hybrid Vehicles and Fuel Substitutes",
 "Planning and Management of Maintenance Centers",
 "Advanced Field Training",
 "Graduation Project",
 ],
 },
 ],
 courses: [
 "Automotive Engineering Fundamentals",
 "Electric Vehicle Technology",
 "Advanced Automotive Diagnostics (OBD-II & CAN Bus)",
 "Electronic Motor Control Systems",
 "Automotive Air Conditioning & Refrigeration",
 "Hybrid & Electric Vehicles",
 "__LANG__ English for Automotive Industry [ متوسط]",
 "__LANG__ Deutsch für die Automobilindustrie [ متوسط]",
 ],
 trainings: [
 "جي بي غبور أوتو (GB Auto) — أبو رواش وطريق إسكندرية",
 "المنصور للسيارات (Mansour Automotive) — وكيل شيفروليه وأوبل وBMW",
 "تويوتا إيجيبت (Toyota Egypt) — Hybrid والكهرباء",
 "بافاريا مصر — تجهيز سيارات الإطفاء والأنظمة الإلكترونية",
 "فاليو مصر (Valeo) — القرية الذكية (Embedded Systems)",
 ],
 jobs: ["سيارات كهربائية","برمجة ECU","صيانة سيارات بنزين","تشخيص أعطال إلكتروني"],
 },
 },
 },
 "تكنولوجيا المعلومات": {
 color: "#06b6d4", section: "sci_math",
 specs: {
 "شبكات — جامعة الدلتا التكنولوجية": {
 desc: "تخصص يغطي شبكات الحاسب والأمن السيبراني وإدارة الأنظمة. ينتهي بشعبة الشبكات في السنة الرابعة مع مقررات CCNA وCCNP والذكاء الاصطناعي.",
 years: 4, salary: "12,000 - 40,000 جنيه",
 path: [
 {
 phase: "Year 1 — Semester 1",
 items: [
 "Intro. to Cyber Security",
 "IT Essentials",
 "Technical English I",
 "Mathematics I",
 "Physics",
 "Programming Essentials in Python",
 ],
 },
 {
 phase: "Year 1 — Semester 2",
 items: [
 "Programming Essentials in C",
 "Cyber Security Essentials",
 "Intro. to IoT",
 "MS Office",
 "Technical English II",
 "Mathematics II",
 ],
 },
 {
 phase: "Year 2 — Semester 1",
 items: [
 "Linux Essentials",
 "Programming Essentials in C++",
 "Web Programming I",
 "Introduction to DB",
 "Digital Engineering",
 "Operating System",
 ],
 },
 {
 phase: "Year 2 — Semester 2",
 items: [
 "Java Programming I",
 "Web Programming II",
 "CCNA R&S I",
 "Data Structure",
 "Database Programming",
 "Capstone Design",
 ],
 },
 {
 phase: "Year 3 — Semester 1",
 items: [
 "CCNA R&S II",
 "Java Programming II",
 "Data Communication",
 "Network Administration",
 "Microprocessor",
 "Computer Architecture",
 ],
 },
 {
 phase: "Year 3 — Semester 2",
 items: [
 "CCNA R&S III",
 "Network Programming",
 "CCNA Security",
 "Embedded System",
 "Distributed System",
 "S/W Engineering",
 ],
 },
 {
 phase: "Year 4 — Semester 1 (Networks Track)",
 items: [
 "CCNA R&S IV",
 "Connecting Things",
 "Artificial Intelligence",
 "CCNA Cybersecurity Operations",
 "Server Administration",
 "Encryption Algorithm",
 ],
 },
 {
 phase: "Year 4 — Semester 2 (Networks Track)",
 items: [
 "CCNP Route",
 "CCNP Switch",
 "Big Data & Analytics",
 "IoT Security",
 "Machine Learning",
 "Entrepreneurship",
 "Graduation Project",
 ],
 },
 ],
 courses: [
 "CCNA — Cisco Networking Academy",
 "Cybersecurity Essentials",
 "Python for Everybody Specialization",
 "Machine Learning Specialization — Andrew Ng / Coursera",
 "Linux Essentials",
 "Network Administration & Security",
 "__LANG__ English for IT & Tech [ متقدم]",
 "__LANG__ Deutsch für IT-Berufe [ متوسط]",
 ],
 trainings: [
 "راية للنظم (Raya IT) — مقدم خدمات تكنولوجية شامل",
 "فوري (Fawry) — الأنظمة المالية والشبكات",
 "أورانج / فودافون / e& — مراكز البيانات والشبكات",
 "أمازون مصر (Amazon / Souq) — اللوجستيات والمستودعات الذكية",
 "تدريب ITIDA — وزارة الاتصالات",
 ],
 jobs: ["Web Developer","Mobile Developer","Data Scientist","Security Analyst","مدير شبكات IT","دعم تقني","متخصص أمن سيبراني"],
 },

 "تطوير برمجيات — جامعة الدلتا التكنولوجية": {
 desc: "تخصص يركز على بناء التطبيقات وتطوير البرمجيات بلغات متعددة. ينتهي بشعبة تطوير البرمجيات في السنة الرابعة مع مقررات Mobile وAI وMachine Learning.",
 years: 4, salary: "12,000 - 40,000 جنيه",
 path: [
 {
 phase: "Year 1 — Semester 1",
 items: [
 "Intro. to Cyber Security",
 "IT Essentials",
 "Technical English I",
 "Mathematics I",
 "Physics",
 "Programming Essentials in Python",
 ],
 },
 {
 phase: "Year 1 — Semester 2",
 items: [
 "Programming Essentials in C",
 "Cyber Security Essentials",
 "Intro. to IoT",
 "MS Office",
 "Technical English II",
 "Mathematics II",
 ],
 },
 {
 phase: "Year 2 — Semester 1",
 items: [
 "Linux Essentials",
 "Programming Essentials in C++",
 "Web Programming I",
 "Introduction to DB",
 "Digital Engineering",
 "Operating System",
 ],
 },
 {
 phase: "Year 2 — Semester 2",
 items: [
 "Java Programming I",
 "Web Programming II",
 "CCNA R&S I",
 "Data Structure",
 "Database Programming",
 "Capstone Design",
 ],
 },
 {
 phase: "Year 3 — Semester 1",
 items: [
 "Advanced Programming in C",
 "Data Communication",
 "Java Programming II",
 "Computer Architecture",
 "Microprocessor",
 "Computer Graphics",
 ],
 },
 {
 phase: "Year 3 — Semester 2",
 items: [
 "Advanced Programming in C++",
 "Mobile Programming I",
 "Embedded System",
 "Network Programming",
 "Algorithm",
 "S/W Engineering",
 ],
 },
 {
 phase: "Year 4 — Semester 1 (Software Track)",
 items: [
 "CCNA R&S II",
 "Mobile Programming II",
 "Connecting Things",
 "Artificial Intelligence",
 "Windows Programming I",
 "Signal Processing",
 ],
 },
 {
 phase: "Year 4 — Semester 2 (Software Track)",
 items: [
 "Robotics",
 "Windows Programming II",
 "Big Data & Analytics",
 "IoT Security",
 "Machine Learning",
 "Entrepreneurship",
 "Graduation Project",
 ],
 },
 ],
 courses: [
 "The Odin Project — Full Stack Web Development",
 "Flutter & Dart — The Complete Guide",
 "Machine Learning Specialization — Andrew Ng / Coursera",
 "Java Programming and Software Engineering",
 "Android Development with Kotlin",
 "CS50: Introduction to Computer Science",
 "Algorithms Specialization",
 "__LANG__ English for IT & Tech [ متقدم]",
 "__LANG__ Deutsch für IT-Berufe [ متوسط]",
 ],
 trainings: [
 "راية للنظم (Raya IT) — مقدم خدمات تكنولوجية شامل",
 "فوري (Fawry) — Fintech وأنظمة الدفع",
 "أورانج / فودافون / e& — مراكز البيانات",
 "أمازون مصر (Amazon / Souq) — اللوجستيات والأنظمة الذكية",
 "تدريب ITIDA — وزارة الاتصالات",
 ],
 jobs: ["Web Developer","Mobile Developer","Data Scientist","Security Analyst","مدير شبكات IT","دعم تقني","متخصص أمن سيبراني"],
 },
 },
 },
 "تكنولوجيا الطاقة الجديدة والمتجددة": {
 color: "#10b981", section: "sci_math",
 specs: {
 "طاقة شمسية — جامعة الدلتا التكنولوجية": {
 desc: "تخصص في تصميم وتركيب وصيانة أنظمة الطاقة الشمسية PV والحرارية. ينتهي بشعبة الطاقة الشمسية في السنتين 3 و4 مع مقررات متخصصة في الخلايا الشمسية والشبكات الذكية.",
 years: 4, salary: "8,000 - 20,000 جنيه",
 path: [
 {
 phase: "Year 1 — Semester 1",
 items: [
 "English Language I",
 "Mathematics",
 "Renewable Energy",
 "CAD for Engineering",
 "Electrical and Electronic Principles",
 "Programming using MATLAB",
 ],
 },
 {
 phase: "Year 1 — Semester 2",
 items: [
 "English Language II",
 "Further Mathematics",
 "Mechanical Principles",
 "Workshop Practices",
 "Analog and Digital Electronics",
 "Human Rights",
 "Health and Safety",
 ],
 },
 {
 phase: "Year 2 — Semester 1",
 items: [
 "English Language III",
 "Fluid Mechanics and Turbomachines",
 "Renewable Energy Technology",
 "Applied Hydraulics and Pneumatics",
 "Applied DC and AC Machines",
 "Graduation Project I",
 ],
 },
 {
 phase: "Year 2 — Semester 2",
 items: [
 "English Language IV",
 "Thermodynamics and Heat Transfer",
 "Electrical Inspection Processes and Procedures",
 "Installation, Maintenance and Repair of Small RE Systems",
 "Instrumentation and Measurements",
 "Graduation Project II",
 ],
 },
 {
 phase: "Year 3 — Semester 1 (Solar Track)",
 items: [
 "English Language V",
 "Solar Energy and Applications",
 "Solar Pumping System",
 "PV Technology and Thermal Characterization",
 "Modelling and Simulation",
 "Employability Skills",
 ],
 },
 {
 phase: "Year 3 — Semester 2 (Solar Track)",
 items: [
 "English Language VI",
 "Industrial Automation",
 "Transmission and Distribution",
 "Power Electronics and Drives",
 "Solar Thermal Systems and Thermal Storage",
 "Installation, Testing and Commissioning of On/Off Grid PV System",
 ],
 },
 {
 phase: "Year 4 — Semester 1 (Solar Track)",
 items: [
 "English Language VII",
 "Electric Power Systems",
 "MLN Unit",
 "Maintenance, Troubleshooting and Repair of PV Plants",
 "Managing a Professional Project",
 "Graduation Project I",
 ],
 },
 {
 phase: "Year 4 — Semester 2 (Solar Track)",
 items: [
 "English Language VI",
 "Smart Grid Technology",
 "Power System Protection",
 "MLN Unit",
 "Energy and Building Management Systems",
 "Graduation Project II",
 ],
 },
 ],
 courses: [
 "Solar Energy Essentials",
 "Solar Energy and Electrical System Design",
 "PVsyst Software Training",
 "Solar PV Installation & Commissioning",
 "Smart Grid and Energy Storage",
 "Renewable Energy Technology",
 "__LANG__ English for Renewable Energy [ متوسط]",
 "__LANG__ Deutsch für Erneuerbare Energien [ أساسي]",
 ],
 trainings: [
 "السويدي إليكتريك (El Sewedy Electric) — العاشر من رمضان",
 "إنفنتي باور (Infinity Power) — أكبر مطور للطاقة الشمسية",
 "كرم سولار (KarmSolar) — حلول طاقة شمسية مبتكرة للمصانع والمزارع",
 "سيمنس للطاقة (Siemens Energy) — محطات الرياح والشبكات الذكية",
 "تدريب NREA — هيئة الطاقة الجديدة والمتجددة",
 ],
 jobs: ["طاقة شمسية","تركيب طاقة شمسية","توربينات رياح"],
 },

 "طاقة رياح — جامعة الدلتا التكنولوجية": {
 desc: "تخصص في تصميم وتركيب وصيانة توربينات الرياح وأنظمة طاقة الرياح. ينتهي بشعبة طاقة الرياح في السنتين 3 و4.",
 years: 4, salary: "9,000 - 22,000 جنيه",
 path: [
 {
 phase: "Year 1 — Semester 1",
 items: [
 "English Language I",
 "Mathematics",
 "Renewable Energy",
 "CAD for Engineering",
 "Electrical and Electronic Principles",
 "Programming using MATLAB",
 ],
 },
 {
 phase: "Year 1 — Semester 2",
 items: [
 "English Language II",
 "Further Mathematics",
 "Mechanical Principles",
 "Workshop Practices",
 "Analog and Digital Electronics",
 "Human Rights",
 "Health and Safety",
 ],
 },
 {
 phase: "Year 2 — Semester 1",
 items: [
 "English Language III",
 "Fluid Mechanics and Turbomachines",
 "Renewable Energy Technology",
 "Applied Hydraulics and Pneumatics",
 "Applied DC and AC Machines",
 "Graduation Project I",
 ],
 },
 {
 phase: "Year 2 — Semester 2",
 items: [
 "English Language IV",
 "Thermodynamics and Heat Transfer",
 "Electrical Inspection Processes and Procedures",
 "Installation, Maintenance and Repair of Small RE Systems",
 "Instrumentation and Measurements",
 "Graduation Project II",
 ],
 },
 {
 phase: "Year 3 — Semester 1 (Wind Track)",
 items: [
 "English Language V",
 "Introduction to Wind Power",
 "Wind Turbines",
 "Material and Manufacturing of Wind Turbines Blades",
 "Modelling and Simulation",
 "Employability Skills",
 ],
 },
 {
 phase: "Year 3 — Semester 2 (Wind Track)",
 items: [
 "English Language VI",
 "Industrial Automation",
 "Transmission and Distribution",
 "Power Electronics and Drives",
 "Hybrid Systems",
 "Installation, Testing and Commissioning of On/Off Grid WT System",
 ],
 },
 {
 phase: "Year 4 — Semester 1 (Wind Track)",
 items: [
 "English Language VII",
 "Electric Power Systems",
 "MLN Unit",
 "Maintenance, Troubleshooting and Repair of WT Plants",
 "Managing a Professional Project",
 "Graduation Project I",
 ],
 },
 {
 phase: "Year 4 — Semester 2 (Wind Track)",
 items: [
 "English Language VI",
 "Smart Grid Technology",
 "Power System Protection",
 "MLN Unit",
 "Energy and Building Management Systems",
 "Graduation Project II",
 ],
 },
 ],
 courses: [
 "Wind Energy — Coursera (DTU Denmark)",
 "Wind Turbine Technology & Maintenance",
 "Power Electronics for Renewable Energy",
 "Hybrid Energy Systems",
 "Modelling and Simulation with MATLAB/Simulink",
 "__LANG__ English for Renewable Energy [ متوسط]",
 "__LANG__ Deutsch für Erneuerbare Energien [ أساسي]",
 ],
 trainings: [
 "السويدي إليكتريك (El Sewedy Electric) — العاشر من رمضان",
 "إنفنتي باور (Infinity Power) — أكبر مطور للطاقة الشمسية والرياح",
 "كرم سولار (KarmSolar) — حلول طاقة للمصانع والمزارع",
 "سيمنس للطاقة (Siemens Energy) — محطات الرياح والشبكات الذكية",
 "تدريب NREA — هيئة الطاقة الجديدة والمتجددة",
 ],
 jobs: ["توربينات رياح","طاقة شمسية","تركيب طاقة شمسية"],
 },

 "محطات مائية — جامعة الدلتا التكنولوجية": {
 desc: "تخصص في تصنيع وتشغيل وصيانة محطات الطاقة المائية (Hydropower). ينتهي بشعبة محطات الطاقة المائية في السنتين 3 و4.",
 years: 4, salary: "9,000 - 22,000 جنيه",
 path: [
 {
 phase: "Year 1 — Semester 1",
 items: [
 "English Language I",
 "Mathematics",
 "Renewable Energy",
 "CAD for Engineering",
 "Electrical and Electronic Principles",
 "Programming using MATLAB",
 ],
 },
 {
 phase: "Year 1 — Semester 2",
 items: [
 "English Language II",
 "Further Mathematics",
 "Mechanical Principles",
 "Workshop Practices",
 "Analog and Digital Electronics",
 "Human Rights",
 "Health and Safety",
 ],
 },
 {
 phase: "Year 2 — Semester 1",
 items: [
 "English Language III",
 "Fluid Mechanics and Turbomachines",
 "Renewable Energy Technology",
 "Applied Hydraulics and Pneumatics",
 "Applied DC and AC Machines",
 "Graduation Project I",
 ],
 },
 {
 phase: "Year 2 — Semester 2",
 items: [
 "English Language IV",
 "Thermodynamics and Heat Transfer",
 "Electrical Inspection Processes and Procedures",
 "Installation, Maintenance and Repair of Small RE Systems",
 "Instrumentation and Measurements",
 "Graduation Project II",
 ],
 },
 {
 phase: "Year 3 — Semester 1 (Hydropower Track)",
 items: [
 "English Language V",
 "Hydropower Technology",
 "Hydraulic Turbines",
 "Hydro Power Plant Auxiliaries",
 "Modelling and Simulation",
 "Employability Skills",
 ],
 },
 {
 phase: "Year 3 — Semester 2 (Hydropower Track)",
 items: [
 "English Language VI",
 "Industrial Automation",
 "Transmission and Distribution",
 "Power Electronics and Drives",
 "Monitoring and Control of HPP",
 "Hydropower Plant Operation and Maintenance",
 ],
 },
 {
 phase: "Year 4 — Semester 1 (Hydropower Track)",
 items: [
 "English Language VII",
 "Electric Power Systems",
 "MLN Unit",
 "Hydropower Economics",
 "Managing a Professional Project",
 "Graduation Project I",
 ],
 },
 {
 phase: "Year 4 — Semester 2 (Hydropower Track)",
 items: [
 "English Language VI",
 "Smart Grid Technology",
 "Power System Protection",
 "MLN Unit",
 "Pump Storage Plant",
 "Graduation Project II",
 ],
 },
 ],
 courses: [
 "Hydropower",
 "Power Electronics for Renewable Energy",
 "Smart Grid Technology",
 "MATLAB & Simulink for Engineers",
 "Transmission & Distribution Systems",
 "__LANG__ English for Renewable Energy [ متوسط]",
 "__LANG__ Deutsch für Erneuerbare Energien [ أساسي]",
 ],
 trainings: [
 "السويدي إليكتريك (El Sewedy Electric) — العاشر من رمضان",
 "سيمنس للطاقة (Siemens Energy) — محطات الرياح والشبكات الذكية",
 "إنفنتي باور (Infinity Power)",
 "تدريب NREA — هيئة الطاقة الجديدة والمتجددة",
 "برنامج GIZ للطاقة المتجددة",
 ],
 jobs: ["توربينات رياح","طاقة شمسية","تركيب طاقة شمسية"],
 },

 "طاقة شمسية — جامعة القاهرة الجديدة التكنولوجية": {
 desc: "تخصص في تصميم وتركيب وصيانة أنظمة الطاقة الشمسية. السنة الأولى والثانية مشتركة مع كل تخصصات الطاقة، ثم يتفرع الطالب لشعبة الطاقة الشمسية في السنة 3 و4.",
 years: 4, salary: "8,000 - 20,000 جنيه",
 path: [
 { phase: "Year 1 — Semester 1", items: ["English Language I","Mathematics","Renewable Energy","CAD for Engineering","Electrical and Electronic Principles","Programming using MATLAB"] },
 { phase: "Year 1 — Semester 2", items: ["English Language II","Further Mathematics","Mechanical Principles","Workshop Practices","Analog and Digital Electronics","Human Rights","Health and Safety"] },
 { phase: "Year 2 — Semester 1", items: ["English Language III","Fluid Mechanics and Turbomachines","Renewable Energy Technology","Applied Hydraulics and Pneumatics","Applied DC and AC Machines","Graduation Project I"] },
 { phase: "Year 2 — Semester 2", items: ["English Language IV","Thermodynamics and Heat Transfer","Electrical Inspection Processes and Procedures","Installation, Maintenance and Repair of Small RE Systems","Instrumentation and Measurements","Graduation Project II"] },
 { phase: "Year 3 — Semester 1 (Solar Track)", items: ["English Language V","Solar Energy and Applications","Solar Pumping System","PV Technology and Thermal Characterization","Modelling and Simulation","Employability Skills"] },
 { phase: "Year 3 — Semester 2 (Solar Track)", items: ["English Language VI","Industrial Automation","Transmission and Distribution","Power Electronics and Drives","Solar Thermal Systems and Thermal Storage","Installation, Testing and Commissioning of On/Off Grid PV System"] },
 { phase: "Year 4 — Semester 1 (Solar Track)", items: ["English Language VII","Electric Power Systems","MLN Unit","Maintenance, Troubleshooting and Repair of PV Plants","Managing a Professional Project","Graduation Project I"] },
 { phase: "Year 4 — Semester 2 (Solar Track)", items: ["English Language VIII","Smart Grid Technology","Power System Protection","MLN Unit","Energy and Building Management Systems","Graduation Project II"] },
 ],
 courses: ["Solar Energy Essentials","Solar Energy and Electrical System Design","PVsyst Software Training","Solar PV Installation & Commissioning","Smart Grid and Energy Storage","__LANG__ English for Renewable Energy [ متوسط]","__LANG__ Deutsch für Erneuerbare Energien [ أساسي]"],
 trainings: ["السويدي إليكتريك (El Sewedy Electric)","إنفنتي باور (Infinity Power)","كرم سولار (KarmSolar)","سيمنس للطاقة (Siemens Energy)","تدريب NREA — هيئة الطاقة الجديدة والمتجددة"],
 jobs: ["طاقة شمسية","تركيب طاقة شمسية","توربينات رياح"],
 },

 "طاقة رياح — جامعة القاهرة الجديدة التكنولوجية": {
 desc: "تخصص في تصميم وتركيب وصيانة توربينات الرياح. السنة الأولى والثانية مشتركة مع كل تخصصات الطاقة، ثم يتفرع الطالب لشعبة طاقة الرياح في السنة 3 و4.",
 years: 4, salary: "9,000 - 22,000 جنيه",
 path: [
 { phase: "Year 1 — Semester 1", items: ["English Language I","Mathematics","Renewable Energy","CAD for Engineering","Electrical and Electronic Principles","Programming using MATLAB"] },
 { phase: "Year 1 — Semester 2", items: ["English Language II","Further Mathematics","Mechanical Principles","Workshop Practices","Analog and Digital Electronics","Human Rights","Health and Safety"] },
 { phase: "Year 2 — Semester 1", items: ["English Language III","Fluid Mechanics and Turbomachines","Renewable Energy Technology","Applied Hydraulics and Pneumatics","Applied DC and AC Machines","Graduation Project I"] },
 { phase: "Year 2 — Semester 2", items: ["English Language IV","Thermodynamics and Heat Transfer","Electrical Inspection Processes and Procedures","Installation, Maintenance and Repair of Small RE Systems","Instrumentation and Measurements","Graduation Project II"] },
 { phase: "Year 3 — Semester 1 (Wind Track)", items: ["English Language V","Introduction to Wind Power","Wind Turbines","Material and Manufacturing of Wind Turbines Blades","Modelling and Simulation","Employability Skills"] },
 { phase: "Year 3 — Semester 2 (Wind Track)", items: ["English Language VI","Industrial Automation","Transmission and Distribution","Power Electronics and Drives","Hybrid Systems","Installation, Testing and Commissioning of On/Off Grid WT System"] },
 { phase: "Year 4 — Semester 1 (Wind Track)", items: ["English Language VII","Electric Power Systems","MLN Unit","Maintenance, Troubleshooting and Repair of WT Plants","Managing a Professional Project","Graduation Project I"] },
 { phase: "Year 4 — Semester 2 (Wind Track)", items: ["English Language VIII","Smart Grid Technology","Power System Protection","MLN Unit","Energy and Building Management Systems","Graduation Project II"] },
 ],
 courses: ["Wind Energy — Coursera (DTU Denmark)","Wind Turbine Technology & Maintenance","Power Electronics for Renewable Energy","Hybrid Energy Systems","Modelling and Simulation with MATLAB/Simulink","__LANG__ English for Renewable Energy [ متوسط]","__LANG__ Deutsch für Erneuerbare Energien [ أساسي]"],
 trainings: ["السويدي إليكتريك (El Sewedy Electric)","إنفنتي باور (Infinity Power)","سيمنس للطاقة (Siemens Energy)","كرم سولار (KarmSolar)","تدريب NREA — هيئة الطاقة الجديدة والمتجددة"],
 jobs: ["توربينات رياح","طاقة شمسية","تركيب طاقة شمسية"],
 },

 "محطات مائية — جامعة القاهرة الجديدة التكنولوجية": {
 desc: "تخصص في تشغيل وصيانة محطات الطاقة المائية. السنة الأولى والثانية مشتركة، ثم يتفرع الطالب لشعبة Hydropower في السنة 3 و4.",
 years: 4, salary: "9,000 - 22,000 جنيه",
 path: [
 { phase: "Year 1 — Semester 1", items: ["English Language I","Mathematics","Renewable Energy","CAD for Engineering","Electrical and Electronic Principles","Programming using MATLAB"] },
 { phase: "Year 1 — Semester 2", items: ["English Language II","Further Mathematics","Mechanical Principles","Workshop Practices","Analog and Digital Electronics","Human Rights","Health and Safety"] },
 { phase: "Year 2 — Semester 1", items: ["English Language III","Fluid Mechanics and Turbomachines","Renewable Energy Technology","Applied Hydraulics and Pneumatics","Applied DC and AC Machines","Graduation Project I"] },
 { phase: "Year 2 — Semester 2", items: ["English Language IV","Thermodynamics and Heat Transfer","Electrical Inspection Processes and Procedures","Installation, Maintenance and Repair of Small RE Systems","Instrumentation and Measurements","Graduation Project II"] },
 { phase: "Year 3 — Semester 1 (Hydropower Track)", items: ["English Language V","Hydropower Technology","Hydraulic Turbines","Hydro Power Plant Auxiliaries","Modelling and Simulation","Employability Skills"] },
 { phase: "Year 3 — Semester 2 (Hydropower Track)", items: ["English Language VI","Industrial Automation","Transmission and Distribution","Power Electronics and Drives","Monitoring and Control of HPP","Hydropower Plant Operation and Maintenance"] },
 { phase: "Year 4 — Semester 1 (Hydropower Track)", items: ["English Language VII","Electric Power Systems","MLN Unit","Hydropower Economics","Managing a Professional Project","Graduation Project I"] },
 { phase: "Year 4 — Semester 2 (Hydropower Track)", items: ["English Language VIII","Smart Grid Technology","Power System Protection","MLN Unit","Pump Storage Plant","Graduation Project II"] },
 ],
 courses: ["Hydropower","Power Electronics for Renewable Energy","Smart Grid Technology","MATLAB & Simulink for Engineers","Transmission & Distribution Systems","__LANG__ English for Renewable Energy [ متوسط]","__LANG__ Deutsch für Erneuerbare Energien [ أساسي]"],
 trainings: ["السويدي إليكتريك (El Sewedy Electric)","سيمنس للطاقة (Siemens Energy)","إنفنتي باور (Infinity Power)","تدريب NREA — هيئة الطاقة الجديدة والمتجددة","برنامج GIZ للطاقة المتجددة"],
 jobs: ["توربينات رياح","طاقة شمسية","تركيب طاقة شمسية"],
 },

 "طاقة شمسية — جامعة بني سويف التكنولوجية": {
 desc: "تخصص في تصميم وتركيب وصيانة أنظمة الطاقة الشمسية. الكلية المصرية الكورية — السنة الأولى والثانية مشتركة، ثم يتفرع الطالب لشعبة الطاقة الشمسية في السنة 3 و4.",
 years: 4, salary: "8,000 - 20,000 جنيه",
 path: [
 { phase: "Year 1 — Semester 1", items: ["English Language I","Mathematics","Renewable Energy","CAD for Engineering","Electrical and Electronic Principles","Programming using MATLAB"] },
 { phase: "Year 1 — Semester 2", items: ["English Language II","Further Mathematics","Mechanical Principles","Workshop Practices","Analog and Digital Electronics","Human Rights","Health and Safety"] },
 { phase: "Year 2 — Semester 1", items: ["English Language III","Fluid Mechanics and Turbomachines","Renewable Energy Technology","Applied Hydraulics and Pneumatics","Applied DC and AC Machines","Graduation Project I"] },
 { phase: "Year 2 — Semester 2", items: ["English Language IV","Thermodynamics and Heat Transfer","Electrical Inspection Processes and Procedures","Installation, Maintenance and Repair of Small RE Systems","Instrumentation and Measurements","Graduation Project II"] },
 { phase: "Year 3 — Semester 1 (Solar Track)", items: ["English Language V","Solar Energy and Applications","Solar Pumping System","PV Technology and Thermal Characterization","Modelling and Simulation","Employability Skills"] },
 { phase: "Year 3 — Semester 2 (Solar Track)", items: ["English Language VI","Industrial Automation","Transmission and Distribution","Power Electronics and Drives","Solar Thermal Systems and Thermal Storage","Installation, Testing and Commissioning of On/Off Grid PV System"] },
 { phase: "Year 4 — Semester 1 (Solar Track)", items: ["English Language VII","Electric Power Systems","MLN Unit","Maintenance, Troubleshooting and Repair of PV Plants","Managing a Professional Project","Graduation Project I"] },
 { phase: "Year 4 — Semester 2 (Solar Track)", items: ["English Language VIII","Smart Grid Technology","Power System Protection","MLN Unit","Energy and Building Management Systems","Graduation Project II"] },
 ],
 courses: ["Solar Energy Essentials","Solar Energy and Electrical System Design","PVsyst Software Training","Solar PV Installation & Commissioning","Smart Grid and Energy Storage","__LANG__ English for Renewable Energy [ متوسط]","__LANG__ Deutsch für Erneuerbare Energien [ أساسي]"],
 trainings: ["السويدي إليكتريك (El Sewedy Electric)","إنفنتي باور (Infinity Power)","كرم سولار (KarmSolar)","سيمنس للطاقة (Siemens Energy)","تدريب NREA — هيئة الطاقة الجديدة والمتجددة"],
 jobs: ["طاقة شمسية","تركيب طاقة شمسية","توربينات رياح"],
 },

 "طاقة رياح — جامعة بني سويف التكنولوجية": {
 desc: "تخصص في تصميم وتركيب وصيانة توربينات الرياح. الكلية المصرية الكورية — السنة الأولى والثانية مشتركة، ثم يتفرع الطالب لشعبة طاقة الرياح في السنة 3 و4.",
 years: 4, salary: "9,000 - 22,000 جنيه",
 path: [
 { phase: "Year 1 — Semester 1", items: ["English Language I","Mathematics","Renewable Energy","CAD for Engineering","Electrical and Electronic Principles","Programming using MATLAB"] },
 { phase: "Year 1 — Semester 2", items: ["English Language II","Further Mathematics","Mechanical Principles","Workshop Practices","Analog and Digital Electronics","Human Rights","Health and Safety"] },
 { phase: "Year 2 — Semester 1", items: ["English Language III","Fluid Mechanics and Turbomachines","Renewable Energy Technology","Applied Hydraulics and Pneumatics","Applied DC and AC Machines","Graduation Project I"] },
 { phase: "Year 2 — Semester 2", items: ["English Language IV","Thermodynamics and Heat Transfer","Electrical Inspection Processes and Procedures","Installation, Maintenance and Repair of Small RE Systems","Instrumentation and Measurements","Graduation Project II"] },
 { phase: "Year 3 — Semester 1 (Wind Track)", items: ["English Language V","Introduction to Wind Power","Wind Turbines","Material and Manufacturing of Wind Turbines Blades","Modelling and Simulation","Employability Skills"] },
 { phase: "Year 3 — Semester 2 (Wind Track)", items: ["English Language VI","Industrial Automation","Transmission and Distribution","Power Electronics and Drives","Hybrid Systems","Installation, Testing and Commissioning of On/Off Grid WT System"] },
 { phase: "Year 4 — Semester 1 (Wind Track)", items: ["English Language VII","Electric Power Systems","MLN Unit","Maintenance, Troubleshooting and Repair of WT Plants","Managing a Professional Project","Graduation Project I"] },
 { phase: "Year 4 — Semester 2 (Wind Track)", items: ["English Language VIII","Smart Grid Technology","Power System Protection","MLN Unit","Energy and Building Management Systems","Graduation Project II"] },
 ],
 courses: ["Wind Energy — Coursera (DTU Denmark)","Wind Turbine Technology & Maintenance","Power Electronics for Renewable Energy","Hybrid Energy Systems","Modelling and Simulation with MATLAB/Simulink","__LANG__ English for Renewable Energy [ متوسط]","__LANG__ Deutsch für Erneuerbare Energien [ أساسي]"],
 trainings: ["السويدي إليكتريك (El Sewedy Electric)","إنفنتي باور (Infinity Power)","سيمنس للطاقة (Siemens Energy)","كرم سولار (KarmSolar)","تدريب NREA — هيئة الطاقة الجديدة والمتجددة"],
 jobs: ["توربينات رياح","طاقة شمسية","تركيب طاقة شمسية"],
 },

 "محطات مائية — جامعة بني سويف التكنولوجية": {
 desc: "تخصص في تشغيل وصيانة محطات الطاقة المائية. الكلية المصرية الكورية — السنة الأولى والثانية مشتركة، ثم يتفرع الطالب لشعبة Hydropower في السنة 3 و4.",
 years: 4, salary: "9,000 - 22,000 جنيه",
 path: [
 { phase: "Year 1 — Semester 1", items: ["English Language I","Mathematics","Renewable Energy","CAD for Engineering","Electrical and Electronic Principles","Programming using MATLAB"] },
 { phase: "Year 1 — Semester 2", items: ["English Language II","Further Mathematics","Mechanical Principles","Workshop Practices","Analog and Digital Electronics","Human Rights","Health and Safety"] },
 { phase: "Year 2 — Semester 1", items: ["English Language III","Fluid Mechanics and Turbomachines","Renewable Energy Technology","Applied Hydraulics and Pneumatics","Applied DC and AC Machines","Graduation Project I"] },
 { phase: "Year 2 — Semester 2", items: ["English Language IV","Thermodynamics and Heat Transfer","Electrical Inspection Processes and Procedures","Installation, Maintenance and Repair of Small RE Systems","Instrumentation and Measurements","Graduation Project II"] },
 { phase: "Year 3 — Semester 1 (Hydropower Track)", items: ["English Language V","Hydropower Technology","Hydraulic Turbines","Hydro Power Plant Auxiliaries","Modelling and Simulation","Employability Skills"] },
 { phase: "Year 3 — Semester 2 (Hydropower Track)", items: ["English Language VI","Industrial Automation","Transmission and Distribution","Power Electronics and Drives","Monitoring and Control of HPP","Hydropower Plant Operation and Maintenance"] },
 { phase: "Year 4 — Semester 1 (Hydropower Track)", items: ["English Language VII","Electric Power Systems","MLN Unit","Hydropower Economics","Managing a Professional Project","Graduation Project I"] },
 { phase: "Year 4 — Semester 2 (Hydropower Track)", items: ["English Language VIII","Smart Grid Technology","Power System Protection","MLN Unit","Pump Storage Plant","Graduation Project II"] },
 ],
 courses: ["Hydropower","Power Electronics for Renewable Energy","Smart Grid Technology","MATLAB & Simulink for Engineers","Transmission & Distribution Systems","__LANG__ English for Renewable Energy [ متوسط]","__LANG__ Deutsch für Erneuerbare Energien [ أساسي]"],
 trainings: ["السويدي إليكتريك (El Sewedy Electric)","سيمنس للطاقة (Siemens Energy)","إنفنتي باور (Infinity Power)","تدريب NREA — هيئة الطاقة الجديدة والمتجددة","برنامج GIZ للطاقة المتجددة"],
 jobs: ["توربينات رياح","طاقة شمسية","تركيب طاقة شمسية"],
 },

 },
 },
 "تكنولوجيا التبريد والتكييف": {
 color: "#22d3ee", section: "sci_math",
 specs: {
 "تبريد وتكييف — جامعة الدلتا التكنولوجية": {
 desc: "تخصص في تصميم وتركيب وصيانة أنظمة التبريد والتكييف المركزي والصناعي. المنهج معتمد من جامعة الدلتا التكنولوجية.",
 years: 4, salary: "7,000 - 20,000 جنيه",
 path: [
 {
 phase: "Year 1 — Semester 1",
 items: [
 "Mathematics I",
 "Safety & Security Management of Industrial Plants",
 "Principles of Physics and Refrigerant Chemistry",
 "Technical Drawing I",
 "Thermodynamics I",
 "English Language",
 ],
 },
 {
 phase: "Year 1 — Semester 2",
 items: [
 "Basic Electrical and Electronic Circuits",
 "Workshop Technology",
 "Technical Drawing II",
 "Metallurgy and Strength of Materials",
 "Mathematics II",
 "Refrigeration I",
 ],
 },
 {
 phase: "Year 2 — Semester 1",
 items: [
 "Thermodynamics II",
 "National and International Codes of Refrigeration and Cooling",
 "Organization, Administration & Management Responsibility",
 "Computer Science",
 "PLC",
 "Contracts and Legislation",
 ],
 },
 {
 phase: "Year 2 — Semester 2",
 items: [
 "Refrigeration II",
 "HVAC",
 "Electrical Machines",
 "Group Project Work I",
 "Fluid Mechanics and Machines",
 "Writing Technical Reports",
 ],
 },
 {
 phase: "Year 3 — Semester 1",
 items: [
 "Ventilation & Duct Design",
 "Refrigeration Stores",
 "Central A/C Systems",
 "Maintenance of Refrigerators & Air Conditioners",
 "Applied Electronics",
 ],
 },
 {
 phase: "Year 3 — Semester 2",
 items: [
 "Control Systems in Refrigeration & A/C",
 "Refrigeration & A/C Drawing",
 "Air Handling Units",
 "Elective Course",
 "Electrical Drawing",
 "Human Rights",
 ],
 },
 {
 phase: "Year 4 — Semester 1",
 items: [
 "Refrigeration Workshop",
 "A/C Workshop",
 "Safety Management of Plants During Commissioning and Maintenance",
 "Estimation and Costing",
 "Business Information Systems",
 "Quality Control Techniques",
 ],
 },
 {
 phase: "Year 4 — Semester 2",
 items: [
 "Renewable Energy Technology",
 "Refrigeration & A/C of Vehicles",
 "Underground (Tunnel) Ventilation",
 "Internship",
 "Group Project Work II",
 ],
 },
 ],
 courses: [
 "HVAC: Heating Ventilation & Air Conditioning",
 "Advanced HVAC Techniques for Professionals",
 "Refrigeration & Air Conditioning Technology",
 "PLC Programming (Siemens TIA Portal)",
 "Central A/C System Design & Load Calculation",
 "Thermodynamics & Energy Systems",
 "__LANG__ Technical English for Engineering [ متوسط]",
 "__LANG__ Deutsch für Technische Berufe [ أساسي]",
 ],
 trainings: [
 "مجموعة العربي (EL-ARABY Group) — قويسنا وبنها",
 "مجموعة فريش (Fresh Electric) — العاشر من رمضان والمنطقة الحرة",
 "إل جي (LG Electronics) — العاشر من رمضان",
 "تدريب Carrier Egypt",
 "تدريب York — Johnson Controls",
 "تدريب Trane Middle East",
 ],
 jobs: ["HVAC","تكييف مركزي","تبريد شحن دولي"],
 },
 },
 },
 "تكنولوجيا الكهرباء والإلكترونيات": {
 color: "#eab308", section: "sci_math",
 specs: {
 "كهرباء قوى": {
 desc: "تخصص في توليد ونقل وتوزيع الطاقة الكهربائية.",
 years: 4, salary: "7,000 - 18,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["دوائر كهربائية","رياضيات هندسية"] },
 { phase:"السنة الثانية", items:["محولات كهربائية","شبكات كهربائية"] },
 { phase:"السنة الثالثة", items:["محطات توليد","أنظمة حماية وتحكم"] },
 { phase:"السنة الرابعة", items:["مشروع شبكة كهربائية","تدريب في شركة كهرباء"] },
 ],
 courses: ["Electrical Power Systems - Coursera","AutoCAD Electrical",
 "__LANG__ English for Electrical Engineers [ متوسط]",
 "__LANG__ Deutsch für Elektroberufe [ أساسي]"],
 trainings: [
 "السويدي إليكتريك (El Sewedy Electric) — العاشر من رمضان",
 "مجموعة العربي (EL-ARABY Group) — قويسنا وبنها",
 "مجموعة فريش (Fresh Electric) — العاشر من رمضان",
 "عز الدخيلة للصلب (Ezz Steel) — الإسكندرية والسادات",
 "إل جي (LG Electronics) — العاشر من رمضان",
 "تدريب Schneider Electric Egypt",
 ],
 jobs: ["كهرباء","كهرباء ولوحات توزيع","إلكترونيات وأجهزة"],
 },
 },
 },
 "تكنولوجيا الغاز والبترول": {
 color: "#f97316", section: "sci_math",
 specs: {
 "غاز وبترول": {
 desc: "تشغيل وصيانة منشآت الغاز الطبيعي والبترول.",
 years: 4, salary: "12,000 - 35,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["كيمياء البترول","ديناميكا الموائع"] },
 { phase:"السنة الثانية", items:["خطوط أنابيب Gas Pipelines","معدات الحقن والضخ"] },
 { phase:"السنة الثالثة", items:["محطات معالجة الغاز","أنظمة السلامة HAZOP"] },
 { phase:"السنة الرابعة", items:["مشروع في منشأة بترولية","تدريب في شركة غاز أو بترول"] },
 ],
 courses: ["Oil & Gas Operations - Coursera","Process Safety Management","SCADA for Oil & Gas",
 "__LANG__ English for Oil & Gas [ متوسط]",
 "__LANG__ Deutsch für Ingenieure (Fortgeschritten) [ متقدم]"],
 trainings: [
 "تدريب GASCO",
 "تدريب إيني مصر (Eni Egypt)",
 "برنامج BP Egypt",
 "السويدي إليكتريك (El Sewedy Electric) — منشآت الغاز",
 "سيمنس للطاقة (Siemens Energy) — محطات الضخ والشبكات",
 ],
 jobs: ["عمليات غاز","حفر آبار بترول","تكرير بترول","أنابيب غاز طبيعي"],
 },
 },
 },
 "تكنولوجيا السكك الحديدية": {
 color: "#8b5cf6", section: "sci_math",
 specs: {
 "سكك حديدية": {
 desc: "تشغيل وصيانة منظومات القطارات والمترو.",
 years: 4, salary: "8,000 - 20,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["ميكانيكا الحركة","كهرباء السكك"] },
 { phase:"السنة الثانية", items:["أنظمة إشارات السكك","محركات القطارات"] },
 { phase:"السنة الثالثة", items:["تحكم آلي في السكك","SCADA السكك"] },
 { phase:"السنة الرابعة", items:["مشروع نظام سكك متكامل","تدريب في هيئة السكك"] },
 ],
 courses: ["Railway Engineering - edX","ETCS Signaling Systems",
 "__LANG__ English for Railway Engineering [ متوسط]",
 "__LANG__ Deutsch für Bahn & Verkehr [ متوسط]"],
 trainings: ["تدريب هيئة السكك الحديد المصرية","تدريب مترو القاهرة","برنامج Alstom Egypt"],
 jobs: ["إشارات سكك","صيانة قطارات","إشارات وتحكم سكك"],
 },
 },
 },
 "تكنولوجيا النقل البحري والموانئ": {
 color: "#0ea5e9", section: "sci_math",
 specs: {
 "نقل بحري وموانئ": {
 desc: "تشغيل وإدارة الموانئ والسفن والمعدات البحرية.",
 years: 4, salary: "10,000 - 28,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["ملاحة بحرية أساسية","ميكانيكا السفن"] },
 { phase:"السنة الثانية", items:["محركات السفن والغلايات","معدات رفع الحاويات"] },
 { phase:"السنة الثالثة", items:["إدارة الموانئ","سلامة السفن SOLAS"] },
 { phase:"السنة الرابعة", items:["مشروع ميناء ذكي","تدريب في ميناء أو شركة شحن"] },
 ],
 courses: ["Port Management - IMO","Maritime Safety - Coursera",
 "__LANG__ Maritime English (Advanced) [ متقدم]",
 "__LANG__ Deutsch für Seeschifffahrt [ أساسي]"],
 trainings: ["أكاديمية العلوم البحرية بأبو قير","هيئة قناة السويس","تدريب CMA CGM Egypt"],
 jobs: ["ملاحة بحرية","أوناش وموانئ","مدير لوجستيات وحاويات"],
 },
 },
 },
 "تكنولوجيا الغزل والنسيج": {
 color: "#ec4899", section: "sci_math",
 specs: {
 "غزل ونسيج": {
 desc: "تصنيع وتشغيل وصيانة ماكينات الغزل والنسيج.",
 years: 4, salary: "6,000 - 14,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["علم الألياف والخيوط","أساسيات ماكينات النسيج"] },
 { phase:"السنة الثانية", items:["ماكينات الغزل Ring & Open End","صبغ وتشطيب الأقمشة"] },
 { phase:"السنة الثالثة", items:["أتمتة مصانع النسيج","ضبط جودة الخيوط والأقمشة"] },
 { phase:"السنة الرابعة", items:["مشروع خط إنتاج نسيج","تدريب في مصنع غزل أو نسيج"] },
 ],
 courses: ["Textile Technology - edX","Fabric Quality Control",
 "__LANG__ English for Manufacturing [ أساسي]",
 "__LANG__ Deutsch für Textilberufe [ أساسي]"],
 trainings: [
 "النساجون الشرقيون (Oriental Weavers) — ميكنة جبارة",
 "شركة مصر للغزل والنسيج — المحلة الكبرى",
 "تدريب كونتيكس للنسيج",
 ],
 jobs: ["غزل ونسيج","مطور أقمشة تقنية"],
 },
 },
 },
 "تكنولوجيا الصناعات الخشبية": {
 color: "#92400e", section: "sci_math",
 specs: {
 "صناعة وتصميم الأثاث": {
 desc: "تصميم وتصنيع الأثاث باستخدام تقنيات CAD/CAM وماكينات CNC.",
 years: 4, salary: "6,000 - 16,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["خواص الأخشاب والمواد","أساسيات الرسم الهندسي"] },
 { phase:"السنة الثانية", items:["تصميم الأثاث بـ AutoCAD","تشغيل ماكينات النجارة"] },
 { phase:"السنة الثالثة", items:["تصميم CAD/CAM ثلاثي الأبعاد","ماكينات CNC الراوتر"] },
 { phase:"السنة الرابعة", items:["مشروع تصميم وتصنيع قطعة أثاث","تدريب في مصنع أثاث"] },
 ],
 courses: ["AutoCAD 3D for Furniture","SketchUp for Interior Design","CNC Router Operation",
 "__LANG__ English for Woodworking & Furniture [ أساسي]",
 "__LANG__ Deutsch für Holzberufe [ أساسي]"],
 trainings: [
 "موبيكا (Mobica) — أكبر مصنع أثاث في مصر",
 "مصانع إيكيا المتعاقدة في مصر (IKEA Contractors)",
 "تدريب Biesse Group Egypt — ماكينات خشب إيطالية",
 "مصانع الأثاث بالعاشر من رمضان",
 ],
 jobs: ["مصمم أثاث CAD/CAM","مشغل CNC خشب","مراقب جودة صناعي","مدير خط إنتاج"],
 },
 },
 },
 "تكنولوجيا السياحة والسفر": {
 color: "#0891b2", section: "tourism",
 specs: {
 "سياحة وحجوزات": {
 desc: "إدارة الأنشطة السياحية والحجوزات الإلكترونية وخدمة العملاء.",
 years: 3, salary: "5,000 - 12,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["مقدمة في السياحة","جغرافيا السياحة","أساسيات الكمبيوتر وبرامج الحجز"] },
 { phase:"السنة الثانية", items:["حجوزات الطيران Amadeus GDS","التسويق السياحي الرقمي"] },
 { phase:"السنة الثالثة", items:["تدريب ميداني في شركة سياحة","مشروع برنامج سياحي متكامل"] },
 ],
 courses: ["Amadeus GDS Training","Tourism Management - Coursera","Digital Marketing for Tourism",
 "__LANG__ English for Tourism & Hospitality (Advanced) [ متقدم]",
 "__LANG__ Deutsch für Tourismus [ أساسي]"],
 trainings: [
 "ترافكو (Travco) — أكبر شركة سياحة وحجوزات في مصر",
 "مجموعة ماريوت الدولية (Marriott) — قسم السياحة",
 "إعمار للضيافة (Emaar Hospitality) — مراسي والعلمين",
 "برنامج الهيئة المصرية للتنشيط السياحي",
 "تدريب IATA Foundation",
 ],
 jobs: ["موظف سياحة وحجوزات","مسؤول تسويق سياحي رقمي"],
 },
 },
 },
 "تكنولوجيا الخدمات الفندقية": {
 color: "#7c3aed", section: "tourism",
 specs: {
 "إدارة فندقية": {
 desc: "إدارة العمليات اليومية للفنادق من استقبال وخدمة الغرف.",
 years: 3, salary: "5,000 - 13,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["مقدمة في إدارة الفنادق","أساسيات الاستقبال","خدمة العملاء"] },
 { phase:"السنة الثانية", items:["نظام PMS Opera للفنادق","إدارة خدمة الغرف"] },
 { phase:"السنة الثالثة", items:["تدريب عملي في فندق 4 أو 5 نجوم"] },
 ],
 courses: ["Hotel Front Office Operations - Coursera","Opera Hotel System PMS","Hospitality Management - edX",
 "__LANG__ English for Hotel Management (Advanced) [ متقدم]",
 "__LANG__ Deutsch für Hotellerie [ أساسي]"],
 trainings: [
 "مجموعة ماريوت الدولية (Marriott) — أكبر سلسلة فنادق في مصر",
 "إعمار للضيافة (Emaar Hospitality) — فنادق مراسي والعلمين",
 "تدريب Hilton Cairo",
 "المعهد القومي للسياحة والفنادق",
 ],
 jobs: ["موظف استقبال فندقي","مدير عمليات فندقية"],
 },
 },
 },
 "تكنولوجيا الأغذية والمشروبات": {
 color: "#d97706", section: "tourism",
 specs: {
 "أغذية ومشروبات فندقية": {
 desc: "إعداد وتقديم الأطعمة والمشروبات في الفنادق والمطاعم الراقية.",
 years: 3, salary: "6,000 - 18,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["أساسيات الطهي والمطبخ","سلامة الغذاء"] },
 { phase:"السنة الثانية", items:["فنون الطهي المتقدمة","إدارة المطعم F&B","HACCP في المطاعم"] },
 { phase:"السنة الثالثة", items:["تدريب في مطعم أو فندق 5 نجوم"] },
 ],
 courses: ["Professional Chef Training - Coursera","ServSafe Food Safety Certification",
 "__LANG__ English for Food & Beverage (Advanced) [ متقدم]",
 "__LANG__ Deutsch für Gastronomie [ أساسي]"],
 trainings: [
 "أمريكانا مصر (Americana) — قطاع الأغذية والمشروبات F&B",
 "مجموعة ماريوت الدولية (Marriott) — Culinary Program",
 "إعمار للضيافة (Emaar Hospitality) — مراسي والعلمين",
 "المعهد القومي للسياحة والفنادق",
 "تدريب Four Seasons Cairo",
 ],
 jobs: ["شيف تقني — F&B"],
 },
 },
 },
 "تكنولوجيا العلوم الصحية": {
 color: "#f59e0b", section: "sci_science",
 specs: {
 "رعاية صحية": {
 desc: "تطبيق المهارات الطبية العملية في رعاية المرضى.",
 years: 3, salary: "5,000 - 14,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["التشريح وعلم وظائف الأعضاء","مقدمة في التمريض"] },
 { phase:"السنة الثانية", items:["الإسعافات الأولية المتقدمة","أجهزة الرعاية الحرجة ICU"] },
 { phase:"السنة الثالثة", items:["تدريب كلينيكي في مستشفى","مشروع التخرج"] },
 ],
 courses: ["Basic Life Support BLS","Medical Devices Training",
 "__LANG__ Medical English (Intermediate) [ متوسط]",
 "__LANG__ Deutsch für medizinische Berufe [ أساسي]"],
 trainings: ["مجموعة مستشفيات كليوباترا — أكبر سلسلة مستشفيات خاصة","فيليبس هيلث كير (Philips Healthcare) — مكتب مصر","برنامج وزارة الصحة الإكلينيكي","تدريب في المستشفيات الجامعية"],
 jobs: ["رعاية صحية","أجهزة طبية","معايرة أدوات طبية"],
 },
 },
 },
 "تكنولوجيا تركيبات الأسنان": {
 color: "#a78bfa", section: "sci_science",
 specs: {
 "تركيبات أسنان": {
 desc: "تصنيع وتركيب التيجان والجسور والأطقم والزراعة الفموية.",
 years: 4, salary: "8,000 - 25,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["تشريح الفم والأسنان","مواد طب الأسنان"] },
 { phase:"السنة الثانية", items:["تصنيع التيجان والجسور","بصمة رقمية CAD/CAM"] },
 { phase:"السنة الثالثة", items:["الزراعة الفموية Implants","طباعة ثلاثية أبعاد للأسنان"] },
 { phase:"السنة الرابعة", items:["مشروع تخرج في مختبر أسنان"] },
 ],
 courses: ["Dental Technology - Coursera","CAD/CAM Dentistry","3D Printing for Dental Labs",
 "__LANG__ English for Dental Technology [ متوسط]",
 "__LANG__ Deutsch für Zahntechnik [ أساسي]"],
 trainings: ["مجموعة مستشفيات كليوباترا — قسم الأسنان","أوتوبوك مصر (Ottobock) — أجهزة طبية","مراكز أسنان متخصصة بالقاهرة","تدريب Straumann للزراعة"],
 jobs: ["تركيبات أسنان"],
 },
 },
 },
 "تكنولوجيا إنتاج الأدوية": {
 color: "#34d399", section: "sci_science",
 specs: {
 "تصنيع دوائي": {
 desc: "إنتاج ومراقبة جودة الأدوية واللقاحات والمستحضرات الصيدلانية.",
 years: 4, salary: "8,000 - 20,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["كيمياء عضوية وتحليلية","ميكروبيولوجيا"] },
 { phase:"السنة الثانية", items:["تقنيات التصنيع الدوائي GMP","أشكال الجرعات الصيدلانية"] },
 { phase:"السنة الثالثة", items:["ضبط جودة الأدوية QC","تحليل HPLC"] },
 { phase:"السنة الرابعة", items:["مشروع تصنيع دوائي","تدريب في شركة أدوية"] },
 ],
 courses: ["Good Manufacturing Practice GMP - Coursera","Pharmaceutical Manufacturing - edX",
 "__LANG__ English for Pharmaceutical Industry [ متوسط]",
 "__LANG__ Deutsch für die Pharmaindustrie [ متوسط]"],
 trainings: ["إيفا فارما (Eva Pharma) — طريق الهرم والسادات","إيبيكو (EIPICO) — العاشر من رمضان","فاركو للأدوية (Pharco) — الإسكندرية","جلوبال نابي (Global Napi) — مدينة 6 أكتوبر"],
 jobs: ["إنتاج دوائي"],
 },
 },
 },
 "تكنولوجيا الأطراف الصناعية": {
 color: "#fb923c", section: "sci_science",
 specs: {
 "أطراف اصطناعية وتعويضية": {
 desc: "تصميم وتصنيع وتركيب الأطراف الصناعية والدعامات التعويضية.",
 years: 4, salary: "8,000 - 22,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["تشريح الجهاز الحركي","مواد طبية حيوية"] },
 { phase:"السنة الثانية", items:["تصميم الأطراف الاصطناعية","ميكانيكا الحركة Biomechanics"] },
 { phase:"السنة الثالثة", items:["الطباعة ثلاثية الأبعاد للأطراف","دعامات العمود الفقري"] },
 { phase:"السنة الرابعة", items:["مشروع طرف اصطناعي","تدريب في مركز تأهيل"] },
 ],
 courses: ["Prosthetics & Orthotics - edX","3D Printing for Medical Devices",
 "__LANG__ Medical English for Prosthetics [ متوسط]",
 "__LANG__ Deutsch für Orthopädie & Prothetik [ أساسي]"],
 trainings: ["أوتوبوك مصر (Ottobock) — شركة ألمانية رائدة في الأطراف الصناعية","مجموعة مستشفيات كليوباترا","فيليبس هيلث كير (Philips Healthcare) — مصر","تدريب مستشفى الأطراف الاصطناعية — وزارة الصحة"],
 jobs: ["أطراف اصطناعية"],
 },
 },
 },
 "تكنولوجيا التصنيع الغذائي": {
 color: "#fbbf24", section: "sci_science",
 specs: {
 "صناعة غذائية": {
 desc: "تصنيع ومعالجة وضمان سلامة وجودة المنتجات الغذائية.",
 years: 4, salary: "7,000 - 16,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["كيمياء الغذاء","ميكروبيولوجيا الأغذية"] },
 { phase:"السنة الثانية", items:["عمليات تصنيع الغذاء","معدات التصنيع الغذائي"] },
 { phase:"السنة الثالثة", items:["سلامة الغذاء HACCP","ضبط الجودة ISO 22000"] },
 { phase:"السنة الرابعة", items:["مشروع خط إنتاج غذائي","تدريب في شركة أغذية"] },
 ],
 courses: ["Food Safety - Coursera","HACCP Certification","Food Processing Technology - edX",
 "__LANG__ English for Food Science [ أساسي]",
 "__LANG__ Deutsch für Lebensmitteltechnik [ أساسي]"],
 trainings: ["تدريب Juhayna","تدريب Edita Food Industries"],
 jobs: ["مراقب جودة أغذية","مشرف إنتاج غذائي"],
 },
 },
 },
 "إدارة السجلات الطبية": {
 color: "#94a3b8", section: "sci_science",
 specs: {
 "سجلات طبية وبيانات صحية": {
 desc: "تنظيم وإدارة البيانات الطبية للمرضى باستخدام أنظمة المعلومات الصحية.",
 years: 3, salary: "5,000 - 12,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["مقدمة في المعلوماتية الصحية","أساسيات قواعد البيانات"] },
 { phase:"السنة الثانية", items:["أنظمة HIS و EMR","الترميز الطبي ICD-10"] },
 { phase:"السنة الثالثة", items:["تدريب في مستشفى","مشروع قاعدة بيانات طبية"] },
 ],
 courses: ["Health Informatics - Coursera","ICD-10 Coding Certification",
 "__LANG__ Medical English for Health Records [ أساسي]",
 "__LANG__ Deutsch für Gesundheitsberufe [ أساسي]"],
 trainings: ["تدريب وزارة الصحة — نظام HIS","تدريب مستشفى جامعة القاهرة"],
 jobs: ["أخصائي سجلات طبية"],
 },
 },
 },

 

 "تكنولوجيا الصناعات والإنتاج": {
 color: "#64748b", section: "sci_math",
 specs: {
 "صناعة وإنتاج": {
 desc: "مراقبة جودة المنتجات وتخطيط العمليات التصنيعية وإدارة المصانع وخطوط التجميع الحديثة.",
 years: 4, salary: "8,000 - 22,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["مقدمة في هندسة الإنتاج","رياضيات تطبيقية","تشغيل ماكينات أساسية"] },
 { phase:"السنة الثانية", items:["تخطيط العمليات التصنيعية","ضبط الجودة الإحصائي","معايير ISO 9001"] },
 { phase:"السنة الثالثة", items:["إدارة الإنتاج الرشيق Lean","أنظمة ERP للمصانع","Six Sigma"] },
 { phase:"السنة الرابعة", items:["مشروع تحسين خط إنتاج","تدريب في مصنع كبير"] },
 ],
 courses: ["Lean Manufacturing","Six Sigma Green Belt","ISO 9001 Quality Management","Production Planning & Control",
 "__LANG__ English for Manufacturing & Production [ متوسط]",
 "__LANG__ Deutsch für Produktionstechnik [ أساسي]"],
 trainings: ["تدريب Egyptian Quality Organization","تدريب SGS Egypt","برنامج ITAC للجودة","تدريب وزارة الصناعة"],
 jobs: ["مراقب جودة صناعي","مدير خط إنتاج","صيانة خطوط إنتاج","مبرمج PLC"],
 },
 },
 },

 "تكنولوجيا الجرارات والمعدات الزراعية": {
 color: "#65a30d", section: "sci_math",
 specs: {
 "معدات زراعية وثقيلة": {
 desc: "صيانة وتشغيل المعدات الثقيلة (لودر/حفار/جرافة) والجرارات الزراعية وأنظمة الري الحديثة.",
 years: 4, salary: "8,000 - 22,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["ميكانيكا المعدات الثقيلة","محركات الديزل الصناعية","أساسيات هيدروليكا المعدات"] },
 { phase:"السنة الثانية", items:["صيانة الجرارات والمعدات الزراعية","أنظمة نقل الحركة","تشغيل اللودر والحفار"] },
 { phase:"السنة الثالثة", items:["أنظمة الري الحديث بالتنقيط والرش","ميكاترونيك المعدات الزراعية"] },
 { phase:"السنة الرابعة", items:["مشروع صيانة منظومة زراعية متكاملة","تدريب ميداني في مشروع كبير"] },
 ],
 courses: ["Heavy Equipment Maintenance","Agricultural Machinery & Tractors","Modern Irrigation Systems","Diesel Engine Overhaul",
 "__LANG__ English for Agricultural Machinery [ أساسي]",
 "__LANG__ Deutsch für Landmaschinen [ أساسي]"],
 trainings: ["مانتراك (Mantrac - Caterpillar) — الوحش في المعدات الثقيلة","تدريب John Deere Egypt","تدريب وزارة الزراعة","تدريب مشروع توشكى الزراعي"],
 jobs: ["معدات زراعية ثقيلة"],
 },
 },
 },

 "تكنولوجيا الأجهزة الطبية": {
 color: "#06b6d4", section: "sci_science",
 specs: {
 "هندسة طبية حيوية": {
 desc: "صيانة ومعايرة الأجهزة الطبية المتخصصة من أجهزة أشعة وغسيل كلوي وتنفس صناعي في المستشفيات.",
 years: 4, salary: "9,000 - 25,000 جنيه",
 path: [
 { phase:"السنة الأولى", items:["فيزياء طبية أساسية","إلكترونيات طبية","تشريح وظيفي"] },
 { phase:"السنة الثانية", items:["أجهزة التصوير الطبي (أشعة/CT/MRI)","أجهزة الرعاية الحرجة ICU","أجهزة الغسيل الكلوي"] },
 { phase:"السنة الثالثة", items:["معايرة وتحقق الأجهزة الطبية","معايير ISO 13485","برمجة أجهزة طبية ذكية"] },
 { phase:"السنة الرابعة", items:["مشروع صيانة منظومة طبية متكاملة","تدريب في مستشفى كبير أو شركة أجهزة طبية"] },
 ],
 courses: ["Biomedical Equipment Technology","Medical Device Maintenance","ISO 13485 Medical QMS","Radiology Equipment Maintenance",
 "__LANG__ Medical English for Biomedical Engineering [ متوسط]",
 "__LANG__ Deutsch für Medizintechnik [ أساسي]"],
 trainings: ["تدريب Philips Healthcare Egypt","تدريب GE Healthcare Egypt","تدريب Siemens Healthineers","مستشفيات جامعة القاهرة والقصر العيني"],
 jobs: ["أجهزة طبية","معايرة أدوات طبية"],
 },
 },
 },
};




let _avatarDataUrl = null;

function previewAvatar(input) {
 if (!input.files || !input.files[0]) return;
 const reader = new FileReader();
 reader.onload = (e) => {
 _avatarDataUrl = e.target.result;
 const ph = document.getElementById('avatar-placeholder');
 const img = document.getElementById('avatar-preview');
 if (ph) ph.style.display = 'none';
 if (img) { img.src = _avatarDataUrl; img.style.display = 'block'; }
 };
 reader.readAsDataURL(input.files[0]);
}

function previewAvatarProfile(input) {
 if (!input.files || !input.files[0]) return;
 const reader = new FileReader();
 reader.onload = (e) => {
 _avatarDataUrl = e.target.result;
 // حفظ الصورة في localStorage
 try {
 const saved = JSON.parse(localStorage.getItem('amaly_user') || '{}');
 saved.avatar = _avatarDataUrl;
 localStorage.setItem('amaly_user', JSON.stringify(saved));
 } catch(ex) {}
 _updateAllAvatars(_avatarDataUrl);
 };
 reader.readAsDataURL(input.files[0]);
}

function _updateAllAvatars(src) {
 const ids = [
 ['home-avatar-placeholder','home-avatar-img'],
 ['profile-avatar-placeholder','profile-avatar-img'],
 ['avatar-placeholder','avatar-preview'],
 ];
 ids.forEach(([phId, imgId]) => {
 const ph = document.getElementById(phId);
 const img = document.getElementById(imgId);
 if (!ph || !img) return;
 if (src) { ph.style.display='none'; img.src=src; img.style.display='block'; }
 else { ph.style.display='flex'; img.style.display='none'; }
 });
}


function _getHistory() {
 try { return JSON.parse(localStorage.getItem('amaly_quiz_history') || '[]'); }
 catch(e) { return []; }
}
function _saveToHistory(entry) {
 const hist = _getHistory();
 hist.unshift({ ...entry, date: new Date().toLocaleDateString('ar-EG') });
 // احتفظ بآخر 20 نتيجة
 try {
 localStorage.setItem('amaly_quiz_history', JSON.stringify(hist.slice(0, 20)));
 } catch(e) { console.warn('amaly: history save failed', e); }
}

function _renderHistory() {
 const hist = _getHistory();
 const el = document.getElementById('profile-quiz-history');
 if (!el) return;
 if (!hist.length) {
 el.innerHTML = `<div style="text-align:center;padding:32px;color:var(--muted);font-size:13px;">${t('noHistory')}<br><span style="font-size:12px;margin-top:6px;display:block;">${t('noHistorySub')}</span></div>`;
 return;
 }
 el.innerHTML = hist.map((h, i) => {
 const colorMap = { college: '#3b82f6', skills: '#10b981', ai_college: '#06b6d4', ai_skills: '#a855f7' };
 const iconMap = { college: '', skills: '', ai_college: '', ai_skills: '' };
 const labelMap = { college: t('historyCollegeLabel'), skills: t('historySkillsLabel'), ai_college: t('historyAICollegeLabel'), ai_skills: t('historyAISkillsLabel') };
 const c = colorMap[h.type] || '#3b82f6';
 const ic = iconMap[h.type] || '';
 const lb = labelMap[h.type] || h.type;
 return `<div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:14px;padding:14px 16px;margin-bottom:10px;display:flex;align-items:center;gap:12px;">
 <div style="width:42px;height:42px;border-radius:12px;background:${c}22;border:1px solid ${c}44;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;">${ic}</div>
 <div style="flex:1;min-width:0;">
 <div style="font-size:10px;color:${c};font-weight:700;letter-spacing:0.5px;margin-bottom:2px;">${lb}</div>
 <div style="font-size:14px;font-weight:900;color:white;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${h.result}</div>
 ${h.sub ? `<div style="font-size:11px;color:#64748b;margin-top:2px;">${h.sub}</div>` : ''}
 </div>
 <div style="font-size:10px;color:#334155;text-align:left;flex-shrink:0;">${h.date}<br><span style="font-size:10px;color:#1e293b;">#${hist.length - i}</span></div>
 </div>`;
 }).join('');
}



function splashStart() {
 const saved = localStorage.getItem('amaly_user');
 if (saved) {
 try {
 const user = JSON.parse(saved);
 document.getElementById('display-name').innerText = user.name;
 if (user.phone) {
 const ph = document.getElementById('home-phone-display');
 if (ph) ph.innerText = user.phone;
 }
 if (user.avatar) { _avatarDataUrl = user.avatar; _updateAllAvatars(user.avatar); }
 
 const savedCollege = localStorage.getItem('amaly_college_result');
 const savedSkills = localStorage.getItem('amaly_skills_result');
 if (savedCollege) window.lastCollegeResult = JSON.parse(savedCollege);
 if (savedSkills) {
 const sr = JSON.parse(savedSkills);
 lastSkillsResult = {
 winner: sr.winner,
 data: SR[sr.winner] || { title: sr.title, sub: sr.sub, color: sr.color, skills:[], tips:[] },
 scores: sr.scores,
 };
 }
 if (window.lastCollegeResult && lastSkillsResult)
 document.getElementById('profile-card').style.display = 'flex';
 go('splash', 'home');
 } catch(e) {
 go('splash', 'register');
 }
 } else {
 go('splash', 'register');
 }
}

async function logout() {
 if (!confirm(t('confirmLogout'))) return;
 if (window.FB) { try { await window.FB.firebaseLogout(); } catch(e) {} }
 localStorage.removeItem('amaly_user');
 localStorage.removeItem('amaly_college_result');
 localStorage.removeItem('amaly_skills_result');
 localStorage.removeItem('amaly_quiz_history');
 window.lastCollegeResult = null;
 lastSkillsResult = null;
 _avatarDataUrl = null;
 _updateAllAvatars(null);
 document.getElementById('profile-card').style.display = 'none';
 document.getElementById('uName').value = '';
 document.getElementById('uPhone').value = '';
 go('my-profile', 'register');
}


const _observer = new MutationObserver((mutations) => {
 mutations.forEach(m => {
 if (m.type === 'attributes' && m.attributeName === 'class') {
 const el = m.target;
 if (!el.classList.contains('hidden')) { el.scrollTop = 0; }
 }
 });
});
document.querySelectorAll('.screen').forEach(s => _observer.observe(s, { attributes: true }));

function go(from, to) {
 document.getElementById(from).classList.add('hidden');
 const toEl = document.getElementById(to);
 toEl.classList.remove('hidden');
 toEl.scrollTop = 0;
 window.scrollTo(0, 0);
 if (to === 'my-profile') _populateMyProfile();
}

function _populateMyProfile() {
 try {
 const user = JSON.parse(localStorage.getItem('amaly_user') || '{}');
 const pName = document.getElementById('profile-name-display');
 const pPhone = document.getElementById('profile-phone-display');
 const pJoin = document.getElementById('profile-join-date');
 if (pName) pName.innerText = user.name || '';
 if (pPhone) pPhone.innerText = user.phone ? ' ' + user.phone : '';
 if (pJoin) pJoin.innerText = user.joinDate ? ' انضممت ' + user.joinDate : '';
 const ph2 = document.getElementById('profile-avatar-placeholder');
 const img2 = document.getElementById('profile-avatar-img');
 if (ph2 && img2) {
 if (user.avatar) { ph2.style.display='none'; img2.src=user.avatar; img2.style.display='block'; }
 else { ph2.style.display='flex'; img2.style.display='none'; }
 }
 } catch(e) {}
 _renderHistory();
}


// مساعد: يعرض خطأ تحت الـ input ويلوّن حدوده
function _showFieldError(fieldId, msg) {
 const inp = document.getElementById(fieldId);
 if (!inp) return;
 inp.style.borderColor = '#ef4444';
 inp.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.2)';
 let errEl = document.getElementById(fieldId + '-err');
 if (!errEl) {
 errEl = document.createElement('div');
 errEl.id = fieldId + '-err';
 errEl.style.cssText = `font-size:12px;color:#f87171;margin-top:-10px;margin-bottom:12px;text-align:${ALIGN};font-family:Cairo,sans-serif;direction:${DIR};`;
 inp.insertAdjacentElement('afterend', errEl);
 }
 errEl.innerText = ' ' + msg;
 inp.oninput = () => {
 inp.style.borderColor = '';
 inp.style.boxShadow = '';
 if (errEl) errEl.innerText = '';
 };
}

async function manualLogin() {
 const name = document.getElementById('uName').value.trim();
 const phone = document.getElementById('uPhone').value.trim();

 // التحقق من الاسم الثلاثي
 if (!name) {
 _showFieldError('uName', AMALY_LANG==='ar' ? 'من فضلك اكتب اسمك الثلاثي' : 'Please enter your full name');
 return;
 }
 // لازم يكون فيه 3 كلمات على الأقل، وكل كلمة حرفين على الأقل، وحروف عربية أو إنجليزية فقط
 const nameParts = name.trim().split(/\s+/).filter(p => p.length >= 2);
 const nameCharsValid = /^[\u0600-\u06FFa-zA-Z\s]{6,80}$/.test(name);
 if (!nameCharsValid || nameParts.length < 3) {
 _showFieldError('uName', AMALY_LANG==='ar'
 ? 'لازم تكتب اسمك الثلاثي كامل (الاسم + اسم الأب + اسم الجد)'
 : 'Please enter your full three-part name (first, middle, last)');
 return;
 }

 // التحقق من الهاتف (إجباري)
 if (!phone) {
 _showFieldError('uPhone', AMALY_LANG==='ar'
 ? 'من فضلك اكتب رقم تليفونك'
 : 'Please enter your phone number');
 return;
 }
 const phoneValid = /^(01)[0-2,5]{1}[0-9]{8}$/.test(phone);
 if (!phoneValid) {
 _showFieldError('uPhone', AMALY_LANG==='ar'
 ? 'رقم الهاتف غلط — لازم يبدأ بـ 010 أو 011 أو 012 أو 015 ويكون 11 رقم'
 : 'Invalid phone — must be Egyptian number (11 digits)');
 return;
 }
 const userData = {
 name,
 phone: phone || '',
 avatar: _avatarDataUrl || null,
 joinDate: new Date().toLocaleDateString('ar-EG'),
 loginType: 'manual',
 };
 try { localStorage.setItem('amaly_user', JSON.stringify(userData)); } catch(e) { console.warn('amaly: user save failed', e); }
 document.getElementById('display-name').innerText = name;
 const ph = document.getElementById('home-phone-display');
 if (ph) ph.innerText = phone || '';
 if (_avatarDataUrl) _updateAllAvatars(_avatarDataUrl);
 
 if (window.FB && window.FB.auth && window.FB.auth.currentUser) {
 try { await window.FB.saveUser(window.FB.auth.currentUser.uid, userData); } catch(e) {}
 }
 go('register', 'home');
}

async function googleLogin() {
 const btn = document.querySelector('.google-btn');
 if (btn) {
 btn.innerHTML = '<div style="width:18px;height:18px;border:2px solid #cbd5e1;border-top-color:#3b82f6;border-radius:50%;animation:spin 0.7s linear infinite;display:inline-block;"></div> جاري التسجيل...';
 btn.disabled = true;
 }
 try {
 if (!window.FB) throw new Error('Firebase not loaded');
 const user = await window.FB.firebaseGoogleLogin();
 let dbUser = await window.FB.getUser(user.uid);
 if (dbUser && dbUser.name) {
 try { localStorage.setItem('amaly_user', JSON.stringify(dbUser)); } catch(e) { console.warn('amaly: user save failed', e); }
 document.getElementById('display-name').innerText = dbUser.name;
 const ph = document.getElementById('home-phone-display');
 if (ph) ph.innerText = dbUser.phone || '';
 if (dbUser.avatar) { _avatarDataUrl = dbUser.avatar; _updateAllAvatars(dbUser.avatar); }
 go('register', 'home');
 } else {
 const userData = {
 name: user.displayName || '',
 phone: user.phoneNumber || '',
 avatar: user.photoURL || null,
 email: user.email || '',
 joinDate: new Date().toLocaleDateString('ar-EG'),
 loginType: 'google',
 };
 await window.FB.saveUser(user.uid, userData);
 try { localStorage.setItem('amaly_user', JSON.stringify(userData)); } catch(e) { console.warn('amaly: user save failed', e); }
 document.getElementById('display-name').innerText = userData.name;
 if (userData.avatar) { _avatarDataUrl = userData.avatar; _updateAllAvatars(userData.avatar); }
 go('register', 'add-phone');
 }
 } catch (err) {
 console.error('Google login error:', err);
 alert('فشل تسجيل الدخول، حاول تاني');
 } finally {
 if (btn) {
 btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.35-8.16 2.35-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/><path fill="none" d="M0 0h48v48H0z"/></svg> تسجيل الدخول بـ Google';
 btn.disabled = false;
 }
 }
}

function skipGooglePhone() {
 go('add-phone', 'home');
}


const LABELS = ['أ', 'ب', 'ج', 'د'];

function renderQOptions(q, container, onSelect, savedAnswer) {
 container.innerHTML = '';
 if (q.type === 'choice') {
 q.options.forEach((opt, i) => {
 const isSelected = savedAnswer && JSON.stringify(savedAnswer) === JSON.stringify(opt.scores);
 const btn = document.createElement('button');
 btn.className = 'option-btn' + (isSelected ? ' selected' : '');
 btn.innerHTML = `<div class="opt-label"${isSelected ? ' style="background:var(--blue)"' : ''}>${LABELS[i]}</div><span>${opt.text}</span>`;
 btn.onclick = () => {
 container.querySelectorAll('.option-btn').forEach(b => {
 b.classList.remove('selected');
 b.querySelector('.opt-label').style.background = '';
 });
 btn.classList.add('selected');
 btn.querySelector('.opt-label').style.background = 'var(--blue)';
 onSelect(opt.scores);
 };
 container.appendChild(btn);
 });
 } else if (q.type === 'rating') {
 const rateWrap = document.createElement('div');
 rateWrap.className = 'rating-options';
 const savedVal = savedAnswer ? savedAnswer[q.ratingKey] : null;
 [1, 2, 3, 4, 5].forEach(v => {
 const btn = document.createElement('button');
 btn.className = 'rate-btn' + (savedVal === v * 2 ? ' selected' : '');
 btn.innerText = v;
 btn.onclick = () => {
 rateWrap.querySelectorAll('.rate-btn').forEach(b => b.classList.remove('selected'));
 btn.classList.add('selected');
 const sc = {};
 sc[q.ratingKey] = v * 2;
 onSelect(sc);
 };
 rateWrap.appendChild(btn);
 });
 container.appendChild(rateWrap);
 const labels = document.createElement('div');
 labels.className = 'rate-labels';
 labels.innerHTML = `<span>${t('rateWeak')}</span><span>${t('rateExcellent')}</span>`;
 container.appendChild(labels);
 }
}

function renderBars(scores, labels, colors, containerId) {
 const el = document.getElementById(containerId);
 el.innerHTML = '';
 const maxVal = Math.max(...Object.values(scores), 1);
 Object.entries(scores).forEach(([key, val]) => {
 const pct = Math.round((val / maxVal) * 100);
 const row = document.createElement('div');
 row.className = 'score-bar-row';
 row.innerHTML = `
 <div class="score-bar-label" style="font-family:'Cairo',sans-serif;direction:${DIR};">${labels[key] || key}</div>
 <div class="score-bar-track">
 <div class="score-bar-fill" style="width:0%;background:${colors[key] || '#3b82f6'}" data-target="${pct}"></div>
 </div>
 <div class="score-bar-val" style="font-family:'Cairo',sans-serif;">${pct}%</div>`;
 el.appendChild(row);
 });
 setTimeout(() => {
 el.querySelectorAll('.score-bar-fill').forEach(e => e.style.width = e.dataset.target + '%');
 }, 100);
}


let ci = 0, cAnswers = [], currentCQ = [], currentSections = {};


const COLLEGE_BRANCHES = {

 
 industry: {
 label: 'كلية تكنولوجيا الصناعة والطاقة',
 color: '#3b82f6',
 quizType: 'sci_math',
 branches: [
 { id: 'sci_math', icon: '', name: 'علمي رياضة', desc: 'ثانوي عام — قسم رياضيات' },
 { id: 'ind_elec', icon: '', name: 'صنايع كهرباء', desc: 'دبلوم صناعي — كهرباء وإلكترونيات' },
 { id: 'ind_mech', icon: '', name: 'صنايع ميكانيكا', desc: 'دبلوم صناعي — ميكانيكا وإنتاج' },
 ],
 },

 
 health: {
 label: 'كلية تكنولوجيا العلوم الصحية',
 color: '#10b981',
 quizType: 'sci_science',
 branches: [
 { id: 'sci_sci', icon: '', name: 'علمي علوم', desc: 'ثانوي عام — كيمياء / أحياء / فيزياء' },
 ],
 },

 
 tourism: {
 label: 'كلية تكنولوجيا الخدمات الفندقية والسياحية',
 color: '#a855f7',
 quizType: 'tourism',
 branches: [
 { id: 'sci_math', icon: '', name: 'علمي رياضة', desc: 'ثانوي عام — رياضة' },
 { id: 'commercial', icon: '', name: 'تجاري', desc: 'دبلوم تجاري' },
 { id: 'tourism_hs', icon: '', name: 'فندقي', desc: 'دبلوم فنادق وسياحة' },
 ],
 },
};

function openBranchSelect(college) {
 window._selectedCollege = college;
 const data = COLLEGE_BRANCHES[college];
 document.getElementById('branch-college-label').innerText = data.label;

 const list = document.getElementById('branch-options-list');
 list.innerHTML = '';

 data.branches.forEach(branch => {
 const card = document.createElement('div');
 card.className = 'menu-card';
 card.style.cssText = `margin-bottom:12px;border-color:${data.color}44;padding:18px 20px;`;
 card.innerHTML = `
 <div style="display:flex;align-items:center;gap:14px;flex:1;flex-direction:row-reverse;text-align:right;">
 <span style="font-size:26px;flex-shrink:0;">${branch.icon}</span>
 <div>
 <div style="font-size:16px;font-weight:700;color:white;font-family:'Cairo',sans-serif;">${branch.name}</div>
 <div style="font-size:12px;color:var(--muted);margin-top:3px;font-family:'Cairo',sans-serif;">${branch.desc}</div>
 </div>
 </div>
 <span style="font-size:20px;color:${data.color};flex-shrink:0;margin-right:auto;">←</span>`;
 card.onclick = () => selectSection(college, branch.id);
 list.appendChild(card);
 });

 go('section-select', 'branch-select');
}

function selectSection(college, branch) {
 window.selectedSection = college;
 window.selectedBranch = branch || 'other';
 const quizType = (COLLEGE_BRANCHES[college] || {}).quizType || college;

 if (quizType === 'sci_science') {
 currentCQ = CQ_B;
 currentSections = TECH_B;
 } else if (college === 'industry') {
 
 if (branch === 'ind_elec') {
 currentCQ = CQ_ELEC;
 } else if (branch === 'ind_mech') {
 currentCQ = CQ_MECH;
 } else {
 currentCQ = CQ_MATH; 
 }
 currentSections = TECH_A;
 } else if (college === 'tourism') {
 currentCQ = CQ_TOURISM;
 currentSections = TECH_TOURISM;
 } else {
 currentCQ = CQ_A;
 currentSections = TECH_A;
 }

 go('branch-select', 'college-quiz');
 startCollegeQuiz();
}

function startCollegeQuiz() {
 ci = 0;
 cAnswers = new Array(currentCQ.length).fill(null);
 renderCQ();
}

function renderCQ() {
 const q = currentCQ[ci], total = currentCQ.length;
 document.getElementById('cq-number').innerText = t('questionOf', ci + 1, total);
 document.getElementById('cq-text').innerText = q.q;
 document.getElementById('cq-prog-label').innerText = `${ci + 1} / ${total}`;
 document.getElementById('cq-prog-fill').style.width = `${((ci + 1) / total) * 100}%`;
 renderQOptions(q, document.getElementById('cq-options'), (sc) => { cAnswers[ci] = sc; updateCQNav(); }, cAnswers[ci]);
 updateCQNav();
}

function updateCQNav() {
 const hasAns = cAnswers[ci] !== null, isLast = ci === currentCQ.length - 1;
 document.getElementById('cq-prev').style.display = ci > 0 ? 'block' : 'none';
 const nb = document.getElementById('cq-next');
 nb.innerText = isLast ? t('finishBtn') : t('nextBtn');
 nb.disabled = !hasAns;
 nb.style.opacity = hasAns ? '1' : '0.4';
}

function nextCQ() {
 if (!cAnswers[ci]) return;
 if (ci < currentCQ.length - 1) { ci++; renderCQ(); }
 else { showCollegeResult(); }
}

function prevCQ() { if (ci > 0) { ci--; renderCQ(); } }


const AI_LOADING_MSGS = () => [
 t('aiReading'),
 t('aiAnalyzing'),
 t('aiComparing'),
 t('aiPreparing'),
];

const AI_STREAM_PHRASES_COLLEGE = [
 "أنا شايف اهتمام قوي بـ...",
 "الطالب ده بيميل للمجالات...",
 "بحلل نمط الإجابات...",
 "بشوف التوافق مع كل تخصص...",
 "النتيجة بتتشكل..."
];

const AI_STREAM_PHRASES_SKILLS = [
 "بحلل أسلوب التفكير...",
 "بشوف المهارات الأقوى...",
 "بقيّم الاستعداد لسوق العمل...",
 "بجهز خريطة التطور...",
 "اللمسات الأخيرة..."
];

function showAILoading(fromScreen, streamPhrases, onDone) {
 document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
 document.getElementById('ai-loading').classList.remove('hidden');

 let msgIdx = 0;
 let phraseIdx = 0;
 const msgEl = document.getElementById('ai-loading-msg');
 const streamEl = document.getElementById('ai-stream-text');

 const msgInterval = setInterval(() => {
 msgEl.style.opacity = '0';
 setTimeout(() => {
 msgIdx = (msgIdx + 1) % AI_LOADING_MSGS().length;
 msgEl.innerText = AI_LOADING_MSGS()[msgIdx];
 msgEl.style.opacity = '1';
 }, 300);
 }, 2200);

 const streamInterval = setInterval(() => {
 phraseIdx = (phraseIdx + 1) % streamPhrases.length;
 let i = 0;
 streamEl.innerText = '';
 const phrase = streamPhrases[phraseIdx];
 const typeInterval = setInterval(() => {
 streamEl.innerText += phrase[i];
 i++;
 if (i >= phrase.length) clearInterval(typeInterval);
 }, 40);
 }, 1800);

 onDone().then(() => {
 clearInterval(msgInterval);
 clearInterval(streamInterval);
 });
}

function showCollegeResult() {
 const scores = {};
 Object.keys(currentSections).forEach(k => scores[k] = 0);
 cAnswers.forEach(a => { if (a) for (const [k, v] of Object.entries(a)) if (scores[k] !== undefined) scores[k] += v; });
 const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
 const winner = sorted[0][0];

 // Build Q&A summary for AI
 const qaSummary = currentCQ.map((q, i) => {
 if (!cAnswers[i]) return null;
 if (q.type === 'choice') {
 const chosen = q.options.find(o => JSON.stringify(o.scores) === JSON.stringify(cAnswers[i]));
 return `س: ${q.q}\nج: ${chosen ? chosen.text : 'غير محدد'}`;
 } else {
 const val = cAnswers[i][q.ratingKey];
 return `س: ${q.q}\nج: ${val/2} من 5`;
 }
 }).filter(Boolean).join('\n\n');

 const topSections = sorted.slice(0, 3).map(([k]) => currentSections[k].name).join('، ');

 showAILoading('college-quiz', AI_STREAM_PHRASES_COLLEGE, async () => {
 const prompt = `أنت مستشار تعليمي مصري متخصص في التعليم التكنولوجي. حلّل إجابات طالب في اختبار اختيار القسم التكنولوجي:

${qaSummary}

أعلى الأقسام توافقاً بالنظام: ${topSections}

اكتب تحليلاً شخصياً بالعربي العامية المصرية يتضمن:
1. القسم الأنسب ليه (من القائمة: ${Object.values(currentSections).map(s=>s.name).join('، ')})
2. سبب اختيارك ليه شخصياً بناءً على إجاباته
3. 3 نقاط قوة واضحة منه في إجاباته
4. نصيحة واحدة مهمة وعملية

رد بـ JSON فقط بالشكل ده بدون أي نص خارجه:
{
 "قسم": "اسم القسم",
 "تحليل": "فقرة تحليل شخصية 3-4 جمل",
 "نقاط_قوة": ["نقطة 1", "نقطة 2", "نقطة 3"],
 "نصيحة": "النصيحة"
}`;

 try {
 const res = await fetch('https://api.anthropic.com/v1/messages', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({
 model: 'claude-sonnet-4-20250514',
 max_tokens: 1000,
 messages: [{ role: 'user', content: prompt }]
 })
 });
 const data = await res.json();
 const raw = data.content.map(c => c.text || '').join('');
 let parsed;
 try {
 parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
 } catch(e) {
 throw new Error('parse error');
 }

 // Find best match section key
 const aiWinner = Object.entries(currentSections).find(([k,v]) => v.name === parsed['قسم'])?.[0] || winner;
 window.lastCollegeResult = { key: aiWinner, name: currentSections[aiWinner].name };
 _saveToHistory({ type: 'ai_college', result: currentSections[aiWinner].name });
 checkProfileUnlock();

 document.getElementById('ai-cr-college').innerText = currentSections[aiWinner].name;
 document.getElementById('ai-cr-analysis').innerText = parsed['تحليل'] || '';
 document.getElementById('ai-cr-advice').innerText = parsed['نصيحة'] || '';

 const strengths = parsed['نقاط_قوة'] || [];
 document.getElementById('ai-cr-strengths').innerHTML = strengths.map(s =>
 `<div style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.2);border-radius:8px;padding:10px 14px;font-size:13px;color:#6ee7b7;margin-bottom:8px;display:flex;align-items:center;gap:10px;direction:${DIR};text-align:${ALIGN};font-family:'Cairo',sans-serif;line-height:1.7;"><span style="flex-shrink:0;"></span><span>${s}</span></div>`
 ).join('');

 // Score bars
 const barsEl = document.getElementById('ai-cr-bars');
 barsEl.innerHTML = '';
 const maxScore = sorted[0][1];
 sorted.forEach(([key, val]) => {
 const pct = maxScore > 0 ? Math.round((val / maxScore) * 100) : 0;
 const row = document.createElement('div');
 row.className = 'score-bar-row';
 row.innerHTML = `
 <div class="score-bar-label" style="font-family:'Cairo',sans-serif;direction:${DIR};">${currentSections[key].name.replace('تكنولوجيا ', '')}</div>
 <div class="score-bar-track"><div class="score-bar-fill" style="width:0%;background:#3b82f6" data-target="${pct}"></div></div>
 <div class="score-bar-val" style="font-family:'Cairo',sans-serif;">${pct}%</div>`;
 barsEl.appendChild(row);
 });

 document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
 document.getElementById('ai-college-result').classList.remove('hidden');
 setTimeout(() => { document.querySelectorAll('#ai-cr-bars .score-bar-fill').forEach(e => e.style.width = e.dataset.target + '%'); }, 200);

 } catch(err) {
 // Fallback to classic result
 window.lastCollegeResult = { key: winner, name: currentSections[winner].name };
 _saveToHistory({ type: 'college', result: currentSections[winner].name });
 checkProfileUnlock();
 document.getElementById('cr-college').innerText = currentSections[winner].name;
 const barsEl = document.getElementById('cr-bars');
 barsEl.innerHTML = '';
 const maxScore = sorted[0][1];
 sorted.forEach(([key, val]) => {
 const pct = maxScore > 0 ? Math.round((val / maxScore) * 100) : 0;
 const row = document.createElement('div');
 row.className = 'score-bar-row';
 row.innerHTML = `
 <div class="score-bar-label" style="font-family:'Cairo',sans-serif;direction:${DIR};">${currentSections[key].name.replace('تكنولوجيا ', '')}</div>
 <div class="score-bar-track"><div class="score-bar-fill" style="width:0%;background:#3b82f6" data-target="${pct}"></div></div>
 <div class="score-bar-val" style="font-family:'Cairo',sans-serif;">${pct}%</div>`;
 barsEl.appendChild(row);
 });
 document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
 document.getElementById('college-result').classList.remove('hidden');
 setTimeout(() => { document.querySelectorAll('#cr-bars .score-bar-fill').forEach(e => e.style.width = e.dataset.target + '%'); }, 100);
 }
 });
}


let si = 0, sAnswers = [], lastSkillsResult = null;

function startSkillsQuiz() {
 si = 0;
 sAnswers = new Array(SQ.length).fill(null);
 document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
 document.getElementById('skills-quiz').classList.remove('hidden');
 renderSQ();
}

function renderSQ() {
 const q = SQ[si], total = SQ.length;
 document.getElementById('sq-number').innerText = t('questionOf', si + 1, total);
 document.getElementById('sq-text').innerText = q.q;
 document.getElementById('sq-prog-label').innerText = `${si + 1} / ${total}`;
 document.getElementById('sq-prog-fill').style.width = `${((si + 1) / total) * 100}%`;
 renderQOptions(q, document.getElementById('sq-options'), (sc) => { sAnswers[si] = sc; updateSQNav(); }, sAnswers[si]);
 updateSQNav();
}

function updateSQNav() {
 const hasAns = sAnswers[si] !== null, isLast = si === SQ.length - 1;
 document.getElementById('sq-prev').style.display = si > 0 ? 'block' : 'none';
 const nb = document.getElementById('sq-next');
 nb.innerText = isLast ? t('finishBtn') : t('nextBtn');
 nb.disabled = !hasAns;
 nb.style.opacity = hasAns ? '1' : '0.4';
}

function nextSQ() {
 if (!sAnswers[si]) return;
 if (si < SQ.length - 1) { si++; renderSQ(); }
 else { saveAndShowSR(); }
}

function prevSQ() { if (si > 0) { si--; renderSQ(); } }

function saveAndShowSR() {
 const ss = { tech_skill:0, thinking:0, social:0, professionalism:0, growth:0, financial:0, english:0, german:0 };
 sAnswers.forEach(a => {
 if (a) for (const [k, v] of Object.entries(a)) if (ss[k] !== undefined) ss[k] += v;
 });
 const sorted = Object.entries(ss).sort((a, b) => b[1] - a[1]);
 const winner = sorted[0][0];

 const qaSummary = SQ.map((q, i) => {
 if (!sAnswers[i]) return null;
 if (q.type === 'choice') {
 const chosen = q.options.find(o => JSON.stringify(o.scores) === JSON.stringify(sAnswers[i]));
 return `س: ${q.q}\nج: ${chosen ? chosen.text : 'غير محدد'}`;
 } else {
 const val = sAnswers[i][q.ratingKey];
 return `س: ${q.q}\nج: ${val / 2} من 5`;
 }
 }).filter(Boolean).join('\n\n');

 showAILoading('skills-quiz', AI_STREAM_PHRASES_SKILLS, async () => {
 const prompt = `أنت مستشار مهني متخصص في تطوير مسارات الشباب المصري وتقييم جاهزيتهم لسوق العمل.

حلّل إجابات شاب/شابة في اختبار قدرات سوق العمل — 6 محاور:
• المهارة التقنية والرقمية (tech_skill)
• التفكير والقرار (thinking)
• التواصل والقيادة (social)
• الاحترافية وبيئة العمل (professionalism)
• النمو الذاتي والمبادرة (growth)
• الذكاء المالي (financial)

إجاباته:
${qaSummary}

المحاور الأعلى بالنظام: ${sorted.slice(0,3).map(([k]) => SL[k]).join('، ')}

اكتب تحليلاً شخصياً وواقعياً بالعربية (عامية مصرية مهنية) يشمل:
1. المحور الأقوى ليه
2. العنوان المهني الأنسب ليه بالعربي
3. المسمى بالإنجليزي
4. تحليل شخصي عميق بناءً على إجاباته — 4 جمل على الأقل
5. 4 مهارات محددة يطورها دلوقتي
6. 3 خطوات عملية وواقعية يبدأ بيها الأسبوع الجاي

رد بـ JSON فقط بدون أي نص خارجه:
{
 "محور": "tech_skill أو thinking أو social أو professionalism أو growth أو financial",
 "عنوان": "العنوان الوظيفي بالعربي",
 "sub": "Job Title in English",
 "تحليل": "تحليل شخصي 4-5 جمل",
 "مهارات": ["مهارة 1", "مهارة 2", "مهارة 3", "مهارة 4"],
 "خطوات": ["خطوة 1", "خطوة 2", "خطوة 3"]
}`;

 try {
 const res = await fetch('https://api.anthropic.com/v1/messages', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({
 model: 'claude-sonnet-4-20250514',
 max_tokens: 1000,
 messages: [{ role: 'user', content: prompt }]
 })
 });
 const data = await res.json();
 const raw = data.content.map(c => c.text || '').join('');
 let parsed;
 try { parsed = JSON.parse(raw.replace(/```json|```/g, '').trim()); }
 catch (e) { throw new Error('parse error'); }

 const aiWinner = parsed['محور'] || winner;
 const baseData = SR[aiWinner] || SR[winner];
 lastSkillsResult = { winner: aiWinner, data: baseData, scores: ss };
 _saveToHistory({ type: 'ai_skills', result: parsed['عنوان'] || baseData.title, sub: parsed['sub'] || baseData.sub });
 checkProfileUnlock();

 document.getElementById('ai-sr-title').innerText = parsed['عنوان'] || baseData.title;
 document.getElementById('ai-sr-sub').innerText = parsed['sub'] || baseData.sub;
 document.getElementById('ai-sr-analysis').innerText = parsed['تحليل'] || baseData.desc;

 const skills = parsed['مهارات'] || baseData.skills;
 document.getElementById('ai-sr-skills').innerHTML = skills.map(s =>
 `<div class="grid-item"><div class="item-dot" style="background:${baseData.color}"></div>${s}</div>`
 ).join('');

 const barsEl = document.getElementById('ai-sr-bars');
 barsEl.innerHTML = '';
 sorted.forEach(([key, val]) => {
 const maxVal = sorted[0][1] || 1;
 const pct = Math.round((val / maxVal) * 100);
 const color = SBC[key];
 const levelText = pct >= 80 ? 'قوي جداً' : pct >= 60 ? 'جيد' : pct >= 40 ? 'يحتاج تطوير' : 'ابدأ منه';
 const levelColor = pct >= 80 ? '#10b981' : pct >= 60 ? '#3b82f6' : pct >= 40 ? '#f59e0b' : '#ef4444';
 const row = document.createElement('div');
 row.style.cssText = `display:flex;align-items:center;gap:10px;margin-bottom:10px;direction:${DIR};`;
 row.innerHTML = `
 <div style="width:120px;font-size:12px;color:#94a3b8;text-align:${ALIGN};flex-shrink:0;font-family:'Cairo',sans-serif;">${SL[key]}</div>
 <div style="flex:1;height:8px;background:rgba(255,255,255,0.06);border-radius:10px;overflow:hidden;">
 <div style="height:100%;width:0%;background:${color};border-radius:10px;transition:width 1.3s ease;" data-target="${pct}"></div>
 </div>
 <div style="font-size:11px;color:${levelColor};font-weight:700;width:80px;text-align:${ALIGN_OPP};font-family:'Cairo',sans-serif;">${levelText}</div>`;
 barsEl.appendChild(row);
 });

 const steps = parsed['خطوات'] || baseData.tips;
 document.getElementById('ai-sr-tips').innerHTML = steps.map((t, i) =>
 `<div class="tip-item" style="font-family:'Cairo',sans-serif;direction:${DIR};text-align:${ALIGN};line-height:2;border-right:${DIR==='rtl'?'3px solid var(--cyan)':'none'};border-left:${DIR==='ltr'?'3px solid var(--cyan)':'none'};">${i + 1}. ${t}</div>`
 ).join('');

 document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
 document.getElementById('ai-skills-result').classList.remove('hidden');
 setTimeout(() => {
 document.querySelectorAll('#ai-sr-bars [data-target]').forEach(e => e.style.width = e.dataset.target + '%');
 }, 200);

 } catch (err) {
 lastSkillsResult = { winner, data: SR[winner], scores: ss };
 _saveToHistory({ type: 'skills', result: SR[winner].title, sub: SR[winner].sub });
 checkProfileUnlock();
 const r = SR[winner];
 document.getElementById('sr-title').innerText = r.title;
 document.getElementById('sr-sub').innerText = r.sub;
 document.getElementById('sr-desc').innerText = r.desc;
 document.getElementById('sr-skills').innerHTML = r.skills.map(s =>
 `<div class="grid-item"><div class="item-dot" style="background:${r.color}"></div>${s}</div>`
 ).join('');
 renderBars(ss, SL, SBC, 'sr-bars');
 document.getElementById('sr-tips').innerHTML = r.tips.map(t => `<div class="tip-item">${t}</div>`).join('');
 document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
 document.getElementById('skills-result').classList.remove('hidden');
 }
 });
}

function checkProfileUnlock() {
 if (window.lastCollegeResult && lastSkillsResult)
 document.getElementById('profile-card').style.display = 'flex';
}

function openProfile() {
 if (!window.lastCollegeResult || !lastSkillsResult) { alert(t('completeTests')); return; }
 const cr = window.lastCollegeResult, sr = lastSkillsResult.data;
 const userName = document.getElementById('display-name').innerText || 'الطالب';
 document.getElementById('profile-content').innerHTML = `
 <div style="background:linear-gradient(135deg,rgba(59,130,246,0.15),rgba(168,85,247,0.15));border:1px solid rgba(168,85,247,0.3);border-radius:20px;padding:24px;text-align:center;margin-bottom:16px;">
 <div style="width:40px;height:3px;background:var(--blue);border-radius:2px;margin:0 auto 16px;"></div>
 <div style="font-size:13px;color:var(--muted);margin-bottom:4px;">${t('profileFor')}</div>
 <div style="font-size:22px;font-weight:900;color:white;margin-bottom:4px;">${userName}</div>
 <div style="font-size:12px;color:#c4b5fd;">${t('didBothTests')}</div>
 </div>
 <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(59,130,246,0.2);border-radius:16px;padding:20px;margin-bottom:12px;">
 <div style="font-size:11px;color:var(--cyan);font-weight:700;letter-spacing:1px;margin-bottom:10px;">${t('academicPath')}</div>
 <div style="font-size:16px;font-weight:900;color:#3b82f6;">${cr.name}</div>
 </div>
 <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(168,85,247,0.2);border-radius:16px;padding:20px;margin-bottom:12px;">
 <div style="font-size:11px;color:var(--cyan);font-weight:700;letter-spacing:1px;margin-bottom:10px;">${t('careerPath')}</div>
 <div style="font-size:16px;font-weight:900;color:${sr.color};margin-bottom:4px;">${sr.title}</div>
 <div style="font-size:12px;color:#94a3b8;margin-bottom:12px;">${sr.sub}</div>
 <div style="display:flex;flex-wrap:wrap;gap:6px;">
 ${sr.skills.slice(0,4).map(s => `<span style="background:rgba(168,85,247,0.1);border:1px solid rgba(168,85,247,0.2);border-radius:20px;padding:4px 10px;font-size:11px;color:#c4b5fd;">${s}</span>`).join('')}
 </div>
 </div>
 <div style="background:linear-gradient(135deg,rgba(16,185,129,0.08),rgba(6,182,212,0.08));border:1px solid rgba(16,185,129,0.2);border-radius:16px;padding:20px;margin-bottom:20px;">
 <div style="font-size:11px;color:#10b981;font-weight:700;letter-spacing:1px;margin-bottom:10px;">${t('fullPicture')}</div>
 <p style="font-size:13px;color:#cbd5e1;line-height:1.8;">أنت في مسار <strong style="color:#3b82f6;">${cr.name}</strong> وقدراتك في سوق العمل بتتجه نحو <strong style="color:${sr.color};">${sr.title}</strong>. الجمع ده بيخليك مرشح قوي في مجال التكنولوجيا التطبيقية.</p>
 </div>
 <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
 <button class="retry-btn" onclick="shareResult('profile')">${t('shareProfile')}</button>
 <button class="home-link-btn" onclick="go('profile','home')">${t('goHome')}</button>
 </div>`;
 document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
 document.getElementById('profile').classList.remove('hidden');
}




const JOB_CATEGORIES = [

 //  المجالات الأعلى طلباً في مصر 2026

 {
 label: " الذكاء الاصطناعي والبيانات", color: "#6366f1",
 hot: true,
 jobs: [
 { title: "مهندس ذكاء اصطناعي — AI Engineer", key: "AI Engineer" },
 { title: "محلل بيانات — Data Analyst", key: "Data Scientist" },
 { title: "مهندس تعلم آلة — ML Engineer", key: "ML Engineer" },
 { title: "مهندس بيانات — Data Engineer", key: "Data Engineer" },
 { title: "مطور نماذج لغوية — LLM Developer", key: "LLM Developer" },
 { title: "محلل ذكاء اصطناعي في الصناعة", key: "AI صناعي" },
 ],
 },

 {
 label: "الحوسبة السحابيةو DevOps", color: "#06b6d4",
 hot: true,
 jobs: [
 { title: "مهندس سحابة — Cloud Engineer", key: "Cloud Engineer" },
 { title: "مهندس DevOps", key: "DevOps Engineer" },
 { title: "متخصص AWS / Azure / GCP", key: "Cloud Architect" },
 { title: "مهندس Kubernetes & Docker", key: "Kubernetes Engineer" },
 { title: "مدير بنية تحتية سحابية", key: "Cloud Infrastructure" },
 ],
 },

 {
 label: " الأمن السيبراني", color: "#ef4444",
 hot: true,
 jobs: [
 { title: "محلل أمن سيبراني — SOC Analyst", key: "متخصص أمن سيبراني" },
 { title: "مختبر اختراق — Penetration Tester", key: "Security Analyst" },
 { title: "مهندس شبكات آمنة", key: "مدير شبكات IT" },
 { title: "خبير استجابة للحوادث", key: "Incident Response" },
 { title: "مدير أمن معلومات — CISO", key: "CISO" },
 ],
 },

 {
 label: " تطوير البرمجيات", color: "#3b82f6",
 hot: true,
 jobs: [
 { title: "مطور Full-Stack", key: "Web Developer" },
 { title: "مطور تطبيقات موبايل", key: "Mobile Developer" },
 { title: "مطور Backend — Node/Python/Java", key: "Backend Developer" },
 { title: "مطور Frontend — React/Vue", key: "Frontend Developer" },
 { title: "مهندس برمجيات مدمجة — Embedded", key: "Embedded Developer" },
 { title: "مطور ألعاب — Game Developer", key: "Game Developer" },
 ],
 },

 //  المجالات التقنية الأساسية

 {
 label: " الكهرباء والإلكترونيات", color: "#eab308",
 jobs: [
 { title: "مهندس كهرباء صناعية", key: "كهرباء" },
 { title: "فني لوحات توزيع كهربائية", key: "كهرباء ولوحات توزيع" },
 { title: "مهندس إلكترونيات وأجهزة", key: "إلكترونيات وأجهزة" },
 { title: "مبرمج أنظمة تحكم PLC", key: "مبرمج PLC" },
 { title: "مهندس أتمتة صناعية — SCADA", key: "SCADA Engineer" },
 { title: "مهندس أنظمة مدمجة — Embedded Systems", key: "Embedded Systems" },
 ],
 },

 {
 label: " الصناعة والأنظمة الذكية", color: "#64748b",
 jobs: [
 { title: "مبرمج روبوتات صناعية", key: "روبوتات" },
 { title: "مهندس ميكاترونيك", key: "صيانة" },
 { title: "مشغل ومبرمج CNC", key: "مبرمج CNC" },
 { title: "مهندس هيدروليك ونيوماتيك", key: "هيدروليك ونيوماتيك" },
 { title: "مراقب جودة صناعي — QC", key: "مراقب جودة صناعي" },
 { title: "مدير خط إنتاج", key: "مدير خط إنتاج" },
 { title: "مهندس صيانة خطوط إنتاج", key: "صيانة خطوط إنتاج" },
 ],
 },

 {
 label: " الطاقة المتجددة والخضراء", color: "#10b981",
 jobs: [
 { title: "مهندس طاقة شمسية — Solar PV", key: "طاقة شمسية" },
 { title: "فني تركيب وصيانة الألواح الشمسية", key: "تركيب طاقة شمسية" },
 { title: "مهندس توربينات رياح", key: "توربينات رياح" },
 { title: "مهندس شبكات كهربائية ذكية — Smart Grid", key: "Smart Grid" },
 { title: "مستشار ترشيد الطاقة", key: "Energy Consultant" },
 { title: "مهندس بطاريات وتخزين الطاقة", key: "Energy Storage" },
 ],
 },

 {
 label: " التبريد والتكييف", color: "#22d3ee",
 jobs: [
 { title: "مهندس HVAC مركزي", key: "HVAC" },
 { title: "فني تكييف وتبريد صناعي", key: "تكييف مركزي" },
 { title: "مهندس غرف تبريد وثلاجات صناعية", key: "تبريد شحن دولي" },
 { title: "مهندس أنظمة تبريد ذكية — IoT HVAC", key: "IoT HVAC" },
 ],
 },

 {
 label: " السيارات والأوتوترونيك", color: "#8b5cf6",
 jobs: [
 { title: "فني صيانة سيارات كهربائية — EV", key: "سيارات كهربائية" },
 { title: "مهندس أوتوترونيك", key: "صيانة سيارات بنزين" },
 { title: "مبرمج وحدة تحكم — ECU Programmer", key: "برمجة ECU" },
 { title: "فني تشخيص أعطال إلكتروني — OBD", key: "تشخيص أعطال إلكتروني" },
 { title: "مهندس أنظمة قيادة ذاتية", key: "Autonomous Systems" },
 ],
 },

 {
 label: " الغاز والبترول", color: "#f97316",
 jobs: [
 { title: "مهندس عمليات غاز وبترول", key: "عمليات غاز" },
 { title: "فني حفر آبار بترول", key: "حفر آبار بترول" },
 { title: "مهندس تكرير بترول", key: "تكرير بترول" },
 { title: "مهندس خطوط نقل غاز طبيعي", key: "أنابيب غاز طبيعي" },
 { title: "متخصص سلامة صناعية — HSE", key: "HSE Officer" },
 ],
 },

 {
 label: " السكك الحديدية والنقل", color: "#a78bfa",
 jobs: [
 { title: "مهندس إشارات سكك حديدية", key: "إشارات سكك" },
 { title: "فني صيانة قطارات كهربائية", key: "صيانة قطارات" },
 { title: "مهندس أنظمة تحكم سكك — ETCS", key: "إشارات وتحكم سكك" },
 { title: "مهندس ميترو وقطارات سريعة", key: "ميترو" },
 ],
 },

 {
 label: " النقل البحري والموانئ", color: "#0ea5e9",
 jobs: [
 { title: "مهندس ملاحة بحرية", key: "ملاحة بحرية" },
 { title: "مشغل أوناش رصيف وحاويات", key: "أوناش وموانئ" },
 { title: "مدير لوجستيات وسلسلة توريد", key: "مدير لوجستيات وحاويات" },
 { title: "مهندس أتمتة ميناء ذكي", key: "Smart Port" },
 ],
 },

 //  الصحة والتكنولوجيا الحيوية

 {
 label: " التكنولوجيا الطبية والصحية", color: "#f59e0b",
 jobs: [
 { title: "مهندس صيانة أجهزة طبية — Biomedical", key: "أجهزة طبية" },
 { title: "فني معايرة أدوات طبية", key: "معايرة أدوات طبية" },
 { title: "مختص سجلات طبية رقمية — HIM", key: "أخصائي سجلات طبية" },
 { title: "فني تركيبات أسنان", key: "تركيبات أسنان" },
 { title: "مهندس إنتاج دوائي — Pharma", key: "إنتاج دوائي" },
 { title: "فني أطراف صناعية — Prosthetics", key: "أطراف اصطناعية" },
 { title: "مهندس تقنيات رعاية صحية رقمية", key: "رعاية صحية" },
 ],
 },

 //  المجالات الجديدة والمستقبلية

 {
 label: " الاقتصاد الرقمي والـ Fintech", color: "#ec4899",
 hot: true,
 jobs: [
 { title: "مطور تطبيقات مالية — Fintech Dev", key: "Fintech Developer" },
 { title: "محلل مخاطر رقمية", key: "Digital Risk Analyst" },
 { title: "مهندس مدفوعات إلكترونية", key: "Payments Engineer" },
 { title: "محلل سوق رقمي — Digital Marketing", key: "Digital Marketer" },
 { title: "متخصص تجارة إلكترونية — E-Commerce", key: "E-Commerce Specialist" },
 ],
 },

 {
 label: " إنترنت الأشياء والأنظمة المدمجة", color: "#14b8a6",
 jobs: [
 { title: "مهندس IoT — إنترنت الأشياء", key: "IoT Engineer" },
 { title: "مهندس أنظمة مدمجة — Embedded", key: "Embedded Engineer" },
 { title: "مطور أنظمة تحكم ذكية", key: "Smart Systems Developer" },
 { title: "مهندس أتمتة المنازل والمباني", key: "Smart Home Engineer" },
 ],
 },

 {
 label: " الفضاء والطيران", color: "#7c3aed",
 jobs: [
 { title: "فني صيانة طائرات — Aviation", key: "Aviation Technician" },
 { title: "مهندس أنظمة ملاحة جوية", key: "Avionics Engineer" },
 { title: "مشغل طائرات بدون طيار — Drone", key: "Drone Operator" },
 { title: "مهندس مراقبة جوية", key: "Air Traffic Systems" },
 ],
 },

 //  المجالات التقليدية المستمرة

 {
 label: "المعدات الزراعية والثقيلة", color: "#65a30d",
 jobs: [
 { title: "مهندس صيانة معدات ثقيلة", key: "معدات زراعية ثقيلة" },
 { title: "فني جرارات ومعدات زراعية", key: "Agricultural Equipment" },
 { title: "مشغل حفارات ورافعات", key: "Heavy Equipment Operator" },
 ],
 },

 {
 label: " الغزل والنسيج والملابس", color: "#db2777",
 jobs: [
 { title: "فني صيانة ماكينات غزل ونسيج", key: "غزل ونسيج" },
 { title: "مطور أقمشة تقنية وذكية", key: "مطور أقمشة تقنية" },
 { title: "مشغل ماكينات نسيج رقمية", key: "Digital Textile" },
 ],
 },

 {
 label: " الصناعات الغذائية", color: "#fbbf24",
 jobs: [
 { title: "مراقب جودة أغذية — QC", key: "مراقب جودة أغذية" },
 { title: "مشرف إنتاج وتعقيم غذائي", key: "مشرف إنتاج غذائي" },
 { title: "مهندس آلات تعبئة وتغليف", key: "Packaging Engineer" },
 ],
 },

 {
 label: " الصناعات الخشبية والأثاث", color: "#92400e",
 jobs: [
 { title: "مصمم أثاث CAD/CAM", key: "مصمم أثاث CAD/CAM" },
 { title: "مشغل ماكينات CNC خشب", key: "مشغل CNC خشب" },
 ],
 },

 {
 label: " السياحة والضيافة", color: "#a855f7",
 jobs: [
 { title: "موظف سياحة وحجوزات رقمية", key: "موظف سياحة وحجوزات" },
 { title: "مسؤول تسويق سياحي رقمي", key: "مسؤول تسويق سياحي رقمي" },
 { title: "مدير عمليات فندقية", key: "مدير عمليات فندقية" },
 { title: "شيف تقني — F&B", key: "شيف تقني — F&B" },
 { title: "مشغل منصات حجز إلكترونية", key: "Online Booking Manager" },
 ],
 },

];

function openGuide() {
 document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));

 const container = document.getElementById('guide-home-content');
 container.innerHTML = `
 <div onclick="openGuideUnis()"
 style="background:rgba(59,130,246,0.08);border:1px solid rgba(59,130,246,0.25);border-radius:18px;
 padding:22px 24px;margin-bottom:14px;cursor:pointer;display:flex;align-items:center;
 justify-content:space-between;transition:all 0.3s;"
 onmouseover="this.style.background='rgba(59,130,246,0.18)';this.style.transform='translateX(-6px)'"
 onmouseout="this.style.background='rgba(59,130,246,0.08)';this.style.transform=''">
 <div>
 <div style="font-size:16px;font-weight:700;font-family:'Cairo',sans-serif;"> بالجامعة</div>
 <div style="font-size:12px;color:#93c5fd;margin-top:4px;font-family:'Cairo',sans-serif;">ابحث عن تخصصك من خلال الجامعة</div>
 </div>
 <span style="font-size:20px;color:var(--blue);font-weight:700;">←</span>
 </div>
 <div onclick="openGuideJobs()"
 style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:18px;
 padding:22px 24px;margin-bottom:14px;cursor:pointer;display:flex;align-items:center;
 justify-content:space-between;transition:all 0.3s;"
 onmouseover="this.style.background='rgba(16,185,129,0.18)';this.style.transform='translateX(-6px)'"
 onmouseout="this.style.background='rgba(16,185,129,0.08)';this.style.transform=''">
 <div>
 <div style="font-size:16px;font-weight:700;font-family:'Cairo',sans-serif;"> بمجال العمل</div>
 <div style="font-size:12px;color:#6ee7b7;margin-top:4px;font-family:'Cairo',sans-serif;">اكتشف التخصصات حسب مجال العمل</div>
 </div>
 <span style="font-size:20px;color:#10b981;font-weight:700;">←</span>
 </div>`;

 document.getElementById('guide-home').classList.remove('hidden');
}

function openGuideUnis() {
 
 const container = document.getElementById('guide-home-content');
 container.innerHTML = `<div style="margin-bottom:14px;">
 <button onclick="openGuide()" style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);
 color:white;border-radius:10px;padding:7px 14px;cursor:pointer;font-family:'Cairo',sans-serif;font-size:13px;">
 → رجوع
 </button>
 </div>`;
 UNIVERSITIES.forEach((uni, idx) => {
 const totalSpecs = uni.colleges.reduce((sum, c) => sum + c.specs.length, 0);
 const card = document.createElement('div');
 card.className = 'menu-card';
 card.style.cssText = 'margin-bottom:10px;border-color:rgba(59,130,246,0.25);';
 card.innerHTML = `
 <div>
 <h3 style="font-size:14px;line-height:1.5;">${uni.name}</h3>
 <p style="color:#93c5fd;font-size:11px;margin-top:3px;">${uni.colleges.length} كلية · ${totalSpecs} تخصص</p>
 </div>
 <span style="font-size:18px;color:#3b82f6;font-weight:700;">←</span>`;
 card.onclick = () => openUniversity(idx);
 container.appendChild(card);
 });
}

function openGuideJobs() {
 const container = document.getElementById('guide-home-content');
 container.innerHTML = `<div style="margin-bottom:14px;">
 <button onclick="openGuide()" style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);
 color:white;border-radius:10px;padding:7px 14px;cursor:pointer;font-family:'Cairo',sans-serif;font-size:13px;">
 → رجوع
 </button>
 </div>`;

 JOB_CATEGORIES.forEach((cat, catIdx) => {
 const blueShades = [
  { bg:'rgba(37,99,235,0.22)',  border:'rgba(37,99,235,0.55)',  text:'#bfdbfe', bgOpen:'rgba(37,99,235,0.32)'  },
  { bg:'rgba(59,130,246,0.18)', border:'rgba(59,130,246,0.5)',  text:'#dbeafe', bgOpen:'rgba(59,130,246,0.28)' },
  { bg:'rgba(96,165,250,0.15)', border:'rgba(96,165,250,0.45)', text:'#eff6ff', bgOpen:'rgba(96,165,250,0.25)' },
  { bg:'rgba(147,197,253,0.12)',border:'rgba(147,197,253,0.4)', text:'#e0f2fe', bgOpen:'rgba(147,197,253,0.22)'},
 ];
 const shade = blueShades[catIdx % blueShades.length];
 const wrapper = document.createElement('div');
 wrapper.style.cssText = 'margin-bottom:10px;';

 // Header
 const header = document.createElement('div');
 header.style.cssText = `
 display:flex;align-items:center;justify-content:space-between;
 padding:14px 18px;border-radius:14px;cursor:pointer;
 background:${shade.bg};border:1px solid ${shade.border};
 transition:background 0.25s;
 `;
 header.innerHTML = `
 <span style="font-size:14px;font-weight:700;color:${shade.text};">${cat.label}</span>
 <span class="acc-arrow-${catIdx}" style="font-size:16px;color:${shade.text};font-weight:700;
 transition:transform 0.3s;display:inline-block;">›</span>
 `;

 // Body
 const body = document.createElement('div');
 body.style.cssText = `
 overflow:hidden;max-height:0;transition:max-height 0.4s ease,padding 0.3s;
 padding:0 4px;
 `;

 cat.jobs.forEach(j => {
 const hasDetail = !!JOBS_DETAIL[j.key];
 const card = document.createElement('div');
 card.className = 'job-card';
 card.style.cssText = `
 border-color:${cat.color}33;margin-top:8px;
 ${!hasDetail ? 'opacity:0.5;cursor:default;' : ''}
 `;
 card.innerHTML = `
 <div><div class="job-card-title">${j.title}</div></div>
 ${hasDetail ? `<span class="job-card-arrow" style="color:${cat.color};">←</span>` : ''}
 `;
 if (hasDetail) {
 card.onclick = (e) => {
 e.stopPropagation();
 window._currentSpecColor = cat.color;
 window._jobFromJobsGuide = true;
 openJobDetail(j.key);
 };
 }
 body.appendChild(card);
 });

 // Toggle Logic
 let isOpen = false;
 header.onclick = () => {
 isOpen = !isOpen;
 const arrow = header.querySelector(`.acc-arrow-${catIdx}`);
 if (isOpen) {
 body.style.maxHeight = body.scrollHeight + 200 + 'px';
 body.style.paddingBottom = '10px';
 arrow.style.transform = 'rotate(90deg)';
 header.style.background = shade.bgOpen;
 header.style.borderRadius = '14px 14px 0 0';
 } else {
 body.style.maxHeight = '0';
 body.style.paddingBottom = '0';
 arrow.style.transform = 'rotate(0deg)';
 header.style.background = shade.bg;
 header.style.borderRadius = '14px';
 }
 };

 wrapper.appendChild(header);
 wrapper.appendChild(body);
 container.appendChild(wrapper);
 });
}



function openUniversity(uniIdx) {
 const uni = UNIVERSITIES[uniIdx];
 window._currentUniIdx = uniIdx;
 document.getElementById('guide-uni-title').innerText = uni.name;
 const list = document.getElementById('guide-colleges-list');
 list.innerHTML = '';
 uni.colleges.forEach((college, cIdx) => {
 const label = document.createElement('div');
 label.style.cssText = `font-size:11px;font-weight:700;color:${college.color};letter-spacing:1px;margin:${cIdx > 0 ? '20px' : 0} 0 8px;text-align:right;`;
 label.innerText = college.name;
 list.appendChild(label);
 college.specs.forEach(specName => {
 const hasDetail = !!SPEC_GUIDE_MAP[specName];
 const card = document.createElement('div');
 card.className = 'menu-card';
 card.style.cssText = `margin-bottom:8px;border-color:${college.color}44;padding:14px 18px;`;
 card.innerHTML = `
 <div>
 <h3 style="font-size:13px;font-weight:700;">${specName.split(' — ')[0]}</h3>

 </div>
 <span style="font-size:16px;color:${hasDetail ? college.color : '#334155'};font-weight:700;">${hasDetail ? '←' : '·'}</span>`;
 if (hasDetail) card.onclick = () => openSpecFromUni(specName, college.color);
 else { card.style.opacity = '0.6'; card.style.cursor = 'default'; }
 list.appendChild(card);
 });
 });
 go('guide-home', 'guide-colleges');
}

function openSpecFromUni(specName, color) {
 const map = SPEC_GUIDE_MAP[specName];
 if (!map) return;
 const guideData = GUIDE[map.guideKey];
 if (!guideData) return;

 
 if (map.specKey) {
 const sd = guideData.specs[map.specKey];
 if (sd) { openPath(map.specKey, sd, guideData.color); return; }
 }

 
 document.getElementById('guide-college-title').innerText = specName;
 const list = document.getElementById('guide-specs-list');
 list.innerHTML = '';
 const specEntries = Object.entries(guideData.specs).filter(([sk]) =>
  map.specFilter ? sk.includes(map.specFilter) : true
 );
 specEntries.forEach(([sk, sd]) => {
 const card = document.createElement('div');
 card.className = 'menu-card';
 card.style.cssText = `margin-bottom:10px;border-color:${guideData.color}55;`;
 card.innerHTML = `
 <div>
 <h3 style="font-size:15px;">${sk.split(' — ')[0]}</h3>

 </div>
 <span style="font-size:18px;color:${guideData.color};font-weight:700;">←</span>`;
 card.onclick = () => openPath(sk, sd, guideData.color);
 list.appendChild(card);
 });
 go('guide-colleges', 'guide-specs');
}

// helper: accordion toggle
function _toggleAccordion(id) {
 const body = document.getElementById(id);
 const arrow = document.getElementById('arr-' + id);
 if (!body) return;
 const isOpen = body.style.display !== 'none';
 body.style.display = isOpen ? 'none' : 'block';
 if (arrow) arrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(90deg)';
}

function openPath(specName, specData, color) {
 document.getElementById('guide-spec-title').innerText = specName;
 window._currentSpecData = specData;
 window._currentSpecColor = color;
 const el = document.getElementById('guide-path-content');

 // helpers
 const _techCourses = (specData.courses||[]).filter(c => !c.startsWith('__LANG__'));
 const _langCourses = (specData.courses||[]).filter(c => c.startsWith('__LANG__'));
 const _enCourses   = _langCourses.filter(c => c.includes(''));
 const _deCourses   = _langCourses.filter(c => c.includes(''));

 const _renderLangCard = (c) => {
  const raw = c.replace('__LANG__','');
  const sepIdx = raw.lastIndexOf('||');
  const nameRaw = raw.substring(0, sepIdx);
  const link = raw.substring(sepIdx + 2);
  const flagMatch = nameRaw.match(/^(|)/u);
  const flag = flagMatch ? flagMatch[0] : '';
  const rest = nameRaw.replace(/^(|)\s*/u, '');
  const levelMatch = rest.match(/\[(||)\s*(أساسي|متوسط|متقدم)\]/u);
  const levelDot = levelMatch ? levelMatch[1] : '';
  const levelText = levelMatch ? levelMatch[2] : '';
  const levelColors = { 'أساسي':'#22c55e', 'متوسط':'#f59e0b', 'متقدم':'#3b82f6' };
  const levelColor = levelColors[levelText] || '#94a3b8';
  const courseName = rest.replace(/\s*\[.*?\]/u, '').trim();
  const isEn = flag === '';
  const bgColor = isEn ? 'rgba(59,130,246,0.07)' : 'rgba(245,158,11,0.07)';
  const borderColor = isEn ? 'rgba(59,130,246,0.22)' : 'rgba(245,158,11,0.22)';
  const langLabel = isEn ? 'English' : 'Deutsch';
  return `<a href="${link}" target="_blank" style="text-decoration:none;display:block;">
   <div style="background:${bgColor};border:1px solid ${borderColor};border-radius:10px;padding:12px 14px;font-size:12px;color:#cbd5e1;display:flex;align-items:center;gap:10px;transition:filter 0.2s;" onmouseover="this.style.filter='brightness(1.3)'" onmouseout="this.style.filter=''">
    <span style="font-size:22px;flex-shrink:0;">${flag}</span>
    <div style="flex:1;min-width:0;">
     <div style="font-size:11px;font-weight:900;color:${levelColor};letter-spacing:0.5px;margin-bottom:3px;">${langLabel}</div>
     <div style="font-weight:700;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${courseName}</div>
     <div style="display:flex;align-items:center;gap:6px;margin-top:5px;">
      <span style="font-size:10px;background:${levelColor}20;color:${levelColor};border:1px solid ${levelColor}44;border-radius:20px;padding:2px 8px;font-weight:700;">${levelDot} ${levelText}</span>
      <span style="font-size:10px;color:#475569;"> افتح الكورس</span>
     </div>
    </div>
    <span style="color:${levelColor};font-size:16px;flex-shrink:0;"></span>
   </div>
  </a>`;
 };

 // accordion header builder
 const _acc = (id, emoji, label, labelColor, bgColor, borderColor, content) => `
  <div style="border-radius:14px;overflow:hidden;margin-bottom:12px;">
   <button onclick="_toggleAccordion('${id}')"
    style="width:100%;display:flex;align-items:center;justify-content:space-between;
    background:${bgColor};border:1px solid ${borderColor};border-radius:14px;
    padding:16px 18px;cursor:pointer;font-family:'Cairo',sans-serif;transition:all 0.25s;"
    onmouseover="this.style.filter='brightness(1.15)'" onmouseout="this.style.filter=''">
    <div style="display:flex;align-items:center;gap:10px;">
     <span style="font-size:20px;">${emoji}</span>
     <span style="font-size:15px;font-weight:900;color:${labelColor};">${label}</span>
    </div>
    <span id="arr-${id}" style="color:${labelColor};font-size:18px;font-weight:900;transition:transform 0.3s;">▶</span>
   </button>
   <div id="${id}" style="display:none;background:rgba(0,0,0,0.25);border:1px solid ${borderColor};border-top:none;border-radius:0 0 14px 14px;padding:16px;">
    ${content}
   </div>
  </div>`;

 // 1. وصف التخصص
 let html = `
  <div style="background:rgba(255,255,255,0.04);border-radius:14px;padding:16px;margin-bottom:16px;border:1px solid rgba(255,255,255,0.08);">
   <p style="font-size:14px;color:#cbd5e1;line-height:1.8;">${specData.desc}</p>
  </div>`;

 // 2. ACCORDION: المصاريف
 const feesContent = `
  <div style="font-size:10px;color:#64748b;margin-bottom:10px;">ممكن تختلف من جامعة للتانية</div>
  <div style="display:flex;flex-direction:column;gap:8px;">
   <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.04);border-radius:10px;padding:10px 14px;">
    <span style="font-size:12px;color:#94a3b8;">السنة 1 و 2</span>
    <span style="font-size:13px;font-weight:700;color:#6ee7b7;">~15,000 جنيه / سنة</span>
   </div>
   <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.04);border-radius:10px;padding:10px 14px;">
    <span style="font-size:12px;color:#94a3b8;">السنة 3 و 4</span>
    <span style="font-size:13px;font-weight:700;color:#6ee7b7;">~20,000 جنيه / سنة</span>
   </div>
   <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.25);border-radius:10px;padding:10px 14px;">
    <span style="font-size:12px;font-weight:700;color:#6ee7b7;">الإجمالي التقريبي</span>
    <span style="font-size:14px;font-weight:900;color:#34d399;">~70,000 جنيه</span>
   </div>
  </div>`;
 html += _acc('acc-fees','','المصاريف','#bfdbfe','rgba(37,99,235,0.25)','rgba(37,99,235,0.6)',feesContent);

 // 3. ACCORDION: أول سنتين
 
 const first2Phases = (specData.path||[]).filter(p =>
  p.phase.startsWith('Year 1') || p.phase.startsWith('Year 2')
 );
 const studyPlanHtml = first2Phases.map(phase => `
  <div style="background:rgba(59,130,246,0.06);border-right:3px solid ${color};border-radius:10px;padding:12px 16px;margin-bottom:8px;">
   <div style="font-size:12px;font-weight:700;color:${color};margin-bottom:8px;">${phase.phase}</div>
   <div style="display:flex;flex-wrap:wrap;gap:6px;">
    ${phase.items.map(i => `<span style="font-size:11px;background:rgba(255,255,255,0.06);border-radius:6px;padding:3px 8px;color:#cbd5e1;">${i}</span>`).join('')}
   </div>
  </div>`).join('');

 
 const techCoursesHtml = `
  <div style="font-size:11px;color:var(--cyan);font-weight:700;letter-spacing:0.5px;margin-bottom:8px;"> كورسات تكنيكال</div>
  <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:16px;">
   ${_techCourses.map(c => `<div style="background:rgba(6,182,212,0.08);border:1px solid rgba(6,182,212,0.2);border-radius:8px;padding:10px 14px;font-size:13px;color:#cbd5e1;display:flex;align-items:center;gap:8px;"><span style="color:var(--cyan);font-size:14px;"></span>${c}</div>`).join('')}
  </div>`;

 
 const langCoursesHtml = `
  <div style="font-size:11px;color:#f59e0b;font-weight:700;letter-spacing:0.5px;margin-bottom:8px;"> كورسات لغات</div>
  <div style="font-size:11px;color:#3b82f6;font-weight:900;margin:0 0 8px;display:flex;align-items:center;gap:6px;">
    اللغة الإنجليزية
   <span style="font-size:10px;background:rgba(59,130,246,0.12);color:#93c5fd;border:1px solid rgba(59,130,246,0.3);border-radius:20px;padding:2px 8px;font-weight:700;">مطلوبة في سوق العمل</span>
  </div>
  <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">${_enCourses.map(_renderLangCard).join('')}</div>
  <div style="font-size:11px;color:#f59e0b;font-weight:900;margin:0 0 8px;display:flex;align-items:center;gap:6px;">
    اللغة الألمانية
   <span style="font-size:10px;background:rgba(245,158,11,0.12);color:#fcd34d;border:1px solid rgba(245,158,11,0.3);border-radius:20px;padding:2px 8px;font-weight:700;">ميزة تنافسية</span>
  </div>
  <div style="display:flex;flex-direction:column;gap:8px;">${_deCourses.map(_renderLangCard).join('')}</div>`;

 
 const trainingHtml = `
  <div style="display:flex;flex-direction:column;gap:6px;">
   ${(specData.trainings||[]).map(t => `<div style="background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.2);border-radius:8px;padding:10px 14px;font-size:13px;color:#cbd5e1;display:flex;align-items:center;gap:8px;"><span style="color:#f59e0b;font-size:14px;"></span>${t}</div>`).join('')}
  </div>`;

 
 const transferHtml = `
  <div style="display:flex;flex-direction:column;gap:10px;">
   <div style="background:rgba(168,85,247,0.08);border:1px solid rgba(168,85,247,0.25);border-radius:10px;padding:12px 16px;display:flex;align-items:center;gap:12px;">
    <span style="font-size:22px;"></span>
    <div>
     <div style="font-size:13px;font-weight:700;color:#c4b5fd;">تدريب ميداني</div>
     <div style="font-size:12px;color:#94a3b8;margin-top:3px;">الطالب يكون نزل تدريب واحد على الأقل</div>
    </div>
   </div>
   <div style="background:rgba(168,85,247,0.08);border:1px solid rgba(168,85,247,0.25);border-radius:10px;padding:12px 16px;display:flex;align-items:center;gap:12px;">
    <span style="font-size:22px;"></span>
    <div>
     <div style="font-size:13px;font-weight:700;color:#c4b5fd;">زيارات ميدانية</div>
     <div style="font-size:12px;color:#94a3b8;margin-top:3px;">الطالب يكون نزل زيارتين على الأقل</div>
    </div>
   </div>
  </div>`;

 
 const first2InnerContent = `
  ${_acc('acc-study','','المسار الدراسي','#bfdbfe','rgba(37,99,235,0.15)','rgba(37,99,235,0.5)',studyPlanHtml)}
  ${_acc('acc-courses','','الكورسات','#dbeafe','rgba(59,130,246,0.12)','rgba(59,130,246,0.45)', techCoursesHtml + langCoursesHtml)}
  ${_acc('acc-training','','التدريبات','#eff6ff','rgba(96,165,250,0.1)','rgba(96,165,250,0.4)',trainingHtml)}
  ${_acc('acc-transfer','','متطلبات الانتقال للفرقة التالتة','#e0f2fe','rgba(147,197,253,0.1)','rgba(147,197,253,0.4)',transferHtml)}`;

 html += _acc('acc-first2','','أول سنتين — دبلوم مهني','#dbeafe','rgba(59,130,246,0.2)','rgba(59,130,246,0.55)',first2InnerContent);

 // 4. ACCORDION: بعد 4 سنين
 const after4Phases = (specData.path||[]).filter(p =>
  p.phase.startsWith('Year 3') || p.phase.startsWith('Year 4')
 );

 const after4StudyHtml = after4Phases.map(phase => `
  <div style="background:rgba(16,185,129,0.06);border-right:3px solid #10b981;border-radius:10px;padding:12px 16px;margin-bottom:8px;">
   <div style="font-size:12px;font-weight:700;color:#6ee7b7;margin-bottom:8px;">${phase.phase}</div>
   <div style="display:flex;flex-wrap:wrap;gap:6px;">
    ${phase.items.map(i => `<span style="font-size:11px;background:rgba(255,255,255,0.06);border-radius:6px;padding:3px 8px;color:#cbd5e1;">${i}</span>`).join('')}
   </div>
  </div>`).join('');

 const after4CoursesHtml = `
  <div style="font-size:11px;color:var(--cyan);font-weight:700;letter-spacing:0.5px;margin-bottom:8px;"> كورسات تكنيكال</div>
  <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:16px;">
   ${_techCourses.map(c => `<div style="background:rgba(6,182,212,0.08);border:1px solid rgba(6,182,212,0.2);border-radius:8px;padding:10px 14px;font-size:13px;color:#cbd5e1;display:flex;align-items:center;gap:8px;"><span style="color:var(--cyan);font-size:14px;"></span>${c}</div>`).join('')}
  </div>
  <div style="font-size:11px;color:#f59e0b;font-weight:700;letter-spacing:0.5px;margin-bottom:8px;"> كورسات لغات</div>
  <div style="font-size:11px;color:#3b82f6;font-weight:900;margin:0 0 8px;display:flex;align-items:center;gap:6px;">
    اللغة الإنجليزية
   <span style="font-size:10px;background:rgba(59,130,246,0.12);color:#93c5fd;border:1px solid rgba(59,130,246,0.3);border-radius:20px;padding:2px 8px;font-weight:700;">مطلوبة في سوق العمل</span>
  </div>
  <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">${_enCourses.map(_renderLangCard).join('')}</div>
  <div style="font-size:11px;color:#f59e0b;font-weight:900;margin:0 0 8px;display:flex;align-items:center;gap:6px;">
    اللغة الألمانية
   <span style="font-size:10px;background:rgba(245,158,11,0.12);color:#fcd34d;border:1px solid rgba(245,158,11,0.3);border-radius:20px;padding:2px 8px;font-weight:700;">ميزة تنافسية</span>
  </div>
  <div style="display:flex;flex-direction:column;gap:8px;">${_deCourses.map(_renderLangCard).join('')}</div>`;

 const after4TrainingHtml = `
  <div style="display:flex;flex-direction:column;gap:6px;">
   ${(specData.trainings||[]).map(tr => `<div style="background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.2);border-radius:8px;padding:10px 14px;font-size:13px;color:#cbd5e1;display:flex;align-items:center;gap:8px;"><span style="color:#f59e0b;font-size:14px;"></span>${tr}</div>`).join('')}
  </div>`;

 const after4GradHtml = `
  <div style="display:flex;flex-direction:column;gap:10px;">
   <div style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:10px;padding:12px 16px;display:flex;align-items:center;gap:12px;">
    <span style="font-size:22px;"></span>
    <div>
     <div style="font-size:13px;font-weight:700;color:#6ee7b7;">تدريبات ميدانية</div>
     <div style="font-size:12px;color:#94a3b8;margin-top:3px;">الطالب يكون أتم تدريبين على الأقل</div>
    </div>
   </div>
   <div style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:10px;padding:12px 16px;display:flex;align-items:center;gap:12px;">
    <span style="font-size:22px;"></span>
    <div>
     <div style="font-size:13px;font-weight:700;color:#6ee7b7;">زيارات ميدانية</div>
     <div style="font-size:12px;color:#94a3b8;margin-top:3px;">الطالب يكون نزل 3 زيارات على الأقل</div>
    </div>
   </div>
   <div style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:10px;padding:12px 16px;display:flex;align-items:center;gap:12px;">
    <span style="font-size:22px;"></span>
    <div>
     <div style="font-size:13px;font-weight:700;color:#6ee7b7;">التربية العسكرية</div>
     <div style="font-size:12px;color:#94a3b8;margin-top:3px;">إتمام متطلبات التربية العسكرية</div>
    </div>
   </div>
  </div>`;

 const after4InnerContent = `
  ${_acc('acc-after4-study','','المسار الدراسي','#bfdbfe','rgba(37,99,235,0.15)','rgba(37,99,235,0.5)',after4StudyHtml)}
  ${_acc('acc-after4-courses','','الكورسات','#dbeafe','rgba(59,130,246,0.12)','rgba(59,130,246,0.45)',after4CoursesHtml)}
  ${_acc('acc-after4-training','','التدريبات','#eff6ff','rgba(96,165,250,0.1)','rgba(96,165,250,0.4)',after4TrainingHtml)}
  ${_acc('acc-after4-grad','','متطلبات التخرج','#e0f2fe','rgba(147,197,253,0.1)','rgba(147,197,253,0.4)',after4GradHtml)}`;

 html += _acc('acc-after4','','بعد 4 سنين — بكالوريوس','#eff6ff','rgba(96,165,250,0.18)','rgba(96,165,250,0.5)',after4InnerContent);

 // 5. ACCORDION: مجال العمل
 const jobColors = [
  { bg:'rgba(37,99,235,0.25)',  border:'rgba(37,99,235,0.6)',  text:'#bfdbfe' },
  { bg:'rgba(59,130,246,0.2)',  border:'rgba(59,130,246,0.55)', text:'#dbeafe' },
  { bg:'rgba(96,165,250,0.18)', border:'rgba(96,165,250,0.5)', text:'#eff6ff' },
  { bg:'rgba(147,197,253,0.15)',border:'rgba(147,197,253,0.45)',text:'#e0f2fe' },
 ];
 const jobsContent = `
  <div id="jobs-list-acc" style="display:flex;flex-direction:column;gap:10px;">
   ${(specData.jobs||[]).map((job, idx) => {
    const hasDetail = !!JOBS_DETAIL[job];
    const c = jobColors[idx % jobColors.length];
    return `<div onclick="${hasDetail ? `openJobDetail('${job.replace(/'/g,"\\'")}')` : ''}"
     style="display:flex;align-items:center;gap:14px;width:100%;padding:16px 18px;border-radius:14px;
     background:${hasDetail ? c.bg : 'rgba(255,255,255,0.03)'};
     border:1.5px solid ${hasDetail ? c.border : 'rgba(255,255,255,0.07)'};
     color:${hasDetail ? c.text : '#64748b'};
     font-size:14px;font-weight:700;font-family:'Cairo',sans-serif;
     cursor:${hasDetail ? 'pointer' : 'default'};opacity:${hasDetail ? '1' : '0.5'};
     box-sizing:border-box;transition:all 0.2s;direction:${DIR};"
     ${hasDetail ? `onmouseover="this.style.filter='brightness(1.2)'" onmouseout="this.style.filter=''"` : ''}>
     <span style="flex:1;text-align:right;">${job}</span>
     <span style="width:32px;height:32px;border-radius:50%;
      background:${hasDetail ? c.bg : 'rgba(255,255,255,0.06)'};
      border:1.5px solid ${hasDetail ? c.border : 'rgba(255,255,255,0.1)'};
      display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:13px;
      color:${hasDetail ? c.text : '#475569'};">
      ${hasDetail ? '&#9658;' : '&#9632;'}
     </span>
    </div>`;
   }).join('')}
  </div>`;
 html += _acc('acc-jobs','','مجال العمل','#6ee7b7','rgba(16,185,129,0.08)','rgba(16,185,129,0.4)',jobsContent);

 el.innerHTML = html;
 go('guide-specs', 'guide-path');
}

function openJobDetail(jobKey) {
 const jd = JOBS_DETAIL[jobKey];
 if (!jd) return;
 document.getElementById('job-detail-title').innerText = jd.title;
 const el = document.getElementById('guide-job-detail-content');
 const color = window._currentSpecColor || '#3b82f6';
 let html = `
 <div style="background:rgba(255,255,255,0.04);border-radius:14px;padding:16px;margin-bottom:20px;border:1px solid rgba(255,255,255,0.08);">
 <p style="font-size:14px;color:#cbd5e1;line-height:1.8;">${jd.desc}</p>
 <div style="margin-top:10px;"><span style="font-size:12px;background:rgba(16,185,129,0.15);color:#6ee7b7;padding:5px 14px;border-radius:20px;"> ${jd.salary}</span></div>
 </div>
 <div style="font-size:12px;color:var(--cyan);font-weight:700;letter-spacing:1px;margin-bottom:12px;padding-right:4px;"> الكورسات المطلوبة</div>`;
 jd.topCourses.forEach(c => {
 html += `<div style="background:rgba(6,182,212,0.08);border:1px solid rgba(6,182,212,0.2);border-radius:10px;padding:12px 16px;margin-bottom:8px;">
 <div style="font-size:13px;font-weight:700;color:#e2e8f0;margin-bottom:4px;">${c.name}</div>
 ${c.link ? `<a href="${c.link}" target="_blank" style="font-size:11px;color:var(--cyan);text-decoration:none;"> افتح الكورس ←</a>` : ''}
 </div>`;
 });
 html += `
 <div style="font-size:12px;color:#f59e0b;font-weight:700;letter-spacing:1px;margin:20px 0 12px;padding-right:4px;"> برامج التدريب والتطبيق</div>
 ${jd.trainings.map(t => `<div style="background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.2);border-radius:10px;padding:12px 16px;margin-bottom:8px;font-size:13px;color:#cbd5e1;display:flex;align-items:flex-start;gap:10px;"><span style="color:#f59e0b;flex-shrink:0;"></span><span>${t}</span></div>`).join('')}
 <div style="font-size:12px;color:var(--green);font-weight:700;letter-spacing:1px;margin:20px 0 12px;padding-right:4px;"> شركات في مصر</div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:20px;">
 ${jd.companiesEG.map(c => `<div class="company-chip"><span class="flag"></span><div><div style="font-size:12px;font-weight:700;color:#e2e8f0;">${c.name}</div><div style="font-size:10px;color:var(--muted);">${c.type}</div></div></div>`).join('')}
 </div>
 <div style="font-size:12px;color:#a855f7;font-weight:700;letter-spacing:1px;margin-bottom:12px;padding-right:4px;"> شركات خارج مصر</div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
 ${jd.companiesINT.map(c => `<div class="company-chip"><span class="flag">${c.flag}</span><div style="font-size:12px;font-weight:700;color:#e2e8f0;">${c.name}</div></div>`).join('')}
 </div>`;
 el.innerHTML = html;
 const fromJobsGuide = window._jobFromJobsGuide;
 window._jobFromJobsGuide = false;
 window._jobDetailFromGuideHome = fromJobsGuide;
 if (fromJobsGuide) {
 go('guide-home', 'guide-job-detail');
 } else {
 go('guide-path', 'guide-job-detail');
 }
}

function goBackFromJobDetail() {
 if (window._jobDetailFromGuideHome) {
 window._jobDetailFromGuideHome = false;
 go('guide-job-detail', 'guide-home');
 setTimeout(() => switchGuideTab('jobs'), 50);
 } else {
 go('guide-job-detail', 'guide-path');
 }
}


let currentShareType = null;

function shareResult(type) {
 currentShareType = type;
 let label, main, sub, tags;
 if (type === 'college' && window.lastCollegeResult) {
 label = 'قسمي الأنسب'; main = window.lastCollegeResult.name; sub = ''; tags = [];
 } else if (type === 'skills' && lastSkillsResult) {
 const r = lastSkillsResult.data;
 label = 'مجالي في سوق العمل'; main = r.title; sub = r.sub; tags = r.skills.slice(0, 4);
 } else if (type === 'profile' && window.lastCollegeResult && lastSkillsResult) {
 label = 'بروفايلي الكامل'; main = window.lastCollegeResult.name; sub = lastSkillsResult.data.title; tags = lastSkillsResult.data.skills.slice(0, 3);
 } else { alert('خلّص الاختبار الأول!'); return; }
 document.getElementById('sc-label').innerText = label;
 document.getElementById('sc-main').innerText = main;
 document.getElementById('sc-sub').innerText = sub;
 document.getElementById('sc-tags').innerHTML = tags.map(t =>
 `<span style="background:rgba(59,130,246,0.15);border:1px solid rgba(59,130,246,0.25);border-radius:20px;padding:4px 12px;font-size:11px;color:#93c5fd;font-family:'Cairo',sans-serif;">${t}</span>`
 ).join('');
 document.getElementById('after-download').style.display = 'none';
 document.getElementById('download-btn').innerText = t('saveImage');
 document.getElementById('download-btn').disabled = false;
 document.getElementById('share-modal').style.display = 'flex';
}

// cached blob عشان منرندرش html2canvas أكتر من مرة
let _cachedShareBlob = null;
let _cachedShareDataUrl = null;

async function _renderShareCard() {
 if (_cachedShareBlob) return { blob: _cachedShareBlob, dataUrl: _cachedShareDataUrl };
 const canvas = await html2canvas(document.getElementById('share-card'), {
 backgroundColor: '#060d1f', scale: 2, useCORS: true, allowTaint: true, logging: false,
 });
 _cachedShareDataUrl = canvas.toDataURL('image/png');
 return new Promise(res => {
 canvas.toBlob(blob => {
 _cachedShareBlob = blob;
 res({ blob, dataUrl: _cachedShareDataUrl });
 }, 'image/png');
 });
}


function closeShareModal() {
 document.getElementById('share-modal').style.display = 'none';
 _cachedShareBlob = null;
 _cachedShareDataUrl = null;
}

async function downloadShareImage() {
 const btn = document.getElementById('download-btn');
 btn.innerText = t('preparingImg');
 btn.disabled = true;
 try {
 const { dataUrl } = await _renderShareCard();
 const link = document.createElement('a');
 link.download = 'amaly-result.png';
 link.href = dataUrl;
 link.click();
 btn.innerText = t('imageSaved');
 btn.disabled = false;
 document.getElementById('after-download').style.display = 'block';
 } catch (e) {
 alert(t('shareError'));
 btn.innerText = t('saveImage');
 btn.disabled = false;
 }
}

async function shareImageToWhatsapp() {
 const btn = document.querySelector('[onclick="shareImageToWhatsapp()"]');
 if (btn) { btn.innerText = 'جاري...'; btn.disabled = true; }

 try {
 const { blob, dataUrl } = await _renderShareCard();
 const file = new File([blob], 'amaly-result.png', { type: 'image/png' });

 
 if (navigator.canShare && navigator.canShare({ files: [file] })) {
 if (btn) { btn.innerText = ' واتساب'; btn.disabled = false; }
 await navigator.share({ title: 'نتيجتي على Amaly', files: [file] });
 return;
 }

 
 const link = document.createElement('a');
 link.download = 'amaly-result.png';
 link.href = dataUrl;
 link.click();

 
 await new Promise(r => setTimeout(r, 1000));

 
 const text = AMALY_LANG === 'ar'
 ? 'عملت اختبار على تطبيق Amaly واكتشفت مساري! \nشوف نتيجتي في الصورة \n#Amaly'
 : 'I took the Amaly career test and discovered my path! \nCheck out my result in the image \n#Amaly';
 window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');

 } catch (e) {
 if (e.name !== 'AbortError') {
 
 try {
 const { dataUrl } = await _renderShareCard();
 const link = document.createElement('a');
 link.download = 'amaly-result.png';
 link.href = dataUrl;
 link.click();
 alert('الصورة اتحفظت — ابعتها من جاليري جهازك على واتساب ');
 } catch (e2) { console.log(e2); }
 }
 } finally {
 if (btn) { btn.innerText = ' واتساب'; btn.disabled = false; }
 }
}

async function shareNative() {
 if (!navigator.share) {
 
 await downloadShareImage();
 return;
 }
 try {
 const { blob } = await _renderShareCard();
 const file = new File([blob], 'amaly-result.png', { type: 'image/png' });
 if (navigator.canShare && navigator.canShare({ files: [file] })) {
 await navigator.share({ title: 'نتيجتي على Amaly', text: getShareText(), files: [file] });
 } else {
 await navigator.share({ title: 'نتيجتي على Amaly', text: getShareText() });
 }
 } catch (e) {
 if (e.name !== 'AbortError') console.log('Share error:', e);
 }
}

function shareToWhatsapp() {
 window.open(`https://wa.me/?text=${encodeURIComponent(getShareText())}`, '_blank');
}

function getShareText() {
 const main = document.getElementById('sc-main').innerText;
 const sub = document.getElementById('sc-sub').innerText;
 const label = document.getElementById('sc-label').innerText;
 const name = document.getElementById('display-name').innerText;
 return AMALY_LANG === 'ar'
 ? `${name} عمل اختبار على تطبيق Amaly!\n\n${label}:\n${main}\n${sub}\n\nاكتشف مسارك أنت كمان على تطبيق Amaly!\n#Amaly #مسارك_الدراسي`
 : `${name} just took the Amaly career test!\n\n${label}:\n${main}\n${sub}\n\nDiscover your own path on Amaly!\n#Amaly #CareerPath`;
}



// ترجمات الفيدباك
Object.assign(T, {
 feedbackTitle: { ar: 'رأيك يهمنا', en: 'Your Feedback Matters' },
 feedbackSubtitle: { ar: 'ساعدنا نحسّن التطبيق', en: 'Help us improve the app' },
 feedbackRateQ: { ar: 'إيه رأيك في التطبيق؟', en: 'How do you rate the app?' },
 feedbackTypeQ: { ar: 'نوع الملاحظة', en: 'Feedback Type' },
 feedbackCommentQ: { ar: 'اكتب ملاحظتك هنا...', en: 'Write your feedback here...' },
 feedbackSend: { ar: 'إرسال الفيدباك', en: 'Submit Feedback' },
 feedbackSent: { ar: ' شكراً! وصلنا رأيك', en: ' Thank you! Received.' },
 feedbackEmpty: { ar: 'اكتب ملاحظة الأول', en: 'Please write your feedback first' },
 feedbackHistory: { ar: 'ملاحظاتك السابقة', en: 'Your Previous Feedback' },
 feedbackNoHistory: { ar: 'لسه ما بعتش فيدباك', en: "You haven't sent feedback yet" },
 feedbackTypeApp: { ar: ' مشكلة تقنية', en: ' Bug / Technical Issue' },
 feedbackTypeSugg: { ar: ' اقتراح', en: ' Suggestion' },
 feedbackTypeResult: { ar: ' النتيجة مش دقيقة', en: ' Inaccurate Result' },
 feedbackTypeOther: { ar: ' تعليق عام', en: ' General Comment' },
 feedbackClear: { ar: 'مسح الكل', en: 'Clear All' },
 feedbackClearConfirm:{ ar: 'هتمسح كل الفيدباك؟', en: 'Delete all feedback?' },
});

// helpers
function _getFeedbacks() {
 try { return JSON.parse(localStorage.getItem('amaly_feedbacks') || '[]'); }
 catch(e) { return []; }
}
function _saveFeedback(entry) {
 const list = _getFeedbacks();
 list.unshift({
 ...entry,
 date: new Date().toLocaleString(AMALY_LANG === 'ar' ? 'ar-EG' : 'en-GB'),
 id: Date.now(),
 });
 try {
 localStorage.setItem('amaly_feedbacks', JSON.stringify(list.slice(0, 50)));
 } catch(e) { console.warn('amaly: feedback save failed', e); }
}


let _feedbackStars = 0;
let _feedbackType = '';

function openFeedback() {
 _feedbackStars = 0;
 _feedbackType = '';
 _buildFeedbackScreen();
 document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
 document.getElementById('feedback-screen').classList.remove('hidden');
 document.getElementById('feedback-screen').scrollTop = 0;
}

function _buildFeedbackScreen() {
 const screen = document.getElementById('feedback-screen');

 const typeOptions = [
 { key:'app', label: t('feedbackTypeApp') },
 { key:'sugg', label: t('feedbackTypeSugg') },
 { key:'result', label: t('feedbackTypeResult') },
 { key:'other', label: t('feedbackTypeOther') },
 ];

 screen.innerHTML = `
 <!-- Header -->
 <div style="display:flex;align-items:center;gap:14px;padding:20px 20px 0;direction:${DIR};">
 <button onclick="go('feedback-screen','home')"
 style="background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.12);border-radius:12px;
 width:40px;height:40px;display:flex;align-items:center;justify-content:center;
 font-size:18px;color:#94a3b8;cursor:pointer;flex-shrink:0;">
 ${AMALY_LANG==='ar'?'→':'←'}
 </button>
 <div>
 <h2 style="font-size:18px;font-weight:900;color:white;font-family:'Cairo',sans-serif;margin:0;">${t('feedbackTitle')}</h2>
 <p style="font-size:12px;color:#64748b;margin:2px 0 0;font-family:'Cairo',sans-serif;">${t('feedbackSubtitle')}</p>
 </div>
 </div>

 <div style="padding:20px;direction:${DIR};">

 <!-- Stars -->
 <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);
 border-radius:18px;padding:20px;margin-bottom:14px;text-align:center;">
 <p style="font-size:13px;color:#94a3b8;margin:0 0 14px;font-family:'Cairo',sans-serif;">${t('feedbackRateQ')}</p>
 <div id="stars-row" style="display:flex;justify-content:center;gap:10px;">
 ${[1,2,3,4,5].map(n => `
 <button onclick="_setStars(${n})" id="star-${n}"
 style="font-size:32px;background:none;border:none;cursor:pointer;
 transition:transform 0.15s;line-height:1;" title="${n}"></button>
 `).join('')}
 </div>
 </div>

 <!-- Type -->
 <div style="margin-bottom:14px;">
 <p style="font-size:12px;color:#94a3b8;font-family:'Cairo',sans-serif;margin:0 0 10px;text-align:${ALIGN};">${t('feedbackTypeQ')}</p>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
 ${typeOptions.map(o => `
 <button id="type-${o.key}" onclick="_setFeedbackType('${o.key}')"
 style="padding:10px 12px;border-radius:12px;font-family:'Cairo',sans-serif;font-size:12px;
 font-weight:700;cursor:pointer;border:1.5px solid rgba(255,255,255,0.1);
 background:rgba(255,255,255,0.04);color:#94a3b8;text-align:center;
 transition:all 0.2s;direction:${DIR};">
 ${o.label}
 </button>
 `).join('')}
 </div>
 </div>

 <!-- Comment -->
 <div style="margin-bottom:20px;">
 <textarea id="feedback-text"
 placeholder="${t('feedbackCommentQ')}"
 style="width:100%;min-height:110px;background:rgba(255,255,255,0.05);
 border:1.5px solid rgba(255,255,255,0.1);border-radius:14px;
 padding:14px;font-family:'Cairo',sans-serif;font-size:14px;
 color:white;resize:vertical;box-sizing:border-box;
 direction:${DIR};text-align:${ALIGN};line-height:1.7;
 outline:none;transition:border-color 0.2s;"
 onfocus="this.style.borderColor='#3b82f6'"
 onblur="this.style.borderColor='rgba(255,255,255,0.1)'"
 ></textarea>
 </div>

 <!-- Send btn -->
 <button id="feedback-send-btn" onclick="_submitFeedback()"
 style="width:100%;padding:16px;border-radius:16px;
 background:linear-gradient(135deg,#3b82f6,#6366f1);
 border:none;font-family:'Cairo',sans-serif;font-size:15px;
 font-weight:900;color:white;cursor:pointer;
 transition:opacity 0.2s;margin-bottom:28px;"
 onmouseover="this.style.opacity='0.88'" onmouseout="this.style.opacity='1'">
 ${t('feedbackSend')}
 </button>

 <!-- Previous feedbacks -->
 <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
 <p style="font-size:12px;color:#475569;font-family:'Cairo',sans-serif;margin:0;">${t('feedbackHistory')}</p>
 <button onclick="_clearFeedbacks()"
 style="font-size:11px;color:#ef4444;background:none;border:none;cursor:pointer;
 font-family:'Cairo',sans-serif;">
 ${t('feedbackClear')}
 </button>
 </div>
 <div id="feedback-history-list"></div>
 </div>`;

 _renderFeedbackHistory();
 _renderStars(0);
}

function _setStars(n) {
 _feedbackStars = n;
 _renderStars(n);
}

function _renderStars(n) {
 [1,2,3,4,5].forEach(i => {
 const btn = document.getElementById(`star-${i}`);
 if (!btn) return;
 btn.style.filter = i <= n ? 'none' : 'grayscale(1) opacity(0.35)';
 btn.style.transform = i <= n ? 'scale(1.15)' : 'scale(1)';
 });
}

function _setFeedbackType(key) {
 _feedbackType = key;
 ['app','sugg','result','other'].forEach(k => {
 const btn = document.getElementById(`type-${k}`);
 if (!btn) return;
 if (k === key) {
 btn.style.background = 'rgba(59,130,246,0.18)';
 btn.style.borderColor = '#3b82f6';
 btn.style.color = '#93c5fd';
 } else {
 btn.style.background = 'rgba(255,255,255,0.04)';
 btn.style.borderColor = 'rgba(255,255,255,0.1)';
 btn.style.color = '#94a3b8';
 }
 });
}

function _submitFeedback() {
 const text = (document.getElementById('feedback-text').value || '').trim();
 if (!text) { alert(t('feedbackEmpty')); return; }

 _saveFeedback({ stars: _feedbackStars, type: _feedbackType, text });

 
 const btn = document.getElementById('feedback-send-btn');
 btn.innerText = t('feedbackSent');
 btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
 btn.disabled = true;

 document.getElementById('feedback-text').value = '';
 _setStars(0);
 _setFeedbackType('');

 setTimeout(() => {
 btn.innerText = t('feedbackSend');
 btn.style.background = 'linear-gradient(135deg,#3b82f6,#6366f1)';
 btn.disabled = false;
 _renderFeedbackHistory();
 }, 2200);
}

function _clearFeedbacks() {
 if (!confirm(t('feedbackClearConfirm'))) return;
 localStorage.removeItem('amaly_feedbacks');
 _renderFeedbackHistory();
}

function _renderFeedbackHistory() {
 const el = document.getElementById('feedback-history-list');
 if (!el) return;
 const list = _getFeedbacks();
 if (!list.length) {
 el.innerHTML = `<div style="text-align:center;padding:24px;color:#334155;font-size:13px;
 font-family:'Cairo',sans-serif;">${t('feedbackNoHistory')}</div>`;
 return;
 }
 const typeColorMap = { app:'#ef4444', sugg:'#10b981', result:'#f59e0b', other:'#6366f1', '':'#64748b' };
 const typeLabelMap = {
 app: t('feedbackTypeApp'),
 sugg: t('feedbackTypeSugg'),
 result: t('feedbackTypeResult'),
 other: t('feedbackTypeOther'),
 '': '',
 };
 const dir = DIR;
 el.innerHTML = list.map(f => {
 const stars = f.stars ? ''.repeat(f.stars) : '';
 const typeColor = typeColorMap[f.type] || '#64748b';
 const typeLabel = typeLabelMap[f.type] || '';
 return `
 <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);
 border-radius:14px;padding:14px 16px;margin-bottom:10px;direction:${dir};">
 <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
 <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
 ${stars ? `<span style="font-size:13px;letter-spacing:1px;">${stars}</span>` : ''}
 ${typeLabel ? `<span style="font-size:10px;background:${typeColor}20;color:${typeColor};
 border:1px solid ${typeColor}44;border-radius:20px;padding:2px 8px;font-weight:700;
 font-family:'Cairo',sans-serif;">${typeLabel}</span>` : ''}
 </div>
 <span style="font-size:10px;color:#334155;font-family:'Cairo',sans-serif;">${f.date}</span>
 </div>
 <p style="font-size:13px;color:#cbd5e1;margin:0;line-height:1.7;
 font-family:'Cairo',sans-serif;">${f.text}</p>
 </div>`;
 }).join('');
}



// بناء السياق من بيانات التطبيق
function _buildChatContext() {
 const unis = UNIVERSITIES.map(u =>
 u.name + ': ' + u.colleges.map(c => c.name + ' [' + c.specs.join('، ') + ']').join(' | ')
 ).join('\n');

 const guideKeys = Object.keys(GUIDE).filter(k => !k.includes('—')).join('، ');

 return `أنت مساعد ذكي لتطبيق "أملي" المصري المتخصص في إرشاد طلاب الثانوية العامة للجامعات التكنولوجية في مصر.

معلوماتك الأساسية:
=== الجامعات والتخصصات المتاحة ===
${unis}

=== التخصصات التي عندك معلومات تفصيلية عنها ===
${guideKeys}

قواعد مهمة:
- رد دايمًا بالعربي المصري البسيط والودود
- اجاوب بإيجاز (3-5 جمل كحد أقصى إلا لو الطالب عايز تفاصيل)
- لو سألوا عن تخصص معين اشرح: المجال، فرص العمل، والراتب التقريبي
- لو مش عارف ترد قول "مش عندي معلومة كافية عن ده، بس اقدر أساعدك في..."
- ساعد الطالب يختار التخصص المناسب بسؤاله عن اهتماماته
- لا تخترع معلومات مش موجودة في البيانات
- ابدأ كل محادثة بتحية مصرية ودية`;
}

// DOM للشات
function _initChatbotDOM() {
 if (document.getElementById('amaly-chat-container')) return;

 // زر فتح الشات
 const fab = document.createElement('button');
 fab.id = 'amaly-chat-fab';
 fab.innerHTML = '';
 fab.title = 'اسألني أي حاجة';
 fab.style.cssText = `
 position:fixed; bottom:20px; left:18px;
 width:56px; height:56px; border-radius:50%;
 background:linear-gradient(135deg,#6366f1,#3b82f6);
 border:none; font-size:24px; cursor:pointer;
 box-shadow:0 4px 24px rgba(99,102,241,0.55);
 display:flex; align-items:center; justify-content:center;
 z-index:9998; transition:transform 0.2s, box-shadow 0.2s;
 `;
 fab.onmouseover = () => { fab.style.transform='scale(1.1)'; fab.style.boxShadow='0 6px 32px rgba(99,102,241,0.7)'; };
 fab.onmouseout = () => { fab.style.transform='scale(1)'; fab.style.boxShadow='0 4px 24px rgba(99,102,241,0.55)'; };
 fab.onclick = toggleChat;

 // نقطة الإشعار
 const badge = document.createElement('div');
 badge.id = 'amaly-chat-badge';
 badge.style.cssText = `
 position:absolute; top:2px; right:2px;
 width:14px; height:14px; border-radius:50%;
 background:#ef4444; border:2px solid #0a0f1e;
 display:flex; align-items:center; justify-content:center;
 font-size:8px; color:white; font-weight:900;
 `;
 badge.innerText = '!';
 fab.style.position = 'fixed';
 fab.appendChild(badge);

 // نافذة الشات
 const container = document.createElement('div');
 container.id = 'amaly-chat-container';
 container.style.cssText = `
 position:fixed; bottom:88px; left:12px;
 width:calc(100vw - 24px); max-width:380px;
 background:#0d1628;
 border:1px solid rgba(99,102,241,0.3);
 border-radius:24px;
 box-shadow:0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(99,102,241,0.1);
 display:none; flex-direction:column;
 overflow:hidden; z-index:9997;
 max-height:calc(100vh - 110px);
 font-family:'Cairo',sans-serif;
 direction:rtl;
 `;

 container.innerHTML = `
 <!-- هيدر -->
 <div style="background:linear-gradient(135deg,rgba(99,102,241,0.2),rgba(59,130,246,0.15));
 border-bottom:1px solid rgba(255,255,255,0.07);
 padding:14px 18px; display:flex; align-items:center; gap:12px; flex-shrink:0;">
 <div style="width:38px;height:38px;border-radius:50%;
 background:linear-gradient(135deg,#6366f1,#3b82f6);
 display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;"></div>
 <div style="flex:1;">
 <div style="font-size:14px;font-weight:900;color:white;">مساعد أملي</div>
 <div style="font-size:11px;color:#6ee7b7;display:flex;align-items:center;gap:5px;">
 <span style="width:6px;height:6px;border-radius:50%;background:#10b981;display:inline-block;
 animation:aiPulse 2s infinite;"></span> جاهز لمساعدتك
 </div>
 </div>
 <button onclick="clearChat()" title="محادثة جديدة"
 style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);
 color:#94a3b8;border-radius:10px;padding:6px 10px;cursor:pointer;font-size:11px;
 font-family:'Cairo',sans-serif;transition:all 0.2s;white-space:nowrap;">
  مسح
 </button>
 <button onclick="toggleChat()"
 style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);
 color:#94a3b8;border-radius:10px;width:30px;height:30px;cursor:pointer;font-size:15px;
 display:flex;align-items:center;justify-content:center;"></button>
 </div>

 <!-- رسائل -->
 <div id="amaly-chat-messages" style="flex:1;overflow-y:auto;padding:16px;
 display:flex;flex-direction:column;gap:12px;min-height:200px;max-height:380px;">
 </div>

 <!-- اقتراحات سريعة -->
 <div id="amaly-quick-suggestions" style="padding:0 14px 10px;display:flex;flex-wrap:wrap;gap:6px;flex-shrink:0;"></div>

 <!-- إدخال الرسالة -->
 <div style="padding:12px 14px;border-top:1px solid rgba(255,255,255,0.06);
 display:flex;gap:8px;align-items:center;flex-shrink:0;background:rgba(0,0,0,0.2);">
 <input id="amaly-chat-input" type="text"
 placeholder="اسأل أي سؤال عن تخصصك..."
 style="flex:1;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);
 border-radius:12px;padding:10px 14px;color:white;font-family:'Cairo',sans-serif;
 font-size:13px;outline:none;direction:rtl;transition:border 0.2s;"
 onfocus="this.style.borderColor='#6366f1'"
 onblur="this.style.borderColor='rgba(255,255,255,0.1)'"
 onkeydown="if(event.key==='Enter')sendChatMessage()">
 <button onclick="sendChatMessage()" id="amaly-send-btn"
 style="width:40px;height:40px;border-radius:12px;flex-shrink:0;
 background:linear-gradient(135deg,#6366f1,#3b82f6);
 border:none;cursor:pointer;font-size:18px;
 display:flex;align-items:center;justify-content:center;
 transition:opacity 0.2s;"
 onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='1'">
 
 </button>
 </div>
 `;

 document.body.appendChild(fab);
 document.body.appendChild(container);

 // رسالة الترحيب
 _addChatMessage('bot', 'أهلاً!  أنا مساعد أملي الذكي.\n\nاسألني عن أي تخصص أو جامعة أو وظيفة في المستقبل وهساعدك تختار صح! ');
 _renderQuickSuggestions(['إيه أحسن تخصص لي؟', 'فرص عمل الميكاترونيك', 'جامعات القاهرة', 'تخصصات الصحة', 'الراتب في IT']);
}

// تاريخ المحادثة
let _chatHistory = [];

// فتح/إغلاق الشات
function toggleChat() {
 const container = document.getElementById('amaly-chat-container');
 const badge = document.getElementById('amaly-chat-badge');
 if (!container) return;
 const isOpen = container.style.display === 'flex';
 container.style.display = isOpen ? 'none' : 'flex';
 container.style.flexDirection = 'column';
 if (!isOpen && badge) badge.style.display = 'none';
 if (!isOpen) document.getElementById('amaly-chat-input')?.focus();
}

// مسح المحادثة
function clearChat() {
 _chatHistory = [];
 const msgs = document.getElementById('amaly-chat-messages');
 if (msgs) msgs.innerHTML = '';
 _addChatMessage('bot', 'تم مسح المحادثة! \n\nأنا جاهز لأسئلة جديدة. إيه اللي عاوز تعرفه؟ ');
 _renderQuickSuggestions(['إيه أحسن تخصص لي؟', 'فرص عمل الميكاترونيك', 'جامعات القاهرة', 'تخصصات الصحة', 'الراتب في IT']);
}

// إضافة رسالة
function _addChatMessage(role, text) {
 const msgs = document.getElementById('amaly-chat-messages');
 if (!msgs) return;

 const isBot = role === 'bot';
 const div = document.createElement('div');
 div.style.cssText = `
 display:flex; flex-direction:column;
 align-items:${isBot ? 'flex-start' : 'flex-end'};
 animation: fadeUp 0.3s ease;
 `;

 const bubble = document.createElement('div');
 bubble.style.cssText = `
 max-width:85%; padding:10px 14px; border-radius:${isBot ? '4px 16px 16px 16px' : '16px 4px 16px 16px'};
 font-size:13px; line-height:1.8; white-space:pre-wrap;
 font-family:'Cairo',sans-serif; direction:rtl; text-align:right;
 ${isBot
 ? 'background:rgba(99,102,241,0.12);border:1px solid rgba(99,102,241,0.25);color:#e2e8f0;'
 : 'background:linear-gradient(135deg,#6366f1,#3b82f6);color:white;border:none;'}
 `;
 bubble.innerText = text;
 div.appendChild(bubble);

 const time = document.createElement('div');
 time.style.cssText = 'font-size:10px;color:#334155;margin-top:3px;padding:0 4px;';
 time.innerText = new Date().toLocaleTimeString('ar-EG', {hour:'2-digit', minute:'2-digit'});
 div.appendChild(time);

 msgs.appendChild(div);
 msgs.scrollTop = msgs.scrollHeight;
 return div;
}

// مؤشر الكتابة
function _showTypingIndicator() {
 const msgs = document.getElementById('amaly-chat-messages');
 if (!msgs) return null;
 const div = document.createElement('div');
 div.id = 'amaly-typing';
 div.style.cssText = 'display:flex;align-items:flex-start;';
 div.innerHTML = `
 <div style="background:rgba(99,102,241,0.12);border:1px solid rgba(99,102,241,0.25);
 border-radius:4px 16px 16px 16px;padding:12px 16px;display:flex;gap:5px;align-items:center;">
 <span style="width:7px;height:7px;border-radius:50%;background:#6366f1;display:inline-block;
 animation:dotBounce 1s infinite 0s;"></span>
 <span style="width:7px;height:7px;border-radius:50%;background:#6366f1;display:inline-block;
 animation:dotBounce 1s infinite 0.2s;"></span>
 <span style="width:7px;height:7px;border-radius:50%;background:#6366f1;display:inline-block;
 animation:dotBounce 1s infinite 0.4s;"></span>
 </div>`;
 msgs.appendChild(div);
 msgs.scrollTop = msgs.scrollHeight;
 return div;
}

// اقتراحات سريعة
function _renderQuickSuggestions(suggestions) {
 const el = document.getElementById('amaly-quick-suggestions');
 if (!el) return;
 el.innerHTML = suggestions.map(s => `
 <button onclick="sendChatMessage('${s}')"
 style="background:rgba(99,102,241,0.1);border:1px solid rgba(99,102,241,0.25);
 color:#a5b4fc;border-radius:20px;padding:5px 12px;font-family:'Cairo',sans-serif;
 font-size:11px;cursor:pointer;transition:all 0.2s;white-space:nowrap;"
 onmouseover="this.style.background='rgba(99,102,241,0.25)'"
 onmouseout="this.style.background='rgba(99,102,241,0.1)'">${s}</button>
 `).join('');
}

// إرسال رسالة
async function sendChatMessage(quickMsg) {
 const input = document.getElementById('amaly-chat-input');
 const sendBtn = document.getElementById('amaly-send-btn');
 const msg = (quickMsg || input?.value || '').trim();
 if (!msg) return;

 // امسح الإدخال وأظهر الرسالة
 if (input) input.value = '';
 if (sendBtn) sendBtn.disabled = true;
 document.getElementById('amaly-quick-suggestions').innerHTML = '';

 _addChatMessage('user', msg);
 _chatHistory.push({ role: 'user', content: msg });

 const typingEl = _showTypingIndicator();

 try {
 const systemPrompt = _buildChatContext();

 // نبني الرسايل بنفس طريقة التطبيق الأصلي (user message واحدة تجمع كل حاجة)
 const historyText = _chatHistory.length > 1
 ? _chatHistory.slice(-11, -1).map(m => (m.role==='user'?'الطالب':'المساعد') + ': ' + m.content).join('\n')
 : '';
 const fullPrompt = systemPrompt + (historyText ? '\n\n=== المحادثة السابقة ===\n' + historyText : '') + '\n\nالطالب: ' + msg;

 const response = await fetch('https://api.anthropic.com/v1/messages', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({
 model: 'claude-sonnet-4-20250514',
 max_tokens: 1000,
 messages: [{ role: 'user', content: fullPrompt }]
 })
 });

 const data = await response.json();
 const replyText = data.content?.[0]?.text || 'معلش، حصل خطأ. جرب تاني!';

 typingEl?.remove();
 _addChatMessage('bot', replyText);
 _chatHistory.push({ role: 'assistant', content: replyText });

 // اقتراحات متابعة
 _renderQuickSuggestions(['وظائف بره مصر؟', 'الراتب التقريبي؟', 'أحسن جامعة فيه؟', 'هل صعب؟']);

 } catch (err) {
 typingEl?.remove();
 _addChatMessage('bot', 'معلش، حصل خطأ في الاتصال. تأكد من النت وجرب تاني! ');
 console.error('Chat error:', err);
 } finally {
 if (sendBtn) sendBtn.disabled = false;
 input?.focus();
 }
}

// تشغيل الشات بعد تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
 setTimeout(_initChatbotDOM, 800);
});