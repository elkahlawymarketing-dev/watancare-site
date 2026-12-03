import type { Metadata } from "next";
import Link from "next/link";
import { WatanCareLogo } from "../WatanCareLogo";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | وطن كير",
  description:
    "سياسة خصوصية وطن كير: كيف نجمع بياناتك الشخصية والصحية ونستخدمها ونحميها، بما يتوافق مع نظام حماية البيانات الشخصية في المملكة العربية السعودية.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "سياسة الخصوصية | وطن كير",
    description:
      "كيف نجمع بياناتك ونستخدمها ونحميها في وطن كير للرعاية الصحية المنزلية.",
    url: "/privacy",
    type: "article",
  },
};

const toc = [
  { id: "intro", n: "٠١", t: "مقدمة" },
  { id: "collect", n: "٠٢", t: "البيانات التي نجمعها" },
  { id: "use", n: "٠٣", t: "كيف نستخدم بياناتك" },
  { id: "basis", n: "٠٤", t: "الأساس النظامي للمعالجة" },
  { id: "share", n: "٠٥", t: "مشاركة البيانات" },
  { id: "cookies", n: "٠٦", t: "ملفات تعريف الارتباط" },
  { id: "security", n: "٠٧", t: "أمن البيانات" },
  { id: "retention", n: "٠٨", t: "مدة الاحتفاظ" },
  { id: "rights", n: "٠٩", t: "حقوقك" },
  { id: "children", n: "١٠", t: "خصوصية الأطفال" },
  { id: "changes", n: "١١", t: "التعديلات على السياسة" },
  { id: "contact", n: "١٢", t: "تواصل معنا" },
];

function H2({ n, id, children }: { n: string; id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="mb-4 flex scroll-mt-24 items-baseline gap-3 text-xl font-extrabold text-[#163f7e] md:text-2xl"
    >
      <span className="text-sm font-bold text-[#2c9c8e]">{n}</span>
      <span>{children}</span>
    </h2>
  );
}

const Bul = ({ children }: { children: React.ReactNode }) => (
  <li className="relative pr-6 leading-relaxed text-neutral-700 before:absolute before:right-1 before:top-[0.7em] before:h-2 before:w-2 before:rounded-full before:bg-[#2c9c8e]">
    {children}
  </li>
);

