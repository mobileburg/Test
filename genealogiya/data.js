/** Данные родословной Горшечниковых / Голубцовых (черновик для родственников). */
window.GENEA = {
  updated: "2026-12-15",
  contactEmail: "mobileburg@gmail.com",
  people: {
    /* —— Горшечниковы —— */
    ivan_g: {
      id: "ivan_g",
      name: "Иван Горшечников",
      gender: "m",
      place: "призыв — Кяхтинский район, Бурятия",
      note: "Политрук. Искать в «Подвиге народа» / «Памяти народа»: наградной лист.",
      need: ["точная дата рождения", "дата смерти", "имя жены", "ссылка на карточку ВОВ"]
    },
    valeriy: {
      id: "valeriy",
      name: "Валерий Иванович Горшечников",
      gender: "m",
      father: "ivan_g",
      spouse: "vera",
      need: ["дата рождения"]
    },
    vera: {
      id: "vera",
      name: "Вера Хлебникова",
      gender: "f",
      born: "04.05.1948",
      spouse: "valeriy"
    },
    oleg_v: {
      id: "oleg_v",
      name: "Олег Валерьевич Горшечников",
      gender: "m",
      born: "04.10.1967",
      father: "valeriy",
      mother: "vera",
      need: ["семья / дети"]
    },
    sergey_v: {
      id: "sergey_v",
      name: "Сергей Валерьевич Горшечников",
      gender: "m",
      born: "28.04.1974",
      father: "valeriy",
      mother: "vera",
      need: ["имя жены / матери Марии"]
    },
    maria_g: {
      id: "maria_g",
      name: "Мария Горшечникова",
      gender: "f",
      born: "11.09.2002",
      father: "sergey_v"
    },
    egor: {
      id: "egor",
      name: "Егор Иванович Горшечников",
      gender: "m",
      father: "ivan_g",
      note: "Семьи не было: ни жены, ни детей. Линия обрывается.",
      need: ["дата смерти"]
    },
    yuriy: {
      id: "yuriy",
      name: "Юрий Иванович Горшечников",
      gender: "m",
      born: "09.01.1938",
      place: "Кяхта",
      died: true,
      father: "ivan_g",
      spouse: "valentina",
      need: ["дата смерти", "место смерти / захоронения"]
    },
    valentina: {
      id: "valentina",
      name: "Валентина Алексеевна Горшечникова",
      maiden: "Голубцова",
      gender: "f",
      born: "09.10.1945",
      place: "д. Вогулка",
      died: true,
      father: "alexey_p",
      mother: "maria_f",
      spouse: "yuriy",
      need: ["дата смерти", "место смерти / захоронения"]
    },
    denis: {
      id: "denis",
      name: "Денис Юрьевич Горшечников",
      gender: "m",
      born: "07.07.1976",
      place: "Екатеринбург",
      father: "yuriy",
      mother: "valentina",
      spouse: "tatyana",
      note: "Ведёт это древо"
    },
    tatyana: {
      id: "tatyana",
      name: "Татьяна Юрьевна Горшечникова",
      maiden: "Балобанова",
      gender: "f",
      born: "10.05.1977",
      spouse: "denis"
    },
    stas: {
      id: "stas",
      name: "Станислав Денисович Горшечников",
      gender: "m",
      born: "11.01.1997",
      father: "denis",
      mother: "tatyana"
    },
    misha: {
      id: "misha",
      name: "Михаил Денисович Горшечников",
      gender: "m",
      born: "07.10.1999",
      father: "denis",
      mother: "tatyana"
    },
    dima: {
      id: "dima",
      name: "Дмитрий Денисович Горшечников",
      gender: "m",
      born: "19.09.2009",
      father: "denis",
      mother: "tatyana"
    },
    andrey: {
      id: "andrey",
      name: "Андрей Юрьевич Горшечников",
      gender: "m",
      born: "28.06.1970",
      father: "yuriy",
      mother: "valentina",
      spouse: "elena_s"
    },
    elena_s: {
      id: "elena_s",
      name: "Елена Стародубова",
      gender: "f",
      spouse: "andrey"
    },
    artem_a: {
      id: "artem_a",
      name: "Артём Горшечников",
      gender: "m",
      father: "andrey",
      mother: "elena_s",
      need: ["дата рождения"]
    },

    /* —— Голубцовы (предки) —— */
    pavel_g: {
      id: "pavel_g",
      name: "Павел Голубцов",
      gender: "m",
      need: ["даты", "место", "имя жены"]
    },
    christina: {
      id: "christina",
      name: "Христина Лыкова",
      gender: "f",
      need: ["даты", "муж"]
    },
    alexey_p: {
      id: "alexey_p",
      name: "Алексей Павлович Голубцов",
      gender: "m",
      born: "около 1914",
      place: "призыв — Усольский район",
      father: "pavel_g",
      spouse: "maria_f",
      note: "Искать в «Подвиге народа» / «Памяти народа».",
      need: ["точная дата рождения", "дата смерти", "ссылка на карточку ВОВ"]
    },
    maria_f: {
      id: "maria_f",
      name: "Мария Фёдоровна Голубцова",
      maiden: "Лыкова",
      gender: "f",
      mother: "christina",
      spouse: "alexey_p",
      need: ["даты", "место"]
    },

    /* —— братья/сёстры Валентины —— */
    felicata: {
      id: "felicata",
      name: "Фелициата Алексеевна Денисова",
      maiden: "Голубцова",
      gender: "f",
      father: "alexey_p",
      mother: "maria_f",
      spouse: "alexandr_den",
      need: ["даты"]
    },
    alexandr_den: {
      id: "alexandr_den",
      name: "Александр Денисов",
      gender: "m",
      spouse: "felicata",
      need: ["даты"]
    },
    nina: {
      id: "nina",
      name: "Нина Алексеевна Лосенкова",
      maiden: "Голубцова",
      gender: "f",
      father: "alexey_p",
      mother: "maria_f",
      spouse: "vasiliy_l",
      need: ["даты", "уточнить связь с Геннадием Морозовым (10.09.1951)"]
    },
    vasiliy_l: {
      id: "vasiliy_l",
      name: "Василий Лосенков",
      gender: "m",
      spouse: "nina",
      need: ["даты"]
    },
    lyudmila_kh: {
      id: "lyudmila_kh",
      name: "Людмила Васильевна Хромыхина",
      maiden: "Лосенкова",
      gender: "f",
      father: "vasiliy_l",
      mother: "nina",
      spouse: "alexandr_kh",
      note: "Есть e-mail storoeva@mail.ru (май 2021)"
    },
    alexandr_kh: {
      id: "alexandr_kh",
      name: "Александр Хромыхин",
      gender: "m",
      spouse: "lyudmila_kh",
      need: ["даты"]
    },
    natalya_b: {
      id: "natalya_b",
      name: "Наталья Васильевна Бойченко",
      maiden: "Лосенкова",
      gender: "f",
      father: "vasiliy_l",
      mother: "nina",
      spouse: "oleg_b",
      need: ["даты"]
    },
    oleg_b: {
      id: "oleg_b",
      name: "Олег Бойченко",
      gender: "m",
      spouse: "natalya_b",
      need: ["даты"]
    },
    nikolay_g: {
      id: "nikolay_g",
      name: "Николай Алексеевич Голубцов",
      gender: "m",
      father: "alexey_p",
      mother: "maria_f",
      spouse: "elizaveta",
      need: ["даты"]
    },
    elizaveta: {
      id: "elizaveta",
      name: "Елизавета",
      gender: "f",
      spouse: "nikolay_g",
      need: ["фамилия", "даты"]
    },
    yuriy_a: {
      id: "yuriy_a",
      name: "Юрий Алексеевич Голубцов",
      gender: "m",
      father: "alexey_p",
      mother: "maria_f",
      spouse: "galina_ya",
      need: ["даты"]
    },
    galina_ya: {
      id: "galina_ya",
      name: "Галина",
      gender: "f",
      spouse: "yuriy_a",
      need: ["фамилия", "даты"]
    },
    alexandr_a: {
      id: "alexandr_a",
      name: "Александр Алексеевич Голубцов",
      gender: "m",
      father: "alexey_p",
      mother: "maria_f",
      spouse: "galina_aa",
      need: ["даты"]
    },
    galina_aa: {
      id: "galina_aa",
      name: "Галина",
      gender: "f",
      spouse: "alexandr_a",
      need: ["фамилия", "даты"]
    },
    lyudmila_e: {
      id: "lyudmila_e",
      name: "Людмила Алексеевна Ефременко",
      maiden: "Голубцова",
      gender: "f",
      father: "alexey_p",
      mother: "maria_f",
      spouse: "sergey_p_e",
      need: ["даты"]
    },
    sergey_p_e: {
      id: "sergey_p_e",
      name: "Сергей Пантелеевич Ефременко",
      gender: "m",
      spouse: "lyudmila_e",
      need: ["даты"]
    },
    lyubov_m: {
      id: "lyubov_m",
      name: "Любовь Алексеевна Мухомор",
      maiden: "Голубцова",
      gender: "f",
      father: "alexey_p",
      mother: "maria_f",
      spouse: "alexandr_mu",
      need: ["даты"]
    },
    alexandr_mu: {
      id: "alexandr_mu",
      name: "Александр Мухомор",
      gender: "m",
      spouse: "lyubov_m",
      need: ["даты"]
    },
    anatoliy: {
      id: "anatoliy",
      name: "Анатолий Алексеевич Голубцов",
      gender: "m",
      father: "alexey_p",
      mother: "maria_f",
      spouse: "galina_an",
      need: ["даты"]
    },
    galina_an: {
      id: "galina_an",
      name: "Галина Голубцова",
      gender: "f",
      spouse: "anatoliy",
      need: ["даты", "девичья фамилия"]
    },
    mikhail_a: {
      id: "mikhail_a",
      name: "Михаил Алексеевич Голубцов",
      gender: "m",
      father: "alexey_p",
      mother: "maria_f",
      spouse: "elena_m",
      need: ["даты"]
    },
    elena_m: {
      id: "elena_m",
      name: "Елена",
      gender: "f",
      spouse: "mikhail_a",
      need: ["фамилия", "даты"]
    }
  },

  /** Дети Алексея Павловича и Марии Фёдоровны (порядок условный). */
  golubtsovSiblings: [
    "valentina",
    "felicata",
    "nina",
    "nikolay_g",
    "yuriy_a",
    "alexandr_a",
    "lyudmila_e",
    "lyubov_m",
    "anatoliy",
    "mikhail_a"
  ]
};
