---
layout: ../../layouts/Guide.astro
lang: ar
title: "تحقّق من مفاتيح البيتكوين بنفسك، بحاسبة HTML | بيتكوين 21"
h1: "تحقّق من مفاتيح البيتكوين بنفسك، بحاسبة HTML."
lead: "دليل إلى EntropyLab، حاسبة بيتكوين مجانية في صفحة ويب واحدة، وإلى أداة إيان كولمان، وهي أقدم منها وتصلح للتحقق نفسه: ماذا تفعلان، وكيف تستخدمهما بأمان، وماذا تثبتان لك."
authors: ["Bamskki", "Mr.Hodl"]
credit: "بكيبورد Bamskki، مستوحى من مقالات Mr.Hodl، ومراجعة Claude Opus 5.5"
written: "31 ديسمبر 2026"
updated: "كتبناه لإصدار EntropyLab v1.1.134"
description: "ما هي حاسبة البيتكوين التي تعمل دون اتصال، وكيف تتحقق برميات النرد والكلمات والبصمة والعناوين في EntropyLab، أو بأداة إيان كولمان."
altHref: /en/academy/html-calculator/
image: /og/html-calculator.jpg
imageAlt: "بيتكوين 21: تحقّق من مفاتيح البيتكوين بنفسك، بحاسبة HTML"
---

## ما هي حاسبة HTML

حاسبة HTML ملف واحد تنزّله وتتحقق منه وتفتحه في متصفح الإنترنت. لا تحتاج إلى خادم، ولا إلى تثبيت، ولا إلى حساب. تعطيها مدخلًا، مثل رميات النرد أو كلمات عبارة الاسترداد (seed)، فتجري حسابات البيتكوين: المدخل نفسه يعطي النتيجة نفسها في كل مرة، وعلى أي جهاز.

وهذا سبب فائدتها: تستطيع أن تتحقق من عمل محفظتك بدل أن تثق به. انسخ الملف أولًا إلى جهاز غير متصل بالإنترنت ويبقى غير متصل، مثل هاتف احتياطي تخصّصه لهذا فقط. على ذلك الجهاز تستطيع أن تكتب ما عندك أصلًا، مثل كلمات عبارة الاسترداد، أو عبارة المرور، أو رميات النرد التي صنعت منها عبارتك، أو النسخة الاحتياطية لمحفظة متعددة التواقيع (multisig)، ثم تقارن ما يخرج منها بما تعرضه محفظتك: الكلمات، والبصمة، وأول العناوين. فإن تطابقت، فنسختك الاحتياطية هي فعلًا مفتاح تلك المحفظة. وحين تنتهي، اضغط زر الإطفاء الأحمر في أعلى الصفحة واختر **<bdi>End Session</bdi>**: يمحو هذا كل كلمة ومفتاح من الصفحة ويغلقها. ثم أغلق المتصفح أيضًا، وأبقِ الجهاز غير متصل إلى الأبد، لأن الجهاز نفسه قد يحتفظ بنسخة دون أن يخبرك. أما على أي جهاز آخر، فتدرّب بالأمثلة التي في هذا الدليل فقط.

