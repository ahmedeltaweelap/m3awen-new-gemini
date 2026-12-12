// js/judicial-tools.js — الأدوات القضائية التفاعلية ولوحة القيادات التنفيذية (طبعة 2026)

window.openJudicialToolsModal = function() {
    const modal = document.getElementById('judicialToolsModal');
    if (modal) {
        modal.classList.remove('hidden');
        switchJToolTab('jtool-decision');
        runDecisionTree();
        calculateJudicialDeadline();
    }
};

window.switchJToolTab = function(tabId) {
    document.querySelectorAll('.jtool-pane').forEach(p => p.classList.add('hidden'));
    document.getElementById(tabId)?.classList.remove('hidden');
    document.querySelectorAll('.jtool-btn').forEach(b => {
        b.classList.toggle('bg-judicial-900', b.dataset.target === tabId);
        b.classList.toggle('text-judicial-gold', b.dataset.target === tabId);
        b.classList.toggle('bg-white', b.dataset.target !== tabId);
        b.classList.toggle('text-slate-700', b.dataset.target !== tabId);
    });
};

// 1. أداة القرار السريع (Decision Tree)
window.runDecisionTree = function() {
    const q1 = document.getElementById('dt_q1')?.value;
    const q2 = document.getElementById('dt_q2')?.value;
    const q3 = document.getElementById('dt_q3')?.value;
    const out = document.getElementById('dt_result');
    if (!out) return;

    let title = "", color = "border-emerald-500 bg-emerald-50", details = "";

    if (q1 === 'art210') {
        title = "🔴 إحالة وجوبية للمحكمة التأديبية (المادة 210 المعدلة بالقرار 517/2026)";
        color = "border-red-600 bg-red-50";
        details = "يلتزم مدير النيابة بإرسال القضية وجوباً إلى فرع الدعوى التأديبية المختص متى شكلت الواقعة إحدى الجرائم الـ 12 الواردة بالمادة 210 (الرشوة، الاختلاس، التزوير، الآداب، المخدرات، الوفاة/العاهة، البناء م 99، تراخي الإزالات، الجماعات المحظورة، الشائعات، هتك العرض، ذوي الإعاقة، السلع التموينية) حتى لو رأت النيابة الحفظ لعدم الأهمية أو الجزاء.";
    } else if (q2 === 'need_request') {
        title = "🟡 يتوقف التحقيق على ورود طلب كتابي أو إذن مسبق (المواد 62 و64 و65)";
        color = "border-amber-500 bg-amber-50";
        details = "لا يجوز البدء في التحقيق مع هذه الفئة (أعضاء تدريس الأزهر، العاملون بالجامعات من غير التدريس، قيادات القطاع العام، الشركات القابضة، أو أعضاء النواب والشيوخ) إلا بعد ورود الطلب/الإذن الرسمي. تُحفظ الشكوى مؤقتاً دون قيد إذا لم يرد الطلب خلال أسبوعين (م 64)، ولا يُقرر عدم الاختصاص الولائي دون سند صريح (م 46 مكرراً).";
    } else if (q3 === 'personal_hifz') {
        title = "🔵 وجوب استدعاء الشاكي قبل التصرف وإخطاره بعده (المادة 58 المعدلة)";
        color = "border-blue-600 bg-blue-50";
        details = "لأن الشكوى متعلقة بمصلحة شخصية للشاكي وانتهى التحقيق لعدم الصحة أو عدم المخالفة: (1) يُطلب الشاكي للحضور خلال 15 يوماً قبل التصرف لسماع تعقيبه. (2) بعد صدور قرار الحفظ الإداري يُخطر بالنتيجة خلال 15 يوماً دون إفشاء تفاصيل التحقيق، ولا يبدأ ميعاد الـ 60 يوماً لطلب إعادة النظر إلا من تاريخ الإخطار (م 40 لجان).";
    } else {
        title = "🟢 مسار التصرف الاعتيادي (المادة 207 و227 وقرار 518/2026)";
        color = "border-emerald-600 bg-emerald-50";
        details = "يُعرض التصرف وفق درجة المتهم: لمدير النيابة سلطة الحفظ القطعي والمؤقت (عدا عدم الأهمية) لشاغلي درجة كبير فما دون من الخاضعين للخدمة المدنية، مع إدراج الرقم القومي وجوباً (قرار 172/2025) في حالات الجزاء أو الحفظ لعدم الأهمية أو الإحالة للمحكمة.";
    }

    out.className = `p-4 rounded-xl border-2 ${color} space-y-1.5`;
    out.innerHTML = `<h4 class="font-extrabold text-sm text-judicial-900">${title}</h4><p class="text-xs leading-relaxed text-slate-800">${details}</p>`;
};

