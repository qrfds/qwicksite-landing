import type { BlogPost } from "@/lib/blog-posts";

export const postsBatch03: BlogPost[] = [
  {
    slug: "import-products-from-excel",
    image: "/images/qwicksite-ecommerce-platform-product-grid.webp",
    datePublished: "2027-02-01",
    dateModified: "2027-02-01",
    authorName: "QwickSite Team",
    category: "payments-operations",
    relatedSlugs: [
      "product-variants-sizes-colors",
      "product-photos-for-online-store",
      "move-instagram-shop-to-website",
    ],
    content: {
      ar: {
        title: "ازاي أرفع المنتجات على المتجر من ملف إكسل مرة واحدة؟",
        seoTitle: "رفع المنتجات من ملف إكسل للمتجر",
        description:
          "ارفع منتجاتك إلى المتجر من ملف إكسل واحد بدل إدخالها منتجاً منتجاً: كيف تجهّز الأسعار والمقاسات والمخزون، وكيف تصدّر نسخة احتياطية من QwickSite.",
        introduction:
          "أسرع طريقة لإضافة عشرات المنتجات هي ملف إكسل واحد ترفعه دفعة واحدة بدل إدخال كل منتج يدوياً. في QwickSite تستورد المنتجات من إكسل وتصدّرها أيضاً، فتجهّز الأسماء والأسعار والمخزون في جدول تعرفه، ثم تراجع النتيجة في المتجر قبل أن تشارك اللينك مع عملائك.",
        keyTakeaways: [
          "استيراد المنتجات من إكسل يوفر الوقت عندما يكون عندك عشرات المنتجات أو تنقل كتالوجاً من مكان آخر.",
          "إذا أضفت منتجاً أو اثنين يدوياً ثم صدّرتهما، ترى شكل الجدول قبل أن تملأ ملفاً كاملاً.",
          "عدد المنتجات في المتجر يحدده اشتراكك: 10 في الخطة المجانية، و100 في Starter، و1,000 في Growth، وبلا حد في Business.",
          "تصدير المنتجات إلى إكسل يعطيك نسخة من كتالوجك تحتفظ بها خارج المتجر.",
        ],
        sections: [
          {
            title: "متى يستحق رفع المنتجات من إكسل بدل الإدخال اليدوي؟",
            paragraphs: [
              "يستحق الاستيراد من إكسل عندما يكون عندك أكثر من 20 أو 30 منتجاً، أو عندما تكون بياناتك موجودة أصلاً في جدول. إدخال منتج واحد يدوياً يأخذ دقائق قليلة، لكن مئة منتج بنفس الطريقة يعني يوم عمل كاملاً من النسخ واللصق والأخطاء.",
              "الحالات الأكثر شيوعاً: تاجر جملة عنده قائمة أسعار في إكسل، أو محل يجرد بضاعته في شيت، أو صاحب متجر ينتقل من منصة أخرى ويريد أن يأخذ كتالوجه معه. أما إذا كان عندك خمسة منتجات فقط، فالإدخال اليدوي أسرع من تجهيز ملف.",
            ],
          },
          {
            title: "ما البيانات التي تجهّزها في ملف الإكسل؟",
            paragraphs: [
              "جهّز صفاً لكل منتج، وعموداً لكل معلومة، واكتب كل شيء بالشكل الذي تريد أن يراه العميل. هذه القائمة تغطي ما يحتاجه أي متجر تقريباً:",
            ],
            bullets: [
              "اسم المنتج بالكلمات التي يبحث بها العميل، مثل «فستان كتان بأكمام طويلة» بدل «موديل 14».",
              "السعر رقماً فقط، دون كلمة «جنيه» أو أي رمز داخل الخانة.",
              "الكمية المتاحة في المخزون، ولكل مقاس أو لون كميته إن وُجد.",
              "القسم والبراند، مكتوبين بنفس الصيغة في كل الصفوف.",
              "وصف قصير يذكر الخامة والمقاس وطريقة الاستخدام.",
              "مجلد صور بأسماء واضحة تطابق أسماء المنتجات، لتضيفها وتراجعها بعد الاستيراد.",
            ],
          },
          {
            title: "خطوات رفع المنتجات من إكسل على QwickSite",
            paragraphs: [
              "بعد أن يبني الذكاء الاصطناعي [متجرك على QwickSite](/online-store-builder-egypt) في 30 ثانية، تكون صفحة المنتجات جاهزة لاستقبال الكتالوج. هذا هو الترتيب الذي يقلل الأخطاء:",
            ],
            steps: [
              "أضف منتجاً واحداً يدوياً بكل تفاصيله، بما فيها المقاسات والألوان.",
              "صدّر المنتجات إلى إكسل لترى الأعمدة كما تظهر من المتجر.",
              "املأ بقية المنتجات في نفس الملف على نفس النمط، صفاً لكل منتج.",
              "راجع الأسعار والكميات والأقسام في الملف قبل الرفع.",
              "استورد الملف من لوحة التحكم، ثم افتح عدداً من المنتجات وتأكد أن كل خانة في مكانها.",
              "أضف الصور أو راجعها، ثم افتح المتجر من الموبايل كما يراه العميل.",
            ],
          },
          {
            title: "كيف تكتب المقاسات والألوان في الملف؟",
            paragraphs: [
              "كل مقاس أو لون في QwickSite نسخة من المنتج لها سعرها ومخزونها وصورها، والمخزون يُخصم تلقائياً مع كل طلب. لذلك افصل الكميات لكل نسخة بدل كتابة رقم واحد للمنتج كله، حتى لا يطلب العميل مقاساً نفد.",
              "عدد النسخ المسموح بها لكل منتج يختلف حسب الخطة، وكذلك عدد المنتجات. التفاصيل الكاملة عن إعداد النسخ في دليل [إضافة مقاسات وألوان للمنتج](/blog/product-variants-sizes-colors).",
            ],
            table: {
              caption: "حدود المنتجات والنسخ حسب الخطة في ديسمبر 2026",
              headers: ["الخطة", "عدد المنتجات", "نسخ المنتج الواحد"],
              rows: [
                ["المجانية", "حتى 10", "حتى 6"],
                ["Starter", "حتى 100", "حتى 20"],
                ["Growth", "حتى 1,000", "حتى 50"],
                ["Business", "بلا حد", "حتى 100"],
              ],
            },
          },
          {
            title: "ما الأخطاء التي تفسد ملف الاستيراد؟",
            paragraphs: [
              "أغلب مشاكل الاستيراد تأتي من تنسيق الخلايا، لا من المحتوى نفسه. راجع هذه النقاط قبل الرفع:",
            ],
            bullets: [
              "أسعار محفوظة كنص بدل رقم، أو مكتوب بجانبها «ج.م».",
              "نفس القسم بكتابتين مختلفتين، مثل «فساتين» و«فستان»، فيظهر قسمان في المتجر.",
              "خلايا مدمجة أو صفوف عناوين إضافية فوق الجدول.",
              "صفوف مكررة لنفس المنتج بعد النسخ واللصق.",
              "مسافات زائدة في أول الاسم أو آخره تجعل البحث أصعب.",
            ],
          },
          {
            title: "لماذا تصدّر منتجاتك إلى إكسل بانتظام؟",
            paragraphs: [
              "التصدير يعطيك نسخة من الكتالوج على جهازك: الأسماء والأسعار والكميات في ملف واحد. تفيدك هذه النسخة عند الجرد، وعند مراجعة الأسعار مع المحاسب، وعند مشاركة القائمة مع شريك أو مورد.",
              "وهي أيضاً جزء من اختيار منصة لا تحبس بياناتك. إذا كان كتالوجك يخرج في ملف تفهمه، فأنت المتحكم فيه. اقرأ المزيد في [كيف تختار منصة متاجر موثوقة](/blog/reliable-ecommerce-platform-egypt).",
            ],
          },
          {
            title: "متى لا يكون إكسل هو الأنسب؟",
            paragraphs: [
              "إذا كانت منتجاتك قليلة، أو كانت كل قطعة فريدة بصورها وقصتها، فالإدخال اليدوي يعطيك وصفاً أفضل لكل منتج. وإذا كان كتالوجك كله على انستجرام دون أي جدول، فابدأ بدليل [نقل متجر انستجرام إلى موقع](/blog/move-instagram-shop-to-website) قبل أن تفكر في ملف.",
            ],
          },
          {
            title: "بكم يتسع المتجر لمنتجاتك على QwickSite؟",
            paragraphs: [
              "الخطة المجانية تكفي لتجربة حتى 10 منتجات. خطة Starter بـ 549 جنيهاً في الشهر وقت كتابة هذا المقال وتتسع لـ 100 منتج، وGrowth بـ 1,399 جنيهاً لـ 1,000 منتج، وBusiness بـ 2,799 جنيهاً بلا حد للمنتجات. الأسعار الحالية في [صفحة الأسعار](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "أقدر أرفع منتجات من شيت جوجل؟",
            answer:
              "نعم بخطوة واحدة إضافية. من Google Sheets اختر تنزيل الملف بصيغة Microsoft Excel، ثم استورد هذا الملف في المتجر. راجع الأعمدة بعد التنزيل لأن التنسيق قد يتغير قليلاً بين البرنامجين.",
          },
          {
            question: "ازاي أنقل منتجاتي من منصة تانية لـ QwickSite؟",
            answer:
              "صدّر كتالوجك من المنصة القديمة إلى ملف إكسل، ثم رتّب الأعمدة على نمط ملف تصدّره من QwickSite بعد إضافة منتج واحد يدوياً. استورد الملف وراجع عينة من المنتجات قبل نشر المتجر.",
          },
          {
            question: "كام منتج أقدر أرفع على المتجر؟",
            answer:
              "حسب الخطة: حتى 10 منتجات في المجانية، و100 في Starter، و1,000 في Growth، ودون حد في Business، وفق الأسعار والحدود في ديسمبر 2026. إذا كان كتالوجك أكبر من خطتك الحالية، رتّب الخطة قبل الاستيراد.",
          },
          {
            question: "لازم أراجع المنتجات بعد الرفع؟",
            answer:
              "نعم. افتح عدداً من المنتجات بعد الاستيراد وتأكد من السعر والمخزون والقسم والصور، ثم افتح المتجر من الموبايل. دقيقة مراجعة الآن أرخص من طلب بسعر خطأ لاحقاً.",
          },
          {
            question: "أقدر أصدّر منتجاتي من المتجر؟",
            answer:
              "نعم، QwickSite يصدّر المنتجات إلى ملف إكسل. استخدم الملف نسخة احتياطية، أو للجرد ومراجعة الأسعار، أو لمشاركته مع فريقك ومحاسبك.",
          },
        ],
        keywords: [
          "رفع المنتجات من إكسل",
          "استيراد منتجات للمتجر الإلكتروني",
          "تصدير المنتجات إكسل",
          "إضافة منتجات كثيرة للمتجر",
          "نقل المنتجات من منصة لأخرى",
        ],
      },
      en: {
        title: "How to import products from Excel into your online store",
        seoTitle: "Import products from Excel into an online store",
        description:
          "Upload your whole catalogue from one Excel file instead of adding products one by one: how to prepare prices, sizes and stock, and export a backup.",
        introduction:
          "The fastest way to add dozens of products is one Excel file uploaded in a single step, instead of typing each product by hand. QwickSite imports products from Excel and exports them too, so you prepare names, prices and stock in a spreadsheet you already know, then check the result before you share the store link.",
        keyTakeaways: [
          "Importing from Excel saves time once you have dozens of products or are moving a catalogue from somewhere else.",
          "Add one or two products by hand and export them first, so you can see the sheet layout before filling a full file.",
          "Your plan sets how many products a store holds: 10 on Free, 100 on Starter, 1,000 on Growth and unlimited on Business.",
          "Exporting products to Excel gives you a copy of your catalogue that lives outside the store.",
        ],
        sections: [
          {
            title: "When is an Excel import worth it?",
            paragraphs: [
              "An import is worth it once you have more than 20 or 30 products, or when your product data already lives in a spreadsheet. One product typed by hand takes a few minutes; a hundred the same way is a full day of copying, pasting and fixing typos.",
              "The common cases are a wholesaler with a price list in Excel, a shop that counts its stock in a sheet, or a seller moving from another platform who wants to take the catalogue along. If you have five products, typing them in is faster than preparing a file.",
            ],
          },
          {
            title: "What goes into the spreadsheet?",
            paragraphs: [
              "Use one row per product and one column per detail, and write everything the way you want a customer to read it. This list covers what almost every store needs:",
            ],
            bullets: [
              "A product name in the words customers search for, such as \"long-sleeve linen dress\" rather than \"model 14\".",
              "The price as a plain number, with no currency word or symbol in the cell.",
              "The quantity in stock, split by size or colour where you have them.",
              "Category and brand, spelled exactly the same way on every row.",
              "A short description with material, size and how to use it.",
              "A folder of photos named to match the products, so you can add and check them after the import.",
            ],
          },
          {
            title: "How do you import products into QwickSite step by step?",
            paragraphs: [
              "Once the AI has built your [QwickSite store](/online-store-builder-egypt) in 30 seconds, the products area is ready for your catalogue. This order keeps mistakes to a minimum:",
            ],
            steps: [
              "Add one product by hand with every detail, including sizes and colours.",
              "Export your products to Excel to see the columns as the store writes them.",
              "Fill in the rest of your products in that same file, one row each, following the same pattern.",
              "Check prices, quantities and categories in the file before uploading.",
              "Import the file from your dashboard, then open a sample of products and confirm each field landed in the right place.",
              "Add or review photos, then open the store on your phone the way a customer would.",
            ],
          },
          {
            title: "How should sizes and colours look in the file?",
            paragraphs: [
              "In QwickSite every size or colour is a variant with its own price, stock and photos, and stock goes down automatically with each order. So keep a separate quantity for each variant instead of one number for the whole product; otherwise a customer can order a size you no longer have.",
              "The number of variants per product depends on your plan, as does the number of products. The full setup is in the guide to [adding sizes and colours with stock](/blog/product-variants-sizes-colors).",
            ],
            table: {
              caption: "Product and variant limits by plan, December 2026",
              headers: ["Plan", "Products", "Variants per product"],
              rows: [
                ["Free", "Up to 10", "Up to 6"],
                ["Starter", "Up to 100", "Up to 20"],
                ["Growth", "Up to 1,000", "Up to 50"],
                ["Business", "Unlimited", "Up to 100"],
              ],
            },
          },
          {
            title: "What mistakes break an import file?",
            paragraphs: [
              "Most import problems come from cell formatting rather than the content itself. Check these before you upload:",
            ],
            bullets: [
              "Prices saved as text, or with \"EGP\" typed next to the number.",
              "The same category spelled two ways, such as \"Dresses\" and \"Dress\", which creates two categories.",
              "Merged cells or extra title rows above the table.",
              "Duplicate rows for the same product after copy and paste.",
              "Extra spaces at the start or end of names, which make search less reliable.",
            ],
          },
          {
            title: "Why export your products regularly?",
            paragraphs: [
              "An export puts a copy of your catalogue on your own computer: names, prices and quantities in one file. It helps with stock counts, price reviews with your accountant, and sharing the list with a partner or supplier.",
              "It is also part of choosing a platform that does not lock your data in. If your catalogue comes out in a file you can read, you stay in control of it. More on that in [how to choose a reliable ecommerce platform in Egypt](/blog/reliable-ecommerce-platform-egypt).",
            ],
          },
          {
            title: "When is Excel the wrong tool?",
            paragraphs: [
              "If you sell a handful of products, or every piece is one of a kind with its own photos and story, adding products by hand gives each one a better description. And if your whole catalogue lives on Instagram with no spreadsheet at all, start with [moving your Instagram shop to a website](/blog/move-instagram-shop-to-website) before you build a file.",
            ],
          },
          {
            title: "How many products can a QwickSite store hold?",
            paragraphs: [
              "The free plan is enough to test with up to 10 products. At the time of writing, Starter costs EGP 549 (USD 25) a month for up to 100 products, Growth costs EGP 1,399 (USD 69) for up to 1,000, and Business costs EGP 2,799 (USD 149) with no product limit. Yearly billing costs ten times the monthly price. Current prices are on the [pricing page](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "Can I import products from Google Sheets?",
            answer:
              "Yes, with one extra step. In Google Sheets, download the file as Microsoft Excel, then import that file into your store. Check the columns after downloading, because formatting can shift slightly between the two programs.",
          },
          {
            question: "How do I move my products from another platform?",
            answer:
              "Export your catalogue from the old platform to Excel, then arrange the columns to match a file exported from QwickSite after you add one product by hand. Import it and check a sample of products before you publish the store.",
          },
          {
            question: "How many products can I upload?",
            answer:
              "It depends on the plan: up to 10 on Free, 100 on Starter, 1,000 on Growth and unlimited on Business, per the plans in December 2026. If your catalogue is bigger than your current plan allows, change the plan before you import.",
          },
          {
            question: "Do I need to check products after importing?",
            answer:
              "Yes. Open a sample of products after the import and check price, stock, category and photos, then view the store on your phone. A minute of checking now costs less than an order placed at the wrong price later.",
          },
          {
            question: "Can I export my products from the store?",
            answer:
              "Yes. QwickSite exports your products to an Excel file. Keep it as a backup, use it for stock counts and price reviews, or share it with your team and accountant.",
          },
        ],
        keywords: [
          "import products from excel",
          "bulk upload products online store",
          "export products to excel",
          "excel product import ecommerce",
          "move products to new store",
        ],
      },
    },
  },
  {
    slug: "abandoned-cart-recovery-emails",
    image: "/images/qwicksite-online-store-checkout-example.webp",
    datePublished: "2027-02-08",
    dateModified: "2027-02-08",
    authorName: "QwickSite Team",
    category: "payments-operations",
    relatedSlugs: [
      "discount-codes-online-store",
      "shipping-rates-by-governorate-egypt",
      "reduce-cash-on-delivery-returns",
    ],
    content: {
      ar: {
        title: "ازاي أرجّع العميل اللي ساب السلة من غير ما يكمل الأوردر؟",
        seoTitle: "استرجاع السلة المتروكة برسائل البريد",
        description:
          "رسائل استرجاع السلة المتروكة تذكّر العميل بما تركه قبل إتمام الطلب. متى تفيد، وما الذي يجعلها فعالة، وكيف تقلل ترك السلة من الأساس في متجرك.",
        introduction:
          "استرجاع السلة المتروكة يعني أن تصل رسالة بريد إلى العميل الذي أضاف منتجات ولم يكمل الطلب، تذكّره بما تركه وتعيده إلى السلة. في QwickSite تأتي رسائل التذكير هذه مع خطة Business، وقبلها تستطيع تقليل ترك السلة بشحن واضح وطرق دفع مناسبة وكود خصم في الوقت المناسب.",
        keyTakeaways: [
          "السلة المتروكة طلب شبه جاهز: العميل اختار المنتج ثم توقف قبل التأكيد.",
          "رسالة الاسترجاع تحتاج بريداً إلكترونياً كتبه العميل قبل أن يغادر، فلا تصل إلى من خرج قبل ذلك.",
          "رسائل استرجاع السلة في QwickSite متاحة في خطة Business بـ 2,799 جنيهاً في الشهر في ديسمبر 2026.",
          "تكلفة شحن تظهر متأخرة وطريقة دفع غير متاحة سببان معروفان لترك السلة، وكلاهما يُحل قبل أي رسالة.",
        ],
        sections: [
          {
            title: "ما هي السلة المتروكة ولماذا تهمك؟",
            paragraphs: [
              "السلة المتروكة هي سلة فيها منتجات أضافها عميل ثم أغلق الصفحة قبل أن يؤكد الطلب. هذا العميل ليس زائراً عابراً: رأى المنتج، واختار المقاس، وكان على بعد خطوة أو اثنتين من الشراء.",
              "لهذا تُعد السلال المتروكة من أقرب الفرص للبيع في أي متجر. أنت لا تحتاج إلى إقناع شخص جديد، بل إلى تذكير شخص كان مهتماً بالفعل، أو إلى إزالة العقبة التي أوقفته.",
            ],
          },
          {
            title: "لماذا يترك العملاء السلة قبل إتمام الطلب؟",
            paragraphs: [
              "الأسباب تتكرر في معظم المتاجر، وبعضها يتعلق بالمتجر نفسه لا بالعميل. راجع هذه القائمة على متجرك:",
            ],
            bullets: [
              "تكلفة شحن لا تظهر إلا في آخر خطوة، فيتفاجأ العميل بإجمالي أعلى مما توقع.",
              "طريقة الدفع التي يفضلها غير موجودة، مثل الدفع عند الاستلام أو InstaPay.",
              "نموذج طلب طويل أو صعب على شاشة الموبايل.",
              "تردد في المقاس أو الخامة مع غياب سياسة استبدال واضحة.",
              "مقارنة الأسعار مع متجر آخر، أو مجرد تصفح دون نية شراء الآن.",
              "انشغال مؤقت: مكالمة أو إشعار سحبه من الصفحة ونسي أن يعود.",
            ],
          },
          {
            title: "كيف تعمل رسائل استرجاع السلة؟",
            paragraphs: [
              "الفكرة بسيطة: المتجر يلاحظ أن سلة فيها منتجات بقيت دون طلب، فيرسل إلى صاحبها رسالة تذكير بالبريد الإلكتروني. في [متجر على QwickSite](/ecommerce-platform-egypt) بخطة Business تُرسَل هذه الرسائل للسلال المتروكة دون أن تتابعها يدوياً. المسار بشكل عام:",
            ],
            steps: [
              "العميل يضيف منتجاً أو أكثر إلى السلة ويبدأ خطوات الطلب.",
              "يكتب بريده الإلكتروني ثم يغادر قبل التأكيد.",
              "تصله رسالة تذكير بالمنتجات التي تركها.",
              "يعود من الرسالة إلى المتجر ويكمل الطلب بطريقة الدفع التي يختارها.",
              "يظهر الطلب عندك في قائمة الأوردرات برقمه وحالته مثل أي طلب آخر.",
            ],
          },
          {
            title: "ما الذي يجعل رسالة التذكير فعالة؟",
            paragraphs: [
              "الرسالة الجيدة قصيرة، وتذكّر العميل بما يريده هو، لا بما تريد أنت بيعه. هذه عناصر تنفع في أي تذكير، سواء كان رسالة بريد أو متابعة يدوية:",
            ],
            bullets: [
              "اسم المنتج وصورته كما اختارهما العميل، حتى يتذكره من النظرة الأولى.",
              "زر واضح يعيده إلى السلة نفسها، لا إلى الصفحة الرئيسية.",
              "إجابة عن سؤال متوقع: تكلفة الشحن، أو طرق الدفع، أو سياسة الاستبدال.",
              "نبرة ودودة دون ضغط أو عدّ تنازلي مصطنع.",
              "طريقة تواصل لمن عنده سؤال، مثل رقم واتساب المتجر.",
            ],
          },
          {
            title: "هل تضع كود خصم في رسالة التذكير؟",
            paragraphs: [
              "ليس دائماً. كود الخصم يساعد عندما يكون السعر هو العقبة، لكنه إذا تكرر مع كل سلة متروكة قد يتعلم بعض العملاء أن يتركوا السلة عمداً لينتظروا الخصم.",
              "البديل الأذكى غالباً هو كود شحن مجاني، لأن تكلفة الشحن من أكثر ما يوقف العميل في آخر خطوة. يدعم QwickSite أكواد خصم بمبلغ ثابت أو بنسبة أو بشحن مجاني، والتفاصيل في دليل [عمل كود خصم للمتجر](/blog/discount-codes-online-store).",
            ],
          },
          {
            title: "كيف تقلل ترك السلة قبل أن تحتاج أي رسالة؟",
            paragraphs: [
              "أرخص سلة تسترجعها هي السلة التي لم تُترك أصلاً. كل سبب من الأسباب السابقة له إعداد في المتجر يعالجه:",
            ],
            table: {
              caption: "أسباب ترك السلة وما تضبطه في المتجر",
              headers: ["السبب", "ما تفعله في المتجر"],
              rows: [
                ["شحن مفاجئ في آخر خطوة", "أسعار شحن حسب المحافظة تظهر بوضوح"],
                ["طريقة الدفع غير متاحة", "الدفع عند الاستلام وInstaPay والمحافظ وبطاقات عبر Paymob"],
                ["السعر أعلى من المتوقع", "كود خصم أو شحن مجاني في الحملات"],
                ["صعوبة الطلب من الموبايل", "معاينة المتجر على الموبايل قبل النشر"],
                ["تردد في المقاس", "سياسة استبدال قصيرة وواضحة في صفحة المنتج"],
              ],
            },
          },
          {
            title: "متى لا تحتاج خطة Business من أجل السلة المتروكة؟",
            paragraphs: [
              "إذا كان متجرك في بدايته وعدد الطلبات قليل، فالأولوية لضبط الشحن وطرق الدفع وصفحات المنتجات، لا لرسائل التذكير. ابدأ بدليل [أسعار الشحن حسب المحافظة](/blog/shipping-rates-by-governorate-egypt)، فهو يعالج أحد أكثر أسباب التوقف في آخر خطوة.",
              "وإذا كان أغلب عملائك يطلبون بالدفع عند الاستلام، فالمشكلة الأكبر قد تكون في الطلبات التي تُلغى عند الباب لا في السلال المتروكة. راجع [كيف تقلل مرتجعات الدفع عند الاستلام](/blog/reduce-cash-on-delivery-returns).",
            ],
          },
          {
            title: "بكم رسائل استرجاع السلة على QwickSite؟",
            paragraphs: [
              "رسائل استرجاع السلة جزء من خطة Business بـ 2,799 جنيهاً في الشهر وقت كتابة هذا المقال، وتشمل الخطة أيضاً منتجات بلا حد، و5 مواقع، و20 مسار طلب، ومفاتيح API. الاشتراك السنوي يساوي 10 أضعاف السعر الشهري. الأسعار الحالية في [صفحة الأسعار](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "يعني إيه سلة متروكة؟",
            answer:
              "هي سلة أضاف فيها العميل منتجاً أو أكثر ثم غادر المتجر قبل أن يؤكد الطلب. العميل هنا كان مهتماً بالفعل، لذلك يكفي غالباً تذكير بسيط أو إزالة عقبة مثل تكلفة شحن غير واضحة.",
          },
          {
            question: "رسائل استرجاع السلة موجودة في خطة Starter؟",
            answer:
              "لا. في QwickSite تأتي رسائل استرجاع السلة مع خطة Business وفق الخطط في ديسمبر 2026. في Starter وGrowth تقلل ترك السلة بأسعار شحن واضحة وطرق دفع متعددة وأكواد خصم.",
          },
          {
            question: "رسالة التذكير بتوصل للعميل إزاي؟",
            answer:
              "تصل بالبريد الإلكتروني. لذلك تحتاج الرسالة عنواناً كتبه العميل قبل أن يغادر، أما من خرج قبل كتابة بريده فلا يمكن تذكيره بهذه الطريقة.",
          },
          {
            question: "أبعت كود خصم مع رسالة التذكير؟",
            answer:
              "استخدمه بحذر. كود الشحن المجاني يعالج سبباً شائعاً للتوقف دون أن يخفض سعر المنتج، أما الخصم المتكرر مع كل سلة فقد يجعل بعض العملاء ينتظرونه قبل أن يشتروا.",
          },
          {
            question: "إزاي أقلل ترك السلة من غير رسائل؟",
            answer:
              "اعرض تكلفة الشحن مبكراً، وفعّل طرق الدفع التي يستخدمها عملاؤك مثل الدفع عند الاستلام وInstaPay، واختصر خطوات الطلب، وجرّب الشراء بنفسك من الموبايل قبل أن تنشر المتجر.",
          },
        ],
        keywords: [
          "استرجاع السلة المتروكة",
          "السلة المتروكة في المتجر الإلكتروني",
          "رسائل تذكير السلة",
          "تقليل ترك السلة",
          "عميل ساب السلة",
        ],
      },
      en: {
        title: "Abandoned cart recovery emails: how to win back unfinished orders",
        seoTitle: "Abandoned cart recovery emails",
        description:
          "Cart recovery emails remind shoppers of what they left before checking out. When they help, what makes them work, and how to stop carts being left at all.",
        introduction:
          "Abandoned cart recovery means sending an email to a shopper who added products but did not finish the order, reminding them what they left and bringing them back to the cart. On QwickSite these reminder emails come with the Business plan; on any plan you can cut abandonment with clear shipping costs, the right payment options and a well-timed discount code.",
        keyTakeaways: [
          "An abandoned cart is an almost-finished order: the shopper picked the product and stopped before confirming.",
          "A recovery email needs an address the shopper typed before leaving, so it cannot reach someone who left earlier.",
          "On QwickSite, cart recovery emails are part of the Business plan, EGP 2,799 a month in December 2026.",
          "Shipping costs that appear late and a missing payment method are well-known reasons carts are left, and both can be fixed before any email.",
        ],
        sections: [
          {
            title: "What is an abandoned cart, and why does it matter?",
            paragraphs: [
              "An abandoned cart holds products a shopper added before closing the page without confirming the order. That shopper is not a passing visitor: they saw the product, chose a size and were one or two steps from buying.",
              "That makes abandoned carts some of the closest sales a store has. You do not need to convince someone new; you need to remind someone who was already interested, or remove whatever stopped them.",
            ],
          },
          {
            title: "Why do shoppers leave carts before checking out?",
            paragraphs: [
              "The reasons repeat across most stores, and several of them are about the store rather than the shopper. Check your own store against this list:",
            ],
            bullets: [
              "A shipping cost that only shows at the last step, so the total is higher than expected.",
              "The payment method they prefer is missing, such as cash on delivery or InstaPay.",
              "A long checkout form that is awkward on a phone screen.",
              "Doubt about size or material, with no clear exchange policy.",
              "Comparing prices with another store, or browsing with no plan to buy yet.",
              "A distraction, such as a call or a notification, and they never came back.",
            ],
          },
          {
            title: "How do cart recovery emails work?",
            paragraphs: [
              "The idea is simple: the store notices a cart with products that never became an order and sends its owner a reminder by email. On a [QwickSite store](/ecommerce-platform-egypt) with the Business plan, these reminder emails go out for left carts without you following each one up by hand. In general the path looks like this:",
            ],
            steps: [
              "The shopper adds one or more products to the cart and starts checkout.",
              "They enter their email address, then leave before confirming.",
              "A reminder email arrives listing the products they left.",
              "They come back from the email and finish the order with the payment method they choose.",
              "The order appears in your order list with its number and status, like any other order.",
            ],
          },
          {
            title: "What makes a reminder email work?",
            paragraphs: [
              "A good reminder is short and talks about what the shopper wanted, not what you want to sell. These points apply to any reminder, by email or followed up by hand:",
            ],
            bullets: [
              "The product name and photo as the shopper chose them, so they recognise it at a glance.",
              "One clear button back to the cart itself, not to the home page.",
              "An answer to the likely question: shipping cost, payment options or exchanges.",
              "A friendly tone with no pressure and no fake countdown.",
              "A way to ask a question, such as the store's WhatsApp number.",
            ],
          },
          {
            title: "Should a reminder include a discount code?",
            paragraphs: [
              "Not always. A discount helps when price is the obstacle, but if every abandoned cart earns one, some shoppers learn to leave carts on purpose and wait for the code.",
              "A smarter option is often a free-shipping code, because delivery cost is one of the things most likely to stop someone at the last step. QwickSite supports discount codes for a fixed amount, a percentage or free shipping; the setup is in the guide to [creating discount codes for your store](/blog/discount-codes-online-store).",
            ],
          },
          {
            title: "How do you reduce abandoned carts before sending anything?",
            paragraphs: [
              "The cheapest cart to recover is the one nobody left. Each reason above has a store setting that deals with it:",
            ],
            table: {
              caption: "Reasons carts are left and what to set up in the store",
              headers: ["Reason", "What to do in the store"],
              rows: [
                ["Surprise shipping cost", "Shipping rates by governorate, shown clearly"],
                ["Payment method missing", "Cash on delivery, InstaPay, wallets, and cards through Paymob"],
                ["Price feels too high", "A discount or free-shipping code for campaigns"],
                ["Hard to order on a phone", "Check the store in mobile preview before publishing"],
                ["Unsure about size", "A short, clear exchange policy on the product page"],
              ],
            },
          },
          {
            title: "When don't you need the Business plan for abandoned carts?",
            paragraphs: [
              "If your store is new and orders are still few, the priority is shipping, payment options and product pages, not reminder emails. Start with [setting shipping rates by governorate](/blog/shipping-rates-by-governorate-egypt), which deals with one of the most common last-step stoppers.",
              "And if most of your customers pay cash on delivery, the bigger leak may be orders refused at the door rather than carts left online. See [how to reduce cash on delivery returns](/blog/reduce-cash-on-delivery-returns).",
            ],
          },
          {
            title: "What do cart recovery emails cost on QwickSite?",
            paragraphs: [
              "Cart recovery emails are part of the Business plan, EGP 2,799 (USD 149) a month at the time of writing. The plan also includes unlimited products, 5 websites, 20 order flows, and API keys and webhooks. Yearly billing costs ten times the monthly price. Current prices are on the [pricing page](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "What is an abandoned cart?",
            answer:
              "It is a cart where a shopper added one or more products and then left the store before confirming the order. That shopper was already interested, so a short reminder or removing an obstacle such as an unclear shipping cost often brings them back.",
          },
          {
            question: "Are cart recovery emails on the Starter plan?",
            answer:
              "No. On QwickSite, cart recovery emails come with the Business plan, per the plans in December 2026. On Starter and Growth you reduce abandoned carts with clear shipping rates, several payment methods and discount codes.",
          },
          {
            question: "How does the reminder reach the shopper?",
            answer:
              "By email. The reminder needs an address the shopper typed before leaving, so someone who left before entering their email cannot be reminded this way.",
          },
          {
            question: "Should I send a discount with the reminder?",
            answer:
              "Use it carefully. A free-shipping code removes a common last-step obstacle without cutting the product price, while a discount on every left cart can teach some shoppers to wait for one before buying.",
          },
          {
            question: "How can I reduce abandoned carts without emails?",
            answer:
              "Show shipping costs early, offer the payment methods your customers use, such as cash on delivery and InstaPay, keep checkout short, and place a test order yourself on a phone before you publish the store.",
          },
        ],
        keywords: [
          "abandoned cart recovery emails",
          "abandoned cart recovery",
          "reduce cart abandonment",
          "cart reminder email",
          "abandoned checkout egypt",
        ],
      },
    },
  },
  {
    slug: "ai-website-builder-in-30-seconds",
    image: "/images/qwicksite-ai-website-builder-dashboard.webp",
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
    authorName: "QwickSite Team",
    category: "build-design",
    relatedSlugs: [
      "describe-your-business-for-ai-website-builder",
      "edit-website-without-code",
      "choose-website-theme",
    ],
    content: {
      ar: {
        title: "ازاي أعمل موقع بالذكاء الاصطناعي في 30 ثانية؟",
        seoTitle: "عمل موقع بالذكاء الاصطناعي في 30 ثانية",
        description:
          "منشئ المواقع بالذكاء الاصطناعي في QwickSite يبني موقعك بالصفحات والقائمة والألوان في 30 ثانية من اسم نشاطك ونوعه. ماذا يبني، وما الذي تكمله بنفسك.",
        introduction:
          "تكتب اسم نشاطك ونوعه، فيبني الذكاء الاصطناعي في QwickSite موقعاً كاملاً في 30 ثانية: الصفحات والقائمة والفوتر والألوان والأسلوب. بعدها تضيف منتجاتك وصورك ونصوصك وتعدّل التصميم بالسحب والإفلات، وهذه الخطوة متاحة في كل الخطط بما فيها الخطة المجانية.",
        keyTakeaways: [
          "منشئ QwickSite يبني الصفحات والقائمة والفوتر والألوان والأسلوب في 30 ثانية من اسم النشاط ونوعه.",
          "البناء بالذكاء الاصطناعي متاح في كل الخطط، والخطة المجانية لا تحتاج بطاقة ائتمان.",
          "الذكاء الاصطناعي يعطيك نقطة بداية جاهزة، أما المنتجات والأسعار والصور الحقيقية والسياسات فتضيفها أنت.",
          "كل ما يبنيه الذكاء الاصطناعي قابل للتعديل بالسحب والإفلات دون كتابة كود.",
        ],
        sections: [
          {
            title: "ماذا يبني الذكاء الاصطناعي في 30 ثانية بالضبط؟",
            paragraphs: [
              "يبني موقعاً كاملاً قابلاً للتعديل، لا صفحة واحدة فارغة. من اسم النشاط ونوعه يقرر [منشئ المواقع بالذكاء الاصطناعي](/ai-website-builder-egypt) هيكل الموقع وشكله، فتبدأ من موقع يشبه نشاطك بدل صفحة بيضاء. هذا ما تجده جاهزاً بعد 30 ثانية:",
            ],
            bullets: [
              "الصفحات الأساسية التي يحتاجها نوع نشاطك.",
              "قائمة التنقل في أعلى الموقع والفوتر في أسفله.",
              "لوحة ألوان وأسلوب تصميم متناسقان مع نوع النشاط.",
              "صور مبدئية من مكتبة صور جاهزة أو مولّدة بالذكاء الاصطناعي، تستبدلها بصورك متى شئت.",
              "أقسام جاهزة للتعديل، مثل البانر والأسئلة الشائعة وأقسام المنتجات.",
            ],
          },
          {
            title: "خطوات عمل موقع بالذكاء الاصطناعي على QwickSite",
            paragraphs: [
              "العملية كلها تبدأ من خانتين، ثم تنتقل إلى تخصيص الموقع على راحتك:",
            ],
            steps: [
              "أنشئ حساباً على الخطة المجانية دون بطاقة ائتمان.",
              "اكتب اسم نشاطك كما تريد أن يظهر للعملاء.",
              "حدد نوع النشاط بدقة، مثل متجر ملابس أو كافيه أو عيادة.",
              "انتظر 30 ثانية حتى يبني الذكاء الاصطناعي الصفحات والقائمة والألوان.",
              "راجع الصفحات وعدّل النصوص والصور بالسحب والإفلات.",
              "أضف منتجاتك أو خدماتك وفعّل طرق الدفع التي تناسب عملاءك.",
              "انشر الموقع وشارك اللينك على انستجرام وتيك توك وواتساب.",
            ],
          },
          {
            title: "ما الذي يبقى عليك بعد أن يبني الذكاء الاصطناعي الموقع؟",
            paragraphs: [
              "الذكاء الاصطناعي يختصر التصميم والهيكل، لكنه لا يعرف أسعارك ولا شكل منتجك الحقيقي. هذه المهام تبقى عليك، وهي التي تجعل الموقع جاهزاً للبيع:",
            ],
            bullets: [
              "صور منتجاتك الحقيقية بدل الصور المبدئية.",
              "الأسعار والمقاسات والكميات المتاحة لكل منتج.",
              "سياسة الشحن والاستبدال بكلماتك.",
              "بيانات التواصل وزر واتساب ومواعيد العمل إن وجدت.",
              "مراجعة كل نص كتبه الذكاء الاصطناعي ليطابق نبرتك وحقيقة نشاطك.",
            ],
          },
          {
            title: "منشئ بالذكاء الاصطناعي أم قالب جاهز أم مبرمج؟",
            paragraphs: [
              "الثلاثة طرق مشروعة، والفرق في نقطة البداية ومن يعدّل الموقع بعد ذلك. في QwickSite تستطيع الجمع بين الأولين: تبدأ بالذكاء الاصطناعي أو تختار من حوالي 45 قالباً جاهزاً.",
            ],
            table: {
              caption: "مقارنة بين ثلاث طرق لعمل موقع",
              headers: ["الطريقة", "نقطة البداية", "تناسب"],
              rows: [
                ["منشئ بالذكاء الاصطناعي", "موقع كامل في 30 ثانية من اسم النشاط ونوعه", "من يريد إطلاق متجر أو موقع بسرعة وتعديله بنفسه"],
                ["قالب جاهز", "تصميم جاهز تملؤه بمحتواك", "من يعرف الشكل الذي يريده مسبقاً"],
                ["مبرمج أو وكالة", "تصميم وبرمجة حسب الطلب", "نظام خاص بمنطق عمل غير معتاد"],
              ],
            },
          },
          {
            title: "لمن يناسب عمل موقع بالذكاء الاصطناعي؟",
            paragraphs: [
              "يناسب أي نشاط صغير أو متوسط يريد موقعاً يعمل الآن ويعدّله صاحبه دون انتظار أحد. أمثلة على من يستفيد منه:",
            ],
            bullets: [
              "بائعو انستجرام وتيك توك الذين يحتاجون لينك متجر واحد بالأسعار والطلب.",
              "البراندات الصغيرة والهاند ميد، كما في دليل [موقع لبراند هاند ميد من غير مبرمج](/blog/handmade-brand-website-without-developer).",
              "الصالونات والعيادات والمدربون الذين يأخذون حجوزات بمواعيد.",
              "المطاعم والكافيهات التي تريد منيو رقمياً لعرض الأصناف، دون طلب أكل أونلاين.",
              "المستقلون الذين يبنون مواقع لعملائهم ويريدون نقطة بداية سريعة.",
            ],
          },
          {
            title: "متى يكون المبرمج هو الخيار الأنسب؟",
            paragraphs: [
              "إذا كان مشروعك تطبيقاً بمنطق خاص، مثل منصة حجز معقدة بين أطراف كثيرة أو نظام داخلي لشركة، فمنشئ المواقع لن يغطي كل ما تحتاجه، والمبرمج أنسب. وكذلك إذا كنت تحتاج ربطاً عميقاً بأنظمة أخرى لا يدعمها المنشئ.",
              "أما المتجر، وموقع النشاط، وصفحة الحجز، والمنيو، فهي بالضبط ما بُني منشئ المواقع من أجله.",
            ],
          },
          {
            title: "كيف تحصل على نتيجة أفضل من أول محاولة؟",
            paragraphs: [
              "كلما كان نوع النشاط أدق، اقتربت النتيجة مما تريد. «متجر ملابس محجبات» يعطي نقطة بداية أوضح من «متجر». اقرأ دليل [إزاي تكتب وصف نشاطك للذكاء الاصطناعي](/blog/describe-your-business-for-ai-website-builder)، ثم انتقل إلى [تعديل الموقع من غير برمجة](/blog/edit-website-without-code) لتضع لمستك.",
            ],
          },
          {
            title: "بكم عمل موقع بالذكاء الاصطناعي على QwickSite؟",
            paragraphs: [
              "البناء بالذكاء الاصطناعي متاح في الخطة المجانية: موقع واحد على نطاق فرعي من QwickSite حتى 10 منتجات. عندما تحتاج دوميناً خاصاً وحتى 100 منتج، خطة Starter بـ 549 جنيهاً في الشهر وقت كتابة هذا المقال. التفاصيل في [صفحة الأسعار](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "أقدر أعمل موقع بالذكاء الاصطناعي ببلاش؟",
            answer:
              "نعم. البناء بالذكاء الاصطناعي في QwickSite متاح في الخطة المجانية، التي تشمل موقعاً واحداً على نطاق فرعي حتى 10 منتجات دون بطاقة ائتمان. تنتقل لخطة مدفوعة عندما تحتاج دوميناً خاصاً أو منتجات أكثر.",
          },
          {
            question: "الموقع بيتعمل فعلاً في 30 ثانية؟",
            answer:
              "نعم، الذكاء الاصطناعي يبني الصفحات والقائمة والفوتر والألوان والأسلوب في 30 ثانية. بعدها تحتاج وقتاً لإضافة منتجاتك وصورك ونصوصك، ويختلف هذا الوقت حسب حجم نشاطك.",
          },
          {
            question: "أقدر أعدّل الموقع بعد ما الذكاء الاصطناعي يعمله؟",
            answer:
              "نعم. كل صفحة وقسم ولون قابل للتعديل بالسحب والإفلات دون كود، وتستطيع إضافة أقسام مثل البانر والأسئلة الشائعة والمنتجات، ومعاينة الموقع على الموبايل قبل النشر.",
          },
          {
            question: "الموقع بيطلع بالعربي؟",
            answer:
              "نعم. QwickSite يدعم العربية كاملة من اليمين إلى اليسار، ويمكن أن يكون الموقع بأكثر من لغة حسب الخطة: لغة واحدة في المجانية، ولغتان في Starter، وثلاث في Growth.",
          },
          {
            question: "محتاج أعرف برمجة؟",
            answer:
              "لا. تكتب اسم النشاط ونوعه، ثم تعدّل كل شيء بالسحب والإفلات. أدوات الكود مثل Code Studio موجودة لمن يريدها في الخطط المدفوعة، لكنها ليست مطلوبة لعمل موقع كامل.",
          },
        ],
        keywords: [
          "عمل موقع بالذكاء الاصطناعي",
          "منشئ مواقع بالذكاء الاصطناعي",
          "عمل موقع في ثواني",
          "إنشاء موقع مجاني بالذكاء الاصطناعي",
          "موقع بدون برمجة",
        ],
      },
      en: {
        title: "An AI website builder that builds your site in 30 seconds",
        seoTitle: "AI website builder: a site in 30 seconds",
        description:
          "QwickSite's AI website builder creates your pages, navigation and colours in 30 seconds from your business name and type. What it builds and what you add.",
        introduction:
          "You type your business name and type, and QwickSite's AI builds a complete website in 30 seconds: pages, navigation, footer, colours and style. From there you add your products, photos and text and adjust the design with drag and drop, and this step is available on every plan, including the free one.",
        keyTakeaways: [
          "QwickSite's builder creates pages, navigation, footer, colours and style in 30 seconds from a business name and type.",
          "Building with AI is available on every plan, and the free plan needs no credit card.",
          "The AI gives you a finished starting point; your products, prices, real photos and policies are yours to add.",
          "Everything the AI builds can be edited with drag and drop, without writing code.",
        ],
        sections: [
          {
            title: "What exactly does the AI build in 30 seconds?",
            paragraphs: [
              "It builds a complete, editable website, not a single empty page. From your business name and type, the [AI website builder](/ai-website-builder-egypt) decides the site's structure and look, so you start from something that resembles your business rather than a blank canvas. After 30 seconds you have:",
            ],
            bullets: [
              "The core pages your type of business needs.",
              "A navigation menu at the top and a footer at the bottom.",
              "A colour palette and design style that fit the business type.",
              "Starter images from a stock photo library or generated with AI, which you can replace with your own at any time.",
              "Editable sections such as banners, FAQs and product sections.",
            ],
          },
          {
            title: "How do you build a website with AI on QwickSite?",
            paragraphs: [
              "The whole process starts with two fields and then moves on to making the site yours:",
            ],
            steps: [
              "Create an account on the free plan; no credit card is needed.",
              "Type your business name as you want customers to see it.",
              "Set the business type precisely, such as clothing store, café or clinic.",
              "Wait 30 seconds while the AI builds the pages, navigation and colours.",
              "Review the pages and change text and images with drag and drop.",
              "Add your products or services and turn on the payment methods your customers use.",
              "Publish the site and share the link on Instagram, TikTok and WhatsApp.",
            ],
          },
          {
            title: "What is left for you after the AI builds the site?",
            paragraphs: [
              "The AI shortcuts design and structure, but it does not know your prices or what your product really looks like. These jobs stay with you, and they are what make the site ready to sell:",
            ],
            bullets: [
              "Real photos of your products in place of the starter images.",
              "Prices, sizes and stock for each product.",
              "Your shipping and exchange policy in your own words.",
              "Contact details, a WhatsApp button and opening hours if you have them.",
              "A read-through of every line the AI wrote, so it matches your voice and the facts of your business.",
            ],
          },
          {
            title: "AI builder, ready template or developer?",
            paragraphs: [
              "All three are valid; the difference is where you start and who edits the site afterwards. QwickSite lets you combine the first two: start with AI or pick from about 45 ready themes.",
            ],
            table: {
              caption: "Three ways to get a website",
              headers: ["Approach", "Starting point", "Best for"],
              rows: [
                ["AI website builder", "A complete site in 30 seconds from name and type", "Launching a store or business site fast and editing it yourself"],
                ["Ready template", "A finished design you fill with your content", "People who already know the look they want"],
                ["Developer or agency", "Custom design and code", "Systems with unusual business logic"],
              ],
            },
          },
          {
            title: "Who is an AI website builder for?",
            paragraphs: [
              "It suits any small or mid-sized business that wants a working site now and wants to edit it without waiting for anyone. For example:",
            ],
            bullets: [
              "Instagram and TikTok sellers who need one store link with prices and ordering.",
              "Small and handmade brands, as in the guide to [a handmade brand website without a developer](/blog/handmade-brand-website-without-developer).",
              "Salons, clinics and coaches that take bookings by appointment.",
              "Restaurants and cafés that want a digital menu to show their dishes (a menu only, without online food orders).",
              "Freelancers building sites for clients who want a fast starting point.",
            ],
          },
          {
            title: "When is a developer the better choice?",
            paragraphs: [
              "If your project is an application with its own logic, such as a complex booking platform between many parties or an internal company system, a website builder will not cover everything, and a developer fits better. The same goes for deep connections to other systems that the builder does not support.",
              "A store, a business website, a booking page or a menu, on the other hand, is exactly what a website builder is made for.",
            ],
          },
          {
            title: "How do you get a better result on the first try?",
            paragraphs: [
              "The more precise the business type, the closer the result. \"Modest fashion store\" gives a clearer starting point than \"store\". Read [how to describe your business to an AI website builder](/blog/describe-your-business-for-ai-website-builder), then move on to [editing your website without code](/blog/edit-website-without-code) to add your own touch.",
            ],
          },
          {
            title: "What does an AI-built website cost on QwickSite?",
            paragraphs: [
              "Building with AI is included in the free plan: one site on a QwickSite subdomain with up to 10 products. When you need your own domain and up to 100 products, Starter costs EGP 549 (USD 25) a month at the time of writing. New subscribers can ask for a full refund within 7 days of their first purchase. Details are on the [pricing page](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "Can I build a website with AI for free?",
            answer:
              "Yes. QwickSite's AI builder is available on the free plan, which includes one site on a subdomain with up to 10 products and no credit card. You upgrade when you need your own domain or more products.",
          },
          {
            question: "Is the site really built in 30 seconds?",
            answer:
              "Yes. The AI builds the pages, navigation, footer, colours and style in 30 seconds. After that you need time to add your products, photos and text, and how long that takes depends on the size of your business.",
          },
          {
            question: "Can I edit the site after the AI builds it?",
            answer:
              "Yes. Every page, section and colour can be changed with drag and drop and no code. You can add sections such as banners, FAQs and products, and preview the site on mobile before publishing.",
          },
          {
            question: "Does the builder support Arabic?",
            answer:
              "Yes. QwickSite supports full right-to-left Arabic, and a site can run in more than one language depending on the plan: one language on Free, two on Starter and three on Growth.",
          },
          {
            question: "Do I need to know how to code?",
            answer:
              "No. You type the business name and type, then edit everything with drag and drop. Code tools such as Code Studio exist on paid plans for those who want them, but you do not need them for a complete site.",
          },
        ],
        keywords: [
          "ai website builder",
          "build a website in 30 seconds",
          "ai website builder egypt",
          "free ai website builder",
          "website builder no code",
        ],
      },
    },
  },
  {
    slug: "describe-your-business-for-ai-website-builder",
    image: "/images/qwicksite-ai-website-builder-marketing-site.webp",
    datePublished: "2027-01-18",
    dateModified: "2027-01-18",
    authorName: "QwickSite Team",
    category: "build-design",
    relatedSlugs: [
      "ai-website-builder-in-30-seconds",
      "choose-website-theme",
      "online-store-launch-checklist",
    ],
    content: {
      ar: {
        title: "إزاي تكتب وصف نشاطك للذكاء الاصطناعي عشان الموقع يطلع صح؟",
        seoTitle: "إزاي تكتب وصف نشاطك للذكاء الاصطناعي",
        description:
          "ما تكتبه لمنشئ المواقع بالذكاء الاصطناعي يحدد شكل موقعك الأول. كيف تختار اسم النشاط ونوعه بدقة، وما الذي تجهّزه قبل البناء، وما الذي تعدّله بعده.",
        introduction:
          "اكتب اسم نشاطك كما يعرفه عملاؤك، وحدد نوعه بأدق كلمات ممكنة، لأنهما ما يبني منه الذكاء الاصطناعي في QwickSite موقعك في 30 ثانية. «متجر عبايات وطرح» يعطيك صفحات وألواناً أقرب لنشاطك من «متجر ملابس»، وما لا يعرفه المنشئ، مثل أسعارك وسياساتك، تضيفه أنت بعد البناء.",
        keyTakeaways: [
          "منشئ المواقع في QwickSite يبني الموقع من مدخلين: اسم النشاط ونوعه.",
          "كلما كان نوع النشاط أدق، جاءت الصفحات والألوان والأسلوب أقرب لما تريد.",
          "جهّز قبل البناء قائمة منتجاتك وصورها الحقيقية وسياسة الشحن والاستبدال وبيانات التواصل.",
          "بعد البناء أعد كتابة النصوص بنبرتك، واكتب عنواناً ووصفاً لكل صفحة لمحركات البحث.",
        ],
        sections: [
          {
            title: "ماذا يحتاج الذكاء الاصطناعي ليبني موقعك؟",
            paragraphs: [
              "يحتاج معلومتين فقط: اسم النشاط ونوعه. من هاتين المعلومتين يقرر [منشئ المواقع بالذكاء الاصطناعي](/ai-website-builder-egypt) الصفحات التي يحتاجها موقعك، وترتيب القائمة، والألوان، وأسلوب التصميم، ثم يبني كل ذلك في 30 ثانية.",
              "لأن المدخلات قليلة، كل كلمة فيها مهمة. الاسم يظهر في كل مكان في الموقع، والنوع يحدد هل تبدأ بصفحات منتجات أم بصفحة حجز أم بمنيو. فإذا كتبت النوع بشكل عام جداً، ستحصل على موقع عام جداً وتقضي وقتاً أطول في تعديله.",
            ],
          },
          {
            title: "كيف تكتب اسم النشاط؟",
            paragraphs: [
              "اكتب الاسم الذي يعرفك به العملاء، بالضبط كما يظهر على انستجرام أو على اللافتة. هذه قواعد بسيطة تساعدك:",
            ],
            bullets: [
              "استخدم اسم البراند وحده، دون شعار أو جملة دعائية بجانبه.",
              "اكتبه بالحروف التي يظهر بها للعملاء، عربية أو لاتينية.",
              "تجنب الرموز والإيموجي، فهي لا تظهر بشكل جيد في كل مكان.",
              "إذا كان الاسم طويلاً، استخدم الصيغة القصيرة التي ينطقها الناس.",
            ],
          },
          {
            title: "كيف تحدد نوع النشاط بدقة؟",
            paragraphs: [
              "صِف ما تبيعه أو تقدمه بكلمات عميلك، واذكر الفئة الأساسية لا كل شيء. الجدول التالي يعرض أمثلة توضيحية للفرق بين وصف عام ووصف دقيق:",
            ],
            table: {
              caption: "أمثلة على وصف نوع النشاط",
              headers: ["وصف عام", "وصف أدق", "ما الذي يتغير"],
              rows: [
                ["متجر", "متجر عبايات وطرح", "صفحات منتجات بمقاسات وألوان وأسلوب يناسب الأزياء"],
                ["حلويات", "مخبز حلويات شرقية", "صور وألوان أقرب للمخبوزات ومنيو للأصناف"],
                ["خدمات", "صالون تجميل حريمي بحجز مواعيد", "صفحة خدمات وحجز بدل صفحة منتجات"],
                ["عيادة", "عيادة أسنان", "صفحات للخدمات والأطباء والحجز"],
                ["شغل يدوي", "براند شموع وهدايا هاند ميد", "عرض المنتجات كقطع مميزة بأسلوب دافئ"],
              ],
            },
          },
          {
            title: "ما الذي تجهّزه قبل أن تبدأ؟",
            paragraphs: [
              "البناء نفسه يأخذ 30 ثانية، لكن الموقع يصبح جاهزاً للبيع عندما تضيف محتواك. جهّز هذه الأشياء مسبقاً لتكمل في نفس الجلسة:",
            ],
            bullets: [
              "قائمة بأهم منتجاتك أو خدماتك وأسعارها.",
              "صور حقيقية واضحة لكل منتج، مصورة في ضوء النهار.",
              "اللوجو إن وجد، ولا مشكلة إن لم يكن جاهزاً بعد.",
              "سياسة الشحن والاستبدال في سطرين أو ثلاثة.",
              "رقم واتساب وحسابات السوشيال ميديا ومواعيد العمل.",
            ],
          },
          {
            title: "خطوات من وصف النشاط إلى موقع جاهز",
            paragraphs: [
              "بعد تجهيز ما سبق، هذا هو الترتيب الذي يوفر عليك الرجوع والتعديل:",
            ],
            steps: [
              "اكتب اسم النشاط كما يعرفه العملاء.",
              "اكتب نوع النشاط بالفئة الأساسية وبكلمات عميلك.",
              "اترك الذكاء الاصطناعي يبني الموقع في 30 ثانية.",
              "افتح كل صفحة واستبدل الصور المبدئية بصورك الحقيقية.",
              "أعد كتابة العنوان الرئيسي وصفحة «من نحن» بنبرتك.",
              "أضف المنتجات والأسعار وطرق الدفع، ثم راجع الموقع من الموبايل.",
            ],
          },
          {
            title: "ما الذي تعدّله بعد أن يبني الذكاء الاصطناعي الموقع؟",
            paragraphs: [
              "راجع كل نص في الموقع كأنك العميل. النصوص المبدئية نقطة بداية، لكن قصة نشاطك وما يميزه لا يعرفها أحد غيرك. اكتب جملة واحدة واضحة في أعلى الصفحة تقول ماذا تبيع ولمن.",
              "اكتب أيضاً عنواناً ووصفاً لكل صفحة ولكل لغة، فهما ما يظهر في نتائج Google وفي إجابات الذكاء الاصطناعي. التفاصيل في دليل [سيو المتجر الإلكتروني](/blog/online-store-seo-egypt).",
            ],
          },
          {
            title: "ماذا تفعل إذا لم تعجبك النتيجة؟",
            paragraphs: [
              "لا تبدأ من الصفر. غيّر الألوان والأقسام بالسحب والإفلات، أو اختر بداية مختلفة من حوالي 45 [قالباً جاهزاً](/templates) لأنشطة مثل القهوة والملابس والعناية بالبشرة والعقارات. وإذا كنت محتاراً بين الأشكال، اقرأ [كيف تختار قالب الموقع المناسب](/blog/choose-website-theme).",
              "وللصورة الكاملة عن سرعة البناء وما يغطيه، راجع [عمل موقع بالذكاء الاصطناعي في 30 ثانية](/blog/ai-website-builder-in-30-seconds).",
            ],
          },
          {
            title: "هل تبدأ مجاناً؟",
            paragraphs: [
              "نعم. البناء بالذكاء الاصطناعي متاح في الخطة المجانية لموقع واحد حتى 10 منتجات، دون بطاقة ائتمان. ولدومين خاص وحتى 100 منتج، خطة Starter بـ 549 جنيهاً في الشهر وقت كتابة هذا المقال. التفاصيل في [صفحة الأسعار](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "أكتب إيه للذكاء الاصطناعي عشان يعمل الموقع؟",
            answer:
              "اسم النشاط كما يعرفه عملاؤك، ونوع النشاط بأدق وصف ممكن، مثل «متجر عبايات وطرح» أو «صالون تجميل بحجز مواعيد». من هاتين المعلومتين يبني QwickSite الصفحات والقائمة والألوان في 30 ثانية.",
          },
          {
            question: "أكتب اسم النشاط بالعربي ولا بالإنجليزي؟",
            answer:
              "اكتبه بالحروف التي يظهر بها البراند لعملائك. إذا كان عملاؤك يعرفونك باسم لاتيني فاكتبه كذلك. ويمكن أن يكون الموقع نفسه بالعربية والإنجليزية معاً بدءاً من خطة Starter.",
          },
          {
            question: "لو نشاطي فيه أكتر من حاجة أكتب إيه؟",
            answer:
              "اكتب الفئة التي تجلب أغلب مبيعاتك أو حجوزاتك. يبني الذكاء الاصطناعي الموقع حولها، ثم تضيف أقساماً وصفحات للأنشطة الأخرى بالسحب والإفلات.",
          },
          {
            question: "النتيجة ما عجبتنيش، أعمل إيه؟",
            answer:
              "عدّل الألوان والأقسام والصور بالسحب والإفلات، أو ابدأ من أحد القوالب الجاهزة في QwickSite. أغلب الفرق بين موقع عادي وموقع جيد يأتي من الصور الحقيقية والنصوص المكتوبة بنبرتك.",
          },
          {
            question: "محتاج لوجو قبل ما أبدأ؟",
            answer:
              "لا. تستطيع بناء الموقع ونشره باسم النشاط فقط، ثم إضافة اللوجو عندما يكون جاهزاً. المهم في البداية هو الصور الحقيقية للمنتجات والأسعار وطرق التواصل.",
          },
        ],
        keywords: [
          "وصف النشاط للذكاء الاصطناعي",
          "عمل موقع بالذكاء الاصطناعي",
          "اسم النشاط ونوعه",
          "منشئ مواقع بالذكاء الاصطناعي",
          "تجهيز محتوى الموقع",
        ],
      },
      en: {
        title: "How to describe your business to an AI website builder",
        seoTitle: "Describe your business to an AI site builder",
        description:
          "What you type into an AI website builder shapes your first site. How to set your business name and type precisely, what to prepare, and what to edit after.",
        introduction:
          "Type your business name the way customers know it and describe its type as precisely as you can, because those two inputs are what QwickSite's AI uses to build your site in 30 seconds. \"Abaya and hijab store\" gives you pages and colours closer to your business than \"clothing store\", and what the builder cannot know, such as prices and policies, you add after.",
        keyTakeaways: [
          "QwickSite's AI website builder works from two inputs: the business name and the business type.",
          "The more precise the business type, the closer the pages, colours and style are to what you want.",
          "Before you build, prepare your product list, real photos, shipping and exchange policy, and contact details.",
          "After the build, rewrite the text in your own voice and set a title and description for each page.",
        ],
        sections: [
          {
            title: "What does the AI need to build your site?",
            paragraphs: [
              "It needs two things: your business name and your business type. From those, the [AI website builder](/ai-website-builder-egypt) decides which pages you need, how the menu is ordered, the colours and the design style, and builds all of it in 30 seconds.",
              "Because there are so few inputs, every word counts. The name appears across the whole site, and the type decides whether you start with product pages, a booking page or a menu. A vague type gives you a generic site, and you spend longer reshaping it.",
            ],
          },
          {
            title: "How should you write the business name?",
            paragraphs: [
              "Write the name customers already know you by, exactly as it appears on Instagram or on your shop sign. A few simple rules help:",
            ],
            bullets: [
              "Use the brand name alone, without a slogan next to it.",
              "Write it in the script customers see, Arabic or Latin.",
              "Skip symbols and emoji, which do not display well everywhere.",
              "If the full name is long, use the short form people actually say.",
            ],
          },
          {
            title: "How do you describe the business type precisely?",
            paragraphs: [
              "Describe what you sell or offer in your customer's words, and name the main category rather than everything you do. The table shows illustrative examples of a vague description next to a precise one:",
            ],
            table: {
              caption: "Examples of business type descriptions",
              headers: ["Vague", "More precise", "What changes"],
              rows: [
                ["Store", "Abaya and hijab store", "Product pages with sizes and colours, and a fashion style"],
                ["Sweets", "Oriental pastry bakery", "Bakery imagery and colours, and a menu of items"],
                ["Services", "Women's beauty salon with appointments", "A services and booking page instead of products"],
                ["Clinic", "Dental clinic", "Pages for treatments, doctors and booking"],
                ["Handmade", "Handmade candles and gifts brand", "Products shown as special pieces in a warm style"],
              ],
            },
          },
          {
            title: "What should you prepare before you start?",
            paragraphs: [
              "The build itself takes 30 seconds, but the site is ready to sell only once your content is in. Prepare these so you can finish in the same sitting:",
            ],
            bullets: [
              "A list of your main products or services with prices.",
              "Clear, real photos of each product, taken in daylight.",
              "Your logo if you have one; it is fine if it is not ready yet.",
              "Your shipping and exchange policy in two or three lines.",
              "Your WhatsApp number, social accounts and opening hours.",
            ],
          },
          {
            title: "From business description to a ready site, step by step",
            paragraphs: [
              "With that ready, this order saves you going back and forth:",
            ],
            steps: [
              "Type the business name as customers know it.",
              "Type the business type as the main category, in your customer's words.",
              "Let the AI build the site in 30 seconds.",
              "Open each page and replace the starter images with your real photos.",
              "Rewrite the main headline and the About page in your own voice.",
              "Add products, prices and payment methods, then check the site on your phone.",
            ],
          },
          {
            title: "What should you edit after the AI builds the site?",
            paragraphs: [
              "Read every line on the site as if you were the customer. The starter text is a starting point, but your story and what makes you different are things only you know. Put one clear sentence at the top of the home page that says what you sell and to whom.",
              "Also set a title and description for each page and each language, because they are what shows in Google results and in AI answers. The details are in the guide to [SEO for an online store](/blog/online-store-seo-egypt).",
            ],
          },
          {
            title: "What if you don't like the result?",
            paragraphs: [
              "Don't start over. Change colours and sections with drag and drop, or pick a different starting point from about 45 [ready themes](/templates) for businesses such as coffee, clothing, skin care and real estate. If you are torn between looks, read [how to choose a website theme](/blog/choose-website-theme).",
              "For the full picture of how fast the build is and what it covers, see [an AI website builder that builds a site in 30 seconds](/blog/ai-website-builder-in-30-seconds).",
            ],
          },
          {
            title: "Can you start for free?",
            paragraphs: [
              "Yes. Building with AI is available on the free plan for one site with up to 10 products, with no credit card. For your own domain and up to 100 products, Starter costs EGP 549 (USD 25) a month at the time of writing. Details are on the [pricing page](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "What do I type into the AI website builder?",
            answer:
              "Your business name as customers know it, and the business type described as precisely as you can, such as \"abaya and hijab store\" or \"beauty salon with appointments\". From those two inputs QwickSite builds the pages, menu and colours in 30 seconds.",
          },
          {
            question: "Should the business name be in Arabic or English?",
            answer:
              "Write it in the script your customers see on your brand. If they know you by a Latin name, use that. The site itself can run in both Arabic and English from the Starter plan.",
          },
          {
            question: "What if my business does more than one thing?",
            answer:
              "Enter the category that brings most of your sales or bookings. The AI builds the site around it, and you add sections and pages for your other activities with drag and drop.",
          },
          {
            question: "What if I don't like what the AI built?",
            answer:
              "Change colours, sections and images with drag and drop, or start from one of QwickSite's ready themes. Most of the difference between an average site and a good one comes from real photos and text written in your own voice.",
          },
          {
            question: "Do I need a logo before I start?",
            answer:
              "No. You can build and publish the site with just the business name and add the logo when it is ready. What matters most at the start is real product photos, prices and a way to contact you.",
          },
        ],
        keywords: [
          "describe business to ai website builder",
          "ai website builder tips",
          "ai website builder prompt",
          "business name and type website",
          "prepare website content",
        ],
      },
    },
  },
  {
    slug: "choose-website-theme",
    image: "/images/qwicksite-portfolio-website-builder-example.webp",
    datePublished: "2027-02-08",
    dateModified: "2027-02-08",
    authorName: "QwickSite Team",
    category: "build-design",
    relatedSlugs: [
      "edit-website-without-code",
      "mobile-friendly-online-store",
      "describe-your-business-for-ai-website-builder",
    ],
    content: {
      ar: {
        title: "ازاي أختار قالب الموقع المناسب لنشاطي؟",
        seoTitle: "اختيار قالب الموقع المناسب لنشاطك",
        description:
          "اختر قالب موقعك حسب طريقة البيع لا حسب الألوان فقط: ما الذي تقارنه بين القوالب، وكيف تجربه على الموبايل، ومتى تحفظ تصميمك كقالب خاص على QwickSite.",
        introduction:
          "اختر القالب الذي يناسب طريقة عملك قبل شكله: متجر بمنتجات كثيرة يحتاج شبكة منتجات واضحة، وصالون يحتاج صفحة حجز، وكافيه يحتاج منيو. في QwickSite حوالي 45 قالباً جاهزاً لأنشطة مثل القهوة والملابس والعناية بالبشرة والعقارات، وكل قالب يتعدّل بالسحب والإفلات دون كود.",
        keyTakeaways: [
          "القالب الجيد يبرز طريقة الشراء أو الحجز في نشاطك، والألوان تأتي بعد ذلك.",
          "في QwickSite حوالي 45 قالباً جاهزاً، وكلها قابلة للتعديل بالسحب والإفلات.",
          "جرّب القالب بصورك الحقيقية وعلى معاينة الموبايل قبل أن تقرر.",
          "تستطيع حفظ تصميم موقعك كقالب خاص دون محتواه: قالب واحد في Starter، واثنان في Growth، و10 في Business.",
        ],
        sections: [
          {
            title: "ما أهم شيء في اختيار قالب الموقع؟",
            paragraphs: [
              "أهم شيء أن يخدم القالب الخطوة التي تريد أن يقوم بها العميل: يشتري، أو يحجز، أو يتواصل معك. القالب الجميل الذي يخفي زر الطلب أو يعرض المنتجات بشكل مزدحم سيخسرك أكثر مما يكسبك.",
              "لذلك ابدأ بسؤال واحد: ما الصفحة التي يجب أن يصل إليها العميل بأسرع طريقة؟ في المتجر هي صفحة المنتج، وفي الصالون صفحة الحجز، وفي الكافيه المنيو. ثم اختر القالب الذي يجعل هذه الصفحة واضحة وقريبة.",
            ],
          },
          {
            title: "ما القالب المناسب لكل نوع نشاط؟",
            paragraphs: [
              "تصفّح [قوالب QwickSite](/templates) حسب نوع نشاطك، وانظر إلى ما يبرزه كل قالب. هذا الجدول يربط بين أنواع شائعة وما يجب أن يركز عليه القالب:",
            ],
            table: {
              caption: "أنواع الأنشطة وما يجب أن يبرزه القالب",
              headers: ["نوع النشاط", "ما يجب أن يبرزه القالب", "قالب للبدء"],
              rows: [
                ["متجر ملابس", "صور كبيرة واختيار المقاس واللون", "قالب الملابس"],
                ["منتجات عناية بالبشرة", "صور قريبة وتفاصيل المكونات", "قالب العناية بالبشرة"],
                ["كافيه أو محمصة", "المنيو وأجواء المكان", "قالب القهوة"],
                ["عقارات", "صور الوحدات وطريقة التواصل", "قالب العقارات"],
                ["صالون أو عيادة", "الخدمات وحجز المواعيد", "قالب الحجز"],
                ["مستلزمات الحيوانات الأليفة", "أقسام واضحة لكل نوع منتج", "قالب الحيوانات الأليفة"],
              ],
            },
          },
          {
            title: "ما الذي تقارنه بين قالبين؟",
            paragraphs: [
              "إذا وقعت في حيرة بين قالبين، قارن بينهما في هذه النقاط بدل الانطباع العام:",
            ],
            bullets: [
              "شكل شبكة المنتجات: هل تعرض عدداً مناسباً من المنتجات دون زحام؟",
              "صفحة المنتج: هل السعر وزر الطلب واضحان دون نزول طويل؟",
              "القائمة في أعلى الصفحة: هل تتسع لأقسامك بالعربية والإنجليزية؟",
              "وضوح الخط العربي من اليمين إلى اليسار في العناوين والنصوص.",
              "شكل القالب على شاشة الموبايل، لا على الكمبيوتر فقط.",
              "الأقسام الجاهزة التي تحتاجها، مثل الأسئلة الشائعة أو البانر المتحرك.",
            ],
          },
          {
            title: "خطوات اختيار القالب وتجربته",
            paragraphs: [
              "لا تحكم على قالب من صوره التجريبية. جرّبه بمحتواك أنت بهذا الترتيب:",
            ],
            steps: [
              "اختر 3 قوالب تناسب نوع نشاطك من صفحة القوالب.",
              "شاهد [أمثلة مواقع مبنية على QwickSite](/examples) لترى القوالب بمحتوى حقيقي.",
              "طبّق القالب الأقرب وضع فيه صور منتجين أو ثلاثة من منتجاتك الحقيقية.",
              "افتح معاينة الموبايل وجرّب الوصول من الصفحة الرئيسية إلى الطلب.",
              "عدّل الألوان لتناسب البراند، ثم قرر.",
            ],
          },
          {
            title: "هل تغيّر القالب أم تعدّل الحالي؟",
            paragraphs: [
              "في أغلب الحالات يكفي التعديل. الألوان والأقسام والصور كلها تتغير بالسحب والإفلات، وتستطيع إضافة أقسام متحركة وبانرات وأسئلة شائعة دون كود. التفاصيل في دليل [تعديل الموقع من غير برمجة](/blog/edit-website-without-code).",
              "فكّر في قالب مختلف فقط عندما يكون الهيكل نفسه لا يناسبك، مثلاً قالب مصمم لعرض منتجات قليلة بينما عندك مئات المنتجات.",
            ],
          },
          {
            title: "ما هو القالب الخاص ومتى تحفظه؟",
            paragraphs: [
              "القالب الخاص هو تصميم موقعك محفوظاً دون محتواه: الألوان والأقسام والترتيب، بلا منتجات أو نصوص. يظهر لك وحدك، وتستخدمه نقطة بداية لموقع جديد.",
              "يفيدك عندما تطلق براندا ثانياً بنفس الهوية، أو عندما تبني مواقع لعملائك وتريد بداية ثابتة لكل موقع. عدد القوالب الخاصة: واحد في Starter، واثنان في Growth، و10 في Business. وللمستقلين، اقرأ [إدارة مواقع العملاء](/blog/manage-multiple-client-websites).",
            ],
          },
          {
            title: "ما الأخطاء الشائعة عند اختيار القالب؟",
            paragraphs: [
              "هذه الأخطاء تتكرر كثيراً، وكلها سهلة التجنب:",
            ],
            bullets: [
              "اختيار القالب بسبب صوره التجريبية الجميلة لا بسبب هيكله.",
              "إضافة أقسام متحركة كثيرة تشتت العميل عن المنتج.",
              "الحكم على القالب من الكمبيوتر، بينما زوار انستجرام يفتحون الموقع من الموبايل. راجع [متجر مناسب للموبايل](/blog/mobile-friendly-online-store).",
              "استخدام ألوان كثيرة لا علاقة لها بالبراند.",
            ],
          },
          {
            title: "كم تكلف القوالب والقوالب الخاصة؟",
            paragraphs: [
              "تبدأ بالخطة المجانية لتجربة البناء والتعديل. حفظ قالب خاص يبدأ من خطة Starter بـ 549 جنيهاً في الشهر وقت كتابة هذا المقال، وGrowth بـ 1,399 جنيهاً تتيح قالبين خاصين. تفاصيل كل خطة في [صفحة الأسعار](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "أختار قالب إزاي لمتجر ملابس؟",
            answer:
              "اختر قالباً يعرض صوراً كبيرة للمنتجات ويجعل اختيار المقاس واللون وزر الطلب واضحاً في صفحة المنتج. في QwickSite قالب مخصص للملابس، وتجرّبه بصور منتجاتك الحقيقية على معاينة الموبايل قبل النشر.",
          },
          {
            question: "أقدر أعدّل ألوان القالب وأقسامه؟",
            answer:
              "نعم. كل قالب في QwickSite يتعدّل بالسحب والإفلات: الألوان والصور والأقسام وترتيبها، دون كتابة كود. القالب نقطة بداية، وليس شكلاً نهائياً تلتزم به.",
          },
          {
            question: "يعني إيه قالب خاص؟",
            answer:
              "هو تصميم موقعك محفوظاً دون محتواه، يظهر لك وحدك وتبدأ منه مواقع جديدة. متاح بعدد 1 في Starter و2 في Growth و10 في Business وفق الخطط في ديسمبر 2026.",
          },
          {
            question: "القالب هيبان كويس على الموبايل؟",
            answer:
              "منشئ QwickSite متجاوب ويعرض معاينة للموبايل، فترى شكل كل صفحة على الشاشة الصغيرة قبل النشر. جرّب دائماً الوصول من الصفحة الرئيسية إلى الطلب على المعاينة.",
          },
          {
            question: "القوالب بتدعم العربي؟",
            answer:
              "نعم. QwickSite يدعم العربية كاملة من اليمين إلى اليسار، ويمكن أن يكون الموقع بأكثر من لغة حسب الخطة. راجع شكل العناوين العربية في القالب قبل أن تختاره.",
          },
        ],
        keywords: [
          "اختيار قالب الموقع",
          "قوالب مواقع جاهزة",
          "قالب متجر إلكتروني",
          "قالب موقع عربي",
          "تصميم موقع لنشاطي",
        ],
      },
      en: {
        title: "How to choose a website theme for your business",
        seoTitle: "How to choose a website theme",
        description:
          "Choose your theme by how customers buy, not only by colour: what to compare between themes, how to test one on mobile, and when to save a private theme.",
        introduction:
          "Pick the theme that fits how your business works before you judge how it looks: a store with many products needs a clear product grid, a salon needs a booking page and a café needs a menu. QwickSite has about 45 ready themes for businesses such as coffee, clothing, skin care and real estate, and each one can be edited with drag and drop.",
        keyTakeaways: [
          "A good theme puts the buying or booking step of your business first; colours come second.",
          "QwickSite offers about 45 ready themes, and every one can be edited with drag and drop.",
          "Test a theme with your real photos and in mobile preview before you decide.",
          "You can save your site's design as a private theme without its content: 1 on Starter, 2 on Growth and 10 on Business.",
        ],
        sections: [
          {
            title: "What matters most when choosing a theme?",
            paragraphs: [
              "What matters most is that the theme serves the step you want the customer to take: buy, book or get in touch. A beautiful theme that hides the order button or crowds the products costs you more than it earns.",
              "So start with one question: which page should a customer reach fastest? For a store it is the product page, for a salon the booking page, for a café the menu. Then pick the theme that makes that page clear and close.",
            ],
          },
          {
            title: "Which theme fits which kind of business?",
            paragraphs: [
              "Browse the [QwickSite themes](/templates) by business type and look at what each one puts forward. This table links common business types to what the theme should focus on:",
            ],
            table: {
              caption: "Business types and what the theme should highlight",
              headers: ["Business", "What the theme should highlight", "Theme to start from"],
              rows: [
                ["Clothing store", "Large photos and size and colour choice", "Clothing theme"],
                ["Skin care products", "Close-up photos and ingredient details", "Skin care theme"],
                ["Café or roastery", "The menu and the feel of the place", "Coffee theme"],
                ["Real estate", "Property photos and how to get in touch", "Real estate theme"],
                ["Salon or clinic", "Services and appointment booking", "Booking theme"],
                ["Pet supplies", "Clear sections for each product type", "Pets theme"],
              ],
            },
          },
          {
            title: "What should you compare between two themes?",
            paragraphs: [
              "If you are stuck between two themes, compare them on these points rather than on a general impression:",
            ],
            bullets: [
              "The product grid: does it show a sensible number of products without crowding?",
              "The product page: are the price and order button visible without long scrolling?",
              "The top menu: does it fit your categories in both Arabic and English?",
              "How readable right-to-left Arabic is in headings and body text.",
              "How the theme looks on a phone screen, not only on a laptop.",
              "The ready sections you need, such as an FAQ or a moving banner.",
            ],
          },
          {
            title: "How do you test a theme before committing?",
            paragraphs: [
              "Never judge a theme by its demo photos. Try it with your own content in this order:",
            ],
            steps: [
              "Shortlist 3 themes that fit your business type.",
              "Look at [example sites built on QwickSite](/examples) to see themes with real content.",
              "Apply the closest theme and add photos of two or three of your real products.",
              "Open mobile preview and go from the home page to an order.",
              "Adjust the colours to your brand, then decide.",
            ],
          },
          {
            title: "Should you switch themes or edit the one you have?",
            paragraphs: [
              "In most cases editing is enough. Colours, sections and images all change with drag and drop, and you can add motion sections, banners and FAQs without code. The details are in the guide to [editing your website without code](/blog/edit-website-without-code).",
              "Consider a different theme only when the structure itself does not suit you, for example a theme designed for a few products when you have hundreds.",
            ],
          },
          {
            title: "What is a private theme, and when should you save one?",
            paragraphs: [
              "A private theme is your site's design saved without its content: colours, sections and layout, with no products or text. Only you see it, and you use it as the starting point for a new site.",
              "It helps when you launch a second brand with the same identity, or when you build sites for clients and want a consistent starting point. Private theme limits are 1 on Starter, 2 on Growth and 10 on Business. Freelancers should also read [managing multiple client websites](/blog/manage-multiple-client-websites).",
            ],
          },
          {
            title: "What are the common theme mistakes?",
            paragraphs: [
              "These mistakes come up again and again, and all of them are easy to avoid:",
            ],
            bullets: [
              "Choosing a theme for its demo photos rather than its structure.",
              "Adding so many motion sections that customers lose sight of the product.",
              "Judging the theme on a laptop, when Instagram visitors open your site on a phone. See [making your store mobile friendly](/blog/mobile-friendly-online-store).",
              "Using many colours that have nothing to do with your brand.",
            ],
          },
          {
            title: "What do themes and private themes cost?",
            paragraphs: [
              "You can start on the free plan to try building and editing. Saving a private theme starts with Starter, EGP 549 (USD 25) a month at the time of writing, and Growth, EGP 1,399 (USD 69), allows two private themes. What each plan includes is on the [pricing page](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "Which theme should I pick for a clothing store?",
            answer:
              "Pick a theme with large product photos and a product page where size, colour and the order button are easy to see. QwickSite has a clothing theme; test it with your real product photos in mobile preview before publishing.",
          },
          {
            question: "Can I change a theme's colours and sections?",
            answer:
              "Yes. Every QwickSite theme can be edited with drag and drop: colours, images, sections and their order, without code. A theme is a starting point, not a final look you are locked into.",
          },
          {
            question: "What is a private theme?",
            answer:
              "It is your site's design saved without its content. Only you can see it, and you start new sites from it. You get 1 on Starter, 2 on Growth and 10 on Business, per the plans in December 2026.",
          },
          {
            question: "Will the theme look good on mobile?",
            answer:
              "QwickSite's builder is responsive and has a mobile preview, so you see every page on a small screen before publishing. Always test the path from the home page to an order in the preview.",
          },
          {
            question: "Do the themes support Arabic?",
            answer:
              "Yes. QwickSite supports full right-to-left Arabic, and a site can run in more than one language depending on the plan. Check how Arabic headings look in a theme before you choose it.",
          },
        ],
        keywords: [
          "choose website theme",
          "website theme for small business",
          "online store theme",
          "arabic website theme",
          "website templates egypt",
        ],
      },
    },
  },
  {
    slug: "edit-website-without-code",
    image: "/images/qwicksite-business-website-dashboard.webp",
    datePublished: "2027-02-08",
    dateModified: "2027-02-08",
    authorName: "QwickSite Team",
    category: "build-design",
    relatedSlugs: [
      "restore-previous-website-version",
      "mobile-friendly-online-store",
      "choose-website-theme",
    ],
    content: {
      ar: {
        title: "ازاي أعدّل موقعي بنفسي من غير برمجة؟",
        seoTitle: "تعديل الموقع من غير برمجة بالسحب والإفلات",
        description:
          "عدّل نصوص موقعك وصوره وأقسامه بالسحب والإفلات دون كود: ما الذي تغيّره بنفسك على QwickSite، وحدود الأقسام المتحركة، ومتى تحتاج Code Studio.",
        introduction:
          "تعدّل موقعك على QwickSite بالسحب والإفلات: تضغط على النص أو الصورة لتغيّرها، وتسحب أقساماً جاهزة مثل البانر والشريط المتحرك والأسئلة الشائعة والمنتجات إلى الصفحة. لا تحتاج كوداً لأي من ذلك، وتعاين الصفحة على الموبايل قبل النشر، وفي الخطط المدفوعة تسترجع نسخة سابقة إذا لم يعجبك التغيير.",
        keyTakeaways: [
          "النصوص والصور والألوان والأقسام في QwickSite كلها تتعدّل بالسحب والإفلات دون كود.",
          "الأقسام الجاهزة تشمل البانر والشريط المتحرك والأسئلة الشائعة وأقسام المنتجات.",
          "عدد الأقسام المتحركة في الصفحة الواحدة: 1 في المجانية، و3 في Starter، و8 في Growth، وبلا حد في Business.",
          "Code Studio والمكونات المخصصة لمن يريد الكود: 3 في Starter، و15 في Growth، وبلا حد في Business.",
          "استرجاع نسخة منشورة سابقة متاح بدءاً من خطة Starter.",
        ],
        sections: [
          {
            title: "ما الذي تستطيع تعديله بنفسك دون كود؟",
            paragraphs: [
              "تستطيع تعديل كل ما يراه العميل تقريباً. [منشئ QwickSite](/features) مصمم ليعدّل صاحب النشاط موقعه بنفسه، لا لينتظر مبرمجاً في كل تغيير صغير. هذه أمثلة على ما تغيّره في دقائق:",
            ],
            bullets: [
              "النصوص: العناوين، ووصف المنتجات، وصفحة «من نحن»، وسياسة الشحن.",
              "الصور: استبدالها بصورك، أو اختيار صور من مكتبة صور جاهزة، أو توليدها بالذكاء الاصطناعي.",
              "الألوان وأسلوب التصميم بما يناسب البراند.",
              "الأقسام: إضافتها وحذفها وتغيير ترتيبها في الصفحة.",
              "القائمة والفوتر وروابط التواصل وزر واتساب.",
              "عنوان كل صفحة ووصفها لمحركات البحث، لكل لغة على حدة.",
            ],
          },
          {
            title: "كيف تعدّل صفحة خطوة بخطوة؟",
            paragraphs: [
              "التعديل يتم على الصفحة نفسها كما ستظهر للعميل، فترى النتيجة مباشرة. مثال على تعديل الصفحة الرئيسية لمتجر:",
            ],
            steps: [
              "افتح الصفحة التي تريد تعديلها من لوحة التحكم.",
              "اضغط على أي نص أو صورة لتغييره مباشرة.",
              "اسحب قسماً جاهزاً، مثل بانر عرض أو أسئلة شائعة، وضعه في المكان المناسب.",
              "رتّب الأقسام بالسحب لأعلى أو لأسفل حتى يأتي الأهم أولاً.",
              "افتح معاينة الموبايل وتأكد أن كل شيء واضح.",
              "انشر التعديل.",
            ],
          },
          {
            title: "ما الأقسام الجاهزة التي تضيفها بالسحب والإفلات؟",
            paragraphs: [
              "الأقسام الجاهزة تغطي أغلب ما يحتاجه متجر أو موقع نشاط. البانر لعرض أو منتج جديد، والشريط المتحرك لجملة قصيرة مثل «شحن مجاني فوق مبلغ معين»، والأسئلة الشائعة لتقليل الرسائل المتكررة، وأقسام المنتجات لعرض الأقسام أو الأكثر طلباً.",
              "وهناك أيضاً الأقسام المتحركة التي تضيف حركة للصفحة، والنماذج داخل الموقع لجمع بيانات أو استفسارات مع إمكانية تصديرها. استخدم الحركة باعتدال: قسم متحرك واحد في المكان الصحيح أوضح من صفحة كلها تتحرك.",
            ],
          },
          {
            title: "كم قسماً متحركاً ومكوّناً مخصصاً في كل خطة؟",
            paragraphs: [
              "التعديل بالسحب والإفلات متاح في كل الخطط، والفرق في عدد الأقسام المتحركة والمكونات المخصصة والنسخ التي تسترجعها:",
            ],
            table: {
              caption: "حدود التعديل حسب الخطة في ديسمبر 2026",
              headers: ["الخطة", "أقسام متحركة في الصفحة", "مكونات مخصصة وCode Studio", "نسخ قابلة للاسترجاع"],
              rows: [
                ["المجانية", "1", "غير متاحة", "غير متاحة"],
                ["Starter", "3", "3", "2"],
                ["Growth", "8", "15", "3"],
                ["Business", "بلا حد", "بلا حد", "بلا حد"],
              ],
            },
          },
          {
            title: "كيف تتأكد أن التعديل يظهر جيداً على الموبايل؟",
            paragraphs: [
              "افتح معاينة الموبايل بعد كل تعديل مهم. المنشئ متجاوب، لكن نصاً طويلاً أو صورة عريضة قد يبدو مختلفاً على شاشة صغيرة، وعملاء انستجرام وتيك توك يفتحون موقعك من الموبايل. التفاصيل في دليل [متجر مناسب للموبايل](/blog/mobile-friendly-online-store).",
            ],
          },
          {
            title: "ماذا لو أخطأت في تعديل؟",
            paragraphs: [
              "في الخطط المدفوعة تستطيع استرجاع نسخة منشورة سابقة من الموقع: نسختان في Starter، وثلاث في Growth، وبلا حد في Business. هذا يجعلك تجرّب بثقة، لأن أي تغيير لم ينجح يمكن التراجع عنه. الخطوات في دليل [استرجاع نسخة قديمة من الموقع](/blog/restore-previous-website-version).",
            ],
          },
          {
            title: "متى تحتاج Code Studio أو مبرمجاً؟",
            paragraphs: [
              "Code Studio والمكونات المخصصة لمن يريد إضافة مقطع كود صغير أو قسم غير موجود في الأقسام الجاهزة، وهي متاحة من خطة Starter. أغلب المتاجر لا تحتاجها: حتى ربط Google Analytics وبيكسل Meta يتم من الإعدادات دون كود، كما في دليل [ربط بيكسل ميتا وجوجل أناليتكس](/blog/meta-pixel-google-analytics-store).",
              "أما إذا كنت تحتاج نظاماً بمنطق خاص لا تغطيه الأقسام ولا المقاطع الصغيرة، فهذا عمل مبرمج، ومنشئ المواقع ليس الأداة المناسبة له.",
            ],
          },
          {
            title: "بكم تعديل الموقع بدون كود على QwickSite؟",
            paragraphs: [
              "التعديل بالسحب والإفلات متاح في الخطة المجانية مع قسم متحرك واحد في الصفحة. خطة Starter بـ 549 جنيهاً في الشهر وقت كتابة هذا المقال تضيف 3 أقسام متحركة و3 مكونات مخصصة ونسختين للاسترجاع، وGrowth بـ 1,399 جنيهاً ترفعها إلى 8 و15 و3. التفاصيل في [صفحة الأسعار](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "محتاج مبرمج عشان أعدّل الموقع؟",
            answer:
              "لا. في QwickSite تعدّل النصوص والصور والألوان والأقسام بالسحب والإفلات دون كود. المبرمج يلزم فقط إذا كنت تحتاج نظاماً بمنطق خاص لا تغطيه الأقسام الجاهزة.",
          },
          {
            question: "أقدر أضيف شريط عروض متحرك في أول الموقع؟",
            answer:
              "نعم. الشريط المتحرك من الأقسام الجاهزة، وتكتب فيه جملة قصيرة مثل عرض الشحن أو كود خصم الموسم، ثم تسحبه إلى أعلى الصفحة. اجعل الجملة قصيرة لتُقرأ بسهولة على الموبايل.",
          },
          {
            question: "كام قسم متحرك أقدر أحط في الصفحة؟",
            answer:
              "حسب الخطة: قسم واحد في الصفحة في المجانية، و3 في Starter، و8 في Growth، وبلا حد في Business، وفق الخطط في ديسمبر 2026. استخدمها حيث تريد لفت النظر، مثل عرض الموسم أو منتج جديد.",
          },
          {
            question: "لو بوّظت الموقع أرجّعه إزاي؟",
            answer:
              "في الخطط المدفوعة تسترجع نسخة منشورة سابقة: نسختان في Starter، وثلاث في Growth، وبلا حد في Business. في الخطة المجانية لا يتوفر الاسترجاع، فاحتفظ بملاحظات عما تغيّره.",
          },
          {
            question: "أضيف بيكسل ميتا محتاج كود؟",
            answer:
              "لا. ربط بيكسل Meta وGoogle Analytics وGoogle Tag Manager وبيكسلات Snapchat وX يتم من إعدادات المتجر في كل الخطط، دون لصق كود في الصفحات.",
          },
        ],
        keywords: [
          "تعديل الموقع بدون برمجة",
          "منشئ مواقع بالسحب والإفلات",
          "تعديل تصميم المتجر",
          "إضافة أقسام للموقع",
          "تعديل الموقع بنفسي",
        ],
      },
      en: {
        title: "How to edit your website yourself, without code",
        seoTitle: "Edit your website without code",
        description:
          "Change your site's text, images and sections with drag and drop and no code: what you can edit on QwickSite, motion section limits, and when Code Studio fits.",
        introduction:
          "You edit a QwickSite website with drag and drop: click text or an image to change it, and drag ready sections such as banners, marquees, FAQs and product sections onto the page. None of it needs code, you preview the page on mobile before publishing, and on paid plans you can restore an earlier version if a change does not work out.",
        keyTakeaways: [
          "Text, images, colours and sections on QwickSite can all be edited with drag and drop and no code.",
          "Ready sections include banners, marquees, FAQs and product sections.",
          "Motion sections per page: 1 on Free, 3 on Starter, 8 on Growth and unlimited on Business.",
          "Code Studio and custom components, for people who want code: 3 on Starter, 15 on Growth and unlimited on Business.",
          "Restoring an earlier published version is available from the Starter plan.",
        ],
        sections: [
          {
            title: "What can you edit yourself without code?",
            paragraphs: [
              "Almost everything a customer sees. The [QwickSite builder](/features) is made so business owners can change their own site instead of waiting for a developer for every small change. For example, in a few minutes you can change:",
            ],
            bullets: [
              "Text: headlines, product descriptions, the About page and your shipping policy.",
              "Images: replace them with your own, pick from a stock photo library, or generate them with AI.",
              "Colours and design style to match your brand.",
              "Sections: add, remove and reorder them on the page.",
              "The menu, footer, contact links and WhatsApp button.",
              "Each page's search title and description, separately for each language.",
            ],
          },
          {
            title: "How do you edit a page step by step?",
            paragraphs: [
              "You edit on the page itself, as customers will see it, so the result shows immediately. For example, editing a store's home page:",
            ],
            steps: [
              "Open the page you want to edit from your dashboard.",
              "Click any text or image to change it in place.",
              "Drag in a ready section, such as an offer banner or an FAQ, and drop it where it belongs.",
              "Reorder sections by dragging them up or down so the most important comes first.",
              "Open mobile preview and check that everything reads clearly.",
              "Publish the change.",
            ],
          },
          {
            title: "Which ready sections can you drag in?",
            paragraphs: [
              "The ready sections cover most of what a store or business site needs. A banner for an offer or a new product, a marquee for a short line such as \"free shipping over a set amount\", an FAQ to cut repeated questions, and product sections to show categories or best sellers.",
              "There are also motion sections that add movement to a page, and on-site forms for enquiries or details, which you can export. Use motion sparingly: one moving section in the right spot is clearer than a page where everything moves.",
            ],
          },
          {
            title: "How many motion sections and custom components does each plan get?",
            paragraphs: [
              "Drag-and-drop editing is on every plan. The difference is in motion sections, custom components and how many versions you can restore:",
            ],
            table: {
              caption: "Editing limits by plan, December 2026",
              headers: ["Plan", "Motion sections per page", "Custom components and Code Studio", "Restorable versions"],
              rows: [
                ["Free", "1", "Not included", "Not included"],
                ["Starter", "3", "3", "2"],
                ["Growth", "8", "15", "3"],
                ["Business", "Unlimited", "Unlimited", "Unlimited"],
              ],
            },
          },
          {
            title: "How do you make sure an edit looks right on mobile?",
            paragraphs: [
              "Open mobile preview after every important change. The builder is responsive, but long text or a wide image can look different on a small screen, and customers from Instagram and TikTok open your site on their phones. More in the guide to [making your online store mobile friendly](/blog/mobile-friendly-online-store).",
            ],
          },
          {
            title: "What if you make a mistake?",
            paragraphs: [
              "On paid plans you can restore an earlier published version of your site: 2 on Starter, 3 on Growth and unlimited on Business. That lets you experiment with confidence, because a change that does not work can be undone. The steps are in the guide to [restoring a previous version of your website](/blog/restore-previous-website-version).",
            ],
          },
          {
            title: "When do you need Code Studio or a developer?",
            paragraphs: [
              "Code Studio and custom components are for adding a small code snippet or a section the ready library does not have, and they start on the Starter plan. Most stores never need them: even Google Analytics and the Meta pixel are connected from settings without code, as the guide to [adding the Meta pixel and Google Analytics](/blog/meta-pixel-google-analytics-store) shows.",
              "If you need a system with its own logic that neither sections nor snippets cover, that is a developer's job, and a website builder is not the right tool for it.",
            ],
          },
          {
            title: "What does no-code editing cost on QwickSite?",
            paragraphs: [
              "Drag-and-drop editing is included in the free plan, with one motion section per page. Starter, EGP 549 (USD 25) a month at the time of writing, adds 3 motion sections, 3 custom components and 2 restorable versions; Growth, EGP 1,399 (USD 69), raises those to 8, 15 and 3. Details are on the [pricing page](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "Do I need a developer to edit my site?",
            answer:
              "No. On QwickSite you edit text, images, colours and sections with drag and drop and no code. You only need a developer if you want a system with its own logic that the ready sections do not cover.",
          },
          {
            question: "Can I add a moving offer bar at the top of the site?",
            answer:
              "Yes. The marquee is a ready section: type a short line, such as a shipping offer or a seasonal discount code, and drag it to the top of the page. Keep the line short so it is easy to read on a phone.",
          },
          {
            question: "How many motion sections can a page have?",
            answer:
              "It depends on the plan: 1 per page on Free, 3 on Starter, 8 on Growth and unlimited on Business, per the plans in December 2026. Use them where you want to draw the eye, such as a seasonal offer or a new product.",
          },
          {
            question: "How do I undo a change that broke my site?",
            answer:
              "On paid plans you restore an earlier published version: 2 on Starter, 3 on Growth and unlimited on Business. Restoring is not available on the free plan, so keep notes of what you change there.",
          },
          {
            question: "Do I need code to add the Meta pixel?",
            answer:
              "No. The Meta pixel, Google Analytics, Google Tag Manager and the Snapchat and X pixels are connected from store settings on every plan, without pasting code into pages.",
          },
        ],
        keywords: [
          "edit website without code",
          "drag and drop website builder",
          "no code website editor",
          "edit online store design",
          "add sections to website",
        ],
      },
    },
  },
  {
    slug: "mobile-friendly-online-store",
    image: "/images/qwicksite-emerald-lens-product-preview.webp",
    datePublished: "2027-02-08",
    dateModified: "2027-02-08",
    authorName: "QwickSite Team",
    category: "build-design",
    relatedSlugs: [
      "product-photos-for-online-store",
      "link-in-bio-online-store",
      "arabic-online-store-rtl",
    ],
    content: {
      ar: {
        title: "ازاي أخلي متجري الإلكتروني مناسب للموبايل؟",
        seoTitle: "متجر إلكتروني مناسب للموبايل: خطوات عملية",
        description:
          "عملاء انستجرام وتيك توك يفتحون متجرك من الموبايل. خطوات عملية لصور أخف وأزرار أوضح وطلب أسرع، وكيف تراجع متجرك على معاينة الموبايل في QwickSite.",
        introduction:
          "المتجر المناسب للموبايل يعرض السعر وزر الطلب بوضوح على الشاشة الصغيرة، ويفتح بسرعة، ويسمح بإتمام الطلب في خطوات قليلة بإصبع واحد. منشئ QwickSite متجاوب ويعرض معاينة للموبايل، لكن الصور الثقيلة والنصوص الطويلة والأقسام الزائدة تبقى مسؤوليتك، وهذا الدليل يرتبها لك خطوة بخطوة.",
        keyTakeaways: [
          "انستجرام وتيك توك تطبيقات موبايل، فكل من يضغط لينك متجرك منهما يفتحه من الموبايل.",
          "منشئ QwickSite متجاوب ويعرض معاينة موبايل لكل صفحة قبل النشر.",
          "السعر والمقاسات وزر الطلب يجب أن تظهر دون نزول طويل في صفحة المنتج.",
          "اطلب طلباً تجريبياً من موبايلك قبل أن تشارك لينك المتجر مع عملائك.",
        ],
        sections: [
          {
            title: "لماذا تصمم متجرك للموبايل أولاً؟",
            paragraphs: [
              "لأن عميلك يصل إليك من الموبايل. من يرى منتجك على انستجرام أو تيك توك ثم يضغط اللينك في البايو، يفتح المتجر داخل التطبيق على شاشة هاتفه، لا على كمبيوتر. إذا كان الزر صغيراً أو الصورة بطيئة، يغلق الصفحة ويعود للتصفح.",
              "لذلك راجع كل صفحة في متجرك من الموبايل أولاً، ثم من الكمبيوتر. [متجرك على QwickSite](/online-store-builder-egypt) يُبنى متجاوباً من البداية، فيتكيف مع حجم الشاشة، ودورك أن تتأكد أن المحتوى نفسه مناسب للشاشة الصغيرة.",
            ],
          },
          {
            title: "ما الذي يجعل المتجر مريحاً على الموبايل؟",
            paragraphs: [
              "استخدم هذه القائمة لمراجعة متجرك. كل نقطة فيها تقلل خطوة أو تردداً عند العميل:",
            ],
            bullets: [
              "صور منتجات خفيفة وواضحة، بنفس الشكل والمقاس في كل المتجر.",
              "سعر ظاهر بجانب الصورة، دون أن يضطر العميل للبحث عنه.",
              "أزرار كبيرة بما يكفي للضغط بالإبهام، وبينها مسافة كافية.",
              "عناوين قصيرة ووصف مقسّم لنقاط بدل فقرات طويلة.",
              "قائمة أقسام بسيطة لا تزيد عن عدد قليل من العناصر الرئيسية.",
              "زر واتساب ظاهر لمن يريد السؤال قبل الطلب.",
              "خطوات طلب قصيرة بطرق دفع مألوفة مثل الدفع عند الاستلام.",
            ],
          },
          {
            title: "كيف تراجع متجرك على معاينة الموبايل في QwickSite؟",
            paragraphs: [
              "المعاينة تريك الصفحة كما ستظهر على الهاتف قبل أن تنشرها. راجع بها مسار العميل كاملاً بهذا الترتيب:",
            ],
            steps: [
              "افتح الصفحة الرئيسية في معاينة الموبايل وتأكد أن أول شاشة تقول ماذا تبيع.",
              "انتقل إلى قسم منتجات وتأكد أن الصور والأسعار مقروءة.",
              "افتح صفحة منتج واختر مقاساً ولوناً بإصبع واحد.",
              "أضف المنتج للسلة وتابع خطوات الطلب حتى صفحة التأكيد.",
              "عدّل أي قسم طويل أو صورة عريضة، ثم كرر المراجعة.",
              "بعد النشر، افتح اللينك من داخل انستجرام على هاتفك واطلب طلباً تجريبياً.",
            ],
          },
          {
            title: "ما شكل صور المنتجات المناسب للموبايل؟",
            paragraphs: [
              "الصورة المربعة أو الطولية تملأ شاشة الموبايل أفضل من الصورة العريضة، والمنتج يجب أن يشغل أغلب الإطار. اختر شكلاً واحداً لكل صور المتجر حتى تبدو شبكة المنتجات مرتبة.",
              "قلّل حجم الصور قبل رفعها، فالصورة الثقيلة تبطئ الصفحة وتستهلك مساحة الوسائط في خطتك: 25 ميجابايت في المجانية، و250 في Starter، وواحد جيجابايت في Growth، و5 في Business. نصائح التصوير في دليل [صور المنتجات للمتجر](/blog/product-photos-for-online-store).",
            ],
          },
          {
            title: "ما المشاكل الشائعة على الموبايل وكيف تحلها؟",
            paragraphs: [
              "أغلب مشاكل الموبايل تظهر في دقيقة مراجعة واحدة، وحلها غالباً تعديل بسيط بالسحب والإفلات:",
            ],
            table: {
              caption: "مشاكل شائعة في المتاجر على الموبايل وحلولها",
              headers: ["المشكلة", "الحل"],
              rows: [
                ["الصفحة بطيئة في الفتح", "صور أخف وأقسام أقل في الصفحة الرئيسية"],
                ["السعر بعيد عن الصورة", "أقسام منتجات تعرض السعر تحت كل صورة"],
                ["نص طويل يملأ الشاشة", "وصف مختصر في نقاط"],
                ["العميل لا يجد طريقة السؤال", "زر واتساب ظاهر في الصفحة"],
                ["حركة كثيرة تشتت العين", "قسم متحرك واحد في المكان المهم"],
              ],
            },
          },
          {
            title: "كيف تجعل الطلب من الموبايل أسرع؟",
            paragraphs: [
              "كل خانة إضافية في نموذج الطلب خطوة قد يتوقف عندها العميل. اطلب فقط ما تحتاجه للتوصيل، واعرض تكلفة الشحن حسب المحافظة بوضوح، وفعّل طرق الدفع المألوفة لعملائك مثل الدفع عند الاستلام وInstaPay والمحافظ الإلكترونية.",
              "وابدأ الرحلة من مكان واضح: لينك واحد في البايو يفتح على أهم منتجاتك مباشرة. الطريقة في دليل [لينك متجر في البايو](/blog/link-in-bio-online-store).",
            ],
          },
          {
            title: "ماذا عن العربية على شاشة الموبايل؟",
            paragraphs: [
              "QwickSite يدعم العربية كاملة من اليمين إلى اليسار، فتظهر القوائم والأسعار والنصوص في اتجاهها الصحيح. على الشاشة الصغيرة تحديداً، اجعل العناوين العربية قصيرة، وتأكد أن الأرقام والمقاسات لا تنكسر في سطرين. المزيد في دليل [المتجر العربي من اليمين لليسار](/blog/arabic-online-store-rtl).",
            ],
          },
          {
            title: "هل تختلف الخطط في دعم الموبايل؟",
            paragraphs: [
              "لا، المنشئ المتجاوب ومعاينة الموبايل في كل الخطط، والفرق في مساحة الوسائط وعدد الأقسام المتحركة. الخطة المجانية تكفي للتجربة، وStarter بـ 549 جنيهاً في الشهر وقت كتابة هذا المقال تضيف دوميناً خاصاً و250 ميجابايت للوسائط. التفاصيل في [صفحة الأسعار](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "إزاي أعرف شكل متجري على الموبايل؟",
            answer:
              "استخدم معاينة الموبايل في منشئ QwickSite قبل النشر، ثم افتح لينك المتجر من هاتفك بعد النشر، ويفضل من داخل انستجرام كما سيفتحه عملاؤك. جرّب الطلب كاملاً لا الصفحة الرئيسية فقط.",
          },
          {
            question: "ليه المتجر بطيء على الموبايل؟",
            answer:
              "السبب الأكثر تكراراً هو الصور الثقيلة. قلّل حجم الصور قبل رفعها، وخفف عدد الأقسام في الصفحة الرئيسية، واستخدم الأقسام المتحركة باعتدال. ثم افتح المتجر على اتصال بيانات الهاتف لا على الواي فاي فقط.",
          },
          {
            question: "أحط زرار واتساب في المتجر؟",
            answer:
              "نعم، يفيد العميل الذي يريد سؤالاً سريعاً قبل الطلب. QwickSite يتيح أزرار تواصل عبر واتساب، فضعه في مكان ظاهر دون أن يغطي زر الطلب أو السعر.",
          },
          {
            question: "العميل يقدر يدفع من الموبايل إزاي؟",
            answer:
              "حسب الطرق التي تفعّلها: الدفع عند الاستلام، وInstaPay، والمحافظ الإلكترونية، والتحويل البنكي مع رفع صورة الإيصال، والبطاقات عبر Paymob. راجع المتاح لمتجرك في لوحة التحكم.",
          },
          {
            question: "محتاج أعمل تطبيق موبايل للمتجر؟",
            answer:
              "في البداية لا. متجر مناسب للموبايل يفتح من المتصفح أو من داخل انستجرام دون تحميل أي شيء، وهذا ما يحتاجه أغلب العملاء القادمين من السوشيال ميديا.",
          },
        ],
        keywords: [
          "متجر مناسب للموبايل",
          "تصميم متجر للموبايل",
          "موقع متجاوب",
          "متجر إلكتروني على الموبايل",
          "سرعة المتجر على الموبايل",
        ],
      },
      en: {
        title: "How to make your online store mobile friendly",
        seoTitle: "Make your online store mobile friendly",
        description:
          "Instagram and TikTok shoppers open your store on a phone. Steps for lighter photos, clearer buttons, faster checkout and checking QwickSite's mobile preview.",
        introduction:
          "A mobile-friendly store shows the price and order button clearly on a small screen, loads quickly and lets a customer finish an order in a few taps with one thumb. QwickSite's builder is responsive and has a mobile preview, but heavy photos, long text and extra sections are still yours to fix, and this guide walks through them in order.",
        keyTakeaways: [
          "Instagram and TikTok are phone apps, so anyone who taps your store link from them opens it on a phone.",
          "QwickSite's builder is responsive and shows a mobile preview of every page before you publish.",
          "Price, sizes and the order button should be visible on a product page without long scrolling.",
          "Place a test order from your own phone before you share the store link with customers.",
        ],
        sections: [
          {
            title: "Why design your store for mobile first?",
            paragraphs: [
              "Because that is where your customer arrives from. Someone who sees your product on Instagram or TikTok and taps the bio link opens your store inside the app, on their phone, not on a laptop. If the button is tiny or the photo loads slowly, they close it and go back to scrolling.",
              "So check every page on mobile first, then on desktop. [Your QwickSite store](/online-store-builder-egypt) is built responsive from the start, so the layout adapts to the screen; your job is to make sure the content itself works on a small screen.",
            ],
          },
          {
            title: "What makes a store easy to use on a phone?",
            paragraphs: [
              "Use this list to review your store. Each point removes a step or a moment of doubt for the customer:",
            ],
            bullets: [
              "Light, clear product photos in the same shape across the store.",
              "A price shown next to the photo, so nobody has to hunt for it.",
              "Buttons big enough for a thumb, with enough space between them.",
              "Short headings and descriptions broken into points instead of long paragraphs.",
              "A simple category menu with only a few main items.",
              "A visible WhatsApp button for people who want to ask before ordering.",
              "A short checkout with familiar payment options such as cash on delivery.",
            ],
          },
          {
            title: "How do you check your store in QwickSite's mobile preview?",
            paragraphs: [
              "The preview shows each page as it will look on a phone before you publish. Use it to walk the whole customer path in this order:",
            ],
            steps: [
              "Open the home page in mobile preview and check that the first screen says what you sell.",
              "Go to a product section and check that photos and prices are readable.",
              "Open a product page and pick a size and colour with one thumb.",
              "Add the product to the cart and go through checkout to the confirmation page.",
              "Shorten any long section or wide image, then check again.",
              "After publishing, open the link from inside Instagram on your phone and place a test order.",
            ],
          },
          {
            title: "What product photos work best on mobile?",
            paragraphs: [
              "Square or portrait photos fill a phone screen better than wide ones, and the product should take up most of the frame. Pick one shape for every photo in the store so the product grid looks tidy.",
              "Shrink photos before uploading. Heavy images slow the page and use up your plan's media storage: 25 MB on Free, 250 MB on Starter, 1 GB on Growth and 5 GB on Business. Photography tips are in the guide to [product photos for an online store](/blog/product-photos-for-online-store).",
            ],
          },
          {
            title: "What are the common mobile problems, and how do you fix them?",
            paragraphs: [
              "Most mobile problems show up in one minute of checking, and the fix is usually a small drag-and-drop change:",
            ],
            table: {
              caption: "Common mobile store problems and fixes",
              headers: ["Problem", "Fix"],
              rows: [
                ["Page is slow to open", "Lighter photos and fewer sections on the home page"],
                ["Price is far from the photo", "Product sections that show the price under each photo"],
                ["Long text fills the screen", "A short description in points"],
                ["Customer can't find how to ask", "A visible WhatsApp button"],
                ["Too much motion distracts", "One motion section where it matters"],
              ],
            },
          },
          {
            title: "How do you make checkout faster on a phone?",
            paragraphs: [
              "Every extra field in checkout is a step where a customer may stop. Ask only for what you need to deliver, show shipping costs by governorate clearly, and turn on the payment methods your customers know, such as cash on delivery, InstaPay and mobile wallets.",
              "Start the journey somewhere clear, too: one link in your bio that opens on your most important products. The method is in the guide to [a link-in-bio store](/blog/link-in-bio-online-store).",
            ],
          },
          {
            title: "What about Arabic on a small screen?",
            paragraphs: [
              "QwickSite supports full right-to-left Arabic, so menus, prices and text run in the right direction. On a small screen in particular, keep Arabic headings short and check that numbers and sizes don't break across two lines. More in the guide to [Arabic right-to-left online stores](/blog/arabic-online-store-rtl).",
            ],
          },
          {
            title: "Do the plans differ in mobile support?",
            paragraphs: [
              "No. The responsive builder and mobile preview are on every plan; the plans differ in media storage and motion sections. The free plan is enough to test, and Starter, EGP 549 (USD 25) a month at the time of writing, adds your own domain and 250 MB of media. Details are on the [pricing page](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "How do I see what my store looks like on mobile?",
            answer:
              "Use the mobile preview in QwickSite's builder before publishing, then open the store link on your phone after publishing, ideally from inside Instagram the way customers will. Test a full order, not just the home page.",
          },
          {
            question: "Why is my store slow on mobile?",
            answer:
              "The usual cause is heavy images. Shrink photos before uploading, reduce the number of sections on the home page and use motion sections sparingly. Then test the store on mobile data, not only on Wi-Fi.",
          },
          {
            question: "Should I add a WhatsApp button to my store?",
            answer:
              "Yes, it helps customers who want a quick answer before ordering. QwickSite lets you add WhatsApp contact buttons; put one where it is easy to see without covering the price or the order button.",
          },
          {
            question: "How can customers pay from their phone?",
            answer:
              "With the methods you turn on: cash on delivery, InstaPay, mobile wallets, bank transfer with a receipt upload, and cards through Paymob. Check what is available for your store in your dashboard.",
          },
          {
            question: "Do I need a mobile app for my store?",
            answer:
              "Not at the start. A mobile-friendly store opens in the browser or inside Instagram without downloading anything, which is what most customers arriving from social media need.",
          },
        ],
        keywords: [
          "mobile friendly online store",
          "mobile ecommerce design",
          "responsive online store",
          "online store mobile checkout",
          "store speed on mobile",
        ],
      },
    },
  },
  {
    slug: "restore-previous-website-version",
    image: "/images/qwicksite-website-builder-blog-layout.webp",
    datePublished: "2027-02-15",
    dateModified: "2027-02-15",
    authorName: "QwickSite Team",
    category: "build-design",
    relatedSlugs: [
      "edit-website-without-code",
      "import-products-from-excel",
      "online-store-team-roles",
    ],
    content: {
      ar: {
        title: "ازاي أرجّع نسخة قديمة من موقعي بعد تعديل غلط؟",
        seoTitle: "استرجاع نسخة قديمة من الموقع",
        description:
          "نشرت تعديلاً ولم يعجبك؟ استرجع نسخة منشورة سابقة من موقعك على QwickSite: عدد النسخ في كل خطة، وخطوات الاسترجاع، وكيف تحمي متجرك قبل أي تعديل كبير.",
        introduction:
          "إذا نشرت تعديلاً ولم يعجبك، تستطيع في QwickSite استرجاع نسخة منشورة سابقة من الموقع بدل إعادة التصميم يدوياً. عدد النسخ القابلة للاسترجاع يعتمد على خطتك: نسختان في Starter، وثلاث في Growth، وبلا حد في Business، والميزة غير متاحة في الخطة المجانية.",
        keyTakeaways: [
          "استرجاع نسخة منشورة سابقة يعيد موقعك لشكله قبل التعديل دون إعادة التصميم من جديد.",
          "عدد النسخ القابلة للاسترجاع في QwickSite: 2 في Starter، و3 في Growth، وبلا حد في Business، ولا يتوفر في الخطة المجانية.",
          "تصدير المنتجات إلى إكسل نسخة احتياطية منفصلة لبيانات الكتالوج تحتفظ بها على جهازك.",
          "غيّر شيئاً واحداً في كل مرة وانشره، ليسهل معرفة التعديل الذي سبب المشكلة.",
        ],
        sections: [
          {
            title: "متى تحتاج استرجاع نسخة قديمة من الموقع؟",
            paragraphs: [
              "تحتاجه عندما يصبح الموقع المنشور أسوأ من النسخة التي قبله، ولا تريد أن تتذكر كل تفصيلة غيّرتها. أمثلة شائعة:",
            ],
            bullets: [
              "غيّرت تصميم الصفحة الرئيسية ثم لاحظت أن العملاء لا يصلون للمنتجات بسهولة.",
              "حذفت قسماً بالخطأ، مثل الأسئلة الشائعة أو بانر العروض.",
              "انتهت حملة موسمية وتريد عودة الموقع لشكله العادي.",
              "عدّل أحد أعضاء الفريق شيئاً لم يكن مقصوداً.",
              "جرّبت ألواناً جديدة ولم تناسب البراند.",
            ],
          },
          {
            title: "كيف يعمل حفظ النسخ في QwickSite؟",
            paragraphs: [
              "يحتفظ QwickSite بنسخ منشورة سابقة من موقعك تستطيع الرجوع إلى إحداها، وهي من [أدوات المنشئ](/features) المتاحة في الخطط المدفوعة. عدد النسخ يختلف حسب الخطة:",
            ],
            table: {
              caption: "النسخ القابلة للاسترجاع حسب الخطة في ديسمبر 2026",
              headers: ["الخطة", "نسخ قابلة للاسترجاع", "تناسب"],
              rows: [
                ["المجانية", "غير متاحة", "التجربة والبداية"],
                ["Starter", "2", "متجر يعدّله صاحبه من وقت لآخر"],
                ["Growth", "3", "متجر بفريق صغير وتعديلات متكررة"],
                ["Business", "بلا حد", "عدة مواقع وفريق أكبر وحملات كثيرة"],
              ],
            },
          },
          {
            title: "خطوات استرجاع نسخة سابقة من الموقع",
            paragraphs: [
              "قبل أن تسترجع، حدد بالضبط ما الذي تريد إلغاءه، ثم اتبع هذا الترتيب:",
            ],
            steps: [
              "اكتب ما غيّرته منذ النسخة التي تريد الرجوع إليها، حتى لا تفقد تعديلاً مفيداً.",
              "افتح النسخ المنشورة السابقة للموقع من لوحة التحكم.",
              "اختر النسخة التي كان فيها الموقع كما تريد، بحسب تاريخها.",
              "استرجعها، ثم افتح الموقع المنشور وتأكد من الصفحات المهمة.",
              "راجع الموقع على الموبايل، وجرّب الوصول من الصفحة الرئيسية إلى الطلب.",
              "أعد إضافة أي تعديل مفيد جاء بعد تلك النسخة.",
            ],
          },
          {
            title: "ماذا تفعل قبل أي تعديل كبير؟",
            paragraphs: [
              "الاسترجاع شبكة أمان، لكن العادات الجيدة تجعلك نادراً ما تحتاجه. قبل أي تغيير كبير في الموقع:",
            ],
            bullets: [
              "غيّر شيئاً واحداً في كل مرة وانشره، بدل عشرة تغييرات دفعة واحدة.",
              "راجع التعديل على معاينة الموبايل قبل النشر.",
              "صدّر منتجاتك إلى ملف إكسل واحتفظ به على جهازك.",
              "اختر وقتاً يقل فيه الزوار، بعيداً عن ذروة حملة إعلانية.",
              "دوّن التعديل وتاريخه في ملاحظة بسيطة.",
            ],
          },
          {
            title: "ما الفرق بين استرجاع النسخة والنسخة الاحتياطية للمنتجات؟",
            paragraphs: [
              "استرجاع النسخة يعيد الموقع المنشور إلى شكل سابق. أما تصدير المنتجات إلى إكسل فهو نسخة من بيانات كتالوجك، الأسماء والأسعار والكميات، تحتفظ بها خارج المتجر. الاثنان يكملان بعضهما، ولا يغني أحدهما عن الآخر.",
              "طريقة التصدير والاستيراد مشروحة في دليل [رفع المنتجات من ملف إكسل](/blog/import-products-from-excel). وكذلك النماذج داخل الموقع، تستطيع تصدير ردودها والاحتفاظ بها.",
            ],
          },
          {
            title: "كيف يحميك الاسترجاع عندما يعمل معك فريق؟",
            paragraphs: [
              "كلما زاد عدد من يعدّلون الموقع، زادت فرصة تعديل غير مقصود. خطة Starter تتيح عضوين في الفريق، وGrowth ثلاثة أعضاء ودوراً مخصصاً، وBusiness عشرة أعضاء وخمسة أدوار مخصصة.",
              "الأدوار المخصصة تحدد من يعدّل التصميم ومن يدير الطلبات فقط، والاسترجاع يصلح ما يفلت رغم ذلك. التفاصيل في دليل [صلاحيات فريق المتجر](/blog/online-store-team-roles).",
            ],
          },
          {
            title: "ماذا لو كنت على الخطة المجانية؟",
            paragraphs: [
              "الخطة المجانية لا تتضمن استرجاع النسخ، فاعمل بحذر أكبر: خذ لقطة شاشة للصفحة قبل تعديلها، وغيّر قسماً واحداً في كل مرة، وراجع المعاينة قبل النشر. وعندما يصبح الموقع مصدراً حقيقياً للطلبات، تستحق حماية الاسترجاع الانتقال إلى خطة مدفوعة. ولكل ما يخص التعديل نفسه، راجع [تعديل الموقع من غير برمجة](/blog/edit-website-without-code).",
            ],
          },
          {
            title: "بكم استرجاع النسخ على QwickSite؟",
            paragraphs: [
              "يبدأ الاسترجاع من خطة Starter بـ 549 جنيهاً في الشهر وقت كتابة هذا المقال بنسختين، وGrowth بـ 1,399 جنيهاً بثلاث نسخ، وBusiness بـ 2,799 جنيهاً بلا حد. المشتركون الجدد يستطيعون طلب استرداد كامل خلال 7 أيام من أول شراء. التفاصيل في [صفحة الأسعار](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "أرجّع الموقع لشكله القديم إزاي؟",
            answer:
              "في الخطط المدفوعة من QwickSite افتح النسخ المنشورة السابقة من لوحة التحكم، واختر النسخة التي تريدها حسب تاريخها، واسترجعها. بعدها راجع الموقع المنشور على الموبايل وأعد أي تعديل مفيد جاء بعدها.",
          },
          {
            question: "كام نسخة قديمة أقدر أرجعلها؟",
            answer:
              "حسب الخطة: نسختان في Starter، وثلاث في Growth، وبلا حد في Business، وفق الخطط في ديسمبر 2026. الخطة المجانية لا تتضمن استرجاع النسخ.",
          },
          {
            question: "الخطة المجانية فيها استرجاع نسخ؟",
            answer:
              "لا. استرجاع النسخ المنشورة السابقة يبدأ من خطة Starter. على الخطة المجانية خذ لقطة شاشة قبل أي تعديل مهم، وغيّر شيئاً واحداً في كل مرة.",
          },
          {
            question: "أعمل نسخة احتياطية من منتجاتي إزاي؟",
            answer:
              "صدّر منتجاتك من QwickSite إلى ملف إكسل واحفظه على جهازك أو في مساحة تخزين سحابية. كرر التصدير بعد أي تغيير كبير في الأسعار أو المخزون.",
          },
          {
            question: "حد من الفريق غيّر الموقع غلط، أعمل إيه؟",
            answer:
              "استرجع النسخة المنشورة التي سبقت التعديل إذا كنت على خطة مدفوعة. ولتقليل تكرار ذلك، استخدم الأدوار المخصصة في Growth وBusiness لتحديد من يستطيع تعديل التصميم.",
          },
        ],
        keywords: [
          "استرجاع نسخة قديمة من الموقع",
          "التراجع عن تعديل الموقع",
          "نسخة احتياطية للمتجر",
          "إرجاع تصميم الموقع القديم",
          "حفظ نسخ الموقع",
        ],
      },
      en: {
        title: "How to restore a previous version of your website",
        seoTitle: "Restore a previous version of your website",
        description:
          "Published a change you regret? Restore an earlier version of your QwickSite site: versions per plan, the steps, and how to protect your store before big edits.",
        introduction:
          "If you publish a change and don't like it, QwickSite lets you restore an earlier published version of your site instead of redoing the design by hand. How many versions you can restore depends on your plan: 2 on Starter, 3 on Growth and unlimited on Business; the feature is not included in the free plan.",
        keyTakeaways: [
          "Restoring an earlier published version puts your site back the way it was without redesigning it.",
          "Restorable versions on QwickSite: 2 on Starter, 3 on Growth and unlimited on Business, and none on Free.",
          "Exporting products to Excel is a separate backup of your catalogue data that you keep on your own computer.",
          "Change one thing at a time and publish it, so you can tell which edit caused a problem.",
        ],
        sections: [
          {
            title: "When do you need to restore an older version?",
            paragraphs: [
              "You need it when the published site is worse than the version before it and you don't want to remember every detail you changed. Common examples:",
            ],
            bullets: [
              "You redesigned the home page and then noticed customers struggle to reach products.",
              "You deleted a section by mistake, such as the FAQ or the offer banner.",
              "A seasonal campaign ended and you want the site back to normal.",
              "A team member changed something by accident.",
              "You tried new colours that don't suit the brand.",
            ],
          },
          {
            title: "How do saved versions work on QwickSite?",
            paragraphs: [
              "QwickSite keeps earlier published versions of your site that you can go back to; it is one of the [builder features](/features) on paid plans. The number of versions depends on the plan:",
            ],
            table: {
              caption: "Restorable versions by plan, December 2026",
              headers: ["Plan", "Restorable versions", "Fits"],
              rows: [
                ["Free", "Not included", "Trying things out and starting"],
                ["Starter", "2", "A store the owner edits from time to time"],
                ["Growth", "3", "A store with a small team and frequent edits"],
                ["Business", "Unlimited", "Several sites, a larger team and many campaigns"],
              ],
            },
          },
          {
            title: "How do you restore an earlier version step by step?",
            paragraphs: [
              "Before restoring, pin down exactly what you want to undo, then follow this order:",
            ],
            steps: [
              "Write down what you changed since the version you want back, so you don't lose a useful edit.",
              "Open your site's earlier published versions from the dashboard.",
              "Choose the version where the site looked the way you want, by its date.",
              "Restore it, then open the live site and check the important pages.",
              "Check the site on mobile and walk from the home page to an order.",
              "Add back any useful change that came after that version.",
            ],
          },
          {
            title: "What should you do before any big edit?",
            paragraphs: [
              "Restoring is a safety net, but good habits mean you rarely need it. Before any big change to your site:",
            ],
            bullets: [
              "Change one thing at a time and publish it, rather than ten changes at once.",
              "Check the edit in mobile preview before publishing.",
              "Export your products to an Excel file and keep it on your computer.",
              "Pick a quiet time, away from the peak of an ad campaign.",
              "Note down the change and its date somewhere simple.",
            ],
          },
          {
            title: "How is a version restore different from a product backup?",
            paragraphs: [
              "A version restore takes the published site back to an earlier state. Exporting products to Excel is a copy of your catalogue data, meaning names, prices and quantities, that you keep outside the store. The two work together; neither replaces the other.",
              "Exporting and importing are covered in the guide to [importing products from Excel](/blog/import-products-from-excel). On-site forms can be exported too, so you can keep their responses.",
            ],
          },
          {
            title: "How does restoring help when a team edits the site?",
            paragraphs: [
              "The more people edit the site, the more likely an accidental change becomes. Starter allows 2 team members, Growth 3 members and 1 custom role, and Business 10 members and 5 custom roles.",
              "Custom roles decide who can edit the design and who only manages orders, and restoring fixes whatever still slips through. The details are in the guide to [team members and roles for an online store](/blog/online-store-team-roles).",
            ],
          },
          {
            title: "What if you are on the free plan?",
            paragraphs: [
              "The free plan does not include version restore, so work more carefully: take a screenshot of a page before editing it, change one section at a time and check the preview before publishing. Once the site is a real source of orders, the protection of restore is a good reason to move to a paid plan. For the editing itself, see [editing your website without code](/blog/edit-website-without-code).",
            ],
          },
          {
            title: "What does version restore cost on QwickSite?",
            paragraphs: [
              "Restore starts on Starter, EGP 549 (USD 25) a month at the time of writing, with 2 versions; Growth, EGP 1,399 (USD 69), has 3; Business, EGP 2,799 (USD 149), is unlimited. New subscribers can ask for a full refund within 7 days of their first purchase. Details are on the [pricing page](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "How do I put my site back the way it was?",
            answer:
              "On a paid QwickSite plan, open the earlier published versions from your dashboard, choose the one you want by date and restore it. Then check the live site on mobile and add back any useful change that came after it.",
          },
          {
            question: "How many old versions can I go back to?",
            answer:
              "It depends on the plan: 2 on Starter, 3 on Growth and unlimited on Business, per the plans in December 2026. The free plan does not include version restore.",
          },
          {
            question: "Does the free plan include version restore?",
            answer:
              "No. Restoring earlier published versions starts with the Starter plan. On the free plan, take a screenshot before any important edit and change one thing at a time.",
          },
          {
            question: "How do I back up my products?",
            answer:
              "Export your products from QwickSite to an Excel file and save it on your computer or in cloud storage. Export again after any big change to prices or stock.",
          },
          {
            question: "A team member changed the site by mistake. What now?",
            answer:
              "Restore the published version from before the change if you are on a paid plan. To make it less likely to happen again, use custom roles on Growth and Business to control who can edit the design.",
          },
        ],
        keywords: [
          "restore previous website version",
          "undo website changes",
          "website version history",
          "online store backup",
          "revert website design",
        ],
      },
    },
  },
  {
    slug: "connect-custom-domain-online-store",
    image: "/images/qwicksite-ai-website-builder-social-card.webp",
    datePublished: "2027-02-15",
    dateModified: "2027-02-15",
    authorName: "QwickSite Team",
    category: "build-design",
    relatedSlugs: [
      "online-store-launch-checklist",
      "reliable-ecommerce-platform-egypt",
      "link-in-bio-online-store",
    ],
    content: {
      ar: {
        title: "ازاي أربط دومين خاص بمتجري الإلكتروني؟",
        seoTitle: "ربط دومين خاص بالمتجر الإلكتروني",
        description:
          "اربط دوميناً خاصاً بمتجرك ليظهر باسم براندك بدل نطاق فرعي: كيف تختار الاسم، وخطوات ربطه على QwickSite بدءاً من Starter، وماذا تراجع بعد الربط.",
        introduction:
          "لربط دومين خاص بمتجرك تشتري الاسم من شركة تسجيل دومينات، ثم تضيفه في إعدادات متجرك على QwickSite وتضبط سجلات DNS عند شركة الدومين. الدومين الخاص متاح بدءاً من خطة Starter، ومعه تختفي عبارة «Powered by QwickSite» من أسفل الموقع، أما الخطة المجانية فتعمل على نطاق فرعي من QwickSite.",
        keyTakeaways: [
          "الدومين الخاص في QwickSite متاح بدءاً من خطة Starter، والخطة المجانية تعمل على نطاق فرعي.",
          "عدد الدومينات حسب الخطة: واحد في Starter، واثنان في Growth، وخمسة في Business.",
          "سجّل الدومين باسمك أنت لا باسم مصمم أو وكالة، فهو أصل من أصول نشاطك.",
          "تغييرات DNS قد تأخذ من دقائق إلى 48 ساعة حتى تنتشر على الإنترنت.",
        ],
        sections: [
          {
            title: "لماذا تحتاج دوميناً خاصاً لمتجرك؟",
            paragraphs: [
              "الدومين الخاص يجعل متجرك يظهر باسم براندك، مثل yourbrand.com، بدل عنوان فرعي على منصة أخرى. العنوان القصير أسهل في التذكر وفي الكتابة على العلبة والكارت والإعلان، ويعطي العميل انطباعاً بأن النشاط ثابت وجاد.",
              "والأهم أن الدومين ملكك. إذا قررت يوماً تغيير المنصة، يبقى العنوان الذي يعرفه عملاؤك معك. هذه من النقاط التي نشرحها في [كيف تختار منصة متاجر موثوقة](/blog/reliable-ecommerce-platform-egypt).",
            ],
          },
          {
            title: "كيف تختار اسم الدومين؟",
            paragraphs: [
              "اختر اسماً يكتبه العميل صحيحاً من أول مرة بعد أن يسمعه. هذه قواعد تساعدك:",
            ],
            bullets: [
              "استخدم اسم البراند نفسه، وطابقه مع اسم حسابك على انستجرام إن أمكن.",
              "اجعله قصيراً، وتجنب الشرطات والأرقام التي تُنسى عند النطق.",
              "فكّر في الطريقة التي سيكتب بها عميل مصري اسمك بالحروف اللاتينية.",
              "تأكد أن الاسم لا يشبه براند معروفاً آخر.",
              "احجز الامتداد الأساسي قبل أن تطبع الاسم على أي شيء.",
            ],
          },
          {
            title: "أي امتداد تختار: ‎.com أم ‎.eg أم غيرهما؟",
            paragraphs: [
              "الامتداد هو الجزء الأخير من العنوان. لا يوجد اختيار صحيح للجميع، والمهم أن يكون سهلاً على عملائك. هذا ملخص عام يساعدك على المقارنة:",
            ],
            table: {
              caption: "مقارنة عامة بين امتدادات الدومين",
              headers: ["الامتداد", "يناسب", "ملاحظة"],
              rows: [
                ["‎.com", "أغلب المتاجر، خصوصاً من يبيع داخل مصر وخارجها", "مألوف لكل العملاء لكن الأسماء القصيرة منه محجوزة كثيراً"],
                ["‎.eg أو ‎.com.eg", "نشاط يريد هوية مصرية واضحة", "له شروط تسجيل خاصة تراجعها لدى جهة التسجيل"],
                ["‎.store أو ‎.shop", "متجر لم يجد اسمه متاحاً بامتداد ‎.com", "أقل ألفة لبعض العملاء فاكتبه كاملاً في إعلاناتك"],
              ],
            },
          },
          {
            title: "خطوات ربط الدومين بمتجرك على QwickSite",
            paragraphs: [
              "بعد أن يبني الذكاء الاصطناعي [متجرك على QwickSite](/online-store-builder-egypt) وتنتقل إلى خطة Starter أو أعلى، يتم الربط بهذا الترتيب:",
            ],
            steps: [
              "اشترِ الدومين من شركة تسجيل دومينات وسجّله باسمك وبريدك.",
              "افتح إعدادات الدومين في لوحة تحكم متجرك وأضف اسم الدومين.",
              "ادخل إلى لوحة شركة الدومين وأضف سجلات DNS التي يطلبها المتجر للربط.",
              "انتظر حتى ينتشر التغيير، وقد يأخذ من دقائق إلى 48 ساعة.",
              "افتح الدومين من الموبايل والكمبيوتر وتأكد أنه يعرض متجرك.",
              "حدّث اللينك في البايو والإعلانات وكل مكان يظهر فيه العنوان القديم.",
            ],
          },
          {
            title: "ماذا تراجع بعد ربط الدومين؟",
            paragraphs: [
              "الربط لا ينتهي عند فتح الموقع. راجع هذه النقاط في الأيام الأولى:",
            ],
            bullets: [
              "المتجر يفتح بالعنوان مع www ودونها.",
              "علامة القفل وhttps تظهر في المتصفح، وإذا لم تظهر بعد اكتمال الانتشار [تواصل مع الدعم](/contact).",
              "لينك البايو على انستجرام وتيك توك صار بالدومين الجديد، كما في دليل [لينك متجر في البايو](/blog/link-in-bio-online-store).",
              "روابط الإعلانات وروابط UTM تشير إلى العنوان الجديد.",
              "عنوان كل صفحة ووصفها يناسبان البحث، وخريطة الموقع تُنشأ تلقائياً.",
            ],
          },
          {
            title: "ما الأخطاء الشائعة في الدومين؟",
            paragraphs: [
              "أخطر خطأ هو تسجيل الدومين باسم شخص آخر، مثل مصمم سابق، ثم صعوبة استرجاعه عندما تنتهي العلاقة. سجّله دائماً بحسابك وبريدك.",
              "الخطأ الثاني نسيان التجديد، فيتوقف المتجر فجأة وقد يحجز غيرك الاسم. فعّل التجديد التلقائي لدى شركة الدومين. والثالث حذف سجلات DNS لا تعرف وظيفتها، فبعضها يخص البريد الإلكتروني وليس الموقع.",
            ],
          },
          {
            title: "متى يكفيك النطاق الفرعي المجاني؟",
            paragraphs: [
              "في مرحلة التجربة، عندما تختبر المنتجات وتأخذ أول الطلبات من دائرتك، يكفيك النطاق الفرعي على الخطة المجانية. انتقل إلى دومين خاص قبل أن تنفق على الإعلانات أو تطبع العنوان على العلب، حتى لا تغيّر العنوان بعد أن يعرفه الناس. وللترتيب الكامل، راجع [خطوات إطلاق متجر إلكتروني](/blog/online-store-launch-checklist).",
            ],
          },
          {
            title: "بكم ربط دومين خاص على QwickSite؟",
            paragraphs: [
              "ربط الدومين يبدأ من خطة Starter بـ 549 جنيهاً في الشهر وقت كتابة هذا المقال لدومين واحد، وGrowth بـ 1,399 جنيهاً لموقعين ودومينين، وBusiness بـ 2,799 جنيهاً لخمسة. سعر الدومين نفسه تدفعه لشركة التسجيل. التفاصيل في [صفحة الأسعار](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "أقدر أربط دومين ببلاش؟",
            answer:
              "الخطة المجانية في QwickSite تعمل على نطاق فرعي من QwickSite. ربط دومين خاص يبدأ من خطة Starter، ومعه تختفي عبارة «Powered by QwickSite» من أسفل الموقع.",
          },
          {
            question: "أشتري الدومين منين؟",
            answer:
              "من أي شركة تسجيل دومينات معروفة. الأهم أن تسجله باسمك وبريدك أنت، وأن تفعّل التجديد التلقائي حتى لا يتوقف المتجر إذا نسيت موعد التجديد.",
          },
          {
            question: "الدومين بياخد وقت قد إيه عشان يشتغل؟",
            answer:
              "بعد إضافة سجلات DNS قد يعمل الدومين خلال دقائق، وقد يأخذ انتشار التغيير حتى 48 ساعة في بعض الحالات. إذا لم يعمل بعد ذلك، راجع السجلات أو تواصل مع الدعم.",
          },
          {
            question: "أقدر أربط أكتر من دومين؟",
            answer:
              "نعم حسب الخطة: خطة Growth تتيح موقعين ودومينين، وBusiness خمسة مواقع وخمسة دومينات، وفق الخطط في ديسمبر 2026. يفيد ذلك من يدير أكثر من براند.",
          },
          {
            question: "أشيل Powered by QwickSite إزاي؟",
            answer:
              "عبارة «Powered by QwickSite» تختفي بدءاً من خطة Starter، وهي نفس الخطة التي تتيح ربط دومين خاص. في الخطة المجانية تبقى العبارة في أسفل الموقع.",
          },
        ],
        keywords: [
          "ربط دومين بالمتجر",
          "دومين خاص للمتجر الإلكتروني",
          "ربط الدومين بالموقع",
          "اختيار اسم دومين",
          "إعدادات DNS",
        ],
      },
      en: {
        title: "How to connect a custom domain to your online store",
        seoTitle: "Connect a custom domain to your online store",
        description:
          "Put your store on your own domain instead of a subdomain: how to pick the name, the steps to connect it on QwickSite from Starter, and what to check after.",
        introduction:
          "To connect a custom domain to your store, you buy the name from a domain registrar, add it in your QwickSite store settings, and set the DNS records at your registrar. Custom domains start on the Starter plan, which also removes the \"Powered by QwickSite\" footer; the free plan runs on a QwickSite subdomain.",
        keyTakeaways: [
          "On QwickSite a custom domain starts on the Starter plan; the free plan uses a subdomain.",
          "Domains per plan: 1 on Starter, 2 on Growth and 5 on Business.",
          "Register the domain in your own name, not a designer's or agency's, because it is a business asset.",
          "DNS changes can take anywhere from minutes to 48 hours to spread across the internet.",
        ],
        sections: [
          {
            title: "Why does your store need its own domain?",
            paragraphs: [
              "A custom domain puts your store under your brand name, such as yourbrand.com, instead of a subdomain on someone else's platform. A short address is easier to remember and to print on packaging, cards and ads, and it tells customers the business is established.",
              "More importantly, the domain is yours. If you ever change platforms, the address customers know stays with you. That is one of the points in [how to choose a reliable ecommerce platform](/blog/reliable-ecommerce-platform-egypt).",
            ],
          },
          {
            title: "How do you choose a domain name?",
            paragraphs: [
              "Pick a name a customer can type correctly the first time they hear it. These rules help:",
            ],
            bullets: [
              "Use the brand name itself, and match your Instagram handle if you can.",
              "Keep it short, and avoid hyphens and numbers that get lost when spoken.",
              "Think about how an Arabic speaker would spell your name in Latin letters.",
              "Make sure the name doesn't resemble another well-known brand.",
              "Register the main extension before printing the name on anything.",
            ],
          },
          {
            title: "Which extension: .com, .eg or something else?",
            paragraphs: [
              "The extension is the last part of the address. There is no single right answer; what matters is that it is easy for your customers. This general summary helps you compare:",
            ],
            table: {
              caption: "A general comparison of domain extensions",
              headers: ["Extension", "Suits", "Note"],
              rows: [
                [".com", "Most stores, especially those selling in and outside Egypt", "Familiar to everyone, but short names are often taken"],
                [".eg or .com.eg", "A business that wants a clear Egyptian identity", "Has its own registration conditions; check them with the registrar"],
                [".store or .shop", "A store whose name isn't free as a .com", "Less familiar to some customers, so spell it out in ads"],
              ],
            },
          },
          {
            title: "How do you connect a domain to your QwickSite store?",
            paragraphs: [
              "Once the AI has built [your QwickSite store](/online-store-builder-egypt) and you are on Starter or above, connecting a domain goes in this order:",
            ],
            steps: [
              "Buy the domain from a registrar and register it with your own name and email.",
              "Open the domain settings in your store dashboard and add the domain name.",
              "Log in to your registrar and add the DNS records the store asks for.",
              "Wait for the change to spread, which can take from minutes to 48 hours.",
              "Open the domain on a phone and a laptop and confirm it shows your store.",
              "Update the link in your bio, your ads and anywhere the old address appears.",
            ],
          },
          {
            title: "What should you check after connecting the domain?",
            paragraphs: [
              "Connecting doesn't end when the site opens. Check these points in the first few days:",
            ],
            bullets: [
              "The store opens both with and without www.",
              "The padlock and https show in the browser; if they don't once the change has spread, [contact support](/contact).",
              "Your Instagram and TikTok bio link uses the new domain, as in the guide to [a link-in-bio store](/blog/link-in-bio-online-store).",
              "Ad links and UTM links point to the new address.",
              "Each page's title and description suit search, and the sitemap is created automatically.",
            ],
          },
          {
            title: "What are the common domain mistakes?",
            paragraphs: [
              "The most damaging mistake is registering the domain in someone else's name, such as a former designer, and then struggling to get it back when the relationship ends. Always register it under your own account and email.",
              "The second is forgetting to renew, so the store goes offline without warning and someone else may grab the name. Turn on auto-renew at your registrar. The third is deleting DNS records you don't understand; some of them run your email, not your website.",
            ],
          },
          {
            title: "When is the free subdomain enough?",
            paragraphs: [
              "While you are testing products and taking your first orders from people you know, the subdomain on the free plan is enough. Move to a custom domain before you spend on ads or print the address on packaging, so you don't change it after people learn it. For the full order of tasks, see the [online store launch checklist](/blog/online-store-launch-checklist).",
            ],
          },
          {
            title: "What does a custom domain cost on QwickSite?",
            paragraphs: [
              "Custom domains start on Starter, EGP 549 (USD 25) a month at the time of writing, for one domain; Growth, EGP 1,399 (USD 69), covers 2 sites and 2 domains; Business, EGP 2,799 (USD 149), covers 5. You pay for the domain itself at your registrar. Details are on the [pricing page](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "Can I connect a domain for free?",
            answer:
              "QwickSite's free plan runs on a QwickSite subdomain. Connecting your own domain starts on the Starter plan, which also removes the \"Powered by QwickSite\" footer.",
          },
          {
            question: "Where should I buy my domain?",
            answer:
              "From any well-known domain registrar. What matters most is registering it with your own name and email and turning on auto-renew, so the store doesn't go offline if you miss a renewal date.",
          },
          {
            question: "How long does a domain take to start working?",
            answer:
              "After you add the DNS records, the domain may work within minutes, but the change can take up to 48 hours to spread in some cases. If it still doesn't work after that, check the records or contact support.",
          },
          {
            question: "Can I connect more than one domain?",
            answer:
              "Yes, depending on the plan: Growth allows 2 sites and 2 domains, and Business 5 sites and 5 domains, per the plans in December 2026. That suits anyone running more than one brand.",
          },
          {
            question: "How do I remove \"Powered by QwickSite\"?",
            answer:
              "The \"Powered by QwickSite\" footer is removed from the Starter plan up, the same plan that lets you connect a custom domain. On the free plan it stays at the bottom of the site.",
          },
        ],
        keywords: [
          "connect custom domain online store",
          "custom domain for online store",
          "connect domain to website builder",
          "choose a domain name",
          "domain dns settings",
        ],
      },
    },
  },
  {
    slug: "product-photos-for-online-store",
    image: "/images/qwicksite-warm-brown-lens-product-preview.webp",
    datePublished: "2027-02-15",
    dateModified: "2027-02-15",
    authorName: "QwickSite Team",
    category: "build-design",
    relatedSlugs: [
      "product-variants-sizes-colors",
      "mobile-friendly-online-store",
      "reduce-cash-on-delivery-returns",
    ],
    content: {
      ar: {
        title: "صور المنتجات للمتجر: أصوّر بنفسي ولا أستخدم صور جاهزة أو ذكاء اصطناعي؟",
        seoTitle: "صور المنتجات للمتجر الإلكتروني",
        description:
          "صوّر منتجاتك الحقيقية بالموبايل، واستخدم الصور الجاهزة أو المولدة بالذكاء الاصطناعي للبانرات والخلفيات. دليل عملي لصور متجر تبيع وتقلل المرتجعات.",
        introduction:
          "صور المنتجات نفسها يجب أن تكون صوراً حقيقية لما سيصل إلى العميل، ويكفي لالتقاطها موبايل وضوء نهار وخلفية بسيطة. أما الصور الجاهزة من مكتبة الصور والصور المولدة بالذكاء الاصطناعي، المتاحة في كل خطط QwickSite، فمكانها البانرات والخلفيات وأقسام مثل «من نحن»، لا صفحة المنتج.",
        keyTakeaways: [
          "صورة المنتج يجب أن تُظهر القطعة التي ستصل للعميل فعلاً، لأن أي فرق بين الصورة والواقع يتحول إلى مرتجع.",
          "موبايل حديث وضوء نهار من شباك وخلفية بسيطة تكفي لصور منتجات واضحة.",
          "الصور الجاهزة والمولدة بالذكاء الاصطناعي متاحة في كل خطط QwickSite، وأنسب استخدام لها البانرات والخلفيات.",
          "كل مقاس أو لون في QwickSite يمكن أن تكون له صوره الخاصة، فيرى العميل اللون الذي سيطلبه بالضبط.",
        ],
        sections: [
          {
            title: "ما الصور التي يحتاجها كل منتج؟",
            paragraphs: [
              "يحتاج كل منتج إلى صور تجيب عن أسئلة العميل قبل أن يسألها: كيف يبدو، وما حجمه، وما خامته. هذه مجموعة تكفي أغلب المنتجات:",
            ],
            bullets: [
              "صورة رئيسية للمنتج وحده على خلفية بسيطة، وهي التي تظهر في شبكة المنتجات.",
              "صورة من زاوية أخرى أو من الخلف.",
              "صورة قريبة تُظهر الخامة أو التفاصيل، مثل الخياطة أو الملمس.",
              "صورة أثناء الاستخدام أو على شخص، لتوضيح الشكل الحقيقي.",
              "صورة بجانب شيء معروف الحجم، مثل يد أو موبايل، إذا كان الحجم مهماً.",
              "صورة لكل لون متاح، لا لون واحد فقط.",
            ],
          },
          {
            title: "ازاي أصوّر منتجاتي بالموبايل؟",
            paragraphs: [
              "لا تحتاج كاميرا احترافية ولا استوديو. تحتاج ضوءاً جيداً وثباتاً وتكراراً لنفس الطريقة مع كل منتج:",
            ],
            steps: [
              "صوّر نهاراً بجانب شباك، بعيداً عن ضوء الشمس المباشر وعن إضاءة الغرفة الصفراء.",
              "استخدم خلفية بسيطة بلون واحد، مثل ورق أبيض كبير أو حائط فاتح.",
              "امسح عدسة الموبايل، واضغط على المنتج في الشاشة لضبط التركيز.",
              "صوّر كل المنتجات من نفس المسافة والزاوية، ويفضل بشكل مربع أو طولي.",
              "التقط عدة لقطات لكل منتج واختر أوضحها.",
              "عدّل الإضاءة قليلاً فقط، دون فلاتر تغيّر لون المنتج الحقيقي.",
            ],
          },
          {
            title: "متى تستخدم الصور الجاهزة أو صور الذكاء الاصطناعي؟",
            paragraphs: [
              "عندما يبني الذكاء الاصطناعي [متجرك على QwickSite](/ai-store-builder)، يضع صوراً مبدئية من مكتبة صور جاهزة أو مولدة بالذكاء الاصطناعي، وتستطيع إضافة المزيد منها في أي خطة. هذه الصور مفيدة جداً في أماكنها، ومضللة في غير أماكنها:",
            ],
            table: {
              caption: "أين تستخدم كل نوع من الصور",
              headers: ["نوع الصورة", "استخدمها في", "تجنبها في"],
              rows: [
                ["صورتك الحقيقية للمنتج", "صفحة المنتج وشبكة المنتجات وإعلانات المنتج", "لا شيء، فهي الأساس"],
                ["صورة جاهزة من مكتبة الصور", "البانرات والخلفيات وصفحة «من نحن»", "عرضها على أنها منتجك"],
                ["صورة مولدة بالذكاء الاصطناعي", "خلفيات وأجواء ومشاهد عامة للبراند", "صورة منتج لا تطابق القطعة الحقيقية"],
              ],
            },
          },
          {
            title: "لماذا لا تستخدم صوراً لا تطابق المنتج؟",
            paragraphs: [
              "لأن العميل يشتري الصورة، ثم يستلم المنتج. إذا كان اللون أفتح أو الخامة أبسط أو الحجم أصغر مما ظهر، يرفض الطلب عند الباب أو يطلب الاسترجاع، وتدفع أنت الشحن مرتين وتخسر ثقته.",
              "هذا ينطبق على صور المورد المعدلة كثيراً، وعلى صور الإنترنت، وعلى صور الذكاء الاصطناعي التي تجمّل المنتج. الصورة الصادقة تبيع أقل قليلاً ربما، لكنها تقلل الرفض. المزيد في [كيف تقلل مرتجعات الدفع عند الاستلام](/blog/reduce-cash-on-delivery-returns).",
            ],
          },
          {
            title: "كيف تعرض صور المقاسات والألوان؟",
            paragraphs: [
              "في QwickSite كل مقاس أو لون نسخة من المنتج لها سعرها ومخزونها وصورها. استخدم ذلك: عندما يختار العميل اللون الأخضر يرى صورة القطعة الخضراء، لا الصورة الحمراء التي صورتها أولاً. هذا يقلل الأسئلة في الرسائل والأخطاء في الطلبات. الطريقة في دليل [إضافة مقاسات وألوان للمنتج](/blog/product-variants-sizes-colors).",
            ],
          },
          {
            title: "ما حجم الصور المناسب ومساحة التخزين؟",
            paragraphs: [
              "صورة الموبايل الأصلية غالباً أكبر بكثير مما يحتاجه المتجر. قلّل حجمها قبل الرفع لتفتح الصفحة بسرعة، خصوصاً على بيانات الهاتف، واحفظ الشكل نفسه، مربعاً أو طولياً، لكل الصور.",
              "مساحة الوسائط تختلف حسب الخطة: 25 ميجابايت في المجانية، و250 في Starter، وواحد جيجابايت في Growth، و5 جيجابايت في Business. الصور الخفيفة توفر المساحة وتحسّن التجربة على الموبايل، كما في دليل [متجر مناسب للموبايل](/blog/mobile-friendly-online-store).",
            ],
          },
          {
            title: "ما صورة المشاركة ولماذا تهمك؟",
            paragraphs: [
              "صورة المشاركة هي الصورة التي تظهر عندما يرسل أحد لينك متجرك على واتساب أو فيسبوك. في QwickSite تحدد لكل صفحة ولكل لغة عنواناً ووصفاً وصورة مشاركة. اختر لها صورة واضحة لأفضل منتجاتك أو للبراند، حتى يبدو اللينك جذاباً عندما ينتشر بين العملاء.",
            ],
          },
          {
            title: "هل تحتاج خطة مدفوعة لصور أكثر؟",
            paragraphs: [
              "الصور الجاهزة والمولدة بالذكاء الاصطناعي متاحة في كل الخطط، والفرق في مساحة الوسائط. الخطة المجانية مناسبة لعدد قليل من المنتجات، وStarter بـ 549 جنيهاً في الشهر وقت كتابة هذا المقال تعطيك 250 ميجابايت وحتى 100 منتج. التفاصيل في [صفحة الأسعار](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "أصور منتجاتي بالموبايل إزاي؟",
            answer:
              "صوّر نهاراً بجانب شباك على خلفية بسيطة بلون واحد، وثبّت الموبايل على نفس المسافة والزاوية لكل المنتجات. التقط صورة رئيسية وصوراً من زوايا أخرى وصورة قريبة للخامة، دون فلاتر تغيّر اللون.",
          },
          {
            question: "أقدر أستخدم صور من النت لمنتجاتي؟",
            answer:
              "الأفضل لا. صور الإنترنت قد تكون محمية بحقوق نشر، وغالباً لا تطابق القطعة التي ستشحنها، فتزيد المرتجعات. استخدم صورك الحقيقية للمنتجات، والصور الجاهزة للبانرات والخلفيات فقط.",
          },
          {
            question: "أعمل صور المنتجات بالذكاء الاصطناعي؟",
            answer:
              "استخدم الذكاء الاصطناعي للخلفيات والبانرات وأجواء البراند، لا لصورة المنتج نفسه. صورة منتج مولدة لا تطابق القطعة الحقيقية تجعل العميل يشعر بالخداع عند الاستلام، وتزيد الرفض والاسترجاع.",
          },
          {
            question: "أحسن خلفية لصور المنتجات إيه؟",
            answer:
              "خلفية بسيطة بلون واحد فاتح، مثل ورق أبيض كبير أو حائط فاتح، لأنها تُظهر لون المنتج كما هو وتجعل شبكة المنتجات مرتبة. استخدم نفس الخلفية لكل المنتجات قدر الإمكان.",
          },
          {
            question: "كام صورة أحط لكل منتج؟",
            answer:
              "لا يوجد رقم ثابت، لكن غطِّ ما يسأل عنه العميل: صورة رئيسية، وزاوية أخرى، وصورة قريبة للخامة، وصورة أثناء الاستخدام، وصورة لكل لون. انتبه لمساحة الوسائط في خطتك.",
          },
        ],
        keywords: [
          "صور المنتجات للمتجر",
          "تصوير المنتجات بالموبايل",
          "صور منتجات بالذكاء الاصطناعي",
          "خلفية صور المنتجات",
          "صور جاهزة للمتجر الإلكتروني",
        ],
      },
      en: {
        title: "Product photos for an online store: shoot your own, use stock or AI?",
        seoTitle: "Product photos for an online store",
        description:
          "Shoot your real products on a phone, and keep stock and AI-generated images for banners and backgrounds. A practical guide to photos that sell and cut returns.",
        introduction:
          "Your product photos should show the real item the customer will receive, and a phone, daylight and a plain background are enough to take them. Stock photos and AI-generated images, available on every QwickSite plan, belong in banners, backgrounds and sections such as About, not on the product page.",
        keyTakeaways: [
          "A product photo should show the item the customer will actually receive, because any gap between photo and reality turns into a return.",
          "A recent phone, daylight from a window and a plain background are enough for clear product photos.",
          "Stock and AI-generated images are available on every QwickSite plan, and they work best in banners and backgrounds.",
          "On QwickSite each size or colour can have its own photos, so customers see the exact colour they are ordering.",
        ],
        sections: [
          {
            title: "Which photos does every product need?",
            paragraphs: [
              "Every product needs photos that answer a customer's questions before they ask: what it looks like, how big it is and what it is made of. This set covers most products:",
            ],
            bullets: [
              "A main photo of the product alone on a plain background, which is the one shown in the product grid.",
              "A photo from another angle or from the back.",
              "A close-up of the material or details, such as stitching or texture.",
              "A photo in use or being worn, to show the real look.",
              "A photo next to something of known size, such as a hand or a phone, when size matters.",
              "A photo of every colour you sell, not just one.",
            ],
          },
          {
            title: "How do you photograph products with a phone?",
            paragraphs: [
              "You don't need a professional camera or a studio. You need good light, a steady hand and the same method for every product:",
            ],
            steps: [
              "Shoot during the day next to a window, away from direct sun and yellow room lights.",
              "Use a plain one-colour background, such as a large sheet of white paper or a light wall.",
              "Wipe the phone lens and tap the product on screen to set the focus.",
              "Shoot every product from the same distance and angle, ideally square or portrait.",
              "Take several shots of each product and keep the clearest.",
              "Adjust brightness lightly, without filters that change the product's real colour.",
            ],
          },
          {
            title: "When should you use stock or AI images?",
            paragraphs: [
              "When the AI builds [your QwickSite store](/ai-store-builder), it adds starter images from a stock photo library or generated with AI, and you can add more on any plan. These images are very useful in the right places and misleading in the wrong ones:",
            ],
            table: {
              caption: "Where to use each kind of image",
              headers: ["Image type", "Use it for", "Avoid it for"],
              rows: [
                ["Your real product photo", "Product pages, the product grid and product ads", "Nothing; it is the foundation"],
                ["Stock library photo", "Banners, backgrounds and the About page", "Presenting it as your product"],
                ["AI-generated image", "Backgrounds, mood and general brand scenes", "A product shot that doesn't match the real item"],
              ],
            },
          },
          {
            title: "Why not use photos that don't match the product?",
            paragraphs: [
              "Because the customer buys the photo and then receives the product. If the colour is lighter, the material plainer or the size smaller than shown, they refuse the order at the door or ask for a return, you pay shipping twice and you lose their trust.",
              "That applies to heavily edited supplier photos, to images taken from the internet, and to AI images that flatter the product. An honest photo may sell slightly less, but it cuts refusals. More in [how to reduce cash on delivery returns](/blog/reduce-cash-on-delivery-returns).",
            ],
          },
          {
            title: "How should you show sizes and colours?",
            paragraphs: [
              "In QwickSite every size or colour is a variant with its own price, stock and photos. Use that: when a customer picks green, they see the green item, not the red one you photographed first. It means fewer questions in your messages and fewer wrong orders. The setup is in the guide to [adding sizes and colours to products](/blog/product-variants-sizes-colors).",
            ],
          },
          {
            title: "What file size and storage should you plan for?",
            paragraphs: [
              "An original phone photo is usually far larger than a store needs. Shrink photos before uploading so pages open quickly, especially on mobile data, and keep the same shape, square or portrait, for every image.",
              "Media storage depends on the plan: 25 MB on Free, 250 MB on Starter, 1 GB on Growth and 5 GB on Business. Light images save space and improve the experience on phones, as the guide to [a mobile-friendly online store](/blog/mobile-friendly-online-store) explains.",
            ],
          },
          {
            title: "What is a share image, and why does it matter?",
            paragraphs: [
              "The share image is the picture that appears when someone sends your store link on WhatsApp or Facebook. In QwickSite you set a title, description and share image for each page and each language. Choose a clear photo of your best product or of the brand, so the link looks inviting when it travels between customers.",
            ],
          },
          {
            title: "Do you need a paid plan for more photos?",
            paragraphs: [
              "Stock and AI-generated images are on every plan; what changes is media storage. The free plan suits a handful of products, and Starter, EGP 549 (USD 25) a month at the time of writing, gives you 250 MB and up to 100 products. Details are on the [pricing page](/pricing).",
            ],
          },
        ],
        faqs: [
          {
            question: "How do I photograph products with my phone?",
            answer:
              "Shoot in daylight next to a window on a plain one-colour background, and keep the phone at the same distance and angle for every product. Take a main photo, other angles and a close-up of the material, without filters that change the colour.",
          },
          {
            question: "Can I use photos from the internet for my products?",
            answer:
              "It is better not to. Internet photos may be protected by copyright and often don't match the item you ship, which increases returns. Use your own photos for products and stock images only for banners and backgrounds.",
          },
          {
            question: "Should I make product photos with AI?",
            answer:
              "Use AI for backgrounds, banners and brand mood, not for the product shot itself. A generated product image that doesn't match the real item leaves customers feeling misled on delivery and increases refusals and returns.",
          },
          {
            question: "What is the best background for product photos?",
            answer:
              "A plain, light, single-colour background, such as a large white sheet of paper or a light wall, because it shows the product's colour as it is and keeps the product grid tidy. Use the same background for every product where you can.",
          },
          {
            question: "How many photos should each product have?",
            answer:
              "There is no fixed number, but cover what customers ask about: a main photo, another angle, a close-up of the material, a photo in use and one for each colour. Keep an eye on your plan's media storage.",
          },
        ],
        keywords: [
          "product photos for online store",
          "product photography with phone",
          "ai product images",
          "stock photos for online store",
          "product photo background",
        ],
      },
    },
  },
];
