# Organize 3.2.1

> 3.2.1: Studio Core 1.15.0؛ حقل مفتاح GitHub فيه عين للإظهار وزر نسخ (قاعدة 11).

> 3.2.0: رأس «اليوم» صار الصورة نفسها بنسبتها 3:2 كاملة، والتاريخ والساعة والتحية والحكمة في سمائها؛ صورة هادئة من ست صور (فجر · صباح · ظهر · عصر · غروب · ليل في `scene/`) تتبع الساعة، والشروق والغروب يتبعان التاريخ؛ تتبدّل بتلاشٍ وتُحفظ للعمل بلا إنترنت. التحية «صباح الخير» من 3 إلى 12.

> 3.1.0: الشريط الأعلى على نمط Marks: «+» واحد (Studio.addMenu) فيه مهمة · ملاحظة · تصنيف، و≡ في آخر الشريط فيه الإعدادات · ملاحظات التعديل · الاختصارات (بدل زرّي الإعدادات والملاحظات). الملاحظة الجديدة تظهر في صفحة «ملاحظات» وهي فارغة.

> 3.0.2: لوحة التنقل حُذفت؛ زر «التصنيفات» (tags) يفتح نافذة مستقلة لا تُغلق إلا بـ x أو إلغاء أو حفظ: العين · الاسم (نقرتان للتعديل) · (العدد) · دائرة اللون، والسحب للترتيب. صفحة «اليوم»: رأس فيه رقم اليوم والساعة والتحية، بلا بارات الأسبوع ولا «الأهم» ولا «المستحق اليوم»؛ اليمين الرأس والمحطات والملاحظة، والشمال «من أمس» والجدول. الخصائص: العنوان هو حقل الاسم، EN في طرف الحقل، تنبيه ثانٍ، تاريخا التكرار مرة واحدة وكل موعد سطران، المهام الفرعية بلا نسبة وتُعدّل بنقرتين، مراحل التقييم في خصائص التمرين. الشهر: بار بارتفاع الحقل و«+» في طرفه، وخمس درجات من الأصفر إلى الأحمر كل ساعتين. مربع التحديد ودائرة اللون من Studio Core 1.13.0.

> 3.0.1: حكمة اليوم بلا آيات قرآنية (503 نصوص: أمثال عربية وفلسطينية، شعر، أحاديث، أقوال في العمارة والتعلّم والعمل)، وحُذف خط المصحف. التنبيهات تُضبط من خصائص كل موعد فقط، وحُذفت «التنبيهات الافتراضية» من الإعدادات؛ وساعة موجز اليوم انتقلت إلى نافذة «تقويم آبل». زر الإغلاق في لوحة التنقل على بعد متساوٍ من الأعلى والجانب.

تطبيق تنظيم الوقت من مجموعة Studio، مبني على Studio Core 1.10.0 (`../Studio-core/1/`): التقويم بطاقة عمل بعرض الشاشة، وبطاقة البداية للتصنيفات واللقاءات المتكررة والمزامنة، وبطاقة الخصائص للمهمة أو اللقاء المحدد (أو موجز اليوم)، بلا شريط أدوات سفلي (القائمة ≡ في لوحة التنقل). البيانات ومفاتيح التخزين والوارد من Claude وتقويم آبل كما هي منذ 1.x.

تطبيق تنظيم الوقت من مجموعة Studio. شاشة واحدة هي التقويم، وكل مهمة شريط يمتلئ كلما أنجزت مهامه الفرعية.

## 1. الرفع على GitHub

1. أنشئ مستودعًا عامًا باسم `Organize` في الحساب `fahedbaker-design`.
2. ارفع هذه الملفات إلى جذر المستودع، من غير مجلدات:
   `index.html`، `sw.js`، `manifest.webmanifest`، `icon-192.png`، `icon-512.png`، `icon-maskable-512.png`، `apple-touch-icon.png`، `icon.svg`، `README.md`.
3. من Settings → Pages اختر الفرع `main` والمجلد `/ (root)`.
4. بعد دقيقة يصير العنوان: https://fahedbaker-design.github.io/Organize/

ملف `organize-data.json` لا يُرفع على المستودع العام. احتفظ به على الآيباد لتستورده.

## 2. التثبيت على الآيباد

افتح العنوان في Safari، ثم زر المشاركة، ثم «إضافة إلى الشاشة الرئيسية».

## 3. البيانات الأولى

افتح Organize، واضغط أيقونة الاستيراد (السهم إلى الأسفل)، واختر `organize-data.json`. فيه: التصنيفات، واللقاءات المتكررة من جدولك، وتقييمات المساقات بمراحلها، ومواعيد خطة السنة. ما عليه علامة «؟» بحاجة إلى تأكيد.

## 4. صندوق Claude وتقويم آبل (اختياري)

### أ. المستودع الخاص
أنشئ مستودعًا **خاصًا** باسم `organize-inbox`، وفعّل خيار إضافة ملف README عند الإنشاء حتى لا يبقى فارغًا.

### ب. المفتاح
GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token:
- **Repository access:** Only select repositories ← `organize-inbox`
- **Repository permissions → Contents:** Read and write
- **Account permissions → Gists:** Read and write
- **Expiration:** سنة واحدة

