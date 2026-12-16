export default function Home() {
  return (
    <main className="shell">
      <header className="topbar"><div className="brand"><span className="mark">✉</span><span>IRAQ MAIL</span></div><span className="tag">خصوصيتك أولاً</span></header>
      <section className="hero">
        <p className="eyebrow">بريد إلكتروني مستقل</p>
        <h1>بريدك الإلكتروني.<br/><em>مفاتيحك بيدك.</em></h1>
        <p className="intro">منصة بريد مفتوحة المصدر، مع تشفير اختياري من الطرف إلى الطرف وتحليل أمني محلي على جهازك.</p>
        <div className="actions"><a className="primary" href="#security">استكشف الحماية</a><a className="secondary" href="https://github.com/Moh07tt/iraq-mail-cloudflare">المصدر المفتوح</a></div>
      </section>
      <section id="security" className="features">
        <article><span>01</span><h2>تشفير اختياري</h2><p>تُشفّر الرسائل المتوافقة على جهاز المرسل ولا تُفك إلا عند المستلم.</p></article>
        <article><span>02</span><h2>استرداد بمفتاحك</h2><p>نسخة احتياطية مشفرة؛ مفتاح الاسترداد يبقى مع المستخدم ولا يُرفع إلى الخادم.</p></article>
        <article><span>03</span><h2>فحص محلي</h2><p>تحليل الروابط والمرفقات على جهازك، دون إرسال محتوى الرسائل إلى خدمة تحليل خارجية.</p></article>
      </section>
      <footer>نسخة تأسيسية تجريبية · لا تُستخدم لإرسال بريد حقيقي بعد</footer>
    </main>
  );
}