يتناول هذا الدليل حاسبتين مجانيتين، ويكفيك واحدة منهما:
- **<bdi>[EntropyLab](https://github.com/OogaBoogaX/entropylab)</bdi>** هي الحاسبة الأساسية. وهي جديدة، وتعرض لك كل شيء تقريبًا عن المفتاح: الكلمات، والبصمة، والمفاتيح العامة، والعناوين، وما تحتاج إليه محفظة المراقبة، وتقرأ المحافظ متعددة التواقيع. وليس فيها زر يخترع لك العشوائية. وهي تتطوّر بسرعة كبيرة: أدوات الذكاء الاصطناعي تكتب كل شيفرتها، وتراجع كل تغيير قبل أن يدخل خمسة نماذج ذكاء اصطناعي وفريق يحاول اختراقها (<bdi>red team</bdi>). ويوقّع كل إصدار ثلاثة على الأقل من القائمين عليها الأربعة.
- **[أداة BIP39 من إيان كولمان](https://github.com/iancoleman/bip39)** هي الأداة الكلاسيكية، ويستخدمها الناس منذ نحو عشر سنوات. كتبها مطوّرون وراجعوها بأنفسهم، وأغلب ذلك قبل أن تنتشر أدوات البرمجة بالذكاء الاصطناعي: آخر تغيير فيها كان في أغسطس 2023. تعرض أقل، لكنها تتحقق من الكلمات والعناوين بالدقة نفسها.

|  | EntropyLab | أداة إيان كولمان |
|---|---|---|
| لغة البرمجة | Rust، مع مكتبة الحسابات التي يستخدمها Bitcoin Core | JavaScript |
| أنواع العناوين | من Legacy حتى Taproot | من Legacy حتى Native SegWit، بلا Taproot |
| البصمة الرئيسية (master fingerprint) | نعم | لا |
| ما تصدّره لمحفظة المراقبة | المفتاح العام بصيغتي xpub وzpub، والواصف (descriptor) الكامل | المفتاح العام للحساب فقط |
| زر يخترع لك العشوائية | لا يوجد أبدًا | يوجد، فلا تستخدمه |
| أحدث إصدار | [v1.1.134](https://github.com/OogaBoogaX/entropylab/releases/tag/v1.1.134)، في 30 ديسمبر 2026 | [0.5.6](https://github.com/iancoleman/bip39/releases/tag/0.5.6)، في أغسطس 2023 |

كل واحدة منهما رأي ثانٍ في عمل محفظتك. لا تشترك أي منهما في شيفرة مع محفظتك، فمن المستبعد جدًا أن يقع في الحاسبة الخطأ نفسه الذي قد يقع في محفظتك. يعرض EntropyLab أكثر، ويستخدم الناس أداة إيان كولمان منذ وقت أطول. اختر التي تفضّلها.

## ماذا تستطيع أن تتحقق منه

الحاسبة ليست محفظة. فهي لا تحفظ شيئًا، ولا توقّع أي من الأداتين المعاملات. تبقى عملاتك في تطبيق المحفظة أو جهاز التوقيع الذي تستخدمه. أما الحاسبة فتعطيك طريقة لتتحقق من عمل ذلك الجهاز:
- **أن رمياتك صارت الكلمات الصحيحة.** على جهازك غير المتصل، اكتب في الحاسبة الرميات التي أدخلتها في جهاز التوقيع، وانظر إن كانت تعطيك الكلمات نفسها.
- **أن نسختك الاحتياطية هي الصحيحة.** على جهازك غير المتصل، اكتب الكلمات من نسختك الاحتياطية، وقارن البصمة الرئيسية وأول عنوانين بما تعرضه محفظتك. فإن تطابقت، فمحفظتك تصنع عناوينها من هذه الكلمات، وتستطيع نسختك الاحتياطية أن تعيد إليك عملاتك. افعل هذا مرة واحدة حين تجهّز المحفظة، ومرة أخرى بعد كل استعادة. ولا تحتاج إلى الحاسبة في كل مرة تستلم فيها: إن كان عندك جهاز توقيع، فتحقّق من العنوان على شاشة الجهاز نفسه.
- **ماذا تغيّر عبارة المرور (passphrase).** الكلمات نفسها مع عبارة مرور مختلفة تعطيك محفظة مختلفة ببصمة مختلفة.
- **ماذا تحتاج محفظة المراقبة فقط (watch‑only).** تعرض لك الحاسبة المفتاح العام (xpub أو zpub) والواصف الكامل للمحفظة، وهما ما يحتاج إليه تطبيق المراقبة ليرى رصيدك.

يقول EntropyLab عن نفسه إنه برنامج تجريبي للاختبار والتعلم. وهذا يناسب طريقة استخدامه في هذا الدليل: للتحقق والتعلم، لا لحفظ مدخراتك.

## قاعدة الأمان الوحيدة

**تدرّب بالمثال الذي في هذا الدليل على أي جهاز. أما الكلمات والرميات وعبارة المرور لمحفظة حقيقية، فلا تكتبها إلا في جهاز غير متصل بالإنترنت ويبقى غير متصل.**

عبارة الاسترداد الحقيقية التي تكتبها في هاتف أو حاسوب يتصل بالإنترنت قد تصل إلى أماكن لا تتحكم بها: نسخة احتياطية في السحابة، أو حافظة نسخ تتزامن مع أجهزتك الأخرى، أو إضافة في المتصفح، أو ملف يحفظه النظام دون أن يسألك. و<bdi>EntropyLab</bdi> نفسه يحذّرك من هذا. أما على جهاز لا يتصل بالإنترنت أبدًا، فلا تستطيع أي نسخة من هذه أن تخرج منه.

أسهل جهاز غير متصل هو هاتف Android احتياطي تعيد ضبطه على إعدادات المصنع وتبقيه بعيدًا عن الإنترنت إلى الأبد. ويشرح [دليل التوقيع المعزول](/academy/seed-signing/) تجهيزه خطوة بخطوة، وفي الخطوة 5 منه تستخدم EntropyLab على ذلك الهاتف لتتحقق من الكلمات. ويصلح أيضًا حاسوب قديم تفصله عن الإنترنت. ويشرح القسم التالي كيف تفصل الجهاز.

## كيف تُبقي الجهاز غير متصل

وضع الطيران إعداد، والبرامج تستطيع أن تعيد تشغيله. فحيث تستطيع، أخرج القطع التي تتصل: بطاقة الواي فاي والبلوتوث في الحاسوب المحمول، أو شريحة الاتصال (<bdi>SIM</bdi>) في الهاتف، أو اختر جهازًا ليس فيه اتصال لاسلكي أصلًا. وحيث لا تستطيع، أطفئ الواي فاي والبلوتوث و<bdi>NFC</bdi>، ولا تتصل بأي شبكة أبدًا، واستخدم لوحة مفاتيح بسلك. وبعد أن تكتب في الجهاز كلمات حقيقية، لا تصله بأي شيء بعد ذلك، واشحنه من شاحن الحائط فقط.

## نزّل الملف وتحقق منه

نزّل ملف الحاسبة التي اخترتها على حاسوبك العادي، وتحقق منه، ثم انسخه إلى الجهاز غير المتصل:
- **<bdi>EntropyLab:</bdi>** الملف <bdi>`entropylab.html`</bdi> من [صفحة الإصدار v1.1.134](https://github.com/OogaBoogaX/entropylab/releases/tag/v1.1.134). وبصمته SHA‑256 هي:<br><bdi>`196c3631db359ecd183359cab478a438a8e92876aedfa0c256271ade3a4efb5c`</bdi>
- **أداة إيان كولمان:** الملف <bdi class="nowrap">`bip39-standalone.html`</bdi> من [صفحة الإصدار 0.5.6](https://github.com/iancoleman/bip39/releases/tag/0.5.6)، لا من موقع الأداة. وبصمته SHA‑256 هي:<br><bdi>`129b03505824879b8a4429576e3de6951c8599644c1afcaae80840f79237695a`</bdi>

بصمة SHA‑256 رقم يميّز الملف: إن تغيّر حرف واحد في الملف تغيّرت البصمة كلها. لتحسبها على Mac، افتح تطبيق Terminal واكتب <bdi>`shasum -a 256`</bdi> وبعده مسافة، ثم اسحب الملف إلى النافذة واضغط Enter. وعلى Windows افتح PowerShell واكتب <bdi class="nowrap">`Get-FileHash`</bdi> وبعده مسافة، ثم اسحب الملف إلى النافذة واضغط Enter. بعد ذلك قارن الناتج بالبصمة أعلاه حرفًا حرفًا. فإن اختلفت، فاحذف الملف ونزّله من جديد.

ولا تستخدم موقع preview.entropylab.online لأي شيء حقيقي، فهو يشغّل نسخًا لم تصدر بعد.

## جرّب EntropyLab بالمثال

كل المفاتيح في هذه الصور من رميات مثال مختلَقة. إنها منشورة للجميع، فلا ترسل إليها أي عملات أبدًا. تدرّب بهذه الرميات على أي جهاز:

<bdi>`2464634245255211354122261464541354616312611142563442261421226656115454232543345434431126641415565255`</bdi>

**1. افتح الملف واختر النرد.** افتح <bdi>`entropylab.html`</bdi> في المتصفح. سيطلب منك أولًا أن تؤكد أنك تفهم أنه برنامج تجريبي: اكتب الرقم الذي يطلبه واضغط **<bdi>I Understand</bdi>**. في تبويب **<bdi>Keys</bdi>**، تحت **<bdi>Key Station</bdi>**، اختر **<bdi>Dice rolls</bdi>** وفعّل **<bdi>Secure entry</bdi>**. مع Secure entry تُدخل رمياتك على لوحة أزرار بدل أن تكتبها نصًا في الصفحة، فتبقى نسخ أقل منها في ذاكرة المتصفح.

<figure class="shot">
<a href="/guides/html-calculator/el-secure-entry.webp"><img src="/guides/html-calculator/el-secure-entry.webp" width="883" height="270" loading="lazy" alt="شاشة Key Station في EntropyLab: طريقة الاشتقاق Dice rolls وخيار Secure entry مفعّل." /></a>
<figcaption>اختر <strong><bdi>Dice rolls</bdi></strong> وفعّل <strong><bdi>Secure entry</bdi></strong> قبل أن تكتب أي رمية.</figcaption>
</figure>

**2. اختر طريقة النرد.** كل أداة تحوّل رميات النرد إلى كلمات بطريقتها، فلا تعطي الرميات نفسها الكلمات نفسها في أداتين إلا إذا استخدمتا الطريقة نفسها. تحت **<bdi>Dice roll options</bdi>**:
- **لتتحقق من جهاز توقيع،** اختر الطريقة التي يستخدمها ذلك الجهاز، وعدد الكلمات نفسه الذي صنعه. وأجهزة COLDCARD و<bdi>Cypher Box</bdi> بوضع التوقيع المعزول (Seed‑Signing) و<bdi>SeedSigner</bdi> كلها تستخدم <bdi>**<bdi>Base 10 [1-6] / Hashed rolls</bdi>**</bdi>.
- **لتتبع مثال هذا الدليل،** اختر <bdi>**<bdi>Base 6 [0-5] / Hashed rolls</bdi>**</bdi>.

وفي الحالتين اكتب كل رمية كما سقطت، من 1 إلى 6. وفي طريقة Base 6 تحوّل الأداة كل 6 إلى 0 من تلقاء نفسها.

<figure class="shot">
<a href="/guides/html-calculator/el-dice-mode.webp"><img src="/guides/html-calculator/el-dice-mode.webp" width="889" height="406" loading="lazy" alt="خيارات النرد في EntropyLab: الطريقة Base 10 [1-6] / Hashed rolls، والطريقة Base 6 [0-5] / Hashed rolls وهي المختارة." /></a>
<figcaption>لمثال هذا الدليل اختر <strong><bdi>Base 6 [0-5] / Hashed rolls</bdi></strong>، وهي الطريقة التي تستخدمها أداة إيان كولمان.</figcaption>
</figure>

**3. اكتب الرميات.** اكتب رميات المثال الـ 100 على لوحة الأزرار. يحسب EntropyLab مقدار العشوائية فيها: 100 رمية تعطي نحو 258 بت، وهذا أكثر من 256 بت التي تحملها 24 كلمة. وحين تستخدم نردك أنت، يكفيك أي نرد عادي في غرفة لا كاميرات فيها. اكتب كل رمية كما سقطت تمامًا، ولا تعد رمية لأن رقمها لم يعجبك.

<figure class="shot">
<a href="/guides/html-calculator/el-dice.webp"><img src="/guides/html-calculator/el-dice.webp" width="883" height="645" loading="lazy" alt="لوحة النرد في EntropyLab مع Secure entry: 100 رمية بنحو 258.5 بت، والرميات نفسها لا تظهر على الصفحة." /></a>
<figcaption>مع Secure entry تُدخل كل رمية بضغطة على اللوحة، ولا تظهر الرميات على الصفحة.</figcaption>
</figure>

**4. اقرأ الكلمات.** اضغط **<bdi>Derive Key</bdi>**. يُخفي EntropyLab الكلمات وكل البيانات السرية حتى تطفئ خيار **<bdi>Private data hidden</bdi>**، ويذكّرك ألا تفعل ذلك إلا على جهاز غير متصل. وكلمات المثال الـ 24 تبدأ بـ <bdi>catalog lazy crane</bdi> وتنتهي بـ <bdi>snake</bdi>.

<figure class="shot">
<a href="/guides/html-calculator/el-words.webp"><img src="/guides/html-calculator/el-words.webp" width="889" height="860" loading="lazy" alt="الكلمات الـ24 التي حسبها EntropyLab من رميات المثال، تبدأ بـ catalog lazy crane وتنتهي بـ snake." /></a>
<figcaption>الكلمات الـ 24 التي حسبها EntropyLab من رميات المثال.</figcaption>
</figure>

**5. اقرأ البصمة الرئيسية.** البصمة الرئيسية رمز قصير من 8 حروف وأرقام يدل على محفظتك، وليست سرًا. اكتبها بجانب نسختك الاحتياطية: حين تستعيد الكلمات يومًا ما، تثبت لك البصمة نفسها أنك استعدت المحفظة الصحيحة. بصمة المثال هي <bdi>b708d83f</bdi>. اكتب أي عبارة مرور في الخانة التي فوقها، وانظر كيف تتغير البصمة: عبارة المرور تصنع من الكلمات نفسها محفظة مختلفة تمامًا.

<figure class="shot">
<a href="/guides/html-calculator/el-fingerprint.webp"><img src="/guides/html-calculator/el-fingerprint.webp" width="889" height="620" loading="lazy" alt="EntropyLab يعرض خانة عبارة المرور، والبصمة الرئيسية b708d83f، ونوع العنوان Native SegWit، ومسار الاشتقاق m/84'/0'/0'." /></a>
<figcaption>خانة عبارة المرور، والبصمة الرئيسية (<bdi>b708d83f</bdi>)، ونوع العنوان (Native SegWit)، ومسار الاشتقاق (derivation path) الذي يخبر المحفظة أين تبحث عن عملاتك.</figcaption>
</figure>

**6. انظر إلى ما تصدّره لمحفظة المراقبة.** افتح **<bdi>Watch‑only exports</bdi>**. هنا المفاتيح العامة التي تحتاج إليها محفظة المراقبة فقط: المفتاح العام zpub، والأفضل منه الواصف الكامل للمحفظة، لأنه يحمل البصمة والمسار أيضًا. تستطيع بهما التطبيقات أن ترى رصيدك وتصنع عناوين الاستلام، ولا تستطيع أن تنفق أبدًا.

<figure class="shot">
<a href="/guides/html-calculator/el-watch-only.webp"><img src="/guides/html-calculator/el-watch-only.webp" width="857" height="709" loading="lazy" alt="ما يصدّره EntropyLab للمراقبة فقط من مثال الدليل: المفتاح العام للحساب بصيغتي xpub وzpub، والمفتاح العام لمحفظة متعددة التواقيع، والواصف الكامل للمحفظة." /></a>
<figcaption>المفتاح العام للحساب بصيغتي xpub و<bdi>zpub</bdi>، والمفتاح الذي تحتاج إليه المحفظة متعددة التواقيع (multisig)، والواصف الكامل. كلها عامة.</figcaption>
</figure>

لترى كيف يعمل، الصق الواصف في محفظة للمراقبة فقط. في Sparrow على الحاسوب، اختر **<bdi>File</bdi>** ثم **<bdi>New Wallet</bdi>**، واضغط **<bdi>Edit…</bdi>** بجانب Descriptor، والصق الواصف، واضغط **<bdi>Apply</bdi>**. يعرض Sparrow البصمة نفسها <bdi>b708d83f</bdi>، ويعرض في تبويب **<bdi>Addresses</bdi>** أول عنوانين نفسيهما اللذين يعرضهما EntropyLab:<br><bdi>`bc1qz0rccztf4fku55043y9gj9z2ntjlw9njlzftrs`</bdi><br><bdi>`bc1qgcrxh23qjaqs6zlkf548wnpknzl0gc40zmlxnv`</bdi><br>وفي Cypher Box على الهاتف، يريك [دليل التوقيع المعزول](/academy/seed-signing/) أين تمسح الواصف أو تلصقه.

<figure>
<a href="/guides/html-calculator/sparrow-watch-only.webp"><img src="/guides/html-calculator/sparrow-watch-only.webp" width="1316" height="904" loading="lazy" alt="إعدادات Sparrow بعد لصق الواصف: محفظة Watch Only بالبصمة الرئيسية b708d83f والمسار m/84'/0'/0' والمفتاح العام xpub نفسه." /></a>
<figcaption>Sparrow بعد لصق الواصف: محفظة للمراقبة فقط بالبصمة نفسها، <bdi>b708d83f</bdi>.</figcaption>
</figure>

<figure>
<a href="/guides/html-calculator/sparrow-addresses.webp"><img src="/guides/html-calculator/sparrow-addresses.webp" width="1568" height="566" loading="lazy" alt="تبويب Addresses في Sparrow يعرض أول عناوين الاستلام في محفظة المثال، وأولها bc1qz0rccztf4fku55043y9gj9z2ntjlw9njlzftrs." /></a>
<figcaption>تبويب <strong><bdi>Addresses</bdi></strong> في Sparrow. يجب أن يطابق كل حرف في أول عنوانين ما يعرضه EntropyLab.</figcaption>
</figure>

**7. أنهِ الجلسة.** حين تنتهي، اضغط زر الإطفاء الأحمر في أعلى الصفحة، وأكّد بالضغط على **<bdi>End Session</bdi>**. يمحو هذا كل مفتاح وكلمة وخانة في الصفحة، ويفرغ حافظة النسخ إن نسخ EntropyLab شيئًا إليها، ويطلب من المتصفح أن يغلق التبويب. ثم أغلق المتصفح بنفسك.

<figure class="shot">
<a href="/guides/html-calculator/el-end-session.webp"><img src="/guides/html-calculator/el-end-session.webp" width="851" height="517" loading="lazy" alt="نافذة إنهاء الجلسة في EntropyLab: تمحو كل مفتاح وكلمة وخانة في الصفحة، وتفرغ الحافظة إن نسخت إليها شيئًا، وتطلب من المتصفح إغلاق التبويب." /></a>
<figcaption>زر الإطفاء يفتح <strong><bdi>End Session</bdi></strong>.</figcaption>
</figure>

## أو استخدم أداة إيان كولمان

أداة إيان كولمان تقوم بالتحقق نفسه للكلمات والعناوين، فتستطيع أن تستخدمها بدل EntropyLab. لكنها تحوّل رميات النرد إلى كلمات بطريقتها الخاصة، وأغلب أجهزة التوقيع لا تستخدم هذه الطريقة، فاستخدمها للتحقق من الكلمات والعناوين، لا من رميات النرد.

لتتحقق من نسختك الاحتياطية:

1. افتح الملف <bdi class="nowrap">`bip39-standalone.html`</bdi> في المتصفح.
2. اكتب كلماتك في خانة **<bdi>BIP39 Mnemonic</bdi>**. وإن كنت تستخدم عبارة مرور، فاكتبها في خانة **<bdi>BIP39 Passphrase</bdi>**.
3. انزل إلى **<bdi>Derivation Path</bdi>** وافتح تبويب نوع عناوينك: **<bdi>BIP84</bdi>** للعناوين التي تبدأ بـ <bdi>bc1q</bdi>. ثم قارن أول عنوانين بالعنوانين اللذين تعرضهما محفظتك.

ولتجرّبها برميات المثال بدل ذلك، فعّل خيار **<bdi>Show entropy details</bdi>**، واختر <bdi>**<bdi class="nowrap">Dice [1-6]</bdi>**</bdi> تحت **<bdi>Valid entropy values include</bdi>**، واكتب رميات المثال في خانة **<bdi>Entropy</bdi>**، ثم اختر <bdi>**<bdi class="nowrap">24 Words</bdi>**</bdi> من قائمة **<bdi>Mnemonic Length</bdi>**. لا تختر <bdi>Use Raw Entropy</bdi>، فهو يحوّل الرميات إلى كلمات بطريقة أخرى. ستعرض الأداة الكلمات الـ 24 نفسها التي أعطاها EntropyLab، وفي تبويب **<bdi>BIP84</bdi>** أول عنوانين نفسيهما:<br><bdi>`bc1qz0rccztf4fku55043y9gj9z2ntjlw9njlzftrs`</bdi><br><bdi>`bc1qgcrxh23qjaqs6zlkf548wnpknzl0gc40zmlxnv`</bdi>

ستظهر تحت عدد الكلمات عبارة حمراء تقول إن الكلمات ستبدو أكثر أمانًا مما هي فعلًا. لا تقلق منها. تحسب أداة إيان كولمان عشوائية النرد بحذر شديد، فتقدّر 100 رمية بنحو 160 إلى 170 بت، بينما يقدّرها EntropyLab بنحو 258 بت. وحتى التقدير الحذر أكثر بكثير من نحو 128 بت يحمي بها البيتكوين كل مفتاح.

<figure class="shot">
<a href="/guides/html-calculator/ic-words.webp"><img src="/guides/html-calculator/ic-words.webp" width="843" height="798" loading="lazy" alt="أداة إيان كولمان بعد إدخال رميات المثال: نوع الإدخال base 6 (dice)، و100 رمية، وعدد الكلمات 24 Words، والكلمات نفسها التي أعطاها EntropyLab." /></a>
<figcaption>أداة إيان كولمان تعطي الكلمات الـ 24 نفسها التي أعطاها EntropyLab من الرميات نفسها، وبالترتيب نفسه.</figcaption>
</figure>

إن اختلف أي شيء، فتوقف واعرف السبب قبل أن ترسل أي بيتكوين إلى تلك المحفظة. وغالبًا يكون السبب خطأ في الكتابة، أو عبارة مرور نسيتها، أو أنك فتحت تبويب نوع عنوان آخر.

## تحقّق من النسخة الاحتياطية لمحفظة متعددة التواقيع

تحتاج المحفظة متعددة التواقيع (multisig) إلى أكثر من مفتاح لتنفق منها، مثلًا 2 من 3 مفاتيح. ونسختها الاحتياطية من جزأين: كلمات عبارة الاسترداد لكل مفتاح، وواصف المحفظة (wallet descriptor)، وهو سطر نصي فيه المفتاح العام لكل موقّع مشارك (co‑signer)، وعدد التواقيع التي تحتاج إليها كل دفعة، ونوع العنوان. احفظ الواصف مع كل نسخة من الكلمات: فبدونه قد لا تكفي الكلمات وحدها لتجد عملاتك. لا يحمل الواصف أي مفتاح سري، لكنه يكشف كل عناوينك، فلا تُطلع عليه أحدًا.

1. صدّر الواصف من تطبيق المحفظة متعددة التواقيع. تجده في أغلب التطبيقات في إعدادات المحفظة أو تحت <bdi>Export</bdi>.
2. في EntropyLab، افتح تبويب **<bdi>MultiSig</bdi>**، والصق الواصف تحت **<bdi>Import existing multisig wallet</bdi>**، ثم اضغط **<bdi>Import Descriptor</bdi>**. يملأ EntropyLab عدد التواقيع المطلوبة، ونوع العنوان، ومفتاح كل موقّع مشارك.
3. اضغط **<bdi>Derive Multisig</bdi>**، وقارن أول عنوانين تحت **<bdi>Receive addresses</bdi>** بالعنوانين اللذين يعرضهما تطبيقك. فإن تطابقا، فهذا الواصف يستطيع أن يعيد بناء محفظتك.
4. تحت **<bdi>Co-signer 1</bdi>** و**<bdi>2</bdi>** و**<bdi>3</bdi>** يعرض EntropyLab البصمة الرئيسية لكل مفتاح في خانة **<bdi>Master fingerprint</bdi>**، وهي 8 حروف وأرقام. تأكد أن كل جهاز توقيع عندك يعرض واحدة منها. هذا يثبت أن كل مفتاح من مفاتيحك هو فعلًا أحد الموقّعين في المحفظة.

لتتدرب، الصق واصف هذه المحفظة المثال، وهي 2 من 3. صنعنا مفاتيحها الثلاثة من رميات مثال منشورة للجميع، فلا ترسل إليها أي عملات أبدًا:

<p dir="ltr"><code>wsh(sortedmulti(2,[b708d83f/48h/0h/0h/2h]xpub6E2EeJHzVQ5NLjsmZAxkmRMuUcqDKaKGa8XeYNREx6itwdetg2LamS2UmsNtL5qafDMvDpRqvN5HScvUFUFxKA2J1R3PjHfgQVAMwstyYSo/&lt;0;1&gt;/*,[9388c038/48h/0h/0h/2h]xpub6FKoB4yt4niAs5m3SecQweC2pZrRryaHY3R2mgYkE5JVBS2LyN1TyjJoUHEJszKu6JviHFp1couVu3Xkx4LjL1MsaRepRXz2EzhjjvVbcJc/&lt;0;1&gt;/*,[6126eb90/48h/0h/0h/2h]xpub6EsYUHLiWadCoUxnAPb5AEnRCK39ttHF4WRvvbMnMHCQDm63xBwkdqSbcD6EoEkLG9KPTyQuKzFjoreq7hBYryhAiHLy5ouF4mzBh9JAq9x/&lt;0;1&gt;/*))#es3a3ey9</code></p>

وأول عنوانَي استلام فيها:<br><bdi>`bc1qa09z7jntcy5y3adcjeqfr3f840ulmnr3ufhu6qjespffxmvzs32qycce63`</bdi><br><bdi>`bc1qk34rzsczxhe2seuacmptlc4ev06jtw0fxvy2t0uxtfm6eav2mk7svxz57v`</bdi>

<figure class="shot">
<a href="/guides/html-calculator/el-multisig-import.webp"><img src="/guides/html-calculator/el-multisig-import.webp" width="940" height="605" loading="lazy" alt="تبويب MultiSig في EntropyLab: واصف المثال ملصوق تحت Import existing multisig wallet، ورسالة تقول إن الأداة قرأت محفظة 2 من 3 بعناوين Native SegWit." /></a>
<figcaption>بعد <strong><bdi>Import Descriptor</bdi></strong> يخبرك EntropyLab بما قرأه: محفظة 2 من 3 بعناوين Native SegWit.</figcaption>
</figure>

<figure class="shot">
<a href="/guides/html-calculator/el-multisig-cosigner.webp"><img src="/guides/html-calculator/el-multisig-cosigner.webp" width="945" height="715" loading="lazy" alt="الموقّع المشارك الأول في EntropyLab: مفتاحه العام، ومسار BIP48 للمحافظ متعددة التواقيع m/48'/0'/0'/2'، والبصمة الرئيسية b708d83f." /></a>
<figcaption>البصمة الرئيسية لكل موقّع مشارك. الموقّع الأول هو مفتاح المثال الذي استخدمناه في أول الدليل، <bdi>b708d83f</bdi>.</figcaption>
</figure>

<figure class="shot">
<a href="/guides/html-calculator/el-multisig-addresses.webp"><img src="/guides/html-calculator/el-multisig-addresses.webp" width="935" height="405" loading="lazy" alt="عناوين الاستلام في EntropyLab لمحفظة المثال 2 من 3، مرقمة من 0، وأولها bc1qa09z7jntcy5y3adcjeqfr3f840ulmnr3ufhu6qjespffxmvzs32qycce63." /></a>
<figcaption>عناوين الاستلام. قارن العنوانين رقم 0 و1 بتطبيق المحفظة متعددة التواقيع.</figcaption>
</figure>

## ما لا تستطيعه الحاسبة

- **لا تستطيع أن تحكم على مدخلك.** رميتا نرد فقط تعطيانك كلمات وعناوين ومحفظة تبدو طبيعية تمامًا، لكن المهاجم يستطيع تخمينها في ثوانٍ. عدد رمياتك، وأنها رميات حقيقية، مسؤوليتك أنت.
- **لا تحفظ مفاتيحك ولا تحميها.** هي أداة تستخدمها ثم تغلقها. ما يحفظ عملاتك هو نسختك الاحتياطية على الورق أو الفولاذ، والجهاز الذي يوقّع.
- **لا تستطيع أن تمنع النسخ على جهاز متصل.** ولهذا لا تكتب الأسرار الحقيقية إلا في جهاز يبقى غير متصل.
- **EntropyLab جديد.** صدر أول إصدار مستقر منه في 12 أكتوبر 2026. يوقّع كل إصدار الآن ثلاثة أشخاص، ويستطيع أي أحد أن يعيد بناءه من شيفرته المصدرية فيحصل على الملف نفسه بالضبط. ومع ذلك، استخدم الملف الذي تحققت منه، وتدرّب بالمثال قبل أي شيء حقيقي.
- **أداة إيان كولمان قديمة.** صدر آخر إصدار لها في أغسطس 2023. لا تدعم Taproot ولا تعرض البصمة الرئيسية، ولهذا تقارن فيها العنوان.

## قراءات إضافية

مقالات Mr.Hodl عن EntropyLab (بالإنجليزية)، من الأقدم إلى الأحدث:
- [How Entropy Lab Was Born](https://x.com/MrHodl/status/2099170677245014304)، 13 سبتمبر 2026
- [Don't Trust the Calculator. Check the Answer](https://x.com/MrHodl/status/2107088418328965427)، 5 أكتوبر 2026
- [We pushed a single HTML file far beyond what most people expect](https://x.com/MrHodl/status/2107426681803669900)، 6 أكتوبر 2026
- [The environment is the security model](https://x.com/MrHodl/status/2109393711939616889)، 11 أكتوبر 2026

الأداتان: [EntropyLab](https://github.com/OogaBoogaX/entropylab) ومعه [دليل التحقق من الملف](https://github.com/OogaBoogaX/entropylab/blob/v1.1.134/docs/Verify_Your_Download.md) (بالإنجليزية)، و[أداة BIP39 من إيان كولمان](https://github.com/iancoleman/bip39). ولتحفظ عبارة استرداد حقيقية على هاتف احتياطي غير متصل، اقرأ [دليل التوقيع المعزول](/academy/seed-signing/).