انسخ المفتاح، ثم في Organize افتح الإعدادات (أيقونة المنزلقات) واكتب: اسم الحساب `fahedbaker-design`، والمستودع `organize-inbox`، والمفتاح. ثم احفظ.

بعدها:
- يحفظ Organize نسخة من بياناتك في `state.json` داخل المستودع الخاص بعد كل تعديل.
- يقرأ `inbox.json` عند الفتح، وعند العودة إلى التطبيق، وكل 10 دقائق ما دام مفتوحًا. ويطبّق ما يكتبه Claude مع إمكانية التراجع.
- ينشئ رابط تقويم سريًا ويحدّثه بعد كل تعديل.

### ج. الاشتراك في تقويم آبل
افتح أيقونة التقويم في Organize، واضغط «اشتراك في تقويم آبل». عند الاشتراك:
- أطفئ خيار «إزالة التنبيهات».
- اسمح بإشعارات تطبيق التقويم.

يحدّث الآيباد الاشتراك كل 15 دقيقة إلى ساعة. والرابط سري، فلا تشاركه مع أحد.

## 5. بلا اشتراك مدفوع في Claude

يطلب منك Claude ما تريد في المحادثة، ويعطيك ملف JSON، فتستورده من أيقونة الاستيراد. والنتيجة نفسها، والتقويم يتحدّث وحده.

---

## For Claude: inbox protocol

`inbox.json` in the private repo:

```json
{"batches":[{"n":1,"note":"short Arabic summary shown to the user","ops":[ ... ]}]}
```

- Append a new batch with `n` = previous max + 1. The app applies batches with `n` greater than the last one it applied, so never reuse a number.
- Read `state.json` first, under `.data`, for current ids: tasks, series and slot ids, and exceptions.
- Ops:
  - `{"op":"add","task":{id,cat,ar,en,s,e,time?:[h,h],main?,confirm?,kind?:"task"|"assess",n?,note?,subs:[{id,ar,en,due?,done?}]}}`
  - `{"op":"update","id":..,"set":{..}}` and `{"op":"delete","id":..}`
  - `{"op":"subs","id":..,"add":[..],"done":[subId..],"undone":[..],"remove":[..]}` and `{"op":"done","id":..}`
  - `{"op":"series","series":{id,ar,en,slots:[{id,d(0=Sat..6=Fri),s,e,from?,until?}]}}` and `{"op":"deleteSeries","id":..}`
  - `{"op":"cancel"|"restore","key":"seriesId|slotId|YYYY-MM-DD"}` and `{"op":"remove","key":..}` (deletes that one meeting from every view; the series stays)
  - `{"op":"move","key":..,"date":..,"s":..,"e":..}` and `{"op":"future","key":..,"date":..,"s":..,"e":..}`
  - `{"op":"cat","cat":{id,ar,en,c(0-9)}}` and `{"op":"catOrder","ids":[catId,…]}` (order of the categories)
- Hours are decimals, so 13.5 means 13:30. Dates are `YYYY-MM-DD`. Assessment stage subtasks have ids `st0` to `st4`.
- A plain data file `{format:1,cats,series,tasks,exc}` can also be imported by hand; items merge by `id`.

## اختصارات لوحة المفاتيح

| المفتاح | العمل |
|---|---|
| ← → | الفترة السابقة والتالية (في الأسبوع: اسحب الساعات جانبيًا للتنقل يومًا بيوم) |
| T | اليوم أول عمود؛ مرة ثانية: الأسبوع كاملًا من السبت |
| W · M · Y | أسبوع · شهر · سنة |
| N | مهمة جديدة |
| B | موجز اليوم |
| C | تعديل التصنيفات (الأسماء، الألوان، الترتيب، الحذف) |
| R | المساقات واللقاءات المتكررة |
| I | استيراد ملف |
| U | تحديث صندوق Claude الآن |
| , | الإعدادات |
| D | المظهر (مشترك لكل تطبيقات Studio) |
| L | اللغة (مشتركة لكل تطبيقات Studio) |
| ⌘Z · ⇧⌘Z | تراجع · إعادة (لأي تعديل، حتى 60 خطوة) |
| ? | قائمة الاختصارات |
| ⌘\\ | إخفاء اللوحات |
| Esc | إلغاء التحديد، وإغلاق النوافذ |

تعمل مع لوحة المفاتيح العربية أيضًا، ولا تعمل أثناء الكتابة في حقل.

## روابط لتطبيق «الاختصارات» في iOS

أضف إجراء «فتح عناوين URL» بأحد هذه الروابط:

```
https://fahedbaker-design.github.io/Organize/#new
https://fahedbaker-design.github.io/Organize/#brief
https://fahedbaker-design.github.io/Organize/#week
https://fahedbaker-design.github.io/Organize/#month
https://fahedbaker-design.github.io/Organize/#year
```

ملاحظة: تفتح هذه الروابط Safari، لا أيقونة الشاشة الرئيسية؛ فبيانات Safari منفصلة عن بيانات الأيقونة على iPad.
