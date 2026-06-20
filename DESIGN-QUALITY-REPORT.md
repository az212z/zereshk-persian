# DESIGN-QUALITY-REPORT — زرشك Zereshk Persian

موقع فاخر فاين-داينينج لمطعم فارسي/إيراني أصيل في الرياض. RTL، Vanilla static.

## 1) المهارات المُستدعاة وكيف طُبّقت

| المهارة | الاستدعاء | الأثر على التصميم |
|---|---|---|
| `ui-ux-pro-max` | Skill + `search.py "persian iranian restaurant ornate elegant" --design-system` | أخذنا منه: pattern **Hero-Centric + Conversion**، وtypography mood **restaurant/culinary/elegant**، وقائمة الفحص قبل التسليم. **عدّلنا** الـ palette من توصيته العامة (أحمر+ذهبي) إلى هوية إصفهان الموصوفة في الدوسيه (تركوازي فارسي + زعفران + رمّاني + كريمي) لأنها أصدق للمطبخ الفارسي. |
| `design-taste-frontend` | Skill | Design Read معلن، dials (Variance 7 / Motion 7 / Density 3)، منع AI-tells: لا em-dash إطلاقًا، theme واحد (كريمي فاتح)، accent واحد مقفل (زعفران)، radius-scale موحّد، صور حقيقية فقط، hero ≤ عناصر محدودة، eyebrows مُرشّدة. |
| `emil-design-eng` | Skill | حركة ناعمة هادفة، ≤2-3 مجموعات متحرّكة/شاشة، ease-out للدخول، stagger 80ms، تفاصيل micro (sheen، magnetic، underline)، احترام reduced-motion. |
| `high-end-visual-design` | Skill | Editorial-Luxury archetype + Asymmetric split، Double-Bezel (إطار الصورة + شارة)، Button-in-Button (أيقونة داخل دائرة)، macro-whitespace (py-24)، ظلال مدرّجة دافئة لا سوداء، cubic-bezier مخصص. |

## 2) مخرجات ui-ux-pro-max
- **Pattern:** Hero-Centric + Conversion (Hero → Trust → Dishes → Story → Gallery → Reserve → Location → CTA → Footer).
- **Typography mood:** culinary/elegant. التطبيق: **El Messiri** (display) + **Tajawal** (body) حسب الدوسيه (أنسب للعربية من Playfair للنص العربي)، مع Reem Kufi كاحتياطي.
- **Checklist:** لا إيموجي كأيقونات، hover 150-300ms، تباين ≥4.5:1، focus ظاهر، reduced-motion، responsive 375/768/1024/1440 — كلها مُطبّقة.

## 3) قرارات UI/UX الأساسية
- **Hero سينمائي:** خلفية صورة مشاوي معتمة + تدرّج تركوازي + توهّج يتنفّس + أرابيسك إصفهاني يُرسم + خيوط زعفران + بخار طبق. العنوان والـCTA فوق الطيّة.
- **Trust bar:** التقييم الحقيقي "4.5 على خرائط قوقل" + count-up + رقائق نكهات.
- **Dishes:** 6 كروت بأطباق حقيقية، تاغ لكل طبق، "حسب القائمة" بدل أي سعر مخترع.
- **Story:** سرد سينمائي + إطار Double-Bezel + شارة + إحصاءات count-up.
- **Gallery + Lightbox:** شبكة متفاوتة (tall/square)، تكبير بالكيبورد (Esc/أسهم RTL).
- **Reservation:** تحقّق inline، الأخطاء تحت الحقل، focus لأول حقل خاطئ، localStorage + واتساب مُعبّأ + toast، موسوم Demo بوضوح.

## 4) سبب الألوان والخطوط
- **الألوان:** تركوازي إصفهان (`--teal-800 #0c4a4a`) هوية القاشاني الفارسي؛ زعفران (`#e0a82e`) لون التوابل والذهب؛ رمّاني/تيرّاكوتا للمسات؛ كريمي خلفية دافئة. accent واحد (الزعفران) مقفل عبر كل الصفحة.
- **الخطوط:** El Messiri خط عرض عربي أنيق ذو طابع شرقي يناسب الفخامة؛ Tajawal نظيف وعالي القراءة للنص.

## 5) Hooked / micro-UX
- Trigger: CTA "احجز طاولة" ثابت في الهيدر والهيرو والـFAB. Action: نموذج بخطوة واحدة. Reward: toast + واتساب فوري. Investment: حفظ الحجز محليًا.

## 6) iOS HIG / لمس
- أهداف لمس ≥44px، ردّ ضغط scale(.97) <150ms، `min-h-dvh` لا 100vh، safe-area للـFABs، قائمة جوال ملء الشاشة 100vw/100dvh معتمة + X واضح، البارالاكس معطّل على اللمس.

## 7) Accessibility
- تباين: كريمي على تركوازي-غامق، تركوازي-غامق على كريمي، زعفران على تركوازي — كلها ≥4.5:1. focus-visible 3px. كل صورة لها alt عربي + width/height + lazy لغير الهيرو. كل زر أيقونة له aria-label. تدرّج عناوين h1→h2→h3. toast بـ aria-live. reduced-motion يُلغي كل الحركة ويستقرّ على النهائي.

## 8) Impeccable / Taste (اختبار القبول §9)
- يبدو فاخرًا؟ نعم — هيرو سينمائي، نقوش إصفهان، إطارات Double-Bezel، حركة راقية.
- سعودي مناسب؟ نعم — عربي RTL محايد جندريًا (احجز/تواصل/اطلب)، لا وعود، لا أسعار مخترعة.
- يقنع خلال 3 ثوانٍ؟ نعم — التقييم والأطباق وزر الحجز ظاهرة فورًا.
- لا يشبه قالبًا مجانيًا؟ نعم — هوية بصرية فريدة وموشن توقيعي بصري.

## ملاحظة تقنية
البريف يفرض **Vanilla static بدون node_modules/package.json**، لذا طُبّقت *روح* مهارات React/Tailwind/Motion يدويًا في HTML/CSS/JS نقي (IntersectionObserver + requestAnimationFrame + WAAPI-free CSS keyframes).
