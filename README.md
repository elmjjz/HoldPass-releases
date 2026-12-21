<div align="center">

<img src="icon.png" width="120" alt="HoldPass" />

# HoldPass

**كلمات مرورك على هاتفك، ولا مكان آخر.**

مدير كلمات مرور لأندرويد يعمل بلا حساب، وبلا سحابة، وبلا أي طرف ثالث يطّلع على بياناتك.

<a href="https://elmjjz.github.io/HoldPass-releases/"><img src="https://img.shields.io/badge/Website-C4B0FF?style=for-the-badge&logo=googlechrome&logoColor=0B0B12" height="34" alt="موقع HoldPass" /></a>
<a href="https://github.com/elmjjz/HoldPass-releases/releases/latest"><img src="https://img.shields.io/github/v/release/elmjjz/HoldPass-releases?style=for-the-badge&label=Download&labelColor=0B0B12&color=5B45B0&logo=android&logoColor=C4B0FF" height="34" alt="تنزيل أحدث إصدار" /></a>

<a href="https://elmjjz.github.io/HoldPass-releases/"><img src="banner.png" width="720" alt="افتح موقع HoldPass" /></a>

جرّب شاشات التطبيق من متصفحك في [**موقع HoldPass**](https://elmjjz.github.io/HoldPass-releases/) قبل أن تثبّته.

[English below](#english)

</div>

---

## ما هو HoldPass؟

خزنة صغيرة على هاتفك تحفظ فيها كل حساباتك. لا تسجّل في أي خدمة، ولا تُرفع بياناتك إلى أي خادم، ولا يعرف ما فيها أحد سواك. تفتحها برمز أو ببصمتك، فتجد كل كلمات مرورك في مكان واحد.

## كيف تبقى بياناتك في أمان؟

**تشفير بمفتاح لا يُخمَّن.** كل ما تحفظه يُشفَّر بمفتاح عشوائي طويل، ولا يمكن قراءته دون فتح الخزنة.

**الخزنة لا تعمل إلا على هاتفك.** المفتاح محمي برمزك وبشريحة الأمان المدمجة في الهاتف، وهذه الشريحة لا تسمح بإخراج ما فيها. لو نسخ أحدهم ملفات الخزنة إلى جهاز آخر فلن يفتحها، ولن يستطيع حتى تجربة رمز واحد عليها.

**لا أحد يملك مفتاحًا غيرك.** لا يوجد مفتاح احتياطي ولا باب خلفي، ولا يستطيع حتى مطوّر التطبيق فتح خزنتك أو الاطلاع على ما فيها.

**لا اتصال إلا لفحص التحديثات.** الاتصال الوحيد الذي يجريه التطبيق سؤال عن وجود إصدار أحدث، ولا يحمل هذا السؤال أي معلومة عنك أو عن خزنتك، ويمكنك إيقافه من الإعدادات. لا إعلانات ولا تتبّع ولا تقارير أعطال.

التفاصيل التقنية كاملة في [وثيقة التصميم الأمني](https://github.com/elmjjz/HoldPass-releases/blob/main/SECURITY.md).

## ماذا يفعل لك؟

- **يملأ عنك تسجيل الدخول.** حين تفتح صفحة دخول، يقترح HoldPass حسابك المحفوظ فتملؤه بلمسة، ويعرض حفظ كلمة المرور الجديدة لحظة إنشائها. ولا يقترح الحساب إلا على موقعه أو تطبيقه الحقيقي، فالصفحة المقلّدة لا تحصل على شيء.
- **يفتح بالبصمة أو الوجه.** وإن أُضيفت بصمة جديدة إلى الهاتف يتوقف هذا الخيار حتى تعيد تفعيله بنفسك.
- **يصنع كلمات مرور قوية.** كلمات عشوائية، أو عبارات من كلمات يسهل تذكّرها، مع تقدير واضح للمدة التي يحتاجها كسرها.
- **يرتّب حساباتك.** تصنيفات يقترحها التطبيق من اسم الحساب، ووسوم ومفضلة وبحث سريع، ويحتفظ كل حساب بآخر خمس كلمات مرور استخدمتها له.
- **يفحص كلمات مرورك.** يدلّك على الضعيفة والمكررة والقديمة منها، والفحص يجري على هاتفك وحده.
- **يمنحك فرصة للتراجع.** ما تحذفه يبقى في سلة المهملات سبعة أيام قبل أن يُحذف نهائيًا.
- **يحفظ نسخة احتياطية.** تصدّر الخزنة في ملف مقفل بكلمة مرور تختارها، وتستعيدها على هاتف جديد.
- **يحميك أثناء الاستخدام.** قفل تلقائي بعد مدة تحددها، ومسح كلمة المرور المنسوخة من الحافظة، ومنع لقطات الشاشة.
- **يحدّث نفسه.** حين يصدر إصدار جديد يخبرك التطبيق ويثبّته بعد موافقتك، وتبقى خزنتك كما هي.
- **يتحدث العربية والإنجليزية،** بسمة تتبع هاتفك.

## التثبيت

1. افتح [موقع HoldPass](https://elmjjz.github.io/HoldPass-releases/) أو [صفحة أحدث إصدار](https://github.com/elmjjz/HoldPass-releases/releases/latest) من هاتفك.
2. نزّل ملف `HoldPass-v1.2.5.apk` وافتحه. إن طلب الهاتف إذنًا بالتثبيت من المتصفح فاسمح به. وإن ظهرت رسالة من Google Play Protect، فاضغط "مزيد من التفاصيل" ثم "التثبيت على أي حال".
3. افتح التطبيق، واكتب الاسم الذي تحب أن يرحّب بك به، ثم اختر رمزًا من ستة أرقام.
4. سيعرض عليك التطبيق تفعيل الملء التلقائي مرة واحدة، ويمكنك تفعيله لاحقًا من الإعدادات.

يعمل التطبيق على أندرويد 8 أو أحدث.

## قبل أن تبدأ: احتفظ بنسخة احتياطية

لا يحفظ HoldPass رمزك في أي مكان، ولا يرسل بياناتك إلى أي جهة. هذا سر أمانه، وهو أيضًا سبب أنه لا توجد طريقة لاسترجاع الخزنة إن نسيت رمزك أو فقدت هاتفك أو أعدت ضبطه. صدّر نسخة احتياطية من الإعدادات بين حين وآخر، واحفظها في ذاكرة USB أو قرص خارجي أو تخزين سحابي، ولا تنسَ كلمة المرور التي قفلتها بها.

---

<a id="english"></a>

## English

### What is HoldPass?

A small vault on your phone for all your logins. There is no account to sign up for, nothing goes to a server, and no one but you knows what is inside. Open it with a PIN or your fingerprint, and every password is in one place.

Try the app's screens in your browser on the [**HoldPass website**](https://elmjjz.github.io/HoldPass-releases/) before you install it.

### How your data stays safe

**Encrypted with a key no one can guess.** Everything you save is encrypted with a long random key and cannot be read without opening the vault.

**The vault only works on your phone.** The key is guarded by your PIN and by the security chip built into the phone, which never lets its contents out. Copy the vault files to another device and they will not open there, not even for a single PIN attempt.

**No one holds a key but you.** There is no spare key and no back door. Not even the developer can open your vault or see what is inside.

**No connection except update checks.** The only connection the app makes is to check for a newer version. That check carries nothing about you or your vault, and you can turn it off in Settings. No ads, no tracking, no crash reports.

The full technical design is in [SECURITY.md](https://github.com/elmjjz/HoldPass-releases/blob/main/SECURITY.md).

### What it does for you

- **Fills in your logins.** On a sign-in screen, HoldPass suggests your saved login and fills it with a tap, and offers to save new passwords as you create them. It only offers a login to the real site or app it belongs to, so a look-alike page gets nothing.
- **Unlocks with fingerprint or face.** If a new fingerprint is added to the phone, this turns off until you turn it back on yourself.
- **Makes strong passwords.** Random passwords or easy-to-remember passphrases, with a clear estimate of how long each would take to crack.
- **Keeps things tidy.** Categories suggested from the account name, tags, favorites and quick search. Each login keeps its last five passwords.
- **Checks your passwords.** Points out weak, reused and old ones, and the check runs on your phone only.
- **Lets you undo.** Deleted items wait in the trash for seven days.
- **Backs up your vault.** Export it to a file locked with a password you choose, and restore it on a new phone.
- **Guards you while you use it.** Auto-lock after a delay you set, clipboard clearing and screenshot blocking.
- **Updates itself.** When a new version is out, the app tells you and installs it once you agree. Your vault stays as it is.
- **Speaks Arabic and English,** with a theme that follows your phone.

### Installing

1. Open the [HoldPass website](https://elmjjz.github.io/HoldPass-releases/) or the [latest release](https://github.com/elmjjz/HoldPass-releases/releases/latest) on your phone.
2. Download `HoldPass-v1.2.5.apk` and open it. If the phone asks to allow installs from your browser, allow it. If Google Play Protect shows a warning, tap "More details", then "Install anyway".
3. Open the app, type the name you'd like to be greeted by, then choose a 6-digit PIN.
4. The app offers once to turn on autofill. You can also do it later from Settings.

Requires Android 8 or newer.

### Before you start: keep a backup

HoldPass never stores your PIN and never sends your data anywhere. That is what keeps it safe, and it is also why there is no way to recover the vault if you forget the PIN, lose the phone or reset it. Export a backup from Settings now and then, keep it on a USB drive, an external disk or cloud storage, and remember the password you locked it with.

---

<div align="center">

Developed by **elmjjz** · © 2026

</div>
