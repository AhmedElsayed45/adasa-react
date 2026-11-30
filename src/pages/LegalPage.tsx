import { useEffect } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";

interface LegalSection {
  title: string;
  paragraphs?: string[];
  list?: string[];
  listLabel?: string;
}

const privacy: LegalSection[] = [
  {
    title: "مقدمة",
    paragraphs: [
      "مرحباً بك في عدسة. نحن نحترم خصوصيتك وملتزمون بحماية بياناتك الشخصية. ستعلمك سياسة الخصوصية هذه بكيفية العناية ببياناتك الشخصية عند زيارة موقعنا وتخبرك عن حقوق الخصوصية الخاصة بك.",
    ],
  },
  {
    title: "المعلومات التي نجمعها",
    list: [
      "بيانات الهوية: تشمل الاسم الأول، الاسم الأخير، اسم المستخدم أو معرف مشابه.",
      "بيانات الاتصال: تشمل عنوان البريد الإلكتروني.",
      "البيانات التقنية: تشمل عنوان IP، نوع المتصفح، المنطقة الزمنية، ونظام التشغيل.",
      "بيانات الاستخدام: تشمل معلومات حول كيفية استخدامك لموقعنا وخدماتنا.",
    ],
  },
  {
    title: "كيف نستخدم معلوماتك",
    list: [
      "لتقديم خدمتنا والحفاظ عليها",
      "لإخطارك بالتغييرات في خدمتنا",
      "لتقديم دعم العملاء",
      "لجمع تحليلات أو معلومات قيمة لتحسين خدمتنا",
      "لمراقبة استخدام خدمتنا",
      "لاكتشاف ومنع ومعالجة المشاكل التقنية",
    ],
  },
  {
    title: "ملفات تعريف الارتباط",
    paragraphs: [
      "نستخدم ملفات تعريف الارتباط وتقنيات التتبع المشابهة لتتبع النشاط على موقعنا. يمكنك توجيه متصفحك لرفض جميع ملفات تعريف الارتباط أو للإشارة عند إرسال ملف تعريف ارتباط. ومع ذلك، إذا لم تقبل ملفات تعريف الارتباط، فقد لا تتمكن من استخدام بعض أجزاء موقعنا.",
    ],
  },
  {
    title: "أمان البيانات",
    paragraphs: [
      "لقد وضعنا تدابير أمنية مناسبة لمنع فقدان بياناتك الشخصية أو استخدامها أو الوصول إليها بشكل غير مصرح به عن طريق الخطأ. نحن نحد الوصول إلى بياناتك الشخصية لأولئك الذين لديهم حاجة عملية للمعرفة.",
    ],
  },
  {
    title: "حقوقك",
    list: [
      "طلب الوصول إلى بياناتك الشخصية",
      "طلب تصحيح بياناتك الشخصية",
      "طلب مسح بياناتك الشخصية",
      "الاعتراض على معالجة بياناتك الشخصية",
      "طلب تقييد معالجة بياناتك الشخصية",
      "الحق في سحب الموافقة",
    ],
  },
  {
    title: "تواصل معنا",
    paragraphs: [
      "إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا:",
    ],
  },
];