export default function PrivacyPage() {
  return (
    <main className="wc-font-ar min-h-screen bg-neutral-100" dir="rtl">
      {/* ── Header ── */}
      <header className="bg-[#163f7e] text-white">
        <div className="mx-auto max-w-3xl px-5 pb-10 pt-8">
          <Link href="/" aria-label="الصفحة الرئيسية" className="inline-block">
            <div className="overflow-hidden rounded-xl bg-white/95 p-1.5 shadow-lg">
              <WatanCareLogo size="sm" />
            </div>
          </Link>

          <span className="mt-7 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-wide">
            وثيقة قانونية
          </span>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">
            سياسة الخصوصية
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
            نوضّح في هذه الوثيقة كيف نجمع بياناتك الشخصية والصحية ونستخدمها ونحميها
            عند استخدامك لخدمات الرعاية الصحية المنزلية من وطن كير.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-xs text-white/70 md:text-sm">
            <span><b className="font-bold text-white/90">آخر تحديث:</b> ٢٦ أغسطس ٢٠٢٦</span>
            <span><b className="font-bold text-white/90">النطاق:</b> watancare.sa وتطبيقاتنا</span>
            <span><b className="font-bold text-white/90">الجهة:</b> شركة وطن كير — السعودية</span>
          </div>
        </div>
      </header>

      {/* ── Body ── */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        {/* TOC */}
        <nav
          aria-label="محتويات السياسة"
          className="mb-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-neutral-400">
            المحتويات
          </p>
          <ol className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
            {toc.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="flex items-baseline gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium text-neutral-600 transition hover:bg-neutral-50 hover:text-[#163f7e]"
                >
                  <span className="text-xs font-bold text-[#2c9c8e]">{s.n}</span>
                  {s.t}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="space-y-9 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm md:p-9">
          <section id="intro">
            <H2 n="٠١" id="intro">مقدمة</H2>
            <p className="mb-3 leading-relaxed text-neutral-700">
              تقدّم <b className="font-bold text-neutral-900">وطن كير</b> خدمات رعاية صحية
              منزلية تشمل التمريض، وزيارات الأطباء، والعلاج الطبيعي، والفحوصات المخبرية،
              ورعاية كبار السن والأطفال. ولأن خدماتنا ذات طبيعة صحية، فإننا نتعامل مع بياناتك
              — بما فيها بياناتك الصحية — بأعلى درجات العناية والسرية.
            </p>
            <p className="leading-relaxed text-neutral-700">
              باستخدامك لموقعنا أو تطبيقاتنا أو طلبك لأيٍّ من خدماتنا، فإنك توافق على
              الممارسات الموضّحة في هذه السياسة. وتلتزم وطن كير بأحكام{" "}
              <b className="font-bold text-neutral-900">نظام حماية البيانات الشخصية</b> (PDPL)
              ولوائحه التنفيذية في المملكة العربية السعودية.
            </p>
          </section>

          <section id="collect">
            <H2 n="٠٢" id="collect">البيانات التي نجمعها</H2>
            <p className="mb-3 leading-relaxed text-neutral-700">
              نجمع البيانات اللازمة لتقديم خدمة آمنة ومناسبة لك، وتنقسم إلى:
            </p>
            <h3 className="mb-2 mt-4 font-bold text-neutral-900">بيانات تقدّمها أنت</h3>
            <ul className="space-y-2">
              <Bul><b className="font-bold text-neutral-900">بيانات الهوية والتواصل:</b> الاسم، رقم الجوال، البريد الإلكتروني، وعند الحاجة رقم الهوية أو الإقامة.</Bul>
              <Bul><b className="font-bold text-neutral-900">بيانات الموقع والعنوان:</b> عنوان المنزل أو موقع الزيارة لتمكين وصول فريق الرعاية والسائق.</Bul>
              <Bul><b className="font-bold text-neutral-900">البيانات الصحية:</b> الحالة الطبية، الأعراض، التاريخ المرضي، الأدوية، ونتائج الفحوصات — بالقدر اللازم لتقديم الخدمة.</Bul>
              <Bul><b className="font-bold text-neutral-900">بيانات الدفع:</b> تفاصيل عملية الدفع، وتُعالَج بيانات البطاقة عبر مزوّدي دفع معتمدين ولا نخزّن أرقام البطاقات لدينا.</Bul>
            </ul>
            <h3 className="mb-2 mt-5 font-bold text-neutral-900">بيانات نجمعها تلقائيًا</h3>
            <ul className="space-y-2">
              <Bul><b className="font-bold text-neutral-900">بيانات الاستخدام والجهاز:</b> نوع الجهاز والمتصفّح، ونظام التشغيل، وصفحات الموقع التي تزورها.</Bul>
              <Bul><b className="font-bold text-neutral-900">ملفات تعريف الارتباط:</b> لتحسين تجربتك وتذكّر تفضيلاتك (انظر البند رقم ٦).</Bul>
            </ul>
          </section>

          <section id="use">
            <H2 n="٠٣" id="use">كيف نستخدم بياناتك</H2>
            <p className="mb-3 leading-relaxed text-neutral-700">نستخدم بياناتك للأغراض التالية فقط:</p>
            <ul className="space-y-2">
              <Bul>تقديم خدمات الرعاية المطلوبة وتنسيق الزيارات وتحديد فريق الرعاية المناسب.</Bul>
              <Bul>التواصل معك لتأكيد المواعيد وإرسال التنبيهات والمتابعة بعد الخدمة.</Bul>
              <Bul>معالجة المدفوعات وإصدار الفواتير.</Bul>
              <Bul>تحسين جودة خدماتنا وموقعنا، وتقييم أداء مقدّمي الرعاية.</Bul>
              <Bul>الالتزام بالمتطلبات النظامية والصحية والرقابية في المملكة.</Bul>
              <Bul>حمايتك وحمايتنا من الاحتيال وسوء الاستخدام.</Bul>
            </ul>
          </section>

          <section id="basis">
            <H2 n="٠٤" id="basis">الأساس النظامي للمعالجة</H2>
            <p className="leading-relaxed text-neutral-700">
              نعالج بياناتك بناءً على أحد الأسس النظامية التالية:{" "}
              <b className="font-bold text-neutral-900">موافقتك</b>، أو{" "}
              <b className="font-bold text-neutral-900">تنفيذ عقد الخدمة</b> معك، أو{" "}
              <b className="font-bold text-neutral-900">الالتزام بمتطلب نظامي</b>، أو{" "}
              <b className="font-bold text-neutral-900">حماية مصلحة حيوية</b> تتعلق بصحتك
              وسلامتك. أما بياناتك الصحية فلا نعالجها إلا للأغراض الصحية المباشرة وبموافقتك.
            </p>
          </section>

          <section id="share">
            <H2 n="٠٥" id="share">مشاركة البيانات</H2>
            <p className="mb-3 leading-relaxed text-neutral-700">
              لا نبيع بياناتك الشخصية إطلاقًا. وقد نشاركها في أضيق الحدود مع:
            </p>
            <ul className="space-y-2">
              <Bul><b className="font-bold text-neutral-900">فرق الرعاية:</b> الأطباء والممرضون والأخصائيون المكلّفون بخدمتك، بالقدر اللازم لتقديم الرعاية.</Bul>
              <Bul><b className="font-bold text-neutral-900">السائقون ومنسّقو العمليات:</b> بيانات العنوان والتواصل فقط لتنفيذ الزيارة.</Bul>
              <Bul><b className="font-bold text-neutral-900">مزوّدو الدفع:</b> لإتمام العمليات المالية بشكل آمن.</Bul>
              <Bul><b className="font-bold text-neutral-900">الجهات المخوّلة نظامًا:</b> عند وجود طلب رسمي أو التزام قانوني.</Bul>
            </ul>
            <p className="mt-3 leading-relaxed text-neutral-700">
              ونُلزم جميع من نتعامل معهم بالحفاظ على سرية بياناتك وعدم استخدامها لغير الغرض المحدّد.
            </p>
          </section>

          <section id="cookies">
            <H2 n="٠٦" id="cookies">ملفات تعريف الارتباط (Cookies)</H2>
            <p className="leading-relaxed text-neutral-700">
              نستخدم ملفات تعريف الارتباط والتقنيات المشابهة لتشغيل الموقع، وتذكّر تفضيلاتك،
              وقياس الأداء. يمكنك التحكّم في هذه الملفات أو تعطيلها من إعدادات متصفّحك، مع العلم
              أن تعطيل بعضها قد يؤثّر على بعض وظائف الموقع.
            </p>
          </section>

          <section id="security">
            <H2 n="٠٧" id="security">أمن البيانات</H2>
            <p className="leading-relaxed text-neutral-700">
              نطبّق إجراءات تقنية وتنظيمية لحماية بياناتك، تشمل التشفير أثناء النقل، والتحكّم في
              صلاحيات الوصول، وتقييد الاطّلاع على البيانات الصحية للمخوّلين فقط. ورغم حرصنا
              الشديد، لا يمكن ضمان أمان أي وسيلة نقل عبر الإنترنت بشكل مطلق، ونلتزم بإخطارك
              والجهات المختصة عند وقوع أي حادثة تمسّ بياناتك وفق ما يقتضيه النظام.
            </p>
          </section>

          <section id="retention">
            <H2 n="٠٨" id="retention">مدة الاحتفاظ</H2>
            <p className="leading-relaxed text-neutral-700">
              نحتفظ ببياناتك طوال فترة تقديم الخدمة، وبعدها للمدة اللازمة لاستيفاء الأغراض
              النظامية والمحاسبية والصحية المعمول بها في المملكة. وبعد انتهاء الحاجة إليها، نقوم
              بحذفها أو إخفاء هويتها بشكل آمن.
            </p>
          </section>

          <section id="rights">
            <H2 n="٠٩" id="rights">حقوقك</H2>
            <p className="mb-3 leading-relaxed text-neutral-700">
              وفقًا لنظام حماية البيانات الشخصية، لك الحقوق التالية فيما يخص بياناتك:
            </p>
            <ul className="space-y-2">
              <Bul><b className="font-bold text-neutral-900">حق العلم</b> بكيفية جمع بياناتك والغرض منها.</Bul>
              <Bul><b className="font-bold text-neutral-900">حق الوصول</b> إلى بياناتك والحصول على نسخة منها.</Bul>
              <Bul><b className="font-bold text-neutral-900">حق التصحيح</b> للبيانات غير الدقيقة أو غير المكتملة.</Bul>
              <Bul><b className="font-bold text-neutral-900">حق الحذف</b> عند انتفاء الحاجة إليها أو سحب موافقتك.</Bul>
              <Bul><b className="font-bold text-neutral-900">حق سحب الموافقة</b> في أي وقت، دون أثر رجعي على ما تمّت معالجته.</Bul>
            </ul>
            <div className="mt-4 rounded-xl border-r-4 border-[#2c9c8e] bg-neutral-50 p-4 text-sm leading-relaxed text-neutral-700">
              لممارسة أيٍّ من هذه الحقوق، تواصل معنا عبر البيانات الواردة في البند رقم ١٢. سنستجيب
              لطلبك خلال المدة النظامية، وقد نطلب التحقّق من هويتك حمايةً لبياناتك.{" "}
              <b className="font-bold text-[#163f7e]">ولك أيضًا حق تقديم شكوى للجهة المختصة</b> إذا
              رأيت أن معالجتنا لبياناتك تخالف النظام.
            </div>
          </section>

          <section id="children">
            <H2 n="١٠" id="children">خصوصية الأطفال</H2>
            <p className="leading-relaxed text-neutral-700">
              عند تقديم خدمات لطفل أو قاصر، تتم بموافقة وليّ الأمر أو الوصيّ وإشرافه، ونعالج
              بيانات الطفل الصحية بالقدر اللازم لتقديم الرعاية فقط.
            </p>
          </section>

          <section id="changes">
            <H2 n="١١" id="changes">التعديلات على السياسة</H2>
            <p className="leading-relaxed text-neutral-700">
              قد نحدّث هذه السياسة من وقت لآخر لتواكب تطوّر خدماتنا أو المتطلبات النظامية. وسننشر
              النسخة المحدّثة على هذه الصفحة مع تعديل تاريخ «آخر تحديث» أعلاه، ونوصيك بمراجعتها
              دوريًا.
            </p>
          </section>

          <section id="contact">
            <H2 n="١٢" id="contact">تواصل معنا</H2>
            <p className="mb-4 leading-relaxed text-neutral-700">
              لأي استفسار حول خصوصيتك أو لممارسة حقوقك، يسعدنا تواصلك معنا:
            </p>
            <div className="overflow-hidden rounded-xl border border-neutral-200">
              <dl className="divide-y divide-neutral-200 text-sm">
                <div className="flex gap-3 p-3">
                  <dt className="w-32 shrink-0 font-bold text-neutral-500">البريد الإلكتروني</dt>
                  <dd>
                    <a href="mailto:privacy@watancare.sa" className="font-bold text-[#163f7e] hover:underline">
                      privacy@watancare.sa
                    </a>
                  </dd>
                </div>
                <div className="flex gap-3 p-3">
                  <dt className="w-32 shrink-0 font-bold text-neutral-500">الموقع</dt>
                  <dd>
                    <Link href="/" className="font-bold text-[#163f7e] hover:underline">watancare.sa</Link>
                  </dd>
                </div>
                <div className="flex gap-3 p-3">
                  <dt className="w-32 shrink-0 font-bold text-neutral-500">الجهة</dt>
                  <dd className="text-neutral-800">شركة وطن كير للرعاية الصحية المنزلية</dd>
                </div>
                <div className="flex gap-3 p-3">
                  <dt className="w-32 shrink-0 font-bold text-neutral-500">النطاق الجغرافي</dt>
                  <dd className="text-neutral-800">المملكة العربية السعودية</dd>
                </div>
              </dl>
            </div>
          </section>
        </article>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500">
          <span>© ٢٠٢٦ وطن كير · WatanCare — جميع الحقوق محفوظة.</span>
          <Link href="/" className="font-bold text-[#163f7e] hover:underline">
            العودة للرئيسية ←
          </Link>
        </div>
      </div>
    </main>
  );
}
