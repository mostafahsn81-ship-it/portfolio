# موقع مصطفى حسن

الموقع كله في ملف واحد: `index.html`. الأعمال بتتحط في فولدرات جوه `assets/portfolio/`، والموقع بيقراها لوحده من غير ما تلمس كود.

الموقع: https://mostafahsn81-ship-it.github.io/portfolio/

## إزاي تضيف شغل جديد

1. افتح فولدر `assets/portfolio/` ← فولدر القسم اللي عايز تضيف فيه (مثال: `assets/portfolio/weddings`).
2. اضغط **Add file** ← **Upload files**، اسحب الصور (jpg / png / webp) أو فيديوهات الريلز (mp4)، واضغط **Commit changes**.
3. استنى دقيقة واعمل Refresh للموقع. الشغل الجديد بيظهر في القسم بتاعه وفي "كل الأعمال" لوحده.

## الأقسام

| القسم | الفولدر |
| --- | --- |
| Wedding / أفراح | `assets/portfolio/weddings` |
| Birthdays / أعياد ميلاد | `assets/portfolio/birthdays` |
| Events / إيفنتات | `assets/portfolio/events` |
| Medical / طبي | `assets/portfolio/medical` |
| Academic / أكاديمي | `assets/portfolio/academic` |
| AI work / أعمال AI | `assets/portfolio/ai-work` |
| Electrical / كهربائيات | `assets/portfolio/products/electrical` |
| Home / منزلي | `assets/portfolio/products/home` |
| Toys / ألعاب | `assets/portfolio/products/toys` |
| Cosmetics / مستحضرات تجميل | `assets/portfolio/products/cosmetics` |
| Fashion / أزياء | `assets/portfolio/products/fashion` |
| Sport / رياضة | `assets/portfolio/products/sport` |
| Reels / ريلز | `assets/portfolio/reels` |

## الترتيب

الترتيب أبجدي بالأرقام: سمّي الملفات `01-اسم-الشغل.jpg` و `02-...` وهتظهر بنفس الترتيب في الجاليري.

## نسخ خفيفة للصور (اختياري)

جوه كل فولدر قسم فيه فولدرين اختياريين:

- `thumbs/` نسخة صغيرة (أقصى عرض 1000px) بتظهر في شبكة الجاليري — بتخلي التصفح أسرع على الموبايل.
- `large/` نسخة متوسطة (أقصى عرض 1800px) بتظهر في السلايد الكبير.

لو مش موجودين، الموقع بيستخدم الصورة الأصلية زي ما هي. أي صورة جديدة ترفعها من غير نسخ خفيفة هتشتغل عادي.

## الفيديوهات (ريلز)

- حط الفيديو `mp4` في فولدر القسم.
- لو عايز صورة غلاف للفيديو، حط صورة بنفس الاسم (مثال: `reel-1.mp4` + `reel-1.jpg`) في نفس الفولدر.
