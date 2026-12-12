/* HopaaCode UME public site — language switch, menu, community count. */
(function () {
  "use strict";

  var I18N = {
    en: {
      "a11y.skip": "Skip to content",
      "nav.features": "Features",
      "nav.screens": "Screens",
      "nav.downloads": "Downloads",
      "nav.membership": "Membership",
      "nav.faq": "FAQ",
      "nav.download": "Download",
      "lang.other": "العربية",

      "hero.badge": "v0.4.0 · Windows 10/11 x64",
      "hero.title":
        'ONE ENGINE.<br />EVERY MODEL.<br /><span>UNLIMITED POSSIBILITIES.</span>',
      "hero.sub":
        "A native Windows desktop application for local AI. Run GGUF models on your own hardware, add cloud providers when you choose, and keep your data on your machine.",
      "hero.download": "Download for Windows",
      "hero.github": "View on GitHub",
      "hero.note": "Free to download. Unsigned build — verify the SHA-256 digest before running.",

      "update.title": "Updated 2026-12-09 — 0.4.0: agent chat, GodMode and external toolchains (Ghidra, APK, ILSpy)",
      "update.body":
        "0.4.0 connects the agent and the reverse-engineering workbench to Ghidra, the APK toolchain (apktool/Egyca) and ILSpy — detection, real version tests and launch from the app. It also adds inline agent chat with approvals, the GodMode multi-model race filter, keyless local providers, and one All-in-One installer with CPU, CUDA 12.4 and Vulkan backends.",
      "update.link": "View release v0.4.0",

      "trust.native": "Native Win32 + WebView2",
      "trust.local": "Local GGUF inference",
      "trust.gpu": "CUDA 12.4 + Vulkan included",
      "trust.api": "OpenAI-compatible local API",

      "features.title": "Built as a real desktop app",
      "features.sub":
        "Not a browser tab and not a wrapper around someone else's chat. A native shell hosts the interface, starts its own engine on loopback, and stops it when you close the window.",

      "f1.t": "Native Windows shell",
      "f1.d":
        "ume_shell.exe opens a real window, runs the engine in a job object, and hosts the UI in WebView2. Closing the window shuts the engine down.",
      "f2.t": "Real local inference",
      "f2.d":
        "Load a GGUF model and generate through llama.cpp with streamed output, measured time-to-first-token and tokens per second.",
      "f3.t": "Model library and benchmarks",
      "f3.d":
        "Inspect GGUF metadata, manage models, load or unload them, and keep measured benchmarks instead of estimated numbers.",
      "f4.t": "Cloud and hybrid routing",
      "f4.d":
        "OpenAI-compatible and Anthropic adapters with DPAPI-stored keys. Chat has a model-source selector: pick a configured provider, fetch its live model list, and route the request explicitly.",
      "f5.t": "Permissioned agents",
      "f5.d":
        "A tool registry with read/write roots, shell and network allow-lists, and an interactive approval gate. Approve once, for the run, always, or deny — enforced by the engine and written to the audit log. Agent chat runs the tool loop in the main chat window, and the optional GodMode filter races several configured models and returns the best answer.",
      "f6.t": "Reverse engineering, MCP and plugins",
      "f6.d":
        "Inspect PE/ELF/Mach-O files, read strings, disassemble x86/x64 and patch with mandatory backups and undo. Connect MCP servers or serve the engine over MCP. 0.4.0 also detects, tests and launches Ghidra, the APK toolchain (apktool/Egyca) and ILSpy from the workbench and the agent. Plugins, an authenticated API and verified updates remain.",

      "shot.title": "Everything in one window",
      "shot.sub":
        "Seventeen sections cover chat, models, runtime, providers, agents, reverse engineering, MCP, orchestration, plugins, hardware, performance and settings. English and Arabic, six themes plus high contrast.",
      "shot.b1": "Authenticated loopback API, no external service required",
      "shot.b2": "SQLite history for models, conversations and benchmarks",
      "shot.b3": "Per-provider health checks with explicit failure states",
      "shot.b4": "GPU backends detected, verified and labelled honestly",
      "shot.caption": "The Command Center shows the live state of the engine, hardware and models.",

      "watch.title": "Watch UME in action",
      "watch.sub":
        "A real tour inside the app — agent tool loop, hardware detection, reverse-engineering toolchains, MCP and the Arabic interface.",

      "dl.title": "Download HopaaCode UME",
      "dl.sub":
        "Version 0.4.0 for Windows 10 (1809+) and Windows 11, x64. One All-in-One installer includes the CPU, CUDA 12.4 and Vulkan backends. Model weights are not bundled — bring your own GGUF files.",
      "dl.recommended": "Recommended",
      "dl.installer": "Windows installer",
      "dl.installerDesc":
        "Single All-in-One per-user NSIS installer (CPU + CUDA 12.4 + Vulkan) with shortcuts, docs and the bundled sample plugin. No administrator rights required. Unsigned — verify SHA-256.",
      "dl.source": "Source archive",
      "dl.sourceDesc":
        "Buildable source archive (228 files): C++20 engine, React UI, tests and scripts. No model weights are included, and the proprietary license applies.",
      "dl.gpu": "GPU Pack",
      "dl.gpuDesc":
        "Optional CUDA 12.4 and Vulkan backends, installed separately over the base app. Requires a supported GPU and disk space.",
      "dl.download": "Download",
      "dl.warningTitle": "Unsigned build.",
      "dl.warning":
        "SmartScreen may warn. Verify every file against the published SHA-256 list before running it.",
      "dl.checksums": "SHA-256 checksums",
      "dl.notes": "Release notes (PDF)",

      "req.title": "Requirements",
      "req.osLabel": "OS",
      "req.os": "Windows 10 1809+ or Windows 11, x64",
      "req.webviewLabel": "Runtime",
      "req.webview": "Microsoft Edge WebView2 Evergreen (included in Windows 11)",
      "req.ramLabel": "Memory",
      "req.ram": "Depends on the model — UME estimates memory before loading",
      "req.diskLabel": "Disk",
      "req.disk": "366 MB All-in-One installer, plus space for your models",

      "members.title": "Join the HopaaCode community",
      "members.sub":
        "Membership is handled through GitHub, so there is no separate password to store and no imitation login. Open a membership request, and the maintainer approves it.",
      "members.b1": "Release announcements and early build access",
      "members.b2": "Vote on the roadmap and report issues directly",
      "members.b3": "A real admin review, not an automated fake account",
      "members.join": "Request membership",
      "members.browse": "Browse issues",
      "members.forum": "Community forum",
      "members.count": "Member badges are shown on approved requests.",
      "members.countValue": "Community members: {count}",
      "members.card":
        "One account, handled by GitHub. Your credentials never touch this site.",
      "members.admin": "Admin console (GitHub sign-in required)",

      "honest.title": "What this release does not claim",
      "honest.b1": "DirectML is not implemented; the app reports it as unavailable.",
      "honest.b2":
        "Cloud adapters are verified against a local mock, not a live paid provider call.",
      "honest.b3": "The installer is unsigned; code signing is still pending a certificate.",
      "honest.b4":
        "Plugins are process-isolated with a timeout, not OS-sandboxed or signature-verified.",
      "honest.b5": "Clean-VM installation validation has not been performed yet.",

      "faq.title": "Questions",
      "q1.q": "Is this a real Windows application?",
      "q1.a":
        "Yes. ume_shell.exe is a native Win32 host that opens its own window and hosts the interface in WebView2. It does not open a browser tab.",
      "q2.q": "Does it work offline?",
      "q2.a":
        "Local models run entirely on your machine. The cloud features are optional and only activate when you add a provider and a key.",
      "q3.q": "Why does Windows warn about the installer?",
      "q3.a":
        "The build is not code-signed. Check the SHA-256 digest published with the release. Do not run a file whose hash does not match.",
      "q4.q": "Where is the source code?",
      "q4.a":
        "A source archive (HopaaCode_UME_Source.zip, 228 files) is attached to release v0.4.0 so you can inspect and build it. The software remains proprietary — see the LICENSE. No model weights are included.",

      "footer.tagline": "ONE ENGINE. EVERY MODEL. UNLIMITED POSSIBILITIES.",
      "footer.rights":
        "© 2026 HopaaCode. All rights reserved. HopaaCode UME is proprietary software.",
      "footer.admin": "Admin",
      "footer.contact": "Contact",
      "footer.facebookPage": "Facebook Page",
      "footer.note":
        "Model names and trademarks belong to their respective owners. HopaaCode UME is not affiliated with model vendors.",

      "admin.title": "Admin console",
      "admin.sub":
        "A single control center for the owner. Every action opens GitHub and requires the owner's GitHub session — this page stores no credentials and grants nothing by itself.",
      "admin.notice":
        "Honest design: there is no separate admin password or client-side gate. Access is enforced by GitHub.",
      "admin.back": "Back to site",
      "admin.repo": "Repository settings",
      "admin.repoD": "Rename, description, topics and visibility.",
      "admin.issues": "Membership requests",
      "admin.issuesD": "Approve applications, apply the member label and reply.",
      "admin.forum": "Community forum",
      "admin.forumD": "Post announcements and moderate discussions.",
      "admin.releases": "Releases and downloads",
      "admin.releasesD": "Current release: v0.4.0 with checksums and release notes.",
      "admin.update": "Latest update",
      "admin.updateD": "Release v0.4.0 — All-in-One installer, agent chat, GodMode and external toolchains (Ghidra / APK / ILSpy).",
      "admin.actions": "Build and deploy runs",
      "admin.actionsD": "Check the Pages deployment and workflow status.",
      "admin.pages": "Pages settings",
      "admin.pagesD": "Change the published branch or custom domain.",
      "admin.source": "Private source repository",
      "admin.sourceD": "Owner-only source, tests and release scripts.",
      "admin.open": "Open on GitHub",
    },

    ar: {
      "a11y.skip": "تخطَّ إلى المحتوى",
      "nav.features": "المزايا",
      "nav.screens": "الصور",
      "nav.downloads": "التحميل",
      "nav.membership": "العضوية",
      "nav.faq": "الأسئلة",
      "nav.download": "تحميل",
      "lang.other": "English",

      "hero.badge": "الإصدار 0.4.0 · ويندوز 10/11 x64",
      "hero.title":
        'محرّك واحد.<br />كل الموديلات.<br /><span>إمكانيات بلا حدود.</span>',
      "hero.sub":
        "تطبيق سطح مكتب أصلي لويندوز للذكاء الاصطناعي المحلي. شغّل موديلات GGUF على عتادك، وأضف مزوّدي السحابة عند الحاجة، واحتفظ ببياناتك على جهازك.",
      "hero.download": "تحميل لويندوز",
      "hero.github": "عرض على GitHub",
      "hero.note": "التحميل مجاني. النسخة غير موقّعة — تحقق من بصمة SHA-256 قبل التشغيل.",

      "update.title": "تحديث 2026-12-09 — 0.4.0: محادثة الوكيل، GodMode، وسلاسل أدوات خارجية (Ghidra وAPK وILSpy)",
      "update.body":
        "يربط 0.4.0 الوكيل وورشة الهندسة العكسية بسلاسل الأدوات الفعلية على الجهاز: Ghidra وحزمة APK ‏(apktool/Egyca) وILSpy — كشفًا واختبار إصدار حقيقيًا وتشغيلًا من داخل التطبيق. كما يضيف محادثة وكيل داخل نافذة الشات مع موافقات فورية، وفلتر GodMode لمسابقة عدة موديلات واختيار الأفضل، ومزوّدين محليين بدون مفاتيح، ومثبّتًا واحدًا All-in-One ‏(CPU + CUDA 12.4 + Vulkan).",
      "update.link": "عرض الإصدار 0.4.0",

      "trust.native": "Win32 + WebView2 أصلي",
      "trust.local": "استدلال GGUF محلي",
      "trust.gpu": "CUDA 12.4 + Vulkan مدمجان",
      "trust.api": "API محلي متوافق مع OpenAI",

      "features.title": "مبني كتطبيق سطح مكتب حقيقي",
      "features.sub":
        "ليس تبويب متصفح ولا واجهة فوق خدمة chat أخرى. غلاف أصلي يستضيف الواجهة، ويشغّل محرّكه على loopback، ويوقفه عند إغلاق النافذة.",

      "f1.t": "غلاف ويندوز أصلي",
      "f1.d":
        "يفتح ume_shell.exe نافذة حقيقية، ويشغّل المحرّك داخل job object، ويستضيف الواجهة في WebView2. إغلاق النافذة يوقف المحرّك.",
      "f2.t": "استدلال محلي حقيقي",
      "f2.d":
        "حمّل موديل GGUF وولّد عبر llama.cpp بمخرجات متدفقة، مع قياس زمن أول رمز والرموز في الثانية.",
      "f3.t": "مكتبة موديلات وقياسات",
      "f3.d":
        "افحص بيانات GGUF، وأدر الموديلات، وحمّلها أو أفرغها، واحفظ قياسات فعلية بدل أرقام تقديرية.",
      "f4.t": "سحابة وتوجيه هجين",
      "f4.d":
        "محوّلات متوافقة مع OpenAI وAnthropic بمفاتيح محفوظة عبر DPAPI. في الدردشة مبدّل لمصدر النموذج: اختر مزوّدًا مُعدًّا، واجلب قائمة موديلاته الحقيقية، ووجّه الطلب صراحةً.",
      "f5.t": "وكلاء بأذونات",
      "f5.d":
        "سجل أدوات بمسارات قراءة وكتابة، وقوائم سماح للطرفية والشبكة، وبوابة موافقة تفاعلية. اسمح مرة واحدة أو للجلسة أو دائماً، أو ارفض — يفرضها المحرّك وتُسجَّل في سجل التدقيق. محادثة الوكيل تشغّل حلقة الأدوات داخل نافذة الشات الرئيسية، وفلتر GodMode الاختياري يُسابق عدة موديلات مُعدّة ويُعيد أفضل إجابة.",
      "f6.t": "هندسة عكسية وMCP وإضافات",
      "f6.d":
        "افحص ملفات PE/ELF/Mach-O، واقرأ النصوص، وفكّك شيفرة x86/x64، ورقّع بنسخ احتياطية إلزامية وتراجع. اتصل بخوادم MCP أو قدّم المحرّك عبر MCP. وفي 0.4.0 تكشف ورشة الهندسة العكسية والوكيل سلاسل Ghidra وحزمة APK ‏(apktool/Egyca) وILSpy وتختبرها وتشغّلها. تبقى الإضافات وAPI الموثّق والتحديثات المتحققة.",

      "shot.title": "كل شيء في نافذة واحدة",
      "shot.sub":
        "سبعة عشر قسمًا تغطي الدردشة والموديلات والتشغيل والمزوّدين والوكلاء والهندسة العكسية وMCP والتنسيق والإضافات والعتاد والأداء والإعدادات. عربي وإنجليزي، وستة ثيمات مع تباين عالٍ.",
      "shot.b1": "API محلي موثّق على loopback دون خدمة خارجية",
      "shot.b2": "سجل SQLite للموديلات والمحادثات والقياسات",
      "shot.b3": "فحص صحة لكل مزوّد مع حالات فشل واضحة",
      "shot.b4": "خلفيات GPU تُكتشف وتُتحقق وتُوسم بصدق",
      "shot.caption": "مركز القيادة يعرض الحالة الحية للمحرّك والعتاد والموديلات.",

      "watch.title": "شاهد UME أثناء العمل",
      "watch.sub":
        "جولة حقيقية داخل البرنامج — حلقة أدوات الوكيل، اكتشاف العتاد، سلاسل الهندسة العكسية، MCP، والواجهة العربية.",

      "dl.title": "تحميل HopaaCode UME",
      "dl.sub":
        "الإصدار 0.4.0 لويندوز 10 (1809+) وويندوز 11، x64. مثبّت All-in-One واحد يشمل CPU وCUDA 12.4 وVulkan. لا تُرفق أوزان موديلات — أحضر ملفات GGUF بنفسك.",
      "dl.recommended": "موصى به",
      "dl.installer": "مثبّت ويندوز",
      "dl.installerDesc":
        "مثبّت NSIS واحد All-in-One ‏(CPU + CUDA 12.4 + Vulkan) للمستخدم الحالي مع اختصارات ووثائق وإضافة العيّنة. لا يحتاج صلاحيات مدير. غير موقّع — تحقق من SHA-256.",
      "dl.source": "أرشيف السورس",
      "dl.sourceDesc":
        "أرشيف سورس قابل للبناء (228 ملف): محرك C++20 وواجهة React واختبارات وسكربتات. لا يشمل أوزان موديلات، وينطبق عليه الترخيص Proprietary.",
      "dl.gpu": "حزمة GPU",
      "dl.gpuDesc":
        "خلفيات CUDA 12.4 وVulkan اختيارية تُثبَّت منفصلة فوق التطبيق الأساسي. تحتاج GPU مدعومًا ومساحة قرص.",
      "dl.download": "تحميل",
      "dl.warningTitle": "نسخة غير موقّعة.",
      "dl.warning":
        "قد يحذّر SmartScreen. تحقق من كل ملف مقابل قائمة SHA-256 المنشورة قبل تشغيله.",
      "dl.checksums": "بصمات SHA-256",
      "dl.notes": "ملاحظات الإصدار (PDF)",

      "req.title": "المتطلبات",
      "req.osLabel": "النظام",
      "req.os": "ويندوز 10 1809+ أو ويندوز 11، x64",
      "req.webviewLabel": "وقت التشغيل",
      "req.webview": "Microsoft Edge WebView2 Evergreen (مضمّن في ويندوز 11)",
      "req.ramLabel": "الذاكرة",
      "req.ram": "يعتمد على الموديل — يقدّر UME استهلاك الذاكرة قبل التحميل",
      "req.diskLabel": "القرص",
      "req.disk": "مثبّت All-in-One بحجم 366 ميجابايت، إضافة لمساحة الموديلات",

      "members.title": "انضم إلى مجتمع HopaaCode",
      "members.sub":
        "العضوية تُدار عبر GitHub، فلا كلمة مرور إضافية تُخزَّن ولا تسجيل دخول مقلّد. افتح طلب عضوية، ويعتمده المشرف.",
      "members.b1": "إعلانات الإصدارات والوصول المبكر للبناءات",
      "members.b2": "التصويت على خارطة الطريق والإبلاغ عن المشاكل مباشرة",
      "members.b3": "مراجعة إدارية حقيقية، لا حساب وهمي آلي",
      "members.join": "طلب عضوية",
      "members.browse": "تصفح المشاكل",
      "members.forum": "منتدى المجتمع",
      "members.count": "تظهر شارات الأعضاء على الطلبات المعتمدة.",
      "members.countValue": "أعضاء المجتمع: {count}",
      "members.card":
        "حساب واحد تديره GitHub. بيانات اعتمادك لا تلمس هذا الموقع.",
      "members.admin": "لوحة الإدارة (تتطلب تسجيل الدخول إلى GitHub)",

      "honest.title": "ما لا تدّعيه هذه النسخة",
      "honest.b1": "DirectML غير منفّذ؛ يعرضه التطبيق كغير متاح.",
      "honest.b2": "محوّلات السحابة مُتحقَّق منها مقابل mock محلي، لا اتصال مدفوع حقيقي.",
      "honest.b3": "المثبّت غير موقّع؛ توقيع الكود ينتظر شهادة.",
      "honest.b4": "الإضافات معزولة كعملية بمهلة، لا sandbox نظام ولا تحقق توقيع.",
      "honest.b5": "لم يُجرَ التحقق من التثبيت على جهاز VM نظيف بعد.",

      "faq.title": "أسئلة",
      "q1.q": "هل هذا تطبيق ويندوز حقيقي؟",
      "q1.a":
        "نعم. ume_shell.exe مضيف Win32 أصلي يفتح نافذته الخاصة ويستضيف الواجهة في WebView2. لا يفتح تبويب متصفح.",
      "q2.q": "هل يعمل دون إنترنت؟",
      "q2.a":
        "الموديلات المحلية تعمل بالكامل على جهازك. مزايا السحابة اختيارية ولا تُفعَّل إلا عند إضافة مزوّد ومفتاح.",
      "q3.q": "لماذا يحذّر ويندوز من المثبّت؟",
      "q3.a":
        "البناء غير موقّع. تحقق من بصمة SHA-256 المنشورة مع الإصدار. لا تشغّل ملفًا لا تطابق بصمته.",
      "q4.q": "أين الكود المصدري؟",
      "q4.a":
        "أرشيف سورس ‏(HopaaCode_UME_Source.zip — 228 ملف) مرفق مع الإصدار 0.4.0 للمراجعة والبناء. يبقى البرنامج احتكاريًا — راجع LICENSE. لا تُرفق أوزان موديلات.",

      "footer.tagline": "محرّك واحد. كل الموديلات. إمكانيات بلا حدود.",
      "footer.rights":
        "© 2026 HopaaCode. جميع الحقوق محفوظة. HopaaCode UME برنامج احتكاري.",
      "footer.admin": "الإدارة",
      "footer.contact": "تواصل",
      "footer.facebookPage": "صفحة فيسبوك",
      "footer.note":
        "أسماء الموديلات وعلاماتها التجارية ملك لأصحابها. HopaaCode UME غير مرتبط بمورّدي الموديلات.",

      "admin.title": "لوحة الإدارة",
      "admin.sub":
        "مركز تحكم واحد للمالك. كل إجراء يفتح GitHub ويتطلب جلسة المالك — هذه الصفحة لا تخزّن بيانات اعتماد ولا تمنح صلاحيات بذاتها.",
      "admin.notice":
        "تصميم صادق: لا كلمة مرور إدارية منفصلة ولا بوابة وهمية في المتصفح. الصلاحية يفرضها GitHub.",
      "admin.back": "العودة إلى الموقع",
      "admin.repo": "إعدادات المستودع",
      "admin.repoD": "الاسم والوصف والمواضيع والظهور.",
      "admin.issues": "طلبات العضوية",
      "admin.issuesD": "اعتماد الطلبات وإضافة وسم العضو والرد.",
      "admin.forum": "منتدى المجتمع",
      "admin.forumD": "نشر الإعلانات وإدارة النقاشات.",
      "admin.releases": "الإصدارات والتحميلات",
      "admin.releasesD": "الإصدار الحالي: 0.4.0 مع البصمات وملاحظات الإصدار.",
      "admin.update": "آخر تحديث",
      "admin.updateD": "الإصدار 0.4.0 — مثبّت All-in-One ومحادثة وكيل وGodMode وسلاسل أدوات خارجية (Ghidra / APK / ILSpy).",
      "admin.actions": "تشغيل البناء والنشر",
      "admin.actionsD": "متابعة نشر Pages وحالة سير العمل.",
      "admin.pages": "إعدادات Pages",
      "admin.pagesD": "تغيير فرع النشر أو النطاق المخصص.",
      "admin.source": "مستودع الكود الخاص",
      "admin.sourceD": "الكود والاختبارات وسكربتات الإصدار — للمالك فقط.",
      "admin.open": "فتح على GitHub",
    },
  };

  var KEY = "ume-site-lang";
  var html = document.documentElement;
  var toggle = document.getElementById("langToggle");

  function apply(lang) {
    var dict = I18N[lang] || I18N.en;
    html.setAttribute("data-lang", lang);
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      var text = dict[key];
      if (!text) return;
      if (key === "hero.title") node.innerHTML = text;
      else node.textContent = text;
    });

    if (!document.body.classList.contains("admin-page")) {
      document.title =
        lang === "ar"
          ? "HopaaCode UME — محرّك الموديلات الشامل لويندوز"
          : "HopaaCode UME — Universal Model Engine for Windows";
    }

    if (toggle) toggle.querySelector("span").textContent = dict["lang.other"];
    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {}
  }

  var saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (e) {}
  apply(saved === "ar" ? "ar" : "en");

  if (toggle) {
    toggle.addEventListener("click", function () {
      apply(html.getAttribute("data-lang") === "ar" ? "en" : "ar");
    });
  }

  var menu = document.getElementById("menuToggle");
  var nav = document.getElementById("nav");
  if (menu && nav) {
    menu.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") nav.classList.remove("open");
    });
  }

  // Real community count from the public issue labels. Hidden when unavailable.
  var countNode = document.getElementById("memberCount");
  if (countNode && window.fetch) {
    fetch(
      "https://api.github.com/repos/hopaa20/HopaaCode-UME/issues?labels=member&state=all&per_page=100",
      { headers: { Accept: "application/vnd.github+json" } },
    )
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (issues) {
        if (!Array.isArray(issues)) return;
        var count = issues.filter(function (issue) {
          return !issue.pull_request;
        }).length;
        if (count <= 0) return;
        var lang = html.getAttribute("data-lang") || "en";
        countNode.textContent = (I18N[lang] || I18N.en)["members.countValue"].replace(
          "{count}",
          String(count),
        );
      })
      .catch(function () {
        /* Keep the neutral text; never invent a member count. */
      });
  }
})();