// 2. حاسبة المواعيد الحاكمة (الـ 11 ميعاداً في مرشد التعليمات 2026)
window.calculateJudicialDeadline = function() {
    const type = document.getElementById('dl_type')?.value || '7_inspect';
    const startVal = document.getElementById('dl_start')?.value;
    const resBox = document.getElementById('dl_result');
    if (!resBox) return;

    const rules = {
        '7_inspect': { days: 7, label: "أسبوع على الأكثر للاطلاع على الأوراق وتلخيصها (م 67)" },
        '7_upload': { days: 7, label: "فوراً، وبحد أقصى أسبوع عند وجود عائق لرفع التحقيق رقمياً (م 66)" },
        '30_entity': { days: 30, label: "شهر على الأكثر لورود تقرير الجهة في الشكوى الشخصية (م 57 مكرراً)" },
        '15_complainant': { days: 15, label: "15 يوماً لحضور الشاكي وإثبات تعقيبه قبل الحفظ (م 58)" },
        '15_notify': { days: 15, label: "15 يوماً لإخطار الشاكي بقرار الحفظ الإداري (م 58)" },
        '60_review': { days: 60, label: "60 يوماً لطلب إعادة النظر في الحفظ أو التظلم من القرار التأديبي (م 40 و51 لجان)" },
        '30_correct': { days: 30, label: "شهر على الأكثر لتصحيح الإجراء الذي طلبته لجنة التظلمات (م 66 لجان)" }
    };

    const r = rules[type];
    if (!startVal) {
        resBox.innerHTML = `<span class="text-slate-600">اختر تاريخ البدء لحساب آخر موعد قانوني لـ: <strong>${r.label}</strong></span>`;
        return;
    }
    const d = new Date(startVal);
    d.setDate(d.getDate() + r.days);
    const formatted = d.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    resBox.innerHTML = `
        <div class="text-xs text-slate-600">${r.label}</div>
        <div class="text-base font-extrabold text-emerald-800 mt-1">📅 آخر موعد قانوني: ${formatted}</div>`;
};

// 3. قائمة الفحص الختامي لتجنب المآخذ القضائية
window.updateChecklistScore = function() {
    const all = document.querySelectorAll('.pre-sub-chk');
    const checked = document.querySelectorAll('.pre-sub-chk:checked').length;
    const bar = document.getElementById('preSubScoreBadge');
    if (bar) {
        bar.innerText = `جاهزية المذكرة: ${checked} / ${all.length}`;
        bar.className = checked === all.length
            ? "bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold"
            : "bg-amber-500 text-judicial-950 px-3 py-1 rounded-full text-xs font-bold";
    }
};