const terms: LegalSection[] = [
  {
    title: "الموافقة على الشروط",
    paragraphs: [
      "بالوصول أو استخدام عدسة، فإنك توافق على الالتزام بشروط الخدمة هذه وجميع القوانين واللوائح المعمول بها. إذا لم توافق على أي من هذه الشروط، فأنت ممنوع من استخدام هذا الموقع أو الوصول إليه.",
    ],
  },
  {
    title: "رخصة الاستخدام",
    paragraphs: [
      "يُمنح الإذن للوصول المؤقت إلى المواد على موقع عدسة للعرض الشخصي غير التجاري فقط. هذا منح ترخيص وليس نقل ملكية.",
    ],
    listLabel: "بموجب هذا الترخيص لا يجوز لك:",
    list: [
      "تعديل أو نسخ المواد",
      "استخدام المواد لأي غرض تجاري أو للعرض العام",
      "محاولة فك أو عكس هندسة أي برنامج على الموقع",
      "إزالة أي حقوق نشر أو علامات ملكية من المواد",
      "نقل المواد إلى شخص آخر أو نسخها على أي خادم آخر",
    ],
  },
  {
    title: "إخلاء المسؤولية",
    paragraphs: [
      'المواد الموجودة على موقع عدسة مقدمة على أساس "كما هي". عدسة لا يقدم أي ضمانات، صريحة أو ضمنية، ويخلي مسؤوليته من جميع الضمانات الأخرى.',
    ],
  },
  {
    title: "القيود",
    paragraphs: [
      "في أي حال من الأحوال، لن يكون عدسة أو مورديه مسؤولين عن أي أضرار ناتجة عن استخدام أو عدم القدرة على استخدام المواد على الموقع.",
    ],
  },
  {
    title: "محتوى المستخدم",
    paragraphs: [
      "إذا نشرت محتوى على موقعنا (مثل التعليقات)، فإنك تمنحنا ترخيصاً غير حصري وعالمي ومجاني لاستخدام هذا المحتوى وإعادة إنتاجه وتعديله وتوزيعه.",
    ],
    listLabel: "يجب ألا يكون محتواك:",
    list: [
      "أن يكون تشهيرياً أو فاحشاً أو مسيئاً",
      "انتهاك حقوق الملكية الفكرية للآخرين",
      "احتواء فيروسات أو أكواد ضارة",
      "انتهاك أي قوانين أو لوائح معمول بها",
      "الإعلان عن منتجات أو خدمات غير مصرح بها",
    ],
  },
  {
    title: "التعديلات",
    paragraphs: [
      "قد يراجع عدسة شروط الخدمة هذه في أي وقت دون إشعار. باستخدام هذا الموقع، فإنك توافق على الالتزام بالنسخة الحالية من شروط الخدمة.",
    ],
  },
  {
    title: "معلومات الاتصال",
    paragraphs: [
      "إذا كان لديك أي أسئلة حول شروط الخدمة هذه، يرجى التواصل معنا:",
    ],
  },
];

export default function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const isPrivacy = kind === "privacy";
  const title = isPrivacy ? "سياسة الخصوصية" : "شروط الخدمة";
  const sections = isPrivacy ? privacy : terms;
  useEffect(() => {
    document.title = `${title} | عدسة`;
  }, [title]);

  return (
    <div className={`legal-page ${isPrivacy ? "privacy-page" : "terms-page"}`}>
      <header className="legal-heading grid-background">
        <div
          className={`ambient ${isPrivacy ? "ambient-orange" : "ambient-yellow"}`}
        />
        <div className="container">
          <nav aria-label="مسار الصفحة">
            <Link to="/">الرئيسية</Link>
            <Icon name="chevron" size={16} />
            <span>{title}</span>
          </nav>
          <div className="legal-page-icon">
            <Icon name={isPrivacy ? "lock" : "document"} size={32} />
          </div>
          <h1>{title}</h1>
          <p>آخر تحديث: 15 يناير 2026</p>
        </div>
      </header>
      <div className="container legal-content">
        <div className="legal-notice">
          <Icon name={isPrivacy ? "shield" : "warning"} size={24} />
          <div>
            <h3>{isPrivacy ? "خصوصيتك تهمنا" : "إشعار مهم"}</h3>
            <p>
              {isPrivacy
                ? "نحن ملتزمون بحماية معلوماتك الشخصية والشفافية بشأن ما نجمعه."
                : "يرجى قراءة شروط الخدمة هذه بعناية قبل استخدام موقعنا. بالوصول أو استخدام عدسة، فإنك توافق على الالتزام بهذه الشروط."}
            </p>
          </div>
        </div>
        {sections.map((section, index) => (
          <section className="legal-section" key={section.title}>
            <h2>
              <span>{index + 1}</span>
              {section.title}
            </h2>
            <div className="legal-section-body">
              {section.paragraphs?.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {section.listLabel && (
                <p className="legal-list-label">{section.listLabel}</p>
              )}
              {section.list && (
                <ul>
                  {section.list.map((text) => (
                    <li key={text}>
                      <Icon
                        name={isPrivacy ? "check-circle" : "close"}
                        size={20}
                      />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              )}
              {index === sections.length - 1 && (
                <a className="legal-email" href="mailto:hello@adasah.com">
                  <Icon name="mail" strokeWidth={2} />
                  hello@adasah.com
                </a>
              )}
            </div>
          </section>
        ))}
        <div className="legal-end">
          <p>
            باستخدام موقعنا، فإنك توافق على {title} هذه. انظر أيضاً{" "}
            <Link to={isPrivacy ? "/terms" : "/privacy"}>
              {isPrivacy ? "شروط الخدمة" : "سياسة الخصوصية"}
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
