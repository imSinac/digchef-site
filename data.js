const dynamicCategories = [
  {
    "id": "همه",
    "title": "همه"
  },
  {
    "id": "stew",
    "title": "خورشت"
  },
  {
    "id": "rice",
    "title": "پلو"
  },
  {
    "id": "kebab",
    "title": "کباب"
  },
  {
    "id": "patties-cutlets",
    "title": "کوکو و کتلت"
  },
  {
    "id": "soup-ash",
    "title": "آش و سوپ"
  },
  {
    "id": "appetizer",
    "title": "پیش‌غذا"
  },
  {
    "id": "salad-pickle",
    "title": "سالاد و ترشی"
  },
  {
    "id": "bread",
    "title": "نان"
  },
  {
    "id": "dessert-sweet",
    "title": "دسر و شیرینی"
  },
  {
    "id": "breakfast",
    "title": "صبحانه"
  },
  {
    "id": "drink",
    "title": "نوشیدنی"
  }
];
const recipesData = [
  {
    "id": 16,
    "slug": "spinach-lentil-soup",
    "title": "عدسی با اسفناج یونانی",
    "category": "soup-ash",
    "catName": "آش و سوپ",
    "prepTime": "۲۰ دقیقه",
    "cookTime": "۷۵ دقیقه",
    "difficulty": "آسان",
    "calories": "۳۱۰ کالری",
    "defaultServings": 3,
    "featured": false,
    "image": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/images/spinach-lentil-soup.webp",
    "ingredients": [
      {
        "id": 1,
        "name": "عدس",
        "amount": 100.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 2,
        "name": "سیب‌زمینی متوسط",
        "amount": 1.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 3,
        "name": "پیاز بزرگ",
        "amount": 1.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 4,
        "name": "سیر",
        "amount": 5.0,
        "unit": "حبه",
        "fixed": false
      },
      {
        "id": 5,
        "name": "اسفناج تازه",
        "amount": 200.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 6,
        "name": "روغن",
        "amount": 5.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 7,
        "name": "آبغوره",
        "amount": 0.25,
        "unit": "لیوان",
        "fixed": false
      },
      {
        "id": 8,
        "name": "آب",
        "amount": 5.0,
        "unit": "لیوان",
        "fixed": false
      },
      {
        "id": 9,
        "name": "زردچوبه",
        "amount": 1.0,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 10,
        "name": "پودر تخم گشنیز",
        "amount": 1.0,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 11,
        "name": "ادویه کاری",
        "amount": 0.5,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 12,
        "name": "فلفل سیاه",
        "amount": 0.25,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 13,
        "name": "گلپر",
        "amount": 0.25,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 14,
        "name": "نمک",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      }
    ],
    "steps": [
      {
        "title": "مرحله اول: پختن عدس و سیب‌زمینی",
        "text": "عدس‌هایی را که از ۳ ساعت قبل خیس کرده‌اید آبکش کنید و به همراه یک عدد سیب‌زمینی چهارقاچ شده، ۲ لیوان آب، یک قاشق چای‌خوری نمک و نصف قاشق چای‌خوری زردچوبه داخل قابلمه بریزید و با حرارت ملایم به مدت ۴۵ دقیقه بپزید تا کاملاً نرم شوند.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/spinach-lentil-soup-step-1.wav"
      },
      {
        "title": "مرحله دوم: تفت دادن پیاز و سیر",
        "text": "یک پیاز درشت را خیلی ریز نگینی و ساطوری کنید و با ۵ قاشق غذاخوری روغن روی حرارت ملایم حدود ۲ دقیقه تفت دهید تا سبک شود، سپس ۵ حبه سیر رنده شده را به همراه بقیه ادویه‌ها شامل زردچوبه، فلفل سیاه، گلپر، پودر تخم گشنیز و ادویه کاری اضافه کنید و ۳۰ ثانیه دیگر تفت دهید تا عطر ادویه‌ها آزاد شود.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/spinach-lentil-soup-step-2.wav"
      },
      {
        "title": "مرحله سوم: پختن اسفناج‌ها",
        "text": "اسفناج‌های شسته و خرد شده را به مخلوط پیاز و سیر اضافه کنید، درب تابه را بگذارید تا ۵ دقیقه بماند و حجم آن کم شود، سپس درب تابه را بردارید و ۳ دقیقه دیگر با شعله متوسط تفت دهید تا آب اسفناج کشیده شده و کمی سرخ شود.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/spinach-lentil-soup-step-3.wav"
      },
      {
        "title": "مرحله چهارم: له کردن سیب‌زمینی و ترکیب مواد",
        "text": "سیب‌زمینی‌های پخته شده داخل قابلمه عدس را با پشت قاشق یا گوشت‌کوب دستی به خوبی له کنید تا عدسی لعاب بیندازد، سپس مخلوط اسفناج تفت داده شده را به قابلمه اضافه کرده و هم بزنید.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/spinach-lentil-soup-step-4.wav"
      },
      {
        "title": "مرحله پنجم: جا افتادن عدسی",
        "text": "یک‌چهارم لیوان آبغوره را به همراه ۲ تا ۳ لیوان آب جوش و مقدار کافی نمک به قابلمه اضافه کنید، درب آن را ببندید و اجازه دهید عدسی به مدت ۳۰ دقیقه روی شعله ملایم بپزد و جا بیفتد تا آماده سرو شود.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/spinach-lentil-soup-step-5.wav"
      }
    ]
  },
  {
    "id": 15,
    "slug": "pumpkin-baklava-dessert",
    "title": "دسر باقلوایی کدو حلوایی",
    "category": "dessert-sweet",
    "catName": "دسر و شیرینی",
    "prepTime": "۲۰ دقیقه",
    "cookTime": "۳۰ دقیقه",
    "difficulty": "آسان",
    "calories": "۲۲۰ کالری",
    "defaultServings": 6,
    "featured": false,
    "image": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/images/pumpkin-baklava-dessert.webp",
    "ingredients": [
      {
        "id": 1,
        "name": "کدو حلوایی",
        "amount": 500.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 2,
        "name": "آب",
        "amount": 1.0,
        "unit": "لیوان",
        "fixed": false
      },
      {
        "id": 3,
        "name": "پودر ژلاتین",
        "amount": 2.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 4,
        "name": "شکر",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 5,
        "name": "گلاب",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 6,
        "name": "وانیل",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 7,
        "name": "پودر پسته (برای تزیین)",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      }
    ],
    "steps": [
      {
        "title": "مرحله اول: پختن کدو حلوایی",
        "text": "کدو حلوایی‌ها را پوست بگیرید و برش بزنید، سپس آن‌ها را داخل تابه بچینید و یک لیوان آب روی آن‌ها بریزید و درب تابه را بگذارید تا با حرارت ملایم کاملاً بپزند و نرم شوند.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/pumpkin-baklava-dessert-step-1.wav"
      },
      {
        "title": "مرحله دوم: حل کردن پودر ژلاتین",
        "text": "پودر ژلاتین را داخل یک لیوان بریزید و به روش بن‌ماری روی بخار کتری یا سماور قرار دهید تا کاملاً شفاف و روان شود.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/pumpkin-baklava-dessert-step-2.wav"
      },
      {
        "title": "مرحله سوم: مخلوط کردن مواد دسر",
        "text": "کدو حلوایی‌های پخته شده را به همراه وانیل، شکر، گلاب و ژلاتین حل شده داخل مخلوط‌کن بریزید و خوب میکس کنید تا یک پوره کاملاً صاف و یکدست به دست آید.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/pumpkin-baklava-dessert-step-3.wav"
      },
      {
        "title": "مرحله چهارم: قالب‌گیری و خنک کردن",
        "text": "داخل قالب یا ظرف مورد نظرتان نایلون فریزر پهن کنید، مایه دسر را داخل آن بریزید و به مدت چند ساعت در یخچال قرار دهید تا کاملاً ببندد و سفت شود.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/pumpkin-baklava-dessert-step-4.wav"
      },
      {
        "title": "مرحله پنجم: برش زدن و تزیین نهایی",
        "text": "دسر آماده شده را به آرامی از قالب خارج کنید و در ظرف سرو بگذارید، سپس به اندازه دلخواه برش بزنید و روی آن را با پودر پسته تزیین کرده و نوش جان کنید.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/pumpkin-baklava-dessert-step-5.wav"
      }
    ]
  },
  {
    "id": 14,
    "slug": "flourless-banana-oat-pancake",
    "title": "پنکیک موز و جو دوسر فوری بدون آرد",
    "category": "breakfast",
    "catName": "صبحانه",
    "prepTime": "۵ دقیقه",
    "cookTime": "۱۵ دقیقه",
    "difficulty": "آسان",
    "calories": "۲۸۰ کالری",
    "defaultServings": 2,
    "featured": false,
    "image": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/images/flourless-banana-oat-pancake.webp",
    "ingredients": [
      {
        "id": 1,
        "name": "موز",
        "amount": 3.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 2,
        "name": "تخم‌مرغ",
        "amount": 3.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 3,
        "name": "جو دوسر پرک",
        "amount": 2.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 4,
        "name": "روغن زیتون",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 5,
        "name": "عسل (برای تزیین)",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      }
    ],
    "steps": [
      {
        "title": "مرحله اول: آماده کردن موزها",
        "text": "دو عدد از موزها را به صورت حلقه‌ای برش بزنید و کنار بگذارید، سپس سومین موز را با چنگال به خوبی له کنید تا کاملاً پوره شود.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/flourless-banana-oat-pancake-step-1.wav"
      },
      {
        "title": "مرحله دوم: مخلوط کردن مواد خمیر",
        "text": "موز له شده را داخل یک کاسه بریزید، سه عدد تخم‌مرغ را به آن اضافه کنید و با چنگال خوب هم بزنید تا یکدست شوند، سپس دو قاشق غذاخوری جو دوسر پرک را اضافه کرده و دوباره مخلوط کنید.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/flourless-banana-oat-pancake-step-2.wav"
      },
      {
        "title": "مرحله سوم: چیدن موزها در تابه",
        "text": "کف یک تابه نچسب را با قلم‌مو کمی روغن زیتون بمالید تا تمام سطح آن چرب شود، سپس حلقه‌های موز برش‌خورده را به صورت مرتب کف تابه بچینید.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/flourless-banana-oat-pancake-step-3.wav"
      },
      {
        "title": "مرحله چهارم: پختن پنکیک",
        "text": "مخلوط تخم‌مرغ و جو دوسر را روی حلقه‌های موز داخل تابه بریزید، درب تابه را بگذارید و اجازه دهید با حرارت ملایم به مدت ۱۰ دقیقه بپزد و خودش را بگیرد.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/flourless-banana-oat-pancake-step-4.wav"
      },
      {
        "title": "مرحله پنجم: برگرداندن و سرو",
        "text": "پنکیک را با کمک یک بشقاب به آرامی برگردانید تا طرف دیگر آن هم طلایی شود، دوباره درب تابه را بگذارید و ۵ دقیقه دیگر صبر کنید تا کامل بپزد، سپس در ظرف سرو بکشید و روی آن عسل بریزید.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/flourless-banana-oat-pancake-step-5.wav"
      }
    ]
  },
  {
    "id": 13,
    "slug": "french-puff-pastry-cream-dessert",
    "title": "شیرینی ناپلئونی کرم‌دار فرانسوی با دمنوش میوه‌ای",
    "category": "dessert-sweet",
    "catName": "دسر و شیرینی",
    "prepTime": "۴۵ دقیقه",
    "cookTime": "۲۵ دقیقه",
    "difficulty": "متوسط",
    "calories": "۳۸۰ کالری",
    "defaultServings": 7,
    "featured": false,
    "image": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/images/french-puff-pastry-cream-dessert.webp",
    "ingredients": [
      {
        "id": 1,
        "name": "خمیر هزارلا",
        "amount": 400.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 2,
        "name": "سیب",
        "amount": 1.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 3,
        "name": "پرتقال",
        "amount": 1.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 4,
        "name": "دارچین",
        "amount": 4.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 5,
        "name": "نعنا تازه",
        "amount": 10.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 6,
        "name": "عسل",
        "amount": 40.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 7,
        "name": "چای کیسه‌ای",
        "amount": 2.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 8,
        "name": "آب جوش",
        "amount": 400.0,
        "unit": "میلی‌لیتر",
        "fixed": false
      },
      {
        "id": 9,
        "name": "زرده تخم‌مرغ",
        "amount": 2.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 10,
        "name": "شکر",
        "amount": 50.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 11,
        "name": "نشاسته",
        "amount": 25.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 12,
        "name": "شیر",
        "amount": 250.0,
        "unit": "میلی‌لیتر",
        "fixed": false
      },
      {
        "id": 13,
        "name": "خامه صبحانه یا قنادی",
        "amount": 250.0,
        "unit": "میلی‌لیتر",
        "fixed": false
      },
      {
        "id": 14,
        "name": "پودر قند (برای تزیین)",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      }
    ],
    "steps": [
      {
        "title": "مرحله اول: برش دادن و فرم‌دهی خمیر هزارلا",
        "text": "خمیر هزارلا را روی میز کار پهن کنید و با کمک یک درب قابلمه بزرگ، یک دایره بزرگ از آن ببرید، سپس با یک کاتر گرد کوچک، هفت دایره کوچک داخل دایره بزرگ برش بزنید و اطراف دایره‌ها را با چنگال سوراخ کنید.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/french-puff-pastry-cream-dessert-step-1.wav"
      },
      {
        "title": "مرحله دوم: طرح انداختن و پخت خمیر",
        "text": "روی دایره‌های کوچک برش‌خورده را با گوشت‌کوب شبکه‌ای فشار دهید تا طرح زیبای شبکه‌ای روی آن‌ها بیفتد، سپس خمیر را همراه با کاغذ روغنی به سینی فر منتقل کنید و به مدت ۲۰ دقیقه در فر از پیش گرم شده با دمای ۱۸۰ درجه سانتی‌گراد بپزید.",
        "audio": ""
      },
      {
        "title": "مرحله سوم: دم کردن چای میوه‌ای معطر",
        "text": "سیب و پرتقال را خرد کنید و داخل قوری بریزید، سپس دارچین، نعنا تازه، عسل و دو عدد چای کیسه‌ای را به همراه ۴۰۰ میلی‌لیتر آب جوش به آن‌ها اضافه کنید و بگذارید تا دمنوش خوش‌عطر شما دم بکشد.",
        "audio": ""
      },
      {
        "title": "مرحله چهارم: آماده کردن کرم پاتیسیر",
        "text": "داخل یک شیرجوش، دو عدد زرده تخم‌مرغ را با شکر خوب هم بزنید تا یکدست شود، سپس نشاسته، شیر و خامه را اضافه کنید و روی حرارت ملایم مدام هم بزنید تا کرم به غلظت مناسب برسد و بجوشد.",
        "audio": ""
      },
      {
        "title": "مرحله پنجم: خنک کردن کرم",
        "text": "کرم غلیظ شده را داخل یک کاسه بریزید، روی سطح آن را با سلفون طوری بپوشانید که سلفون کاملاً به کرم بچسبد تا رویه نبندد و به مدت ۳۰ دقیقه کنار بگذارید تا کاملاً خنک شود.",
        "audio": ""
      },
      {
        "title": "مرحله ششم: پر کردن شیرینی‌ها با کرم",
        "text": "کرم خنک شده را داخل قیف قنادی بریزید و دایره‌های پخته شده خمیر هزارلا را از حلقه بیرونی جدا کنید، سپس با ماسوره قیف از کناره هر شیرینی، داخل آن‌ها را پر از کرم خوشمزه کنید.",
        "audio": ""
      },
      {
        "title": "مرحله هفتم: تزیین نهایی و سرو",
        "text": "حلقه بزرگ خمیر را در ظرف سرو بگذارید و شیرینی‌های کرم‌دار را دوباره داخل حفره‌های آن بچینید، در نهایت روی تمام شیرینی‌ها پودر قند الک کنید و همراه با دمنوش میوه‌ای گرم نوش جان کنید.",
        "audio": ""
      }
    ]
  },
  {
    "id": 12,
    "slug": "nostalgic-60s-bulky-bread",
    "title": "نان بولکی نوستالژیک دهه ۶۰",
    "category": "bread",
    "catName": "نان",
    "prepTime": "۱۳۵ دقیقه",
    "cookTime": "۱۰ دقیقه",
    "difficulty": "متوسط",
    "calories": "۳۱۰ کالری",
    "defaultServings": 6,
    "featured": true,
    "image": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/images/nostalgic-60s-bulky-bread.webp",
    "ingredients": [
      {
        "id": 1,
        "name": "آرد سفید گندم (با ۱۰ درصد پروتئین)",
        "amount": 500.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 2,
        "name": "آب ولرم",
        "amount": 360.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 3,
        "name": "شکر",
        "amount": 12.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 4,
        "name": "نمک",
        "amount": 10.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 5,
        "name": "پودر خمیرمایه فوری",
        "amount": 5.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 6,
        "name": "آرد با پروتئین بالا (برای باز کردن خمیر)",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 7,
        "name": "آب (برای مرطوب کردن روی خمیر)",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      }
    ],
    "steps": [
      {
        "title": "مرحله اول: مخلوط کردن مواد خشک",
        "text": "داخل یک کاسه بزرگ، آرد سفید گندم، شکر، نمک و پودر خمیرمایه فوری را بریزید و خوب با هم مخلوط کنید تا کاملاً یکدست شوند.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/nostalgic-60s-bulky-bread-step-1.wav"
      },
      {
        "title": "مرحله دوم: اضافه کردن آب ولرم",
        "text": "ابتدا نصف آب ولرم را به آرد اضافه کنید و هم بزنید تا آرد به صورت ریش‌ریش درآید، سپس باقی‌مانده آب را در سه تا چهار مرحله اضافه کرده و هر بار کمی با دست ورز دهید تا آب به خورد خمیر برود.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/nostalgic-60s-bulky-bread-step-2.wav"
      },
      {
        "title": "مرحله سوم: ورز دادن خمیر روی میز کار",
        "text": "خمیر چسبنده را روی سطح کار منتقل کنید و با تکنیک بلند کردن از وسط و تا کردن متوالی، آنقدر ورز دهید تا چسبندگی آن گرفته شود و روی خمیر کاملاً صاف و یکدست گردد.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/nostalgic-60s-bulky-bread-step-3.wav"
      },
      {
        "title": "مرحله چهارم: استراحت اول خمیر",
        "text": "خمیر صاف و یکدست را جمع کنید، روی همان میز کار بگذارید و اجازه دهید به مدت یک ساعت و نیم استراحت کند تا خوب حجم بگیرد.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/nostalgic-60s-bulky-bread-step-4.wav"
      },
      {
        "title": "مرحله پنجم: چانه‌گیری و فرم دادن نان‌ها",
        "text": "بدون اینکه پف خمیر را زیاد بگیرید، روی آن کمی آرد بپاشید و خمیر را به چانه‌های ۱۵۰ گرمی تقسیم کنید، سپس هر چانه را به شکل پاکت نامه از چهار طرف به داخل تا بزنید، لبه‌های آن را محکم به هم بدوزید و به آرامی فرم کشیده نان بولکی بدهید.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/nostalgic-60s-bulky-bread-step-5.wav"
      },
      {
        "title": "مرحله ششم: استراحت دوم و گرم کردن فر",
        "text": "خمیرهای فرم گرفته را با قسمت دوخت در زیر، داخل سینی فر پوشیده با کاغذ روغنی بچینید و به مدت ۳۰ دقیقه استراحت دهید و هم‌زمان فر را با دمای ۲۵۰ درجه سانتی‌گراد از بالا و پایین روشن کنید تا کاملاً داغ شود.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/nostalgic-60s-bulky-bread-step-6.wav"
      },
      {
        "title": "مرحله هفتم: مرطوب کردن رویه و پخت نان",
        "text": "دست خود را کمی با آب مرطوب کنید و خیلی لطیف روی خمیرها بکشید تا خال‌های زیبای پلنگی روی نان ایجاد شود، سپس سینی را در طبقه وسط فر به مدت ۸ تا ۱۰ دقیقه قرار دهید تا نان‌های پنبه‌ای و خوش‌عطر شما آماده شوند.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/nostalgic-60s-bulky-bread-step-7.wav"
      }
    ]
  },
  {
    "id": 11,
    "slug": "soft-milk-bread",
    "title": "نان شیرمال پنبه‌ای و خوشمزه",
    "category": "bread",
    "catName": "نان",
    "prepTime": "۱۰۰ دقیقه",
    "cookTime": "۲۰ دقیقه",
    "difficulty": "آسان",
    "calories": "۳۱۰ کالری",
    "defaultServings": 8,
    "featured": false,
    "image": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/images/soft-milk-bread.webp",
    "ingredients": [
      {
        "id": 1,
        "name": "آرد",
        "amount": 4.0,
        "unit": "پیمانه",
        "fixed": false
      },
      {
        "id": 2,
        "name": "شیر گرم",
        "amount": 1.0,
        "unit": "پیمانه",
        "fixed": false
      },
      {
        "id": 3,
        "name": "شکر",
        "amount": 100.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 4,
        "name": "تخم مرغ درشت",
        "amount": 1.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 5,
        "name": "کره نرم",
        "amount": 50.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 6,
        "name": "خمیرمایه فوری",
        "amount": 1.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 7,
        "name": "نمک",
        "amount": 1.0,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 8,
        "name": "زعفران دم‌کرده",
        "amount": 2.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 9,
        "name": "روغن مایع (برای چرب کردن کاسه)",
        "amount": 1.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 10,
        "name": "زرده تخم مرغ (برای رومال)",
        "amount": 1.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 11,
        "name": "زعفران دم‌کرده (برای رومال)",
        "amount": 1.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 12,
        "name": "کنجد (برای تزیین)",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      }
    ],
    "steps": [
      {
        "title": "مرحله اول: فعال کردن خمیرمایه",
        "text": "داخل یک کاسه بزرگ، شیر گرم را به همراه یک قاشق از شکر و خمیرمایه بریزید و هم بزنید تا خمیرمایه مرطوب شود، سپس درپوش آن را بگذارید و ۵ تا ۱۰ دقیقه صبر کنید تا به شکل کف درآید و عمل بیاید.",
        "audio": ""
      },
      {
        "title": "مرحله دوم: مخلوط کردن مواد اولیه",
        "text": "وقتی خمیرمایه آماده شد، کمی آن را هم بزنید و تخم مرغ هم‌دمای محیط را اضافه کنید، سپس بقیه شکر، نمک، زعفران دم‌کرده و کره نرم را داخل کاسه بریزید و خوب با هم مخلوط کنید.",
        "audio": ""
      },
      {
        "title": "مرحله سوم: اضافه کردن آرد و ورز دادن",
        "text": "آرد را کم‌کم به مواد اضافه کنید و هم بزنید تا خمیر جمع شود، سپس خمیر را حدود ۱۰ دقیقه با دست ورز دهید تا کاملاً یکدست، صاف و نرم شود و چسبندگی آن از بین برود.",
        "audio": ""
      },
      {
        "title": "مرحله چهارم: استراحت اول خمیر",
        "text": "خمیر را گرد کنید و داخل کاسه‌ای که با کمی روغن چرب کرده‌اید قرار دهید، روی آن را بپوشانید و به مدت یک ساعت در محیطی گرم بگذارید تا حجمش دو برابر شود.",
        "audio": ""
      },
      {
        "title": "مرحله پنجم: فرم دادن و بافتن نان",
        "text": "پف خمیر را بگیرید و آن را روی سطح کار به دو بخش مساوی تقسیم کنید، سپس هر بخش را به چهار چانه مساوی درآورده، آن‌ها را لوله کنید و به زیبایی ببافید.",
        "audio": ""
      },
      {
        "title": "مرحله ششم: استراحت دوم و رومال زدن",
        "text": "خمیرهای بافته شده را در سینی فر بگذارید و روی آن‌ها را بپوشانید تا ۳۰ دقیقه دیگر استراحت کنند، سپس مخلوط زرده تخم مرغ و زعفران را با برس روی نان‌ها بمالید و روی آن‌ها کنجد بپاشید.",
        "audio": ""
      },
      {
        "title": "مرحله هفتم: پخت نان شیرمال",
        "text": "سینی را در فر که از یک ربع قبل با دمای ۱۸۵ درجه سانتی‌گراد گرم شده قرار دهید و حدود ۲۰ دقیقه صبر کنید تا نان‌های پنبه‌ای و خوش‌عطر شما بپزند و طلایی شوند.",
        "audio": ""
      }
    ]
  },
  {
    "id": 10,
    "slug": "oven-baked-kofta-skewers-with-potatoes",
    "title": "کباب کوفته سیخی با سیب‌زمینی در فر",
    "category": "kebab",
    "catName": "کباب",
    "prepTime": "۲۵ دقیقه",
    "cookTime": "۴۰ دقیقه",
    "difficulty": "آسان",
    "calories": "۵۲۰ کالری",
    "defaultServings": 4,
    "featured": true,
    "image": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/images/oven-baked-kofta-skewers-with-potatoes.webp",
    "ingredients": [
      {
        "id": 1,
        "name": "گوشت چرخ‌کرده",
        "amount": 500.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 2,
        "name": "پودر سوخاری",
        "amount": 1.0,
        "unit": "استکان",
        "fixed": false
      },
      {
        "id": 3,
        "name": "پیاز رنده‌شده",
        "amount": 1.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 4,
        "name": "تخم‌مرغ",
        "amount": 1.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 5,
        "name": "پودر زیره",
        "amount": 1.0,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 6,
        "name": "پودر پاپریکا",
        "amount": 1.0,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 7,
        "name": "فلفل سیاه",
        "amount": 1.0,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 8,
        "name": "جعفری خردشده",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 9,
        "name": "نمک",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 10,
        "name": "سیب‌زمینی بزرگ",
        "amount": 4.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 11,
        "name": "فلفل سبز",
        "amount": 3.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 12,
        "name": "گوجه‌فرنگی",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 13,
        "name": "رب گوجه‌فرنگی",
        "amount": 1.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 14,
        "name": "آب",
        "amount": 1.5,
        "unit": "لیوان",
        "fixed": false
      },
      {
        "id": 15,
        "name": "سیر رنده‌شده",
        "amount": 2.0,
        "unit": "حبه",
        "fixed": false
      },
      {
        "id": 16,
        "name": "آویشن",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 17,
        "name": "پول بیبر (فلفل قرمز پرک)",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 18,
        "name": "روغن مایع (برای سس)",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 19,
        "name": "روغن مایع (برای سیب‌زمینی)",
        "amount": 4.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 20,
        "name": "پودر پاپریکا (برای سیب‌زمینی)",
        "amount": 1.0,
        "unit": "قاشق مرباخوری",
        "fixed": false
      },
      {
        "id": 21,
        "name": "آویشن (برای سیب‌زمینی)",
        "amount": 1.0,
        "unit": "قاشق مرباخوری",
        "fixed": false
      }
    ],
    "steps": [
      {
        "title": "مرحله اول: آماده کردن مایه کوفته",
        "text": "ابتدا تمام مواد لازم برای کوفته شامل گوشت چرخ‌کرده، پودر سوخاری، پیاز رنده‌شده، تخم‌مرغ، جعفری خردشده و ادویه‌ها را داخل یک کاسه بزرگ بریز و خوب ورز بده، سپس از مایه کوفته تکه‌های کوچکی بردار و آن‌ها را به شکل کوفته‌های گرد دربیار.",
        "audio": ""
      },
      {
        "title": "مرحله دوم: به سیخ کشیدن کوفته‌ها و سبزیجات",
        "text": "سیخ‌های چوبی را از قبل مدتی در آب خیس کن تا در فر نسوزند، سپس کوفته‌های گرد، تکه فلفل‌های سبز و گوجه‌فرنگی‌ها را یکی‌درمیان و به صورت مرتب به سیخ بکش.",
        "audio": ""
      },
      {
        "title": "مرحله سوم: مزه‌دار کردن سیب‌زمینی‌ها",
        "text": "سیب‌زمینی‌ها را با ضخامت متوسط ورقه‌ای یا خلالی درشت برش بزن و داخل یک ظرف بزرگ بریز، سپس روغن مایع، پودر پاپریکا، آویشن و نمک را به آن‌ها اضافه کن و حسابی زیر و رو کن تا تمام سیب‌زمینی‌ها به ادویه آغشته شوند.",
        "audio": ""
      },
      {
        "title": "مرحله چهارم: چیدن مواد در سینی فر",
        "text": "سیب‌زمینی‌های مزه‌دارشده را در اطراف و کناره‌های سینی فر بچین و سیخ‌های کوفته را هم به زیبایی در قسمت میانی سینی قرار بده.",
        "audio": ""
      },
      {
        "title": "مرحله پنجم: تهیه سس و پخت در فر",
        "text": "رب گوجه‌فرنگی، آب، سیر رنده‌شده، کمی روغن مایع، آویشن، پاپریکا و پول بیبر را در ظرفی با هم مخلوط کن تا سسی یکدست به دست بیاید و آن را روی کوفته‌ها و سبزیجات بریز، در نهایت سینی را در فر از قبل گرم‌شده با دمای ۱۸۰ درجه سانتی‌گراد قرار بده تا کوفته‌ها و سیب‌زمینی‌ها کاملاً بپزند و روی آن‌ها طلایی و خوش‌رنگ شود.",
        "audio": ""
      }
    ]
  },
  {
    "id": 9,
    "slug": "lentil-potato-omelette",
    "title": "املت عدس و سیب‌زمینی خوشمزه",
    "category": "breakfast",
    "catName": "صبحانه",
    "prepTime": "۱۵ دقیقه",
    "cookTime": "۴۵ دقیقه",
    "difficulty": "آسان",
    "calories": "۳۵۰ کالری",
    "defaultServings": 3,
    "featured": false,
    "image": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/images/lentil-potato-omelette.webp",
    "ingredients": [
      {
        "id": 1,
        "name": "عدس",
        "amount": 100.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 2,
        "name": "گلپر",
        "amount": 1.0,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 3,
        "name": "سیب‌زمینی متوسط",
        "amount": 2.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 4,
        "name": "پیاز بنفش",
        "amount": 1.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 5,
        "name": "روغن مایع",
        "amount": 5.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 6,
        "name": "زردچوبه",
        "amount": 1.0,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 7,
        "name": "فلفل سیاه",
        "amount": 0.5,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 8,
        "name": "پاپریکا",
        "amount": 1.0,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 9,
        "name": "پودر زنجبیل",
        "amount": 0.25,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 10,
        "name": "رب گوجه‌فرنگی",
        "amount": 1.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 11,
        "name": "نمک",
        "amount": 1.0,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 12,
        "name": "تخم‌مرغ",
        "amount": 3.0,
        "unit": "عدد",
        "fixed": false
      }
    ],
    "steps": [
      {
        "title": "مرحله اول: پختن عدس با گلپر",
        "text": "عدس پاک‌شده و شسته را همراه با یک تا یک و نیم لیوان آب و یک قاشق چای‌خوری گلپر داخل قابلمه بریز و بگذار روی شعله ملایم حدود سی تا چهل و پنج دقیقه بپزد تا کاملاً نرم شود.",
        "audio": ""
      },
      {
        "title": "مرحله دوم: سرخ کردن سیب‌زمینی نگینی",
        "text": "سیب‌زمینی‌ها را به شکل نگینی ریز خرد کن و داخل تابه با روغن داغ و شعله متوسط تفت بده و در تابه را ببند تا یکنواخت و خوش‌رنگ سرخ شوند.",
        "audio": ""
      },
      {
        "title": "مرحله سوم: اضافه کردن پیاز",
        "text": "پیاز نگینی خردشده را به سیب‌زمینی‌های سرخ‌شده اضافه کن، هم بزن و در تابه را به مدت پنج دقیقه ببند تا پیاز سبک و نرم شود.",
        "audio": ""
      },
      {
        "title": "مرحله چهارم: تفت دادن ادویه‌ها و رب",
        "text": "زردچوبه، فلفل سیاه، پاپریکا و پودر زنجبیل را به مواد اضافه کن و حدود یک دقیقه تفت بده تا عطرشان آزاد شود، سپس رب گوجه‌فرنگی را جداگانه تفت بده تا رنگ باز کند و با بقیه مواد مخلوط کن.",
        "audio": ""
      },
      {
        "title": "مرحله پنجم: افزودن عدس و تخم‌مرغ",
        "text": "عدس پخته‌شده و نمک را داخل تابه بریز و مخلوط کن، در نهایت تخم‌مرغ‌ها را روی مواد بشکن، خوب هم بزن تا یکدست شوند و در تابه را به مدت پنج دقیقه با شعله ملایم ببند تا تخم‌مرغ‌ها کاملاً بپزند.",
        "audio": ""
      }
    ]
  },
  {
    "id": 8,
    "slug": "zanjan-tea-bread",
    "title": "نان چای زنجان",
    "category": "dessert-sweet",
    "catName": "دسر و شیرینی",
    "prepTime": "۷۵ دقیقه",
    "cookTime": "۲۵ دقیقه",
    "difficulty": "آسان",
    "calories": "۲۲۰ کالری",
    "defaultServings": 20,
    "featured": false,
    "image": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/images/zanjan-tea-bread.webp",
    "ingredients": [
      {
        "id": 1,
        "name": "تخم‌مرغ متوسط",
        "amount": 2.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 2,
        "name": "وانیل",
        "amount": 0.5,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 3,
        "name": "شکر",
        "amount": 200.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 4,
        "name": "شیر ولرم",
        "amount": 120.0,
        "unit": "میلی‌لیتر",
        "fixed": false
      },
      {
        "id": 5,
        "name": "روغن مایع پخت‌وپز",
        "amount": 100.0,
        "unit": "میلی‌لیتر",
        "fixed": false
      },
      {
        "id": 6,
        "name": "گلاب",
        "amount": 3.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 7,
        "name": "پودر هل",
        "amount": 1.0,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 8,
        "name": "آرد سفید",
        "amount": 500.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 9,
        "name": "بیکینگ‌پودر",
        "amount": 1.0,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 10,
        "name": "خمیر مایه فوری",
        "amount": 4.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 11,
        "name": "زرده تخم‌مرغ (برای رومال)",
        "amount": 2.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 12,
        "name": "زعفران دم‌کرده غلیظ (برای رومال)",
        "amount": 0.5,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 13,
        "name": "وانیل (برای رومال)",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 14,
        "name": "کنجد",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      }
    ],
    "steps": [
      {
        "title": "مرحله اول: آماده کردن پایه تخم‌مرغی",
        "text": "ابتدا دو عدد تخم‌مرغ هم‌دمای محیط را داخل کاسه‌ای بشکن و رگه‌های سفیدش را جدا کن، سپس وانیل و ۲۰۰ گرم شکر را اضافه کرده و خوب هم بزن تا مواد کاملاً کرمی، کش‌دار و حجیم شوند و در میانه کار هم حتماً کاسه را دورگیری کن تا بوی زهم تخم‌مرغ از بین برود.",
        "audio": ""
      },
      {
        "title": "مرحله دوم: افزودن مایعات و عطرها",
        "text": "حالا شیر ولرم، روغن مایع پخت‌وپز، سه قاشق گلاب و یک قاشق چای‌خوری پر پودر هل را به مواد اضافه کن و برای چند ثانیه هم بزن تا تمام مواد به خوبی با هم ترکیب و یکدست شوند.",
        "audio": ""
      },
      {
        "title": "مرحله سوم: مخلوط کردن آرد و عمل‌آوری خمیر",
        "text": "سه پیمانه از آرد را به همراه بیکینگ‌پودر روی مواد الک کن و خمیر مایه فوری را هم بریز، سپس بقیه آرد را کم‌کم و با احتیاط اضافه کن تا خمیری لطیف به دست بیاید که کمی به دست تمیز بچسبد، در نهایت روی ظرف را بپوشان و بگذار خمیر به مدت یک ساعت در دمای محیط استراحت کند.",
        "audio": ""
      },
      {
        "title": "مرحله چهارم: شکل دادن و رومال زدن خمیر",
        "text": "پس از استراحت، از خمیر چانه‌های ۵۰ گرمی به اندازه یک نارنگی کوچک بردار، آن‌ها را گرد کن و شبیه کتلت با ضخامت حدود نیم سانتی‌متر روی کاغذ روغنی پهن کن، سپس مخلوط زرده تخم‌مرغ، وانیل و زعفران دم‌کرده غلیظ را روی آن‌ها بمال طوری که به کف سینی شره نکند و بلافاصله با چنگال رویشان طرح بینداز و در صورت تمایل کنجد بپاش.",
        "audio": ""
      },
      {
        "title": "مرحله پنجم: پختن نان چای",
        "text": "سینی را در فر از قبل گرم‌شده با دمای ۱۸۰ درجه سانتی‌گراد به مدت ۲۰ دقیقه بگذار و در آخر ۵ دقیقه گریل بالا را روشن کن تا روی شیرینی‌ها طلایی شود، یا اگر از فر دست‌ساز روی گاز استفاده می‌کنی اجازه بده ۵ تا ۷ دقیقه بیشتر بمانند تا کاملاً مغزپخت و خوش‌رنگ شوند و پس از چند دقیقه خنک شدن از کاغذ روغنی جدا کن.",
        "audio": ""
      }
    ]
  },
  {
    "id": 7,
    "slug": "japanese-lemon-cake",
    "title": "کیک لیمویی ژاپنی لطیف و پف‌دار",
    "category": "dessert-sweet",
    "catName": "دسر و شیرینی",
    "prepTime": "۱۵ دقیقه",
    "cookTime": "۴۵ دقیقه",
    "difficulty": "آسان",
    "calories": "۳۱۰ کالری",
    "defaultServings": 8,
    "featured": false,
    "image": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/images/japanese-lemon-cake.webp",
    "ingredients": [
      {
        "id": 1,
        "name": "تخم‌مرغ",
        "amount": 3.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 2,
        "name": "شکر",
        "amount": 150.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 3,
        "name": "نمک",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 4,
        "name": "وانیل",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 5,
        "name": "روغن مایع",
        "amount": 120.0,
        "unit": "میلی‌لیتر",
        "fixed": false
      },
      {
        "id": 6,
        "name": "ماست",
        "amount": 150.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 7,
        "name": "پوست لیموی رنده‌شده",
        "amount": 1.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 8,
        "name": "آب لیموی تازه",
        "amount": 1.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 9,
        "name": "آرد سفید",
        "amount": 250.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 10,
        "name": "بیکینگ‌پودر",
        "amount": 15.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 11,
        "name": "شکر (برای میانی)",
        "amount": 1.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 12,
        "name": "پودر نارگیل",
        "amount": 2.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 13,
        "name": "گردوی خردشده",
        "amount": 1.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 14,
        "name": "مربای توت‌فرنگی",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      },
      {
        "id": 15,
        "name": "پودر نارگیل (برای تزیین)",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      }
    ],
    "steps": [
      {
        "title": "مرحله اول: هم زدن تخم‌مرغ و شکر",
        "text": "ابتدا تخم‌مرغ‌ها، ۱۵۰ گرم شکر، کمی نمک و مقداری وانیل را داخل کاسه‌ای بریز و حسابی هم بزن تا یک مخلوط کرمی، روشن و یکدست به دست بیاید.",
        "audio": ""
      },
      {
        "title": "مرحله دوم: افزودن مواد تر و طعم‌دهنده‌ها",
        "text": "حالا روغن مایع و ماست را به مخلوط تخم‌مرغی اضافه کن و هم بزن، سپس پوست رنده‌شده یک لیمو و آب آن را هم داخل مواد بریز تا عطر بی‌نظیر لیمو به خورد مایه کیک برود.",
        "audio": ""
      },
      {
        "title": "مرحله سوم: الک کردن و افزودن آرد",
        "text": "آرد و بیکینگ‌پودر را در دو مرحله روی مواد الک کن و به آرامی مخلوط کن تا گلوله‌ای باقی نماند و مایه کیک نرم و لطیف شود.",
        "audio": ""
      },
      {
        "title": "مرحله چهارم: آماده‌سازی مغز میانی و قالب",
        "text": "در یک پیاله کوچک، یک قاشق شکر، دو قاشق پودر نارگیل و یک قاشق گردوی خردشده را با هم مخلوط کن و یک قالب ۲۴ سانتی‌متری را با کره چرب کرده و کمی آردپاشی کن.",
        "audio": ""
      },
      {
        "title": "مرحله پنجم: ریختن مایه کیک در قالب",
        "text": "نیمی از مایه کیک را کف قالب بریز و صاف کن، سپس مخلوط نارگیل و گردو را روی آن بپاش و در نهایت بقیه مایه کیک را طوری روی مواد بریز که روی آن را بپوشاند.",
        "audio": ""
      },
      {
        "title": "مرحله ششم: پخت و تزیین نهایی",
        "text": "قالب را در فر از قبل گرم‌شده با دمای ۱۸۰ درجه سانتی‌گراد به مدت ۴۰ تا ۴۵ دقیقه بگذار تا بپزد و پس از خنک شدن، روی کیک را با مربای توت‌فرنگی و پودر نارگیل تزیین و نوش جان کن.",
        "audio": ""
      }
    ]
  },
  {
    "id": 4,
    "slug": "homemade-yazdi-cake",
    "title": "کیک یزدی خانگی بدون نیاز به جوش شیرین",
    "category": "dessert-sweet",
    "catName": "دسر و شیرینی",
    "prepTime": "۲۰ دقیقه",
    "cookTime": "۱۵ دقیقه",
    "difficulty": "آسان",
    "calories": "۲۱۰ کالری",
    "defaultServings": 12,
    "featured": false,
    "image": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/images/homemade-yazdi-cake.webp",
    "ingredients": [
      {
        "id": 1,
        "name": "آرد قنادی",
        "amount": 250.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 2,
        "name": "روغن مایع",
        "amount": 0.66,
        "unit": "پیمانه",
        "fixed": false
      },
      {
        "id": 3,
        "name": "ماست غلیظ و پرچرب",
        "amount": 150.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 4,
        "name": "شکر",
        "amount": 200.0,
        "unit": "گرم",
        "fixed": false
      },
      {
        "id": 5,
        "name": "تخم‌مرغ",
        "amount": 3.0,
        "unit": "عدد",
        "fixed": false
      },
      {
        "id": 6,
        "name": "بیکینگ پودر",
        "amount": 1.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 7,
        "name": "وانیل",
        "amount": 0.25,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 8,
        "name": "عسل",
        "amount": 1.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 9,
        "name": "گلاب",
        "amount": 1.0,
        "unit": "قاشق غذاخوری",
        "fixed": false
      },
      {
        "id": 10,
        "name": "پودر هل",
        "amount": 0.5,
        "unit": "قاشق چای‌خوری",
        "fixed": false
      },
      {
        "id": 11,
        "name": "کنجد",
        "amount": 0.0,
        "unit": "به میزان لازم",
        "fixed": true
      }
    ],
    "steps": [
      {
        "title": "مرحله اول: آماده‌سازی اولیه",
        "text": "نیم ساعت قبل از شروع کار، تمام مواد را از یخچال خارج کنید تا به دمای محیط برسند و فِر را روی دمای ۲۱۰ درجه سانتی‌گراد روشن کنید تا گرم شود.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/homemade-yazdi-cake-step-1.wav"
      },
      {
        "title": "مرحله دوم: الک کردن مواد خشک",
        "text": "آرد و بیکینگ پودر را با هم مخلوط کنید، سه بار الک کنید تا بافت کیک سبک و پوک شود و کنار بگذارید.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/homemade-yazdi-cake-step-2.wav"
      },
      {
        "title": "مرحله سوم: هم زدن تخم‌مرغ و شکر",
        "text": "تخم‌مرغ‌ها و وانیل را حدود یک دقیقه با همزن بزنید تا کمی کف کند، سپس شکر را کم‌کم اضافه کرده و شش دقیقه دیگر هم بزنید تا مخلوط حجیم و کش‌دار شود.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/homemade-yazdi-cake-step-3.wav"
      },
      {
        "title": "مرحله چهارم: افزودن طعم‌دهنده‌ها و روغن",
        "text": "پودر هل، گلاب، عسل و روغن مایع را به مخلوط اضافه کنید و حدود یک تا دو دقیقه دیگر با همزن مخلوط کنید.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/homemade-yazdi-cake-step-4.wav"
      },
      {
        "title": "مرحله پنجم: اضافه کردن ماست",
        "text": "ماست غلیظ را به مواد بیفزایید و در حد یک دقیقه با همزن بزنید تا مایه یکدست شود.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/homemade-yazdi-cake-step-5.wav"
      },
      {
        "title": "مرحله ششم: افزودن آرد به مایه کیک",
        "text": "همزن برقی را کنار بگذارید، مخلوط آرد و بیکینگ پودر را در سه مرحله روی مواد الک کنید و به آرامی هم بزنید تا هیچ گلوله‌ای باقی نماند.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/homemade-yazdi-cake-step-6.wav"
      },
      {
        "title": "مرحله هفتم: ریختن در قالب و تزیین",
        "text": "کپسول‌ها را داخل قالب بچینید، تا دو سوم آن‌ها را از مایه کیک پر کنید، روی آن‌ها کنجد بپاشید و با یک چاقو یا قاشق چرب یک علامت بعلاوه روی مایه بیندازید تا وسط کیک گنبدی و پف‌دار شود.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/homemade-yazdi-cake-step-7.wav"
      },
      {
        "title": "مرحله هشتم: پخت کیک یزدی",
        "text": "قالب را به مدت هشت دقیقه در فر از پیش گرم‌شده با دمای ۲۱۰ درجه قرار دهید تا پف کند، سپس دما را به ۱۷۵ درجه کاهش دهید و پنج تا ده دقیقه دیگر زمان دهید تا مغزپخت شود و در صورت تمایل لحظه آخر چند ثانیه گریل بالا را روشن کنید تا روی کیک طلایی شود.",
        "audio": "https://cdn.jsdelivr.net/gh/imSinac/digchef-media@main/audio/homemade-yazdi-cake-step-8.wav"
      }
    ]
  }
];