// 4. لوحة الإحصائيات التنفيذية للعرض أمام القيادات + جاهزية الاستضافة السيادية
window.renderExecutiveDashboard = function(db) {
    const cont = document.getElementById('adm-exec');
    if (!cont || !db) return;
    const members = db.members || [];
    const approved = members.filter(m => m.status === 'approved' || m.role === 'super_admin' || m.role === 'admin').length;
    const pending = members.filter(m => m.status === 'pending').length;
    const workplaces = new Set(members.map(m => (m.workplace || '').trim()).filter(Boolean)).size;
    const totalContent = (db.library?.length || 0) + (db.jurisdictions?.length || 0) + (db.defenses?.length || 0) + (db.checklists?.length || 0) + (db.forms?.length || 0) + (db.qayds?.length || 0) + (db.tacticsSeries?.length || 0);

    cont.innerHTML = `
        <div class="space-y-4">
            <div class="bg-judicial-900 text-white p-4 rounded-2xl border-2 border-judicial-gold flex flex-wrap justify-between items-center gap-3">
                <div>
                    <h3 class="font-serif text-lg font-bold text-judicial-gold">لوحة الإحصائيات التنفيذية — منصة «المُـعَـاوِن»</h3>
                    <p class="text-xs text-slate-300">ملخص الأداء المؤسسي والجاهزية التشريعية والتقنية للعرض أمام قيادات الهيئة</p>
                </div>
                <span class="bg-emerald-900/90 text-emerald-300 border border-emerald-400/50 px-3 py-1 rounded-full text-xs font-bold">
                    <i class="fa-solid fa-server ml-1"></i> معمارية 8 Shards — جاهزة للاستضافة السيادية (On-Premise Ready)
                </span>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div class="bg-white p-4 rounded-xl border-2 border-slate-200 text-center">
                    <div class="text-2xl font-extrabold text-judicial-900">${approved}</div>
                    <div class="text-xs font-bold text-slate-500 mt-1">عضو نيابة معتمد</div>
                </div>
                <div class="bg-white p-4 rounded-xl border-2 border-amber-300 text-center">
                    <div class="text-2xl font-extrabold text-amber-700">${pending}</div>
                    <div class="text-xs font-bold text-slate-500 mt-1">طلبات قيد المراجعة</div>
                </div>
                <div class="bg-white p-4 rounded-xl border-2 border-emerald-300 text-center">
                    <div class="text-2xl font-extrabold text-emerald-700">${workplaces}</div>
                    <div class="text-xs font-bold text-slate-500 mt-1">نيابة وجهة عمل مستفيدة</div>
                </div>
                <div class="bg-white p-4 rounded-xl border-2 border-blue-300 text-center">
                    <div class="text-2xl font-extrabold text-blue-800">${totalContent}</div>
                    <div class="text-xs font-bold text-slate-500 mt-1">مادة علمية وإجرائية موثقة</div>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div class="bg-slate-50 p-4 rounded-xl border space-y-2">
                    <h4 class="font-extrabold text-judicial-900 border-b pb-1.5"><i class="fa-solid fa-layer-group text-judicial-gold ml-1"></i> توزيع الرصيد العلمي الموثق (8 Shards)</h4>
                    <div class="grid grid-cols-2 gap-2">
                        <div class="bg-white p-2 rounded border flex justify-between"><span>المكتبة والكتب:</span><strong>${db.library?.length || 0}</strong></div>
                        <div class="bg-white p-2 rounded border flex justify-between"><span>قواعد البوصلة:</span><strong>${db.jurisdictions?.length || 0}</strong></div>
                        <div class="bg-white p-2 rounded border flex justify-between"><span>الحيثيات والدفوع:</span><strong>${db.defenses?.length || 0}</strong></div>
                        <div class="bg-white p-2 rounded border flex justify-between"><span>قوائم التحقيق:</span><strong>${db.checklists?.length || 0}</strong></div>
                        <div class="bg-white p-2 rounded border flex justify-between"><span>النماذج والمآخذ:</span><strong>${db.forms?.length || 0}</strong></div>
                        <div class="bg-white p-2 rounded border flex justify-between"><span>قوالب القيود:</span><strong>${db.qayds?.length || 0}</strong></div>
                    </div>
                </div>
                <div class="bg-emerald-50/70 p-4 rounded-xl border border-emerald-300 space-y-2">
                    <h4 class="font-extrabold text-emerald-950 border-b border-emerald-200 pb-1.5"><i class="fa-solid fa-shield-halved text-emerald-700 ml-1"></i> قابلية الاستضافة السيادية (On-Premise Ready)</h4>
                    <ul class="space-y-1.5 text-slate-700 list-disc list-inside leading-relaxed">
                        <li><strong>فصل طبقة البيانات:</strong> الاتصال بقاعدة البيانات معزول بالكامل في ملف <code>js/firebase-service.js</code>، مما يسمح بنقل المنصة لخوادم الهيئة الداخلية (Intranet / SQL / REST) دون تعديل الواجهة.</li>
                        <li><strong>تصدير واسترداد فوري:</strong> دعم كامل للنسخ الاحتياطي والاسترداد بصيغة <code>JSON</code> القياسية لنقل الشظايا الثماني بضغطة زر.</li>
                        <li><strong>حوكمة هرمية:</strong> فصل الصلاحيات بين مدير النظام، المدير المشارك، والمشرف العلمي (مركز الدراسات/المكتب الفني).</li>
                    </ul>
                </div>
            </div>
        </div>`;
};
