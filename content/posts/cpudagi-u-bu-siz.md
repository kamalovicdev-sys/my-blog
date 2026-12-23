---
title: CPUdagi “U” — bu siz
date: '2026-12-24'
tags:
  - algorithm
  - Critical Thinking
  - Tech
draft: false
---

<a id="bob-0"></a>

## 0-bob: Kirish

Men kompyuterlar bilan [ko‘p ish qilganman](https://github.com/kognise), lekin bilimimda doim bitta bo‘shliq bor edi: kompyuterda dastur ishga tushirilganda aslida nima sodir bo‘ladi? Shu bo‘shliq haqida ko‘p o‘yladim: quyi darajaga oid kerakli bilimlarning aksariyati menda bor edi, ammo ularni bir butun qilib yig‘ishga qiynalardim. Dasturlar chindan ham bevosita protsessorda bajariladimi yoki bu yerda boshqa gap bormi? Tizim chaqiruvlaridan (syscall) foydalanganman, lekin ular qanday *ishlaydi*? Umuman, ular o‘zi nima? Qanday qilib bir nechta dastur bir vaqtda ishlaydi?

![Qo‘lda chizilgan rasm: uzun sochli odam ikkilik kodni “yeyayotgan” protsessorga hayron bo‘lib tikilib turibdi. Birdan miyasiga fikr keladi va u bukchaygancha kompyuter qarshisida izlanishga kirishadi.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/writing-this-article.png)

*Rasmdagi yozuv: “izlanish paytidagi qaddi-qomat”.*

Oxiri chidolmadim va imkon qadar ko‘proq narsani o‘rganishga kirishdim. Agar kollejda o‘qimayotgan bo‘lsangiz, tizimlar haqida to‘liq ma’lumot beradigan manbalar unchalik ko‘p emas. Shu sababli sifati har xil, ba’zan bir-biriga zid bo‘lgan tonna-tonna manbani elakdan o‘tkazishimga to‘g‘ri keldi. Bir-ikki haftalik izlanish va qariyb 40 sahifalik qaydlardan so‘ng kompyuter yoqilganidan to dastur bajarilguncha qanday ishlashini, nazarimda, ancha yaxshi tushunib oldim. O‘rganganlarimni tushuntirib beradigan bitta durust maqola uchun jonimni ham bergan bo‘lardim. Shuning uchun o‘zim o‘qishni istagan maqolani yozyapman.

Bilasiz-ku, nima deyishadi… biror narsani boshqa odamga tushuntirib bera olsangizgina, uni chinakam tushungan bo‘lasiz.

> Shoshyapsizmi? Bularni shundoq ham bilaman, deb o‘ylaysizmi?
>
> [3-bobni o‘qing](#bob-3), kafolat beraman: yangi narsa bilib olasiz. Faqat siz Linus Torvaldsning o‘zi bo‘lmasangiz, albatta.

<a id="bob-1"></a>

## 1-bob: “Asoslar”

Ushbu maqolani yozar ekanman, meni qayta-qayta hayratga solgan narsa shu bo‘ldi: kompyuterlar juda *sodda* ekan. Hanuz o‘zimni o‘zim cho‘chitib, aslidagidan ko‘ra murakkabroq yoki mavhumroq narsani kutib qolaman! Davom etishdan oldin miyangizga muhrlab olishingiz kerak bo‘lgan bitta gap bo‘lsa, u ham shu: sodda ko‘ringan hamma narsa haqiqatan ham shunchalik sodda. Bu soddalik juda go‘zal, ba’zan esa juda-juda la’nati.

Keling, kompyuteringiz eng tub negizida qanday ishlashidan boshlaymiz.

### Kompyuter qanday tuzilgan

Kompyuterdagi barcha hisoblashlar uchun *markaziy protsessor* (central processing unit, CPU) javob beradi. U — bu yerning katta boshlig‘i. Sehrgarlar sehrgari. Kompyuterni yoqishingiz bilan u ishga tushib ketadi va instruksiya ketidan instruksiya, instruksiya ketidan instruksiya bajaraveradi.

Birinchi ommaviy ishlab chiqarilgan protsessor [Intel 4004](http://www.intel4004.com/) edi. Uni 60-yillarning oxirida italiyalik fizik va muhandis Federiko Fadjin (Federico Faggin) loyihalagan. U hozir biz foydalanadigan [64 bitli](https://en.wikipedia.org/wiki/64-bit_computing) tizimlardan farqli ravishda 4 bitli arxitekturaga ega edi va zamonaviy protsessorlardan ancha sodda bo‘lgan. Shunga qaramay, o‘sha soddalikning ko‘p qismi bugungacha saqlanib qolgan.

Protsessor bajaradigan “instruksiyalar” — shunchaki ikkilik ma’lumot: avval qaysi instruksiya bajarilayotganini bildiruvchi bir-ikki bayt (operatsiya kodi, opcode), undan keyin esa instruksiyani bajarish uchun zarur bo‘lgan ma’lumotlar keladi. Biz *mashina kodi* deb ataydigan narsa ketma-ket terilgan ana shunday ikkilik instruksiyalardan boshqa narsa emas. [Assembler tili](https://en.wikipedia.org/wiki/Assembly_language) — mashina kodini o‘qish va yozish uchun qulay sintaksis: odam uchun uni o‘qish va yozish xom bitlarga qaraganda osonroq. U har doim protsessoringiz o‘qiy oladigan ikkilik kodga kompilyatsiya qilinadi.

![Mashina kodi va assembler tilining o‘zaro mosligini ko‘rsatuvchi diagramma. Ranglar mashina kodidagi har bir bayt assemblerdagi bitta so‘zga mos kelishini bildiradi.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/assembly-to-machine-code-translation.png)

*Rasmdagi yozuvlar: Mashina kodi (ikkilik) — 100000111100001100001010; Mashina kodi (o‘n oltilik) — 0x83 0xC3 0x0A; Assembler — add ebx, 10.*

> Qo‘shimcha: instruksiyalar mashina kodida har doim ham yuqoridagi misoldagidek 1:1 nisbatda ifodalanavermaydi. Masalan, `add eax, 512` ifodasi `05 00 02 00 00` ga aylanadi.
>
> Birinchi bayt (`05`) — aynan *EAX registriga 32 bitli sonni qo‘shish* amalini bildiruvchi operatsiya kodi. Qolgan baytlar — [kichik bayti oldinda](https://en.wikipedia.org/wiki/Endianness) keladigan (little-endian) tartibda yozilgan 512 (`0x200`) soni.
>
> Defuse Security assembler tili va mashina kodi o‘rtasidagi o‘girishni sinab ko‘rish uchun [foydali vosita](https://defuse.ca/online-x86-assembler.htm) yaratgan.

RAM (operativ xotira) — kompyuteringizning asosiy xotira ombori. Bu kompyuterda ishlayotgan dasturlar foydalanadigan barcha ma’lumotlar saqlanadigan katta, ko‘p maqsadli makon. Dastur kodining o‘zi ham, operatsion tizim negizidagi kod ham shu yerda turadi. Protsessor mashina kodini har doim bevosita RAMdan o‘qiydi, RAMga yuklanmagan kodni esa bajarib bo‘lmaydi.

Protsessor *instruksiya ko‘rsatkichini* (instruction pointer) saqlaydi. U RAMning keyingi instruksiya olinadigan joyini ko‘rsatib turadi. Har bir instruksiyani bajargach, protsessor ko‘rsatkichni suradi va hammasi boshidan takrorlanadi. Bu *olish-bajarish sikli* (fetch-execute cycle) deb ataladi.

![Olish-bajarish siklini ko‘rsatuvchi diagramma: “Olish” va “Bajarish” bosqichlari bir-biriga strelkalar bilan ulangan va uzluksiz takrorlanadi.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/fetch-execute-cycle.png)

*Rasmdagi yozuvlar: Olish — instruksiya ko‘rsatkichi turgan joydagi instruksiyani xotiradan o‘qish. Bajarish — instruksiyani bajarish va so‘ng instruksiya ko‘rsatkichini surish.*

Instruksiya bajarilgach, ko‘rsatkich oldinga siljib, RAMda shu instruksiyadan keyingi joyga o‘tadi va endi navbatdagi instruksiyani ko‘rsatadi. Kod aynan shuning uchun ishlaydi! Instruksiya ko‘rsatkichi to‘xtovsiz oldinga yuraveradi va mashina kodi xotirada qanday tartibda saqlangan bo‘lsa, shu tartibda bajariladi. Ayrim instruksiyalar ko‘rsatkichga boshqa joyga sakrashni yoki muayyan shartga qarab turli joylarga sakrashni buyurishi mumkin. Qayta ishlatiladigan kod va shartli mantiq shu tufayli mumkin bo‘ladi.

Instruksiya ko‘rsatkichi [*registrda*](https://en.wikipedia.org/wiki/Processor_register) saqlanadi. Registrlar — protsessor nihoyatda tez o‘qiy va yoza oladigan kichik saqlash katakchalari. Har bir protsessor arxitekturasida registrlar to‘plami qat’iy belgilangan bo‘lib, ular hisoblash paytida oraliq qiymatlarni saqlashdan tortib protsessorni sozlashgacha bo‘lgan barcha ishlarda qo‘llanadi.

Ba’zi registrlarga mashina kodidan to‘g‘ridan-to‘g‘ri murojaat qilsa bo‘ladi, masalan, yuqoridagi diagrammadagi `ebx` ga.

Boshqa registrlardan faqat protsessorning o‘zi ichki ehtiyoj uchun foydalanadi, lekin ularni ko‘pincha maxsus instruksiyalar yordamida yangilash yoki o‘qish mumkin. Bunga instruksiya ko‘rsatkichi misol bo‘ladi: uni bevosita o‘qib bo‘lmaydi, ammo, aytaylik, sakrash (jump) instruksiyasi bilan yangilasa bo‘ladi.

### Protsessorlar soddadil

Dastlabki savolga qaytaylik: kompyuterda bajariluvchi dasturni ishga tushirsangiz, nima bo‘ladi? Avval uni ishga tushirishga tayyorlash uchun bir talay sehrli ishlar bajariladi (bularning barini keyinroq ko‘rib chiqamiz), lekin bu jarayon oxirida qayerdadir, biror faylda mashina kodi bo‘ladi. Operatsion tizim uni RAMga yuklaydi va protsessorga instruksiya ko‘rsatkichini RAMning o‘sha joyiga ko‘chirishni buyuradi. Protsessor odatdagidek olish-bajarish siklini davom ettiradi va shu tariqa dastur bajarila boshlaydi!

(Bu men o‘zimni o‘zim cho‘chitgan damlardan biri edi — jiddiy aytyapman, siz ushbu maqolani o‘qiyotgan dastur aynan shunday ishlayapti! Protsessoringiz brauzer instruksiyalarini RAMdan birin-ketin olib, bevosita bajaryapti, ular esa shu maqolani ekranga chizib beryapti.)

![RAMdagi mashina kodi baytlari qatori. Instruksiya ko‘rsatkichi ajratib ko‘rsatilgan baytga qaratilgan, strelkalar esa uning RAM bo‘ylab oldinga siljishini bildiradi.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/instruction-pointer.png)

*Rasmdagi yozuv: “Instruksiya ko‘rsatkichi”.*

Ma’lum bo‘lishicha, protsessorlarning dunyoqarashi juda jo‘n ekan: ular faqat joriy instruksiya ko‘rsatkichini va ozgina ichki holatni ko‘radi, xolos. Jarayonlar (process) esa boshdan oxir operatsion tizim yaratgan abstraksiya. Protsessorlar ularni o‘z-o‘zidan tushunmaydi va hisobini yuritmaydi.

*\*qo‘llarini silkitib\* jarayonlar — bu ~~os dasturchilari~~ katta bayt korporatsiyalari ko‘proq kompyuter sotish uchun o‘ylab topgan abstraksiya*

Menda esa bundan keyin javobdan ko‘ra savol ko‘payadi:

1. Protsessor ko‘p jarayonlilikdan bexabar bo‘lib, shunchaki instruksiyalarni ketma-ket bajarsa, nega u ishlayotgan dasturining ichida qolib ketmaydi? Qanday qilib bir nechta dastur bir vaqtda ishlay oladi?
2. Dasturlar bevosita protsessorda ishlasa, protsessor esa RAMga bevosita murojaat qila olsa, nega kod boshqa jarayonlarning yoki, xudo ko‘rsatmasin, yadroning xotirasiga kira olmaydi?
3. Aytgancha, har bir jarayonning istalgan instruksiyani bajarishiga va kompyuteringiz bilan xohlaganini qilishiga qanday mexanizm to‘sqinlik qiladi? XO‘SH, TIZIM CHAQIRUVI DEGANI O‘ZI NIMA, JIN URSIN?

Xotira haqidagi savol alohida bo‘limga loyiq va u [5-bobda](#bob-5) yoritilgan. Qisqasi shuki, xotiraga murojaatlarning aksariyati butun manzil makonini qayta moslashtiradigan aldamchi qatlam orqali o‘tadi. Hozircha dasturlar butun RAMga bevosita murojaat qila oladi va kompyuter bir vaqtda faqat bitta jarayonni ishlata oladi, deb turamiz. Bu ikki farazning ikkalasiga ham vaqti kelib oydinlik kiritamiz.

Endi birinchi quyon iniga sho‘ng‘ib, tizim chaqiruvlari va xavfsizlik halqalariga to‘la yurtga tushish payti keldi.

> **Qo‘shimcha: aytgancha, yadro nima?**
>
> Kompyuteringizning operatsion tizimi, ya’ni macOS, Windows yoki Linux — kompyuteringizda ishlaydigan va barcha asosiy narsalarni ta’minlaydigan dasturlar majmuasi. “Asosiy narsalar” — juda umumiy tushuncha, “operatsion tizim” ham shunday: kimdan so‘rashingizga qarab, unga kompyuter bilan birga keladigan ilovalar, shriftlar va ikonkalar ham kirishi mumkin.
>
> Yadro (kernel) esa — operatsion tizimning o‘zagi. Kompyuterni yoqqaningizda instruksiya ko‘rsatkichi qayerdadir bir dasturdan boshlanadi. O‘sha dastur — yadro. Yadro kompyuteringizning xotirasi, tashqi qurilmalari va boshqa resurslariga deyarli to‘liq kirish huquqiga ega. U kompyuteringizga o‘rnatilgan dasturlarni (ular foydalanuvchi muhiti (userland) dasturlari deb ataladi) ishga tushirish uchun javob beradi. Yadroda bunday huquq qanday paydo bo‘lishini va nega foydalanuvchi muhiti dasturlarida bu huquq yo‘qligini maqola davomida bilib olamiz.
>
> Linux — faqat yadro. Undan foydalanish uchun qobiqlar (shell) va displey serverlari kabi ko‘plab foydalanuvchi muhiti dasturlari kerak bo‘ladi. macOS yadrosi [XNU](https://en.wikipedia.org/wiki/XNU) deb ataladi va Unixga o‘xshaydi, zamonaviy Windows yadrosi esa [NT Kernel](https://en.wikipedia.org/wiki/Architecture_of_Windows_NT) deb nomlanadi.

### Hammasiga hukmron ikki halqa

Protsessorga nima qilishga ruxsat borligini uning *rejimi* belgilaydi (u ba’zan imtiyoz darajasi yoki halqa (ring) deb ham ataladi). Zamonaviy arxitekturalarda kamida ikkita rejim bor: yadro/supervizor rejimi va foydalanuvchi rejimi. Arxitektura ikkitadan ortiq rejimni qo‘llab-quvvatlashi mumkin, lekin hozirgi paytda odatda faqat yadro rejimi va foydalanuvchi rejimi ishlatiladi.

Yadro rejimida hamma narsa mumkin: protsessor o‘zi qo‘llab-quvvatlaydigan istalgan instruksiyani bajara oladi va istalgan xotiraga murojaat qila oladi. Foydalanuvchi rejimida esa instruksiyalarning faqat bir qismiga ruxsat beriladi, kiritish-chiqarish (I/O) va xotiraga kirish cheklanadi, protsessorning ko‘p sozlamalari qulflanadi. Odatda yadro va drayverlar yadro rejimida, ilovalar esa foydalanuvchi rejimida ishlaydi.

Protsessor ishini yadro rejimida boshlaydi. Dasturni bajarishdan oldin yadro foydalanuvchi rejimiga o‘tishni boshlab beradi.

![Yadro rejimi va foydalanuvchi rejimidagi himoya farqini ko‘rsatuvchi ikkita hazil yozishma.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/kernel-mode-vs-user-mode.png)

*Rasmdagi yozuvlar: Yadro rejimi — “Mana bu himoyalangan xotirani o‘qi!” — “Marhamat, azizim :)”. Foydalanuvchi rejimi — “Mana bu himoyalangan xotirani o‘qi!” — “Yo‘q! Segmentatsiya xatosi!”*

Protsessor rejimlari real arxitekturada qanday namoyon bo‘lishiga misol: x86-64 da joriy imtiyoz darajasini (current privilege level, CPL) `cs` (code segment — kod segmenti) nomli registrdan o‘qish mumkin. Aniqrog‘i, CPL `cs` registrining eng [kichik ikki bitida](https://en.wikipedia.org/wiki/Bit_numbering) joylashgan. Bu ikki bitga x86-64 dagi to‘rtta halqa sig‘adi: 0-halqa — yadro rejimi, 3-halqa — foydalanuvchi rejimi. 1- va 2-halqalar drayverlarni ishlatish uchun mo‘ljallangan, lekin ulardan sanoqli eski, tor doiradagi operatsion tizimlargina foydalanadi. Masalan, CPL bitlari `11` bo‘lsa, protsessor 3-halqada, ya’ni foydalanuvchi rejimida ishlayapti.

### Tizim chaqiruvi o‘zi nima?

Dasturlar foydalanuvchi rejimida ishlaydi, chunki ularga kompyuterni to‘liq ishonib topshirib bo‘lmaydi. Foydalanuvchi rejimi o‘z vazifasini bajarib, kompyuterning katta qismiga kirishni to‘sib turadi, ammo dasturlar *qandaydir yo‘l bilan* kiritish-chiqarishdan foydalanishi, xotira ajratishi va operatsion tizim bilan muloqot qilishi kerak-ku! Buning uchun foydalanuvchi rejimida ishlayotgan dastur operatsion tizim yadrosidan yordam so‘rashga majbur. Shunda operatsion tizim dasturlar biror zararli ish qilib qo‘ymasligi uchun o‘z himoya choralarini qo‘llay oladi.

Operatsion tizim bilan ishlaydigan kod yozgan bo‘lsangiz, `open`, `read`, `fork` va `exit` kabi funksiyalarni tanisangiz kerak. Bir-ikki abstraksiya qatlami ostida bu funksiyalarning barchasi operatsion tizimdan yordam so‘rash uchun *tizim chaqiruvlaridan* foydalanadi. Tizim chaqiruvi (system call, syscall) — dasturga foydalanuvchi makonidan yadro makoniga o‘tishni boshlash, ya’ni dastur kodidan operatsion tizim kodiga sakrash imkonini beradigan maxsus amal.

Boshqaruvni foydalanuvchi makonidan yadro makoniga o‘tkazish uchun protsessorning [*dasturiy uzilishlar*](https://en.wikipedia.org/wiki/Interrupt#Software_interrupts) (software interrupts) deb ataladigan imkoniyati ishlatiladi:

1. Yuklanish jarayonida operatsion tizim [*uzilish vektorlari jadvali*](https://en.wikipedia.org/wiki/Interrupt_vector_table) (interrupt vector table, IVT; x86-64 da u [uzilish deskriptorlari jadvali](https://en.wikipedia.org/wiki/Interrupt_descriptor_table) deb ataladi) nomli jadvalni RAMga joylaydi va uni protsessorda ro‘yxatdan o‘tkazadi. IVT uzilish raqamlarini ularga ishlov beruvchi (handler) kod ko‘rsatkichlariga bog‘laydi.

   ![“Uzilish vektorlari jadvali” deb nomlangan jadval: birinchi ustunda uzilish raqamlari, ikkinchi ustunda ishlov beruvchi manzillari.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/interrupt-vector-table.png)

   *Rasmdagi yozuvlar: Uzilish vektorlari jadvali — “#” va “Ishlov beruvchi manzili” ustunlari; pastda: “Va hokazo, shu tarzda davom etadi…”*

2. Shundan keyin foydalanuvchi muhiti dasturlari [INT](https://www.felixcloutier.com/x86/intn:into:int3:int1) kabi instruksiyadan foydalanishi mumkin. U protsessorga berilgan uzilish raqamini IVTdan topishni, yadro rejimiga o‘tishni va so‘ng instruksiya ko‘rsatkichini IVTda yozilgan xotira manziliga ko‘chirishni buyuradi.

Yadro kodi ishini tugatgach, [IRET](https://www.felixcloutier.com/x86/iret:iretd:iretq) kabi instruksiya yordamida protsessorga foydalanuvchi rejimiga qaytishni va instruksiya ko‘rsatkichini uzilish yuz bergan paytdagi joyiga qaytarishni aytadi.

(Qiziqqan bo‘lsangiz, Linuxda tizim chaqiruvlari uchun ishlatiladigan uzilish raqami — `0x80`. Linux tizim chaqiruvlari ro‘yxatini [Maykl Kerriskning onlayn man sahifalaridan](https://man7.org/linux/man-pages/man2/syscalls.2.html) o‘qishingiz mumkin.)

#### O‘rovchi APIlar: uzilishlarni abstraksiya ortiga yashirish

Tizim chaqiruvlari haqida hozirgacha bilganlarimiz:

- Foydalanuvchi rejimidagi dasturlar kiritish-chiqarishga yoki xotiraga bevosita murojaat qila olmaydi. Tashqi dunyo bilan muloqot qilish uchun ular operatsion tizimdan yordam so‘rashi kerak.
- Dasturlar INT va IRET kabi maxsus mashina kodi instruksiyalari yordamida boshqaruvni operatsion tizimga topshirishi mumkin.
- Dasturlar imtiyoz darajasini bevosita o‘zgartira olmaydi. Dasturiy uzilishlar xavfsiz, chunki operatsion tizim kodining qayeriga sakrash kerakligini protsessorga *operatsion tizimning o‘zi* oldindan sozlab qo‘ygan. Uzilish vektorlari jadvalini faqat yadro rejimida sozlash mumkin.

Tizim chaqiruvini ishga tushirayotganda dastur operatsion tizimga ma’lumot uzatishi kerak: operatsion tizim aynan qaysi tizim chaqiruvini bajarish lozimligini va shu chaqiruvning o‘ziga kerakli ma’lumotlarni, masalan, qaysi faylni ochish kerakligini bilishi shart. Bu ma’lumotni uzatish usuli operatsion tizim va arxitekturaga qarab farq qiladi, lekin odatda uzilishni ishga tushirishdan oldin ma’lumotlar muayyan registrlarga yoki stekka joylanadi.

![Chapda jilmayib turgan protsessor ikkilik kodni qabul qilib, file.txt fayl nomini chiqaryapti. O‘ngda boshqa protsessor aynan shu ikkilik ma’lumotdan dovdirab, ko‘ngli aynib turibdi.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/syscall-architecture-differences.png)

*Rasmdagi yozuv: “Tizim chaqiruvlari turli arxitekturalarda turlicha amalga oshirilgan”.*

Tizim chaqiruvlari turli qurilmalarda turlicha chaqirilgani sababli dasturchilarning har bir dastur uchun ularni o‘zi yozib chiqishi mutlaqo noqulay bo‘lardi. Buning ustiga, eski tizimga moslab yozilgan har bir dastur ishdan chiqishidan qo‘rqib, operatsion tizimlar uzilishlarga ishlov berish usulini o‘zgartira olmay qolardi. Nihoyat, biz endi odatda dasturlarni sof assemblerda yozmaymiz: dasturchi har safar fayl o‘qimoqchi yoki xotira ajratmoqchi bo‘lganda assemblerga tushishini kutib bo‘lmaydi.

Shu bois operatsion tizimlar bu uzilishlar ustiga abstraksiya qatlamini qo‘yadi. Zarur assembler instruksiyalarini o‘z ichiga olgan, qayta ishlatiladigan yuqori darajadagi kutubxona funksiyalarini Unixga o‘xshash tizimlarda [libc](https://www.gnu.org/software/libc/), Windowsda esa [ntdll.dll](https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/libraries-and-headers) nomli kutubxonaning bir qismi taqdim etadi. Bu kutubxona funksiyalarini chaqirishning o‘zi yadro rejimiga o‘tkazmaydi, ular oddiy funksiya chaqiruvlari, xolos. Kutubxona ichidagi assembler kodi esa boshqaruvni chindan ham yadroga topshiradi va u o‘zini o‘rab turgan kutubxona funksiyasiga qaraganda platformaga ancha ko‘proq bog‘liq.

Unixga o‘xshash tizimda C tilidan `exit(1)` ni chaqirsangiz, bu funksiya ichida tizim chaqiruvining operatsiya kodi va argumentlarini kerakli registrlar, stek yoki yana qayergadir joylab, so‘ng uzilishni ishga tushiradigan mashina kodi bajariladi. Kompyuterlar naqadar zo‘r!

### Tezlik ishtiyoqi / Sal CISClashaylik

x86-64 kabi ko‘plab [CISC](https://en.wikipedia.org/wiki/Complex_instruction_set_computer) arxitekturalarida aynan tizim chaqiruvlari uchun mo‘ljallangan instruksiyalar bor. Ular tizim chaqiruvi paradigmasi keng tarqalgani tufayli yaratilgan.

Intel va AMD x86-64 bo‘yicha o‘zaro yaxshi kelisha olishmagan: unda tizim chaqiruvlari uchun optimallashtirilgan instruksiyalarning *ikkita* to‘plami bor. [SYSCALL](https://www.felixcloutier.com/x86/syscall.html) va [SYSENTER](https://www.felixcloutier.com/x86/sysenter) — `INT 0x80` kabi instruksiyalarning optimallashtirilgan muqobillari. Ularga mos qaytish instruksiyalari — [SYSRET](https://www.felixcloutier.com/x86/sysret.html) va [SYSEXIT](https://www.felixcloutier.com/x86/sysexit) — foydalanuvchi makoniga tez qaytish va dastur kodini davom ettirish uchun mo‘ljallangan.

(AMD va Intel protsessorlarining bu instruksiyalar bilan mosligi biroz farq qiladi. 64 bitli dasturlar uchun odatda `SYSCALL` eng yaxshi tanlov, `SYSENTER` esa 32 bitli dasturlarda yaxshiroq qo‘llab-quvvatlanadi.)

O‘z uslubiga sodiq [RISC](https://en.wikipedia.org/wiki/Reduced_instruction_set_computer) arxitekturalarida odatda bunday maxsus instruksiyalar bo‘lmaydi. Apple Silicon asoslangan RISC arxitekturasi — AArch64 tizim chaqiruvlari uchun ham, dasturiy uzilishlar uchun ham [bitta uzilish instruksiyasidan](https://developer.arm.com/documentation/ddi0596/2021-12/Base-Instructions/SVC--Supervisor-Call-) foydalanadi. Menimcha, Mac foydalanuvchilarining ahvoli yomon emas :)

---

Uf, bu ancha ko‘p bo‘ldi! Keling, qisqacha xulosa qilamiz:

- Protsessor instruksiyalarni cheksiz olish-bajarish siklida bajaradi va operatsion tizim yoki dastur degan tushunchalarni bilmaydi. Qaysi instruksiyalarni bajarish mumkinligini protsessorning odatda registrda saqlanadigan rejimi belgilaydi. Operatsion tizim kodi yadro rejimida ishlaydi va dasturlarni ishga tushirish uchun foydalanuvchi rejimiga o‘tadi.
- Bajariluvchi faylni ishga tushirish uchun operatsion tizim foydalanuvchi rejimiga o‘tadi va protsessorga kodning RAMdagi kirish nuqtasini ko‘rsatadi. Dasturlarda faqat foydalanuvchi rejimi imtiyozlari bo‘lgani uchun tashqi dunyo bilan muloqot qilmoqchi bo‘lgan dastur yordam so‘rab operatsion tizim kodiga sakrashi kerak. Tizim chaqiruvlari — dasturlarning foydalanuvchi rejimidan yadro rejimiga, operatsion tizim kodiga o‘tishining standart usuli.
- Dasturlar bu tizim chaqiruvlaridan odatda umumiy kutubxona funksiyalarini chaqirish orqali foydalanadi. Bu funksiyalar dasturiy uzilishlar yoki arxitekturaga xos tizim chaqiruvi instruksiyalarining mashina kodini o‘rab turadi. O‘sha instruksiyalar boshqaruvni operatsion tizim yadrosiga topshirib, halqani almashtiradi. Yadro o‘z ishini bajaradi, foydalanuvchi rejimiga qaytadi va boshqaruvni dastur kodiga qaytaradi.

Endi boshida bergan birinchi savolimga qanday javob topishni ko‘raylik:

> Protsessor bittadan ortiq jarayonni kuzatmasa va shunchaki instruksiya ketidan instruksiya bajaraversa, nega u ishlayotgan dasturining ichida qolib ketmaydi? Qanday qilib bir nechta dastur bir vaqtda ishlay oladi?

Aziz do‘stim, buning javobi Coldplay nega bunchalik mashhur degan savolning javobi bilan bir xil… soatlar (clocks)! (Mayli, aniq aytganda, taymerlar. Shunchaki shu hazilni bir amallab tiqishtirgim kelgandi.)

<a id="bob-2"></a>

## 2-bob: Vaqtni bo‘laklaymiz

Aytaylik, siz operatsion tizim yaratyapsiz va foydalanuvchilar bir vaqtda bir nechta dasturni ishlata olishini xohlaysiz. Lekin sizda zo‘r ko‘p yadroli protsessor yo‘q, protsessoringiz bir vaqtda faqat bitta instruksiyani bajara oladi!

Baxtimizga, siz juda aqlli operatsion tizim dasturchisisiz. Jarayonlarni protsessorda navbatma-navbat ishlatib, parallellikni “soxtalashtirish” mumkinligini anglab yetasiz. Jarayonlarni aylanma tartibda almashtirib, har biridan bir nechtadan instruksiya bajarsangiz, ularning hammasi foydalanuvchiga javob berib turadi va hech biri protsessorni band qilib olmaydi.

Ammo jarayonni almashtirish uchun boshqaruvni dastur kodidan qanday qaytarib olasiz? Biroz izlanib, ko‘pchilik kompyuterlarda taymer mikrosxemalari borligini bilib olasiz. Taymer mikrosxemasini ma’lum vaqt o‘tgach operatsion tizimning uzilishga ishlov beruvchisiga o‘tadigan qilib dasturlash mumkin.

### Apparat uzilishlari

Yuqorida dasturiy uzilishlar yordamida boshqaruv foydalanuvchi muhitidagi dasturdan operatsion tizimga qanday topshirilishini ko‘rdik. Ular “dasturiy” deb ataladi, chunki ularni dasturning o‘zi ixtiyoriy ravishda ishga tushiradi: protsessor odatdagi olish-bajarish siklida bajarayotgan mashina kodi unga boshqaruvni yadroga o‘tkazishni aytadi.

![Apparat uzilishi odatdagi bajarilishni qanday bo‘lib qo‘yishini ko‘rsatuvchi rasm. Yuqorida klaviaturada bosilgan tugmadan protsessorga chaqmoq boradi, pastda dastur kodi bilan yadro kodini chaqmoq ajratib turibdi.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/keyboard-hardware-interrupt.png)

*Rasmdagi yozuvlar: “Dastur kodi” — “Uzilish kontekst almashinuvini boshlaydi” — “Yadro kodi”.*

Operatsion tizim rejalashtirgichlari ko‘p vazifalilikni ta’minlash uchun [PIT](https://en.wikipedia.org/wiki/Programmable_interval_timer) kabi *taymer mikrosxemalari* yordamida apparat uzilishlarini (hardware interrupts) ishga tushiradi:

1. Dastur kodiga sakrashdan oldin operatsion tizim taymer mikrosxemasini ma’lum vaqtdan keyin uzilish hosil qiladigan qilib sozlaydi.
2. Operatsion tizim foydalanuvchi rejimiga o‘tadi va dasturning keyingi instruksiyasiga sakraydi.
3. Belgilangan vaqt tugagach, taymer apparat uzilishini ishga tushiradi, natijada yadro rejimiga o‘tilib, operatsion tizim kodiga sakraladi.
4. Endi operatsion tizim dastur qayerda to‘xtaganini saqlab qo‘yib, boshqa dasturni yuklashi va jarayonni takrorlashi mumkin.

Bu *siqib chiqaruvchi ko‘p vazifalilik* (preemptive multitasking) deb ataladi, jarayonning uzib qo‘yilishi esa [*siqib chiqarish*](https://en.wikipedia.org/wiki/Preemption_(computing)) (preemption) deyiladi. Agar siz, masalan, bitta kompyuterning o‘zida ushbu maqolani brauzerda o‘qib, ayni paytda musiqa ham tinglayotgan bo‘lsangiz, kompyuteringiz ehtimol xuddi shu siklni soniyasiga minglab marta takrorlayapti.

### Vaqt bo‘lagini hisoblash

*Vaqt bo‘lagi* (timeslice) — operatsion tizim rejalashtirgichi jarayonni siqib chiqarishdan oldin unga ishlash uchun beradigan muddat. Vaqt bo‘lagini tanlashning eng sodda yo‘li — har bir jarayonga bir xil, aytaylik, 10 ms atrofida vaqt berib, vazifalarni navbati bilan aylantirib chiqish. Bu *qat’iy vaqt bo‘lakli aylanma* (fixed timeslice round-robin) rejalashtirish deb ataladi.

> **Qo‘shimcha: jargonga oid qiziq faktlar!**
>
> Vaqt bo‘laklari ko‘pincha “kvant” (quantum) deb atalishini bilarmidingiz? Endi bilasiz va texnologiyaga qiziqadigan do‘stlaringizni hayratda qoldirishingiz mumkin. Bu maqolada har ikki gapning birida “kvant” demaganim uchun meni rosa maqtash kerak, menimcha.
>
> Vaqt bo‘lagiga oid jargon haqida gap ketganda: Linux yadrosi dasturchilari qat’iy chastotali taymer tiklarini sanash uchun [jiffy](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/include/linux/jiffies.h) degan vaqt birligidan foydalanishadi. Jiffy boshqa ishlar qatorida vaqt bo‘laklarining davomiyligini o‘lchashga ham xizmat qiladi. Linuxda jiffy chastotasi odatda 1000 Hz, ammo uni yadroni kompilyatsiya qilayotganda sozlash mumkin.

Qat’iy vaqt bo‘lakli rejalashtirishning biroz yaxshilangan ko‘rinishi — *maqsadli kechikishni* (target latency), ya’ni jarayon javob berishi uchun ideal holatdagi eng uzoq vaqtni tanlash. Maqsadli kechikish — jarayonlar soni me’yorida bo‘lgan sharoitda siqib chiqarilgan jarayon yana ishga tushguncha o‘tadigan vaqt. *Buni tasavvur qilish ancha qiyin! Xavotir olmang, hozir diagramma ham bo‘ladi.*

Vaqt bo‘lagi maqsadli kechikishni vazifalarning umumiy soniga bo‘lish orqali hisoblanadi. Bu qat’iy vaqt bo‘lakli rejalashtirishdan yaxshiroq, chunki jarayonlar kam bo‘lganda vazifalarni behuda almashtirib o‘tirilmaydi. Maqsadli kechikish 15 ms va jarayonlar 10 ta bo‘lsa, har bir jarayonga ishlash uchun 15/10, ya’ni 1,5 ms tegadi. Jarayonlar atigi 3 ta bo‘lsa, har biri uzunroq, 5 ms lik vaqt bo‘lagini oladi va maqsadli kechikishga baribir rioya qilinadi.

Jarayonni almashtirish hisoblash nuqtayi nazaridan qimmatga tushadi, chunki buning uchun joriy dasturning butun holatini saqlab, boshqasining holatini tiklash kerak. Vaqt bo‘lagi ma’lum chegaradan ham kichrayib ketsa, jarayonlar haddan tashqari tez almashib, unumdorlik pasayishi mumkin. Shu sababli vaqt bo‘lagiga ko‘pincha quyi chegara (*minimal donadorlik*, minimum granularity) qo‘yiladi. Bu esa jarayonlar soni minimal donadorlik kuchga kiradigan darajada ko‘payganda maqsadli kechikishdan oshib ketilishini anglatadi.

Ushbu maqola yozilayotgan paytda Linux rejalashtirgichi 6 ms lik maqsadli kechikish va 0,75 ms lik minimal donadorlikdan foydalanadi.

![Uchta jarayon navbatma-navbat bajarilishini ko‘rsatuvchi vaqt diagrammasi. Jarayonlar bloklari orasida yadro rejalashtirgichining ancha qisqa bloklari bor.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/linux-scheduler-target-latency.png)

*Rasmdagi yozuvlar: “Sodda dinamik vaqt bo‘lakli aylanma rejalashtirish”; Maqsadli kechikish (6 ms); 1-jarayon, 2-jarayon, 3-jarayon, 1-jarayon…; Vaqt bo‘lagi (2 ms); Yadro rejalashtirgichi.*

Vaqt bo‘lagi shunday oddiy hisoblanadigan aylanma rejalashtirish hozirgi kompyuterlarning ko‘pchiligi qiladigan ishga yaqin. Shunga qaramay, bu hali ham biroz sodda usul: operatsion tizimlarning ko‘pida jarayonlarning ustuvorligi va muddatlarini hisobga oladigan murakkabroq rejalashtirgichlar bo‘ladi. 2007-yildan beri Linux [Completely Fair Scheduler](https://docs.kernel.org/scheduler/sched-design-CFS.html) (CFS, “mutlaqo adolatli rejalashtirgich”) nomli rejalashtirgichdan foydalanadi. CFS vazifalarga ustuvorlik berish va protsessor vaqtini taqsimlash uchun informatikaning bir talay antiqa usullarini ishga soladi.

Operatsion tizim jarayonni siqib chiqargan har safar yangi dasturning saqlab qo‘yilgan bajarilish kontekstini, jumladan, xotira muhitini yuklashi kerak. Buning uchun protsessorga boshqa *sahifalar jadvalidan* (page table), ya’ni “virtual” manzillarni jismoniy manzillarga bog‘lovchi jadvaldan foydalanish buyuriladi. Dasturlarning bir-birining xotirasiga kirishiga yo‘l qo‘ymaydigan tizim ham aynan shu. Bu quyon iniga maqolaning [5-](#bob-5) va [6-boblarida](#bob-6) sho‘ng‘iymiz.

### 1-eslatma: Yadroni ham siqib chiqarish mumkin

Hozirgacha faqat foydalanuvchi muhitidagi jarayonlarni siqib chiqarish va rejalashtirish haqida gapirdik. Yadro kodi tizim chaqiruviga ishlov berish yoki drayver kodini bajarishga haddan ortiq ko‘p vaqt sarflasa, dasturlar “qotayotgandek” tuyulishi mumkin.

Zamonaviy yadrolar, jumladan Linux ham, [siqib chiqariladigan yadrolardir](https://en.wikipedia.org/wiki/Kernel_preemption) (preemptive kernels). Ya’ni ular shunday dasturlanganki, yadro kodining o‘zini ham xuddi foydalanuvchi muhitidagi jarayonlar kabi uzib qo‘yish va rejalashtirish mumkin.

Yadro yoki shunga o‘xshash narsa yozmayotgan bo‘lsangiz, buni bilish unchalik muhim emas. Lekin men o‘qigan deyarli har bir maqolada bu tilga olingan ekan, men ham aytib o‘tay dedim! Ortiqcha bilim kamdan-kam zarar qiladi.

### 2-eslatma: Tarixdan saboq

Qadimiy operatsion tizimlar, jumladan, klassik Mac OS va NTdan ancha oldingi Windows versiyalari siqib chiqaruvchi ko‘p vazifalilikning o‘tmishdoshidan foydalangan. Ularda dasturni qachon to‘xtatishni operatsion tizim hal qilmas, dasturlarning o‘zi boshqaruvni operatsion tizimga bo‘shatib berardi. Ular dasturiy uzilishni ishga tushirib, go‘yo: “Hoy, endi boshqa dasturni ishlatsang ham bo‘ladi”, derdi. Operatsion tizim uchun boshqaruvni qaytarib olib, rejadagi keyingi jarayonga o‘tishning yagona yo‘li mana shunday ochiq-oydin yon berishlar edi.

Bu [*hamkorlikka asoslangan ko‘p vazifalilik*](https://en.wikipedia.org/wiki/Cooperative_multitasking) (cooperative multitasking) deb ataladi. Uning bir-ikkita jiddiy kamchiligi bor: zararli yoki shunchaki yomon yozilgan dastur butun operatsion tizimni osongina qotirib qo‘yishi mumkin, real vaqtda bajariladigan yoki vaqtga sezgir vazifalar uchun esa vaqt bo‘yicha barqarorlikni ta’minlash deyarli imkonsiz. Shu sabablarga ko‘ra texnologiya olami allaqachon siqib chiqaruvchi ko‘p vazifalilikka o‘tgan va ortiga qaytib qaramagan.

<a id="bob-3"></a>

## 3-bob: Dastur qanday ishga tushiriladi

Hozirgacha protsessorlar bajariluvchi fayllardan yuklangan mashina kodini qanday bajarishini, halqalarga asoslangan xavfsizlik nima ekanini va tizim chaqiruvlari qanday ishlashini ko‘rib chiqdik. Bu bobda Linux yadrosiga chuqur sho‘ng‘ib, dasturlar aslida qanday yuklanishi va ishga tushirilishini aniqlaymiz.

Biz aynan x86-64 dagi Linuxni ko‘rib chiqamiz. Nega?

- Linux — kompyuter, mobil qurilma va serverlar uchun mo‘ljallangan, to‘laqonli va amalda keng qo‘llanadigan operatsion tizim. Uning kodi ochiq, shuning uchun shunchaki manba kodini o‘qib o‘rganish juda oson. Maqolada yadro kodining ayrim joylariga bevosita murojaat qilaman!
- x86-64 — zamonaviy shaxsiy kompyuterlarning aksariyati ishlatadigan va juda ko‘p kod aynan o‘ziga moslab yoziladigan arxitektura. Men tilga oladigan, faqat x86-64 ga xos bo‘lgan jihatlarni ham bemalol umumlashtirsa bo‘ladi.

O‘rganadiganlarimizning ko‘pi, ayrim tafsilotlari farq qilsa-da, boshqa operatsion tizim va arxitekturalarga ham to‘g‘ri keladi.

### Exec tizim chaqiruvlari qanday ishlaydi

![Exec tizim chaqiruvlari sxemasi: foydalanuvchi makonida buyruqdan execve va SYSCALL instruksiyasigacha, yadro makonida esa faylni yuklashdan mos binfmt topilib, yangi jarayon boshlanguncha.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/linux-program-execution-process.png)

*Rasmdagi yozuvlar: Foydalanuvchi makoni — “`./file.bin` ni ishga tushir” → `execve("./file.bin", ...);` → SYSCALL instruksiyasi. Yadro makoni — Bajariluvchi faylni yuklash va sozlash → Biror binfmtni sinab ko‘rish → Mos keladimi? Yo‘q (yana sinash) / Ha! → Yangi jarayonni boshlash! (Joriysining o‘rnini egallaydi).*

Juda muhim tizim chaqiruvidan boshlaymiz: `execve`. U dasturni yuklaydi va muvaffaqiyatli bo‘lsa, joriy jarayonni o‘sha dastur bilan almashtiradi. Yana bir nechta tizim chaqiruvi (`execlp`, `execvpe` va hokazo) bor, lekin ularning hammasi turli yo‘llar bilan `execve` ustiga qurilgan.

> **Qo‘shimcha: `execveat`**
>
> `execve` *aslida* `execveat` ustiga qurilgan. `execveat` — dasturni ba’zi sozlamalar bilan ishga tushiradigan umumiyroq tizim chaqiruvi. Soddalik uchun asosan `execve` haqida gapiramiz; yagona farqi — u `execveat`ga ba’zi standart qiymatlarni beradi.
>
> `ve` nimani anglatishi qiziqmi? `v` parametrlardan biri argumentlar vektori, ya’ni ro‘yxati (`argv`) ekanini, `e` esa yana bir parametr muhit o‘zgaruvchilari vektori (`envp`) ekanini bildiradi. Boshqa exec tizim chaqiruvlarida chaqiruv signaturasi har xilligini ko‘rsatish uchun turli qo‘shimchalar ishlatiladi. `execveat`dagi `at` esa — oddiygina inglizcha “at” (“-da”), chunki u `execve`ni qayerda ishga tushirish kerakligini belgilaydi.

`execve`ning chaqiruv signaturasi quyidagicha:

```c
int execve(const char *filename, char *const argv[], char *const envp[]);
```

- `filename` argumenti ishga tushiriladigan dasturga yo‘lni bildiradi.
- `argv` — dastur argumentlarining null bilan tugaydigan (ya’ni oxirgi elementi null ko‘rsatkich bo‘lgan) ro‘yxati. C tilidagi main funksiyalariga uzatilishini ko‘p ko‘radigan `argc` argumentini aslida tizim chaqiruvi keyinroq hisoblab chiqadi. Ro‘yxat null bilan tugashi ham shuning uchun.
- `envp` argumenti ilova uchun kontekst vazifasini o‘taydigan muhit o‘zgaruvchilarining null bilan tugaydigan yana bir ro‘yxatini o‘z ichiga oladi. Ular… odat bo‘yicha `KEY=VALUE` juftliklari. *Odat bo‘yicha.* Kompyuterlarni yaxshi ko‘raman-da.

Qiziq fakt! Dasturning birinchi argumenti dastur nomi bo‘ladi, degan odatni bilasiz-a? Bu *shunchaki odat*, uni `execve` tizim chaqiruvining o‘zi belgilamaydi! `execve`ga `argv` argumentining birinchi elementi sifatida nima uzatilsa, birinchi argument o‘sha bo‘ladi, hatto uning dastur nomiga hech qanday aloqasi bo‘lmasa ham.

Qizig‘i shundaki, `execve`da `argv[0]`ni dastur nomi deb faraz qiladigan kod ham bor. Bu haqda interpretatsiya qilinadigan skript tillarini ko‘rganda batafsil gaplashamiz.

#### 0-qadam: Ta’rif

Tizim chaqiruvlari qanday ishlashini bilamiz, lekin hali amaldagi kod misolini ko‘rganimiz yo‘q! `execve` ichkarida qanday aniqlanganini ko‘rish uchun Linux yadrosining manba kodiga qaraylik:

[`fs/exec.c`, 2105–2111-qatorlar](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/fs/exec.c#L2105-L2111)

```c
SYSCALL_DEFINE3(execve,
		const char __user *, filename,
		const char __user *const __user *, argv,
		const char __user *const __user *, envp)
{
	return do_execve(getname(filename), argv, envp);
}
```

`SYSCALL_DEFINE3` — 3 ta argumentli tizim chaqiruvining kodini aniqlash uchun makros.

> Nega [argumentlar soni](https://en.wikipedia.org/wiki/Arity) makros nomiga qat’iy yozib qo‘yilgani menga qiziq tuyuldi. Googledan qidirib, bu [bir xavfsizlik zaifligini](https://nvd.nist.gov/vuln/detail/CVE-2009-0029) tuzatish uchun qilingan aylanma yo‘l ekanini bildim.

Fayl nomi argumenti `getname()` funksiyasiga uzatiladi. U satrni foydalanuvchi makonidan yadro makoniga nusxalaydi va foydalanishni kuzatishga oid ba’zi ishlarni bajaradi. Funksiya `include/linux/fs.h` da aniqlangan `filename` strukturasini qaytaradi. Struktura foydalanuvchi makonidagi asl satrga ko‘rsatkichni ham, yadro makoniga nusxalangan qiymatga yangi ko‘rsatkichni ham saqlaydi:

[`include/linux/fs.h`, 2294–2300-qatorlar](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/include/linux/fs.h#L2294-L2300)

```c
struct filename {
	const char		*name;	/* asl satrga ko‘rsatkich */
	const __user char	*uptr;	/* foydalanuvchi muhitidagi dastlabki ko‘rsatkich */
	int			refcnt;
	struct audit_names	*aname;
	const char		iname[];
};
```

So‘ng `execve` tizim chaqiruvi `do_execve()` funksiyasini chaqiradi. U esa, o‘z navbatida, ba’zi standart qiymatlar bilan `do_execveat_common()`ni chaqiradi. Yuqorida tilga olganim `execveat` tizim chaqiruvi ham `do_execveat_common()`ni chaqiradi, lekin unga foydalanuvchi bergan sozlamalarni ko‘proq uzatadi.

Quyidagi parchaga `do_execve` va `do_execveat` ta’riflarining ikkalasini ham kiritdim:

[`fs/exec.c`, 2028–2046-qatorlar](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/fs/exec.c#L2028-L2046)

```c
static int do_execve(struct filename *filename,
	const char __user *const __user *__argv,
	const char __user *const __user *__envp)
{
	struct user_arg_ptr argv = { .ptr.native = __argv };
	struct user_arg_ptr envp = { .ptr.native = __envp };
	return do_execveat_common(AT_FDCWD, filename, argv, envp, 0);
}

static int do_execveat(int fd, struct filename *filename,
		const char __user *const __user *__argv,
		const char __user *const __user *__envp,
		int flags)
{
	struct user_arg_ptr argv = { .ptr.native = __argv };
	struct user_arg_ptr envp = { .ptr.native = __envp };

	return do_execveat_common(fd, filename, argv, envp, flags);
}
```

[bo‘sh joylar asl manbadagidek]

`execveat`da tizim chaqiruviga, so‘ng `do_execveat_common`ga fayl deskriptori (*biror resursni* ko‘rsatuvchi identifikator turi) uzatiladi. U dastur qaysi katalogga nisbatan ishga tushirilishini belgilaydi.

`execve`da fayl deskriptori argumenti uchun maxsus qiymat — `AT_FDCWD` ishlatiladi. Bu Linux yadrosidagi umumiy konstanta bo‘lib, funksiyalarga yo‘l nomlarini joriy ishchi katalogga nisbatan talqin qilishni aytadi. Fayl deskriptorini qabul qiladigan funksiyalarda odatda `if (fd == AT_FDCWD) { /* special codepath */ }` kabi qo‘lda yozilgan tekshiruv bo‘ladi.

#### 1-qadam: Tayyorgarlik

Mana, dastur bajarilishini boshqaradigan asosiy funksiya — `do_execveat_common`ga yetib keldik. Endi kodga tikilishdan bir oz chekinib, bu funksiya nima qilishiga kengroq nazar tashlaymiz.

`do_execveat_common`ning birinchi yirik vazifasi — `linux_binprm` nomli strukturani tayyorlash. [Strukturaning to‘liq ta’rifini](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/include/linux/binfmts.h#L15-L65) bu yerga ko‘chirmayman, lekin ko‘rib chiqish kerak bo‘lgan bir nechta muhim maydon bor:

- Yangi dastur uchun virtual xotirani boshqarishga hozirlik ko‘rish maqsadida `mm_struct` va `vm_area_struct` kabi ma’lumotlar tuzilmalari aniqlanadi.
- `argc` va `envc` hisoblanadi hamda dasturga uzatish uchun saqlab qo‘yiladi.
- `filename` va `interp` mos ravishda dasturning va uning interpretatorining fayl nomini saqlaydi. Dastlab ular bir-biriga teng bo‘ladi, ammo ba’zi hollarda o‘zgarishi mumkin. Shunday hollardan biri — [shebang](https://en.wikipedia.org/wiki/Shebang_(Unix))ga ega, interpretatsiya qilinadigan skriptni ishga tushirish. Masalan, Python dasturi bajarilganda `filename` manba faylini ko‘rsatadi, `interp` esa Python interpretatoriga yo‘l bo‘ladi.
- `buf` — bajariladigan faylning birinchi 256 bayti bilan to‘ldirilgan massiv. U fayl formatini aniqlash va skript shebanglarini yuklash uchun ishlatiladi.

(Bugun bilib oldim: binprm — **bin**ary **pr**og**r**a**m**, ya’ni “bajariluvchi dastur” degani ekan.)

Shu `buf` buferiga yaqinroqdan qaraylik:

[`linux_binprm` @ `include/linux/binfmts.h`, 64-qator](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/include/linux/binfmts.h#L64)

```c
	char buf[BINPRM_BUF_SIZE];
```

Ko‘rib turganimizdek, uning uzunligi `BINPRM_BUF_SIZE` konstantasi bilan belgilangan. Kod bazasidan shu satrni qidirib, uning ta’rifini `include/uapi/linux/binfmts.h` dan topamiz:

[`include/uapi/linux/binfmts.h`, 18–19-qatorlar](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/include/uapi/linux/binfmts.h#L18-L19)

```c
/* sizeof(linux_binprm->buf) */
#define BINPRM_BUF_SIZE 256
```

Demak, yadro bajarilayotgan faylning boshidagi 256 baytni shu xotira buferiga yuklaydi.

> **Qo‘shimcha: UAPI nima?**
>
> Yuqoridagi kod joylashgan yo‘lda `/uapi/` borligini payqagan bo‘lishingiz mumkin. Nega uzunlik `linux_binprm` strukturasi turgan faylning o‘zida, ya’ni `include/linux/binfmts.h` da aniqlanmagan?
>
> UAPI — “userspace API”, ya’ni “foydalanuvchi makoni APIsi” degani. Bu holatda u kimdir bufer uzunligi yadroning ommaviy APIsi tarkibiga kirishi kerak, deb qaror qilganini bildiradi. Nazariy jihatdan UAPIga kirgan hamma narsa foydalanuvchi muhitiga ochiq, UAPIga kirmagan hamma narsa esa yadro kodining ichki ishi.
>
> Yadro va foydalanuvchi makoni kodi dastlab bitta aralash-quralash uyum bo‘lib yotgan. 2012-yilda kodga qarovni osonlashtirish maqsadida UAPI kodi [alohida katalogga ajratib chiqarilgan](https://lwn.net/Articles/507794/).

#### 2-qadam: Binfmtlar

Yadroning keyingi yirik vazifasi — bir qator “binfmt” (binary format — bajariluvchi fayl formati) ishlov beruvchilarini birma-bir ko‘rib chiqish. Bu ishlov beruvchilar `fs/binfmt_elf.c` va `fs/binfmt_flat.c` kabi fayllarda aniqlangan. [Yadro modullari](https://wiki.archlinux.org/title/Kernel_module) ham bu ro‘yxatga o‘z binfmt ishlov beruvchilarini qo‘shishi mumkin.

Har bir ishlov beruvchida `load_binary()` funksiyasi bo‘ladi. U `linux_binprm` strukturasini qabul qiladi va ishlov beruvchi dastur formatini tushunish-tushunmasligini tekshiradi.

Buning uchun ko‘pincha buferdan [sehrli sonlar](https://en.wikipedia.org/wiki/Magic_number_(programming)) (magic numbers) qidiriladi, dasturning boshlanishini (u ham buferdan olinadi) dekodlashga urinib ko‘riladi va/yoki fayl kengaytmasi tekshiriladi. Ishlov beruvchi formatni qo‘llab-quvvatlasa, dasturni bajarishga tayyorlaydi va muvaffaqiyat kodini qaytaradi. Aks holda ishni erta to‘xtatib, xato kodini qaytaradi.

Yadro muvaffaqiyatli natija beradiganini topguncha har bir binfmtning `load_binary()` funksiyasini sinab ko‘radi. Ba’zan bu rekursiv tarzda kechadi. Masalan, skriptda interpretator ko‘rsatilgan bo‘lib, o‘sha interpretatorning o‘zi ham skript bo‘lsa, ketma-ketlik `binfmt_script` > `binfmt_script` > `binfmt_elf` ko‘rinishida bo‘lishi mumkin (bunda ELF — zanjir oxiridagi bajariluvchi format).

#### Format tafsiloti: Skriptlar

Linux qo‘llab-quvvatlaydigan ko‘plab formatlar ichida birinchi bo‘lib aynan `binfmt_script` haqida gapirmoqchiman.

Hech [shebang](https://en.wikipedia.org/wiki/Shebang_(Unix)) o‘qiganmisiz yoki yozganmisiz? Ba’zi skriptlarning boshida turadigan, interpretatorga yo‘lni ko‘rsatadigan o‘sha qator-chi?

```bash
#!/bin/bash
```

Men doim shebanglar bilan qobiq shug‘ullanadi, deb o‘ylardim, lekin yo‘q ekan! Shebang aslida yadroning imkoniyati ekan, skriptlar esa boshqa har qanday dastur bilan bir xil tizim chaqiruvlari orqali bajarilarkan. Kompyuterlar *naqadar zo‘r*.

`fs/binfmt_script.c` faylning shebang bilan boshlanishini qanday tekshirishiga qarang:

[`load_script` @ `fs/binfmt_script.c`, 40–42-qatorlar](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/fs/binfmt_script.c#L40-L42)

```c
	/* "#!" bilan boshlanmasa, uni bajarish bizning ish emas. */
	if ((bprm->buf[0] != '#') || (bprm->buf[1] != '!'))
		return -ENOEXEC;
```

Agar fayl chindan ham shebang bilan boshlansa, binfmt ishlov beruvchisi interpretatorga yo‘lni va yo‘ldan keyin bo‘sh joy bilan ajratib yozilgan argumentlarni o‘qiydi. U yangi qatorga yoki bufer oxiriga yetganda to‘xtaydi.

Bu yerda ikkita qiziq va g‘alati holat bor.

**Birinchidan,** `linux_binprm`dagi faylning birinchi 256 bayti bilan to‘ldirilgan bufer esingizdami? U bajariluvchi fayl formatini aniqlashga xizmat qiladi, lekin `binfmt_script` shebanglarni ham aynan o‘sha buferdan o‘qiydi.

Izlanish chog‘ida bufer uzunligi 128 bayt deb yozilgan maqolani o‘qidim. O‘sha maqola chiqqanidan keyin qachondir uzunlik ikki barobar oshirilib, 256 bayt qilingan ekan! Sababiga qiziqib, Linux manba kodida `BINPRM_BUF_SIZE` aniqlangan qator bo‘yicha Git blameni, ya’ni muayyan qatorni kimlar tahrirlagani jurnalini tekshirdim. Va mana, qarang…

![Visual Studio Code muharriridagi Git blame oynasi: BINPRM_BUF_SIZE qiymati 128 dan 256 ga o‘zgartirilgan.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/binprm-buf-changelog.png)

*Rasmdagi yozuv: Oleg Nesterov, 4 yil oldin (2019-yil 7-mart, 19:29). “exec: BINPRM_BUF_SIZE 256 gacha oshirildi. Yirik korporativ mijozlar ko‘pincha ilovalarni tarmoq fayl tizimlaridan ishga tushiradi. U yerda IT bo‘limi belgilagan loyiha tomlari tuzilishi oxir-oqibat 128 belgidan uzun yo‘llarni keltirib chiqarishi mumkin. Qiymatni ikkining keyingi darajasigacha oshirish bu muammoni eng haddan oshgan holatlardan tashqari barcha hollarda hal qiladi va bufer baribir 512 baytli slabga sig‘adi”. Kommitni tasdiqlaganlar orasida Linus Torvalds ham bor.*

KOMPYUTERLAR NAQADAR ZO‘R!

Shebanglar bilan yadro shug‘ullangani va ularni butun faylni yuklamasdan `buf`dan olgani uchun ular *har doim* `buf` uzunligigacha qirqiladi. Aftidan, 4 yil oldin yadro kimningdir 128 belgidan uzun yo‘llarini qirqib tashlab, jig‘iga tekkan, u esa bufer hajmini ikki barobar oshirish orqali qirqish chegarasini ham ikki barobar uzoqlashtirgan! Bugun o‘zingizning Linux kompyuteringizda shebang qatori 256 belgidan uzun bo‘lsa, 256 belgidan keyingi hamma narsa *butunlay yo‘qoladi*.

![Shebang qirqilishini ko‘rsatuvchi diagramma: file.bin faylining dastlabki 256 bayti ajratib ko‘rsatilgan, qolgan baytlar esa xiralashtirilgan.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/linux-shebang-truncation.png)

*Rasmdagi yozuvlar: “buf ga yuklanadi (dastlabki 256 bayt)”; “E’tiborga olinmaydi (256 baytdan keyingilari)”.*

Shu sababli paydo bo‘lgan xatoga duch kelganingizni tasavvur qiling. Kodingizni nima buzayotganini, asl sababini topishga urinayotganingizni tasavvur qiling. Muammo Linux yadrosining tub-tubida ekanini bilganingizda qanday ahvolga tushishingizni tasavvur qiling. Yo‘lning bir qismi sirli ravishda g‘oyib bo‘lganini payqaydigan ulkan korxonadagi navbatdagi IT xodimining holiga voy.

**Ikkinchi g‘alati holat:** `argv[0]` dastur nomi bo‘lishi shunchaki *odat* ekani, chaqiruvchi exec tizim chaqiruviga xohlagan `argv`ini uzata olishi va u hech qanday nazoratsiz o‘tib ketishi esingizdami?

Shunday bo‘lib qolganki, `binfmt_script` — `argv[0]`ni dastur nomi deb *faraz qiladigan* joylardan biri. U har doim `argv[0]`ni olib tashlaydi va `argv` boshiga quyidagilarni qo‘shadi:

- interpretatorga yo‘l;
- interpretator argumentlari;
- skriptning fayl nomi.

> **Misol: argumentlarning o‘zgarishi**
>
> Namunaviy `execve` chaqiruviga qaraylik:
>
> ```c
> // Argumentlar: filename, argv, envp
> execve("./script", [ "A", "B", "C" ], []);
> ```
>
> Bu faraziy `script` faylining birinchi qatorida quyidagi shebang bor:
>
> ```js
> #!/usr/bin/node --experimental-module
> ```
>
> Node interpretatoriga yakunda uzatiladigan o‘zgartirilgan `argv` quyidagicha bo‘ladi:
>
> ```c
> [ "/usr/bin/node", "--experimental-module", "./script", "B", "C" ]
> ```

`argv`ni yangilagach, ishlov beruvchi `linux_binprm.interp`ga interpretator yo‘lini (bu holatda Node bajariluvchi faylini) yozib, faylni bajarishga tayyorlashni yakunlaydi. Nihoyat, dastur bajarishga muvaffaqiyatli tayyorlanganini bildirish uchun 0 qaytaradi.

#### Format tafsiloti: Turli interpretatorlar

Yana bir qiziq ishlov beruvchi — `binfmt_misc`. U `/proc/sys/fs/binfmt_misc/` ga maxsus fayl tizimini ulash (mount) orqali ayrim cheklangan formatlarni foydalanuvchi muhitidagi sozlamalar yordamida qo‘shish imkonini beradi. Dasturlar o‘z ishlov beruvchilarini qo‘shish uchun shu katalogdagi fayllarga [maxsus formatda](https://docs.kernel.org/admin-guide/binfmt-misc.html) ma’lumot yozishi mumkin. Har bir sozlama yozuvida quyidagilar ko‘rsatiladi:

- Fayl formatini qanday aniqlash kerakligi. Bunda ma’lum siljishdagi sehrli son yoki qidiriladigan fayl kengaytmasi ko‘rsatilishi mumkin.
- Interpretatorning bajariluvchi fayliga yo‘l. Interpretator argumentlarini ko‘rsatishning iloji yo‘q, shuning uchun ular kerak bo‘lsa, o‘rovchi skript yozish lozim.
- Ba’zi sozlama bayroqlari, jumladan, `binfmt_misc` `argv`ni qanday yangilashini belgilaydigan bayroq.

`binfmt_misc` tizimidan ko‘pincha Java o‘rnatmalari foydalanadi: ular class fayllarini `0xCAFEBABE` sehrli baytlari, JAR fayllarini esa kengaytmasi bo‘yicha aniqlaydigan qilib sozlanadi. Mening tizimimda Python baytkodini `.pyc` kengaytmasidan taniydigan va uni tegishli ishlov beruvchiga uzatadigan ishlov beruvchi sozlangan.

Bu dastur o‘rnatuvchilarga yuqori imtiyozli yadro kodini yozmasdan turib o‘z formatlarini qo‘llab-quvvatlashni qo‘shish imkonini beradigan ancha zo‘r usul.

### Oxir-oqibat (Linkin Parkning “In the End” qo‘shig‘i emas)

Exec tizim chaqiruvi doim ikki yo‘ldan biri bilan yakunlanadi:

- Ehtimol, bir necha qatlam skript interpretatorlaridan o‘tib, oxiri o‘zi tushunadigan bajariluvchi fayl formatiga yetib boradi va o‘sha kodni ishga tushiradi. Bu paytga kelib eski kod almashtirilgan bo‘ladi.
- … yoki barcha imkoniyatlarini ishlatib bo‘lib, dumini qisgancha chaqirgan dasturga xato kodini qaytaradi.

Unixga o‘xshash tizimdan foydalangan bo‘lsangiz, terminaldan ishga tushirilgan qobiq skriptlari shebang qatori yoki `.sh` kengaytmasi bo‘lmasa ham bajarilishini payqagan bo‘lishingiz mumkin. Qo‘lingiz ostida Windowsniki bo‘lmagan terminal bo‘lsa, buni hoziroq sinab ko‘ring:

**Qobiq seansi**

```
$ echo "echo hello" > ./file
$ chmod +x ./file
$ ./file
hello
```

(`chmod +x` operatsion tizimga fayl bajariluvchi ekanini bildiradi. Busiz uni ishga tushira olmaysiz.)

Xo‘sh, nega qobiq skripti qobiq skripti sifatida ishlayapti? Hech qanday belgisi bo‘lmasa, yadroning format ishlov beruvchilarida qobiq skriptini aniqlashning tayinli yo‘li bo‘lmasligi kerak-ku!

Gap shundaki, bu xatti-harakat yadroga tegishli emas ekan. Aslida bu *qobiqning* muvaffaqiyatsizlik holatini hal qilishda keng tarqalgan usuli.

Faylni qobiq orqali ishga tushirganingizda exec tizim chaqiruvi muvaffaqiyatsiz tugasa, ko‘pchilik qobiqlar fayl nomini birinchi argument qilib yangi qobiq ochadi va shu yo‘l bilan *faylni qobiq skripti sifatida qayta bajarib ko‘radi*. Bash bunday interpretator sifatida odatda o‘zidan foydalanadi, ZSH esa `sh` nima bo‘lsa, o‘shandan, odatda [Bourne shell](https://en.wikipedia.org/wiki/Bourne_shell)dan foydalanadi.

Bu xatti-harakatning shunchalik keng tarqalganiga sabab — u [*POSIX*](https://en.wikipedia.org/wiki/POSIX)da belgilangan. POSIX — kodni Unix tizimlari o‘rtasida ko‘chma qilish uchun ishlab chiqilgan eski standart. Aksariyat vositalar va operatsion tizimlar POSIXga qat’iy amal qilmasa-da, uning ko‘plab qoidalari hanuz umumiy bo‘lib qolgan.

> Agar \[exec tizim chaqiruvi\] `[ENOEXEC]` xatosiga teng xato tufayli muvaffaqiyatsiz tugasa, **qobiq birinchi operand sifatida buyruq nomi berilgan qobiqni chaqirishga teng buyruqni bajarishi**, qolgan barcha argumentlarni esa yangi qobiqqa uzatishi kerak. Agar bajariluvchi fayl matnli fayl bo‘lmasa, qobiq bu buyruqni bajarmasligi mumkin. Bunday holda u xato xabarini chiqarishi va 126 chiqish holatini qaytarishi kerak.
>
> *Manba: [Shell Command Language, POSIX.1-2017](https://pubs.opengroup.org/onlinepubs/9699919799.2018edition/utilities/V3_chap02.html#tag_18_09_01_01)*

Kompyuterlar naqadar zo‘r!

<a id="bob-4"></a>

## 4-bob: Elf-lordga aylanamiz

Endi `execve`ni ancha puxta tushunamiz. Aksariyat yo‘llarning oxirida yadro ishga tushirish kerak bo‘lgan, mashina kodi bor yakuniy dasturga yetib boradi. Odatda kodga sakrashdan oldin tayyorgarlik jarayoni talab qilinadi: masalan, dasturning turli qismlarini xotiraning to‘g‘ri joylariga yuklash kerak. Har bir dasturning turli narsalar uchun turlicha hajmda xotiraga ehtiyoji bor, shu sababli dasturni bajarishga qanday tayyorlashni belgilaydigan standart fayl formatlari mavjud. Linux bunday formatlarning ko‘pini qo‘llab-quvvatlaydi, lekin ularning eng keng tarqalgani, shubhasiz, *ELF* (executable and linkable format — bajariluvchi va bog‘lanuvchi format).

![Qog‘ozga marker bilan chizilgan rasm: meditatsiya qilayotgan elf bir qo‘lida gnu antilopasining, ikkinchisida Linux pingvinining boshini ushlab turibdi. Imzo: Niki.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/gnu-linux-elf-drawing.jpg)

*Rasmdagi yozuvlar: “Tokchadagi elf (elf on a shelf) haqida eshitgansiz! Endi esa kutib oling… GNU/Linuxdagi ELF!” Elf: “Rostini aytganda, Linux — faqat yadro, operatsion tizim esa…”*

(Bu yoqimtoy rasm uchun [Niki Keysga](https://ncase.me/) (Nicky Case) rahmat.)

> **Qo‘shimcha: elflar hamma joyda bormi?**
>
> Linuxda ilova yoki buyruq qatori dasturini ishga tushirsangiz, uning ELF fayl bo‘lish ehtimoli nihoyatda katta. macOSda esa amaldagi standart format — [Mach-O](https://en.wikipedia.org/wiki/Mach-O). Mach-O ELF bajaradigan barcha ishlarni qiladi, faqat tuzilishi boshqacha. Windowsda .exe fayllar [Portable Executable](https://en.wikipedia.org/wiki/Portable_Executable) formatidan foydalanadi. Bu ham boshqa format, lekin g‘oyasi bir xil.

Linux yadrosida ELF fayllar bilan `binfmt_elf` ishlov beruvchisi shug‘ullanadi. U boshqa ko‘plab ishlov beruvchilardan murakkabroq bo‘lib, minglab qator kodni o‘z ichiga oladi. Uning vazifasi — ELF fayldan muayyan ma’lumotlarni ajratib olish va ular yordamida jarayonni xotiraga yuklab, bajarish.

*Binfmt ishlov beruvchilarini qatorlar soni bo‘yicha saralash uchun buyruq qatorida ozgina kung-fu ko‘rsatdim:*

**Qobiq seansi**

```
$ wc -l binfmt_* | sort -nr | sed 1d
    2181 binfmt_elf.c
    1658 binfmt_elf_fdpic.c
     944 binfmt_flat.c
     836 binfmt_misc.c
     158 binfmt_script.c
      64 binfmt_elf_test.c
```

### Fayl tuzilishi

`binfmt_elf` ELF fayllarni qanday bajarishini chuqurroq ko‘rishdan oldin fayl formatining o‘ziga nazar tashlaylik. ELF fayllar odatda to‘rt qismdan iborat bo‘ladi:

![ELF fayl tuzilishining umumiy ko‘rinishi: ketma-ket joylashgan to‘rtta qism.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/elf-file-structure.png)

*Rasmdagi yozuvlar: ELF faylning tuzilishi. ELF sarlavhasi — bajariluvchi fayl haqida asosiy ma’lumot hamda PHT va SHT joylashuvi. Dastur sarlavhalari jadvali (PHT) — ELF fayl ma’lumotlarini xotiraga qanday va qayerga yuklash kerakligini tavsiflaydi. Seksiya sarlavhalari jadvali (SHT) — nosozliklarni tuzatishga (debugging) yordam beradigan, ixtiyoriy ma’lumotlar “xaritasi”. Ma’lumotlar — bajariluvchi faylning barcha ma’lumotlari. PHT va SHT shu qismga ishora qiladi.*

#### ELF sarlavhasi

Har bir ELF faylda [ELF sarlavhasi](https://refspecs.linuxfoundation.org/elf/gabi4+/ch4.eheader.html) (ELF header) bo‘ladi. Uning juda muhim vazifasi bor — bajariluvchi fayl haqidagi asosiy ma’lumotlarni yetkazish, masalan:

- Fayl qaysi protsessorda ishlashga mo‘ljallangani. ELF fayllarda ARM va x86 kabi turli protsessorlar uchun mashina kodi bo‘lishi mumkin.
- Fayl bajariluvchi fayl sifatida mustaqil ishga tushirilishi kerakmi yoki boshqa dasturlar tomonidan “dinamik bog‘lanadigan kutubxona” sifatida yuklanishga mo‘ljallanganmi. Dinamik bog‘lash nimaligiga tez orada batafsil to‘xtalamiz.
- Bajariluvchi faylning kirish nuqtasi. ELF fayldagi ma’lumotlarni xotiraning aynan qayeriga yuklash kerakligi keyingi qismlarda ko‘rsatiladi. Kirish nuqtasi esa — butun jarayon yuklanib bo‘lgach, birinchi mashina kodi instruksiyasi xotiraning qayerida turishini ko‘rsatadigan xotira manzili.

ELF sarlavhasi har doim fayl boshida turadi. U dastur sarlavhalari jadvali va seksiya sarlavhalari jadvalining joylashuvini ko‘rsatadi; bu jadvallar faylning istalgan joyida bo‘lishi mumkin. Jadvallar esa, o‘z navbatida, faylning boshqa joylarida saqlangan ma’lumotlarga ishora qiladi.

#### Dastur sarlavhalari jadvali

[Dastur sarlavhalari jadvali](https://refspecs.linuxbase.org/elf/gabi4+/ch5.pheader.html) (program header table) — faylni ishga tushirish vaqtida qanday yuklash va bajarish haqidagi aniq tafsilotlardan iborat yozuvlar qatori. Har bir yozuvda u qanday tafsilotni belgilashini bildiruvchi tur maydoni bor. Masalan, `PT_LOAD` yozuvda xotiraga yuklanishi kerak bo‘lgan ma’lumotlar borligini, `PT_NOTE` esa segmentda hech qayerga yuklanishi shart bo‘lmagan axborot matni borligini bildiradi.

![Keng tarqalgan to‘rt xil dastur sarlavhasi turi ko‘rsatilgan jadval.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/elf-program-header-types.png)

*Rasmdagi yozuvlar: Keng tarqalgan dastur sarlavhasi turlari. PT_LOAD — xotiraga yuklanadigan ma’lumotlar. PT_NOTE — mualliflik huquqi haqidagi bildirishnoma, versiya ma’lumoti kabi erkin matn. PT_DYNAMIC — dinamik bog‘lash haqida ma’lumot. PT_INTERP — “ELF interpretatori” joylashgan yo‘l.*

Har bir yozuv o‘z ma’lumotlari faylning qayerida joylashganini va ba’zan bu ma’lumotlarni xotiraga qanday yuklash kerakligini ko‘rsatadi:

- U o‘z ma’lumotlarining ELF fayl ichidagi o‘rniga ishora qiladi.
- U ma’lumotlar xotiraning qaysi virtual manziliga yuklanishi kerakligini ko‘rsatishi mumkin. Segment xotiraga yuklash uchun mo‘ljallanmagan bo‘lsa, bu maydon odatda bo‘sh qoldiriladi.
- Ikki maydon ma’lumotlar uzunligini belgilaydi: biri fayldagi ma’lumotlar uzunligini, ikkinchisi yaratiladigan xotira sohasining uzunligini. Agar xotira sohasi fayldagi uzunlikdan katta bo‘lsa, ortiqcha xotira nollar bilan to‘ldiriladi. Bu ish vaqtida statik xotira segmentiga ehtiyoj sezadigan dasturlar uchun qulay. Bunday bo‘sh xotira segmentlari odatda [BSS](https://en.wikipedia.org/wiki/.bss) segmentlari deb ataladi.
- Nihoyat, bayroqlar maydoni segment xotiraga yuklansa, u bilan qanday amallarga ruxsat berilishini belgilaydi: `PF_R` uni o‘qiladigan, `PF_W` yoziladigan qiladi, `PF_X` esa bu protsessorda bajarilishiga ruxsat etilgan kod ekanini bildiradi.

#### Seksiya sarlavhalari jadvali

[Seksiya sarlavhalari jadvali](https://refspecs.linuxbase.org/elf/gabi4+/ch4.sheader.html) (section header table) — *seksiyalar* haqida ma’lumot beradigan yozuvlar qatori. Seksiya ma’lumotlari go‘yo ELF fayl ichidagi ma’lumotlarni ko‘rsatib beradigan xaritaga o‘xshaydi. U [nosozlik tuzatuvchilar](https://www.sourceware.org/gdb/) (debugger) kabi dasturlarga ma’lumotlarning turli bo‘laklari nimaga mo‘ljallanganini tushunishni osonlashtiradi.

![Orollar, daryolar, palmalar va kompas tasvirlangan eski xazina xaritasi. Ba’zi orollar .text, .data, .shstrtab va .bss seksiyalari nomi bilan belgilangan.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/elf-section-header-table-diagram.png)

*Rasmdagi yozuv: “Seksiya sarlavhalari jadvali — ikkilik ma’lumotlar uchun xaritaga o‘xshaydi”.*

Masalan, dastur sarlavhalari jadvali katta hajmdagi ma’lumotni xotiraga birga yuklashni belgilashi mumkin. Shu bitta `PT_LOAD` blokining ichida ham kod, ham global o‘zgaruvchilar bo‘lishi mumkin! Dasturni *ishga tushirish* uchun ularni alohida ko‘rsatishga hojat yo‘q: protsessor shunchaki kirish nuqtasidan boshlab oldinga yuradi va dastur so‘ragan paytda, so‘ragan joydagi ma’lumotlarga murojaat qiladi. Biroq dasturni *tahlil qiladigan* nosozlik tuzatuvchi kabi vosita har bir soha aynan qayerda boshlanib, qayerda tugashini bilishi kerak. Aks holda u “hello” deb yozilgan matnni kod sifatida dekodlashga urinishi (va bu yaroqli kod bo‘lmagani uchun portlab ketishi) mumkin. Mana shu ma’lumot seksiya sarlavhalari jadvalida saqlanadi.

Seksiya sarlavhalari jadvali odatda faylga qo‘shiladi, lekin aslida u majburiy emas. ELF fayllar bu jadval butunlay olib tashlansa ham bemalol ishlayveradi. Kodi nima qilishini yashirmoqchi bo‘lgan dasturchilar ba’zan [dekodlash qiyinroq bo‘lsin deb](https://binaryresearch.github.io/2019/09/17/Analyzing-ELF-Binaries-with-Malformed-Headers-Part-1-Emulating-Tiny-Programs.html) ELF fayllaridan seksiya sarlavhalari jadvalini ataylab olib tashlaydi yoki buzib qo‘yadi.

Har bir seksiyaning nomi, turi hamda undan qanday foydalanish va uni qanday dekodlash kerakligini bildiruvchi ba’zi bayroqlari bor. Odat bo‘yicha standart nomlar nuqta bilan boshlanadi. Eng ko‘p uchraydigan seksiyalar:

- `.text`: xotiraga yuklanib, protsessorda bajariladigan mashina kodi. Turi `SHT_PROGBITS` bo‘lib, bajariluvchi ekanini bildiruvchi `SHF_EXECINSTR` va bajarish uchun xotiraga yuklanishini anglatuvchi `SHF_ALLOC` bayroqlariga ega. (Nomi sizni chalg‘itmasin, u baribir oddiy ikkilik mashina kodi! O‘qiladigan “matn” bo‘lmasa ham uning `.text` deb atalishi menga doim biroz g‘alati tuyulgan.)
- `.data`: bajariluvchi fayl ichiga yozib qo‘yilgan, xotiraga yuklanadigan boshlang‘ich qiymatli ma’lumotlar. Masalan, biror matn saqlangan global o‘zgaruvchi shu seksiyada bo‘lishi mumkin. Quyi darajadagi kod yozsangiz, statik o‘zgaruvchilar shu seksiyaga tushadi. Buning ham turi `SHT_PROGBITS`; bu seksiyada shunchaki “dastur uchun ma’lumot” borligini bildiradi. Uning bayroqlari `SHF_ALLOC` va yoziladigan xotira ekanini bildiruvchi `SHF_WRITE`.
- `.bss`: boshida nollar bilan to‘ldirilgan holda ajratiladigan xotira odatiy hol ekanini aytib o‘tgandim. ELF faylga bir uyum bo‘sh baytni qo‘shish isrof bo‘lardi, shu sababli BSS deb ataladigan maxsus segment turi ishlatiladi. Nosozliklarni tuzatayotganda BSS segmentlari haqida bilish foydali, shuning uchun seksiya sarlavhalari jadvalida ham ajratiladigan xotira uzunligini ko‘rsatuvchi yozuv bor. Uning turi `SHT_NOBITS`, bayroqlari `SHF_ALLOC` va `SHF_WRITE`.
- `.rodata`: xuddi `.data`ning o‘zi, faqat undan o‘qish mumkin, xolos. `printf("Hello, world!")` ni bajaradigan juda sodda C dasturida “Hello world!” satri `.rodata` seksiyasida, uni ekranga chiqaradigan kod esa `.text` seksiyasida bo‘ladi.
- `.shstrtab`: bu amalga oshirishga oid qiziq tafsilot! Seksiyalarning nomlari (`.text` va `.shstrtab` kabilar) seksiya sarlavhalari jadvalining o‘ziga yozilmaydi. Buning o‘rniga har bir yozuvda uning nomi ELF faylning qayerida turganini ko‘rsatuvchi siljish (offset) saqlanadi. Shu tufayli jadvaldagi barcha yozuvlar bir xil hajmda bo‘lib, ularni tahlil qilish osonlashadi: nomgacha bo‘lgan siljish — qat’iy hajmli son, nomning o‘zi jadvalga kiritilsa, uzunligi o‘zgaruvchan satr kerak bo‘lardi. Barcha nomlar `.shstrtab` deb ataladigan, turi `SHT_STRTAB` bo‘lgan alohida seksiyada saqlanadi.

#### Ma’lumotlar

Dastur va seksiya sarlavhalari jadvallaridagi barcha yozuvlar ELF fayl ichidagi ma’lumot bloklariga ishora qiladi: ularni xotiraga yuklash uchunmi, dastur kodi qayerdaligini ko‘rsatish uchunmi yoki shunchaki seksiyalarga nom berish uchunmi — farqi yo‘q. Bu turli ma’lumotlarning hammasi ELF faylning ma’lumotlar qismida joylashgan.

![ELF faylning turli qismlari ma’lumotlar blokidagi joylarga qanday ishora qilishini ko‘rsatuvchi diagramma. PHT va SHT yozuvlari bitta “Hello, world!” matniga ishora qiladi, SHT yozuvining nomi ham shu blokda saqlangan.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/elf-data-section.png)

*Rasmdagi yozuvlar: Dastur sarlavhasi yozuvi — Turi: PT_INTERP, Ma’lumot: (/lib64/l...). Dastur sarlavhasi yozuvi — Turi: PT_LOAD, Ma’lumot: (Hello, w...). Seksiya sarlavhasi yozuvi — Nomi: (.rodata), Ma’lumot: (Hello, w...). Va hokazo. Pastda: Ma’lumotlar qismi.*

### Bog‘lash haqida qisqacha

`binfmt_elf` kodiga qaytamiz: yadroni dastur sarlavhalari jadvalidagi ikki turdagi yozuv qiziqtiradi.

`PT_LOAD` segmentlari `.text` va `.data` seksiyalari kabi barcha dastur ma’lumotlarini xotiraning qayeriga yuklash kerakligini belgilaydi. Yadro protsessor dasturni bajara olishi uchun ELF fayldan shu yozuvlarni o‘qib, ma’lumotlarni xotiraga yuklaydi.

Dastur sarlavhalari jadvalidagi yadroni qiziqtiradigan ikkinchi turdagi yozuv — `PT_INTERP`. U “dinamik bog‘lash muhitini” (dynamic linking runtime) belgilaydi.

Dinamik bog‘lash nimaligini aytishdan oldin umuman “bog‘lash” (linking) haqida gaplashaylik. Dasturchilar odatda dasturlarini qayta ishlatiladigan kod kutubxonalari, masalan, yuqorida aytib o‘tganimiz libc ustiga quradi. Manba kodingiz bajariluvchi faylga aylantirilayotganda bog‘lovchi (linker) deb ataladigan dastur kutubxona kodini topib, uni bajariluvchi faylga nusxalaydi va shu yo‘l bilan barcha havolalarni hal qiladi. Bu jarayon *statik bog‘lash* deb ataladi: tashqi kod tarqatiladigan faylning o‘ziga qo‘shib yuboriladi.

Biroq ba’zi kutubxonalar juda keng tarqalgan. libcdan dunyodagi deyarli har bir dastur foydalanadi, chunki u tizim chaqiruvlari orqali operatsion tizim bilan ishlashning kanonik interfeysi. Kompyuteringizdagi har bir dasturga libcning alohida nusxasini qo‘shish joyni dahshatli isrof qilish bo‘lardi. Bundan tashqari, kutubxonadagi xatolar undan foydalanadigan har bir dastur yangilanishini kutmasdan, bitta joyda tuzatilsa, yaxshi bo‘lardi. Bu muammolarning yechimi — dinamik bog‘lash.

Statik bog‘langan dasturga `bar` nomli kutubxonadagi `foo` funksiyasi kerak bo‘lsa, dasturga butun `foo`ning nusxasi qo‘shiladi. Dinamik bog‘langan bo‘lsa-chi, faqat “Menga `bar` kutubxonasidagi `foo` kerak” degan havola qo‘shiladi. Dastur ishga tushirilganda `bar` kompyuterda o‘rnatilgan bo‘ladi, deb umid qilinadi va `foo` funksiyasining mashina kodi talabga ko‘ra xotiraga yuklanadi. Kompyuterdagi `bar` kutubxonasi yangilansa, dasturning o‘ziga hech qanday o‘zgartirish kiritmasdan, keyingi ishga tushirishda yangi kod yuklanadi.

![Statik va dinamik bog‘lash farqi: chapda foo kodi ikkala dasturga alohida nusxalanadi, o‘ngda esa dasturlarda faqat foo nomi bor va ular foydalanuvchi kompyuteridagi bitta foo kodiga ishora qiladi.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/static-vs-dynamic-linking.png)

*Rasmdagi yozuvlar: Statik bog‘lash — kutubxona funksiyalari yig‘ish (build) paytida dasturchining kompyuteridan har bir bajariluvchi faylga nusxalanadi. Dinamik bog‘lash — bajariluvchi fayllar kutubxona funksiyalarining nomlariga havola qiladi, funksiyalar esa ish vaqtida foydalanuvchining kompyuteridan yuklanadi.*

### Amaldagi dinamik bog‘lash

Linuxda `bar` kabi dinamik bog‘lanadigan kutubxonalar odatda .so (Shared Object — umumiy obyekt) kengaytmali fayllarga joylanadi. Bu .so fayllar ham xuddi dasturlar kabi ELF fayllardir: ELF sarlavhasida fayl bajariluvchi fayl yoki kutubxona ekanini bildiruvchi maydon borligi esingizda bo‘lsa kerak. Bundan tashqari, umumiy obyektlarning seksiya sarlavhalari jadvalida `.dynsym` seksiyasi bo‘ladi. Unda fayldan qaysi belgilar (symbol) eksport qilingani va ularga dinamik bog‘lanish mumkinligi haqida ma’lumot saqlanadi.

Windowsda `bar` kabi kutubxonalar .dll (**d**ynamic **l**ink **l**ibrary) fayllariga joylanadi. macOS esa .dylib (**dy**namically linked **lib**rary) kengaytmasidan foydalanadi. macOS ilovalari va Windowsning .exe fayllari singari bularning formati ham ELF fayllardan biroz farq qiladi, lekin g‘oyasi va usuli bir xil.

Bog‘lashning ikki turi o‘rtasida qiziq bir farq bor: statik bog‘lashda kutubxonaning faqat ishlatiladigan qismlari bajariluvchi faylga qo‘shiladi va demak, xotiraga ham shularning o‘zi yuklanadi. Dinamik bog‘lashda esa xotiraga *butun kutubxona* yuklanadi. Bu avvaliga samarasizroqdek tuyulishi mumkin, ammo aslida zamonaviy operatsion tizimlar kutubxonani xotiraga bir marta yuklab, so‘ng uning kodini jarayonlar o‘rtasida bo‘lishish orqali *ko‘proq* joy tejaydi. Turli dasturlar uchun kutubxonaning holati turlicha bo‘lishi kerak, shuning uchun faqat kodni bo‘lishish mumkin. Shunga qaramay, bu o‘nlab, hatto yuzlab megabayt RAMni tejab berishi mumkin.

### Bajarish

ELF fayllarni ishga tushirayotgan yadroga qaytaylik. U bajarayotgan fayl dinamik bog‘langan bo‘lsa, operatsion tizim darhol uning kodiga sakray olmaydi, chunki kodning bir qismi yetishmaydi. Yodingizda bo‘lsa, dinamik bog‘langan dasturlarda o‘zlariga kerakli kutubxona funksiyalariga faqat havolalar bor!

Faylni ishga tushirish uchun operatsion tizim qaysi kutubxonalar kerakligini aniqlashi, ularni yuklashi, nomlangan barcha ko‘rsatkichlarni haqiqiy sakrash instruksiyalariga almashtirishi va *shundan keyin* dasturning asosiy kodini boshlashi kerak. Bu ELF formati bilan chuqur bog‘langan juda murakkab kod, shu bois u odatda yadroning bir qismi emas, alohida dastur bo‘ladi. ELF fayllar foydalanmoqchi bo‘lgan shu dasturga yo‘lni (odatda `/lib64/ld-linux-x86-64.so.2` kabi) dastur sarlavhalari jadvalidagi `PT_INTERP` yozuvida ko‘rsatadi.

ELF sarlavhasini o‘qib, dastur sarlavhalari jadvalini ko‘rib chiqqach, yadro yangi dastur uchun xotira tuzilmasini tayyorlashi mumkin. U barcha `PT_LOAD` segmentlarini xotiraga yuklashdan boshlaydi: dasturning statik ma’lumotlari, BSS makoni va mashina kodi joy-joyiga qo‘yiladi. Dastur dinamik bog‘langan bo‘lsa, yadro [ELF interpretatorini](https://unix.stackexchange.com/questions/400621/what-is-lib64-ld-linux-x86-64-so-2-and-why-can-it-be-used-to-execute-file) (`PT_INTERP`) bajarishi kerak bo‘ladi, shuning uchun interpretatorning ma’lumotlari, BSS va kodini ham xotiraga yuklaydi.

Endi yadro foydalanuvchi muhitiga qaytishda protsessor tiklaydigan instruksiya ko‘rsatkichini o‘rnatishi kerak. Bajariluvchi fayl dinamik bog‘langan bo‘lsa, yadro instruksiya ko‘rsatkichini ELF interpretatori kodining xotiradagi boshiga o‘rnatadi. Aks holda uni bajariluvchi faylning boshiga o‘rnatadi.

Yadro tizim chaqiruvidan qaytishga deyarli tayyor (biz hali ham `execve` ichida ekanimizni unutmang). U dastur ishga tushganda o‘qib olishi uchun `argc`, `argv` va muhit o‘zgaruvchilarini stekka joylaydi.

Endi registrlar tozalanadi. Tizim chaqiruviga ishlov berishdan oldin yadro registrlarning joriy qiymatini foydalanuvchi makoniga qaytishda tiklash uchun stekka saqlab qo‘yadi. Foydalanuvchi makoniga qaytishdan oldin yadro stekning shu qismini nollar bilan to‘ldiradi.

Nihoyat, tizim chaqiruvi tugaydi va yadro foydalanuvchi muhitiga qaytadi. U endi nolga aylangan registrlarni tiklaydi va saqlangan instruksiya ko‘rsatkichiga sakraydi. O‘sha ko‘rsatkich endi yangi dasturning (yoki ELF interpretatorining) boshlanish nuqtasi bo‘lib, joriy jarayon almashtirildi!

<a id="bob-5"></a>

## 5-bob: Kompyuteringizdagi tarjimon

Shu paytgacha xotiradan o‘qish va unga yozish haqida gapirganimda biroz mujmal gapirib keldim. Masalan, ELF fayllar ma’lumotlarni yuklash uchun aniq xotira manzillarini ko‘rsatadi. Unda nega turli jarayonlar bir xil xotiradan foydalanmoqchi bo‘lganda muammo chiqmaydi? Nega har bir jarayonning xotira muhiti go‘yo boshqacha?

Qolaversa, biz bu yerga qanday kelib qoldik? `execve` joriy jarayonni yangi dastur bilan *almashtiradigan* tizim chaqiruvi ekanini tushunamiz, lekin bu bir nechta jarayon qanday boshlanishini tushuntirmaydi. Eng birinchi dastur qanday ishga tushishini esa umuman tushuntirmaydi: boshqa barcha tuxumlarni (boshqa jarayonlarni) qaysi tovuq (jarayon) qo‘yadi (yaratadi)?

Sayohatimiz oxiriga yaqinlashyapmiz. Shu ikki savolga javob topganimizdan so‘ng, kompyuteringiz yoqilganidan to hozir foydalanayotgan dasturingiz ishga tushguncha nimalar bo‘lganini deyarli to‘liq tushunib olamiz.

### Xotira — soxta

Xo‘sh… xotira haqida. Gap shundaki, protsessor biror xotira manzilidan o‘qiganda yoki unga yozganda, aslida *jismoniy* xotiradagi (RAMdagi) o‘sha joyni nazarda tutmaydi. U *virtual* xotira makonidagi joyni ko‘rsatadi.

Protsessor [*xotirani boshqarish bloki*](https://en.wikipedia.org/wiki/Memory_management_unit) (memory management unit, MMU) deb ataladigan mikrosxema bilan gaplashadi. MMU virtual xotiradagi joylarni RAMdagi joylarga o‘giradigan, qo‘lida lug‘ati bor tarjimondek ishlaydi. Protsessorga `0xfffaf54834067fe2` xotira manzilidan o‘qish instruksiyasi berilsa, u MMUdan shu manzilni o‘girib berishni so‘raydi. MMU lug‘atga qarab, unga mos jismoniy manzil `0x53a4b64a90179fe2` ekanini topadi va bu sonni protsessorga qaytaradi. Shundan keyin protsessor RAMdagi o‘sha manzildan o‘qiy oladi.

![Jilmaygan protsessor va MMU suhbatlashyapti. Ko‘zoynak taqqan, novcha MMU qo‘lida katta lug‘at tutib turibdi. Protsessor xotira manzilini o‘girib berishni so‘raydi, MMU esa boshqa ko‘rsatkich bilan javob beradi.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/virtual-memory-mmu-example.png)

*Rasmdagi yozuvlar: Protsessor (CPU): “Hoy, 0xfffaf54834067fe2 nima?” MMU: “…0x52a4b65a90179fe2!” Kitob muqovasida: “Lug‘at. Ko‘rsatkichlar 0x0000 – 0xffff”.*

Kompyuter endigina yoqilganda xotiraga murojaatlar bevosita jismoniy RAMga boradi. Ishga tushishi bilanoq operatsion tizim tarjima lug‘atini yaratadi va protsessorga MMUdan foydalanishni boshlashni aytadi.

Bu lug‘at aslida *sahifalar jadvali* (page table) deb, xotiraga har bir murojaatni shu tarzda o‘girish tizimi esa *sahifalash* (paging) deb ataladi. Sahifalar jadvalidagi yozuvlar *sahifalar* deyiladi va har biri virtual xotiraning ma’lum bir bo‘lagi RAMga qanday mos kelishini ifodalaydi. Bu bo‘laklar har doim qat’iy hajmda bo‘ladi, sahifa hajmi esa protsessor arxitekturasiga qarab farq qiladi. x86-64 da standart sahifa hajmi 4 KiB, ya’ni har bir sahifa uzunligi 4096 bayt bo‘lgan xotira blokining mosligini belgilaydi.

Boshqacha aytganda, 4 KiB lik sahifalarda manzilning quyi 12 biti MMU o‘girishidan oldin ham, keyin ham doim bir xil bo‘ladi. Nega 12? Chunki o‘girishdan keyin olinadigan 4096 baytlik sahifa ichidagi joyni ko‘rsatish uchun aynan shuncha bit kerak.

x86-64 operatsion tizimlarga kattaroq, 2 MiB yoki 4 GiB lik sahifalarni yoqishga ham imkon beradi. Bu manzilni o‘girish tezligini oshirishi mumkin, lekin xotiraning parchalanishi va isrofini ko‘paytiradi. Bo‘lak hajmi qancha katta bo‘lsa, sahifa ichidagi joyni ko‘rsatish uchun shuncha ko‘p bit kerak bo‘ladi va demak, o‘girishdan oldin va keyin shuncha ko‘p bit o‘zgarmay qoladi.

![4 KiB lik sahifalashda xotira manzilining tuzilishi: quyi 12 bit sahifa ichidagi joyni ko‘rsatadi, qolgan bitlarni esa MMU o‘giradi.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/4kib-paging-address-breakdown.png)

*Rasmdagi yozuvlar: 4 KiB lik sahifalashda manzilning tuzilishi. 0xfffaf54834067fe2: “fffaf54834067” — MMU o‘giradi, sahifaning boshlang‘ich manziliga aylanadi; “fe2” — quyi 12 bit, sahifa ichidagi joyni ko‘rsatadi.*

Sahifalar jadvalining o‘zi RAMda joylashadi. Unda millionlab yozuv bo‘lishi mumkin, lekin har bir yozuv hajmi atigi bir necha bayt, shuning uchun sahifalar jadvali unchalik ko‘p joy egallamaydi.

Yuklanish paytida sahifalashni yoqish uchun yadro avval RAMda sahifalar jadvalini tuzadi. So‘ng jadval boshining jismoniy manzilini sahifalar jadvali baza registri (page table base register, PTBR) deb ataladigan registrga yozadi. Nihoyat, yadro xotiraga barcha murojaatlar MMU orqali o‘girilishi uchun sahifalashni yoqadi. x86-64 da PTBR vazifasini 3-boshqaruv registrining (CR3) yuqori 20 biti bajaradi. Sahifalashni yoqish uchun CR0 registrining PG (Paging) deb belgilangan 31-biti 1 ga o‘rnatiladi.

Sahifalash tizimining sehri shundaki, sahifalar jadvalini kompyuter ishlab turganda ham tahrirlash mumkin. Har bir jarayonning o‘z ajratilgan xotira makoniga ega bo‘lishi ham shu tufayli: operatsion tizim kontekstni bir jarayondan ikkinchisiga almashtirganda, muhim vazifalardan biri virtual xotira makonini jismoniy xotiraning boshqa sohasiga qayta bog‘lashdir. Aytaylik, sizda ikkita jarayon bor: A jarayonning kodi va ma’lumotlari (ehtimol, ELF fayldan yuklangan!) `0x0000000000400000` manzilida turishi, B jarayon esa o‘z kodi va ma’lumotlariga aynan o‘sha manzil orqali murojaat qilishi mumkin. Bu ikki jarayon hatto bitta dasturning ikki nusxasi bo‘lishi ham mumkin, chunki aslida ular bu manzillar oralig‘ini talashmaydi! A jarayonning ma’lumotlari jismoniy xotirada B jarayonnikidan olisda yotadi va shu jarayonga o‘tilayotganda yadro ularni `0x0000000000400000` manziliga bog‘laydi.

![Ikki jarayon odam qiyofasidagi multfilm kompyuterdan bir xil xotira manzilini o‘girib berishni so‘raydi. Kompyuter har biriga jismoniy xotiraning boshqa-boshqa bo‘lagini ko‘rsatadi.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/process-virtual-memory-mapping.png)

*Rasmdagi yozuvlar: A jarayon — “0x0000000000400000 manzilini o‘qi”; B jarayon — “0x0000000000400000 manzilini o‘qi”; pastda — Jismoniy xotira (RAM).*

> **Qo‘shimcha: ELF haqida la’nati fakt**
>
> Ba’zi vaziyatlarda `binfmt_elf` xotiraning birinchi sahifasini nollarga bog‘lashi kerak bo‘ladi. ELFni birinchi bo‘lib qo‘llab-quvvatlagan, 1988-yilgi UNIX System V Release 4.0 (SVr4) operatsion tizimi uchun yozilgan ba’zi dasturlar null ko‘rsatkichlarni o‘qib bo‘lishiga tayanadi. Va qandaydir ajabtovur sabab bilan ayrim dasturlar hanuz shunga tayanadi.
>
> Aftidan, buni amalga oshirgan Linux yadrosi dasturchisi [sal norozi bo‘lgan](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/fs/binfmt_elf.c#L1322-L1329):
>
> *“Bu nega kerak, deysizmi??? Gap shundaki, SVr4 0-sahifani faqat o‘qish uchun bog‘laydi va ba’zi ilovalar shu xatti-harakatga ‘tayanadi’. Ularni qayta kompilyatsiya qilish qo‘limizdan kelmagani uchun SVr4 xatti-harakatini taqlid qilamiz. Eh.”*
>
> Eh.

### Sahifalash va xavfsizlik

Xotirani sahifalash tufayli jarayonlar bir-biridan ajratiladi. Bu kod yozishni qulaylashtiradi (xotiradan foydalanish uchun jarayonlar boshqa jarayonlardan xabardor bo‘lishi shart emas), shu bilan birga xavfsizlikning bir darajasini ham yaratadi: jarayonlar boshqa jarayonlarning xotirasiga kira olmaydi. Bu maqola boshidagi savollardan biriga yarim javob bo‘ladi:

> Dasturlar bevosita protsessorda ishlasa, protsessor esa RAMga bevosita murojaat qila olsa, nega kod boshqa jarayonlarning yoki, xudo ko‘rsatmasin, yadroning xotirasiga kira olmaydi?

*Esingizdami? Go‘yo ancha zamonlar o‘tib ketgandek…*

Yadro xotirasi-chi? Avval eng muhimi: ishlayotgan barcha jarayonlarni, hatto sahifalar jadvalining o‘zini kuzatib borish uchun yadro o‘ziga tegishli talay ma’lumotni saqlashi kerakligi aniq. Har safar apparat uzilishi, dasturiy uzilish yoki tizim chaqiruvi ishga tushib, protsessor yadro rejimiga o‘tganda, yadro kodi bu xotiraga qandaydir yo‘l bilan kirishi lozim.

Linuxning yechimi — virtual xotira makonining yuqori yarmini doim yadroga ajratish. Shuning uchun Linux [*yuqori yarimdagi yadro*](https://wiki.osdev.org/Higher_Half_Kernel) (higher half kernel) deb ataladi. Windows ham [shunga o‘xshash](https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/overview-of-windows-memory-space) usulni qo‘llaydi, macOS esa… [biroz](https://www.researchgate.net/figure/Overview-of-the-Mac-OS-X-virtual-memory-system-which-resides-inside-the-Mach-portion-of_fig1_264086271) [murakkabroq](https://developer.apple.com/library/archive/documentation/Performance/Conceptual/ManagingMemory/Articles/AboutMemory.html) [ekan](https://developer.apple.com/library/archive/documentation/Darwin/Conceptual/KernelProgramming/vm/vm.html) va u haqda o‘qiyverib miyam qulog‘imdan oqib tushdi. \~(++)\~

![Virtual xotira makoni lenta ko‘rinishida: chap yarmi foydalanuvchi makoni, o‘ng yarmi yadro makoni, ularni 0x8000000000000000 manzili ajratib turadi.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/higher-half-kernel-memory-map.png)

*Rasmdagi yozuvlar: Foydalanuvchi makoni — bajarilayotgan dastur uchun xotira. Yadro makoni — yadroga oid hamma narsa uchun ajratilgan qat’iy soha.*

Biroq foydalanuvchi muhitidagi jarayonlar yadro xotirasini o‘qiy olsa yoki unga yoza olsa, xavfsizlik uchun falokat bo‘lardi. Shuning uchun sahifalash himoyaning ikkinchi qatlamini ham ta’minlaydi: har bir sahifada ruxsat bayroqlari ko‘rsatilishi shart. Bir bayroq sohaga yozish mumkinmi yoki uni faqat o‘qish mumkinmi, shuni belgilaydi. Boshqa bayroq protsessorga soha xotirasiga faqat yadro rejimida murojaat qilish mumkinligini aytadi. Aynan shu ikkinchi bayroq yadroning butun yuqori yarim makonini himoya qilishga xizmat qiladi: aslida foydalanuvchi makonidagi dasturlarning virtual xotira xaritasida butun yadro xotirasi bor, faqat ularda unga kirish uchun ruxsat yo‘q.

![Sahifalar jadvali yozuvidagi ruxsat bayroqlari ro‘yxati.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/page-table-entry-permissions.png)

*Rasmdagi yozuvlar: Sahifalar jadvali yozuvi. Mavjud (present): ha. O‘qish/yozish: faqat o‘qish. Foydalanuvchi/yadro: barcha rejimlar. O‘zgartirilgan (dirty): yo‘q. Murojaat qilingan (accessed): ha. Va hokazo.*

Sahifalar jadvalining o‘zi ham aslida yadro xotirasi makonida joylashgan! Taymer mikrosxemasi jarayonni almashtirish uchun apparat uzilishini ishga tushirganda, protsessor imtiyoz darajasini yadro rejimiga o‘tkazadi va Linux yadrosi kodiga sakraydi. Yadro rejimida (Intel 0-halqasida) bo‘lgani uchun protsessor yadro himoyalagan xotira sohasiga kira oladi. Shunda yadro xotiraning o‘sha yuqori yarmida qayerdadir turgan sahifalar jadvaliga yozib, virtual xotiraning quyi yarmini yangi jarayon uchun qayta bog‘laydi. Yadro yangi jarayonga o‘tib, protsessor foydalanuvchi rejimiga kirgach, u endi yadro xotirasining hech bir qismiga murojaat qila olmaydi.

Xotiraga deyarli har qanday murojaat MMU orqali o‘tadi. Uzilish deskriptorlari jadvalidagi ishlov beruvchi ko‘rsatkichlari-chi? Ular ham yadroning virtual xotira makonidagi manzillarni ko‘rsatadi.

### Ierarxik sahifalash va boshqa optimallashtirishlar

64 bitli tizimlarda xotira manzillarining uzunligi 64 bit, demak, 64 bitli virtual xotira makonining hajmi naq 16 [eksbibayt](https://en.wiktionary.org/wiki/exbibyte). Bu aql bovar qilmas darajada katta: hozir mavjud yoki yaqin orada paydo bo‘ladigan har qanday kompyuternikidan ancha ko‘p. Bilishimcha, eng ko‘p RAMga ega bo‘lgan kompyuter — [Blue Waters superkompyuteri](https://en.wikipedia.org/wiki/Blue_Waters), unda 1,5 petabaytdan ortiq RAM bo‘lgan. Bu ham 16 EiB ning 0,01 foizidan kam.

Agar virtual xotira makonining har bir 4 KiB lik bo‘lagi uchun sahifalar jadvalida yozuv talab qilinsa, 4 503 599 627 370 496 ta yozuv kerak bo‘lardi. Har bir yozuv uzunligi 8 bayt bo‘lsa, birgina sahifalar jadvalini saqlash uchun 32 pebibayt RAM kerak bo‘lardi. E’tibor bergan bo‘lsangiz, bu ham kompyuterdagi eng katta RAM bo‘yicha jahon rekordidan ko‘p.

> **Qo‘shimcha: birliklar nega bunaqa g‘alati?**
>
> Bu kam uchraydi va juda xunuk ko‘rinadi, bilaman, lekin bayt hajmining ikkilik birliklarini (2 ning darajalari) metrik birliklardan (10 ning darajalari) aniq farqlashni muhim deb bilaman. Kilobayt, kB — 1000 baytni bildiradigan SI birligi. Kibibayt, KiB — 1024 baytni bildiradigan, IEC tavsiya qilgan birlik. Protsessorlar va xotira manzillari haqida gap ketganda baytlar soni odatda ikkining darajalari bo‘ladi, chunki kompyuterlar ikkilik tizimda ishlaydi. 1024 ma’nosida KB (undan ham yomoni, kB) deb yozish chalkashlikni ko‘paytirardi.

Butun virtual xotira makoni uchun sahifalar jadvalida ketma-ket yozuvlar tutishning iloji yo‘q (yoki kamida bu mutlaqo noqulay). Shuning uchun protsessor arxitekturalarida *ierarxik sahifalash* (hierarchical paging) qo‘llanadi. Ierarxik sahifalash tizimlarida donadorligi tobora maydalashib boradigan bir necha darajali sahifalar jadvallari bo‘ladi. Eng yuqori darajadagi yozuvlar xotiraning katta bloklarini qamrab oladi va kichikroq bloklarning sahifalar jadvallariga ishora qiladi, natijada daraxtsimon tuzilma hosil bo‘ladi. 4 KiB yoki sahifa hajmi qancha bo‘lsa, shuncha kattalikdagi bloklarning alohida yozuvlari esa bu daraxtning barglaridir.

x86-64 tarixan 4 darajali ierarxik sahifalashdan foydalanadi. Bu tizimda har bir sahifalar jadvali yozuvini topish uchun jadval boshidan manzilning ma’lum bir qismi qadar siljiladi. Bu qism eng katta bitlardan boshlanadi va ular prefiks vazifasini bajaradi, shu tariqa yozuv o‘sha bitlar bilan boshlanadigan barcha manzillarni qamrab oladi. Yozuv keyingi darajadagi jadvalning boshini ko‘rsatadi; unda shu xotira blokiga tegishli quyi daraxtlar bo‘lib, ular ham navbatdagi bitlar guruhi bo‘yicha indekslanadi.

x86-64 ning 4 darajali sahifalashini loyihalaganlar sahifalar jadvali egallaydigan joyni tejash uchun barcha virtual ko‘rsatkichlarning yuqori 16 bitini e’tiborga olmaslikka ham qaror qilishgan. 48 bit 128 TiB virtual manzil makonini beradi va bu yetarlicha katta deb topilgan. (To‘liq 64 bit bilan 16 EiB bo‘lardi, bu esa juda ko‘plik qiladi.)

Dastlabki 16 bit tashlab ketilgani uchun sahifalar jadvalining birinchi darajasini indekslaydigan “eng katta bitlar” aslida 63-bitdan emas, 47-bitdan boshlanadi. Bu yana shuni anglatadiki, shu bobda yuqoriroqda keltirilgan yuqori yarimdagi yadro diagrammasi texnik jihatdan noaniq edi: yadro makonining boshlang‘ich manzili 64 bitdan kichikroq manzil makonining o‘rta nuqtasi sifatida ko‘rsatilishi kerak edi.

![x86-64 dagi 4 darajali sahifalashning batafsil rangli diagrammasi. Har bir darajada manzil bitlarining bir qismi jadvalning boshlang‘ich manziliga qo‘shiladi va topilgan yozuv keyingi darajadagi jadvalga ishora qiladi.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/multilevel-paging-explainer.png)

*Rasmdagi yozuvlar: x86-64 da sahifalash (4 darajali).*

- *4-daraja (yagona, eng yuqori jadval): sahifalar jadvalining baza manzili + 39–47-bitlar → L3 jadvalining manzili. Barcha manzillar.*
- *3-daraja (turli \[n²\] ta 3-daraja jadvali): L3 jadvalining boshlang‘ich manzili + 30–38-bitlar → L2 jadvalining manzili. Shu prefiks bilan boshlanadigan manzillar.*
- *2-daraja (turli \[n³\] ta 2-daraja jadvali): L2 jadvalining boshlang‘ich manzili + 21–29-bitlar → L1 jadvalining manzili. Shu prefiks bilan boshlanadigan manzillar.*
- *1-daraja (turli \[n⁴\] ta 1-daraja jadvali): L1 jadvalining boshlang‘ich manzili + 12–20-bitlar → PTE, ya’ni RAM manzili. Shu prefiks bilan boshlanadigan manzillar.*
- *(Jadvalni baza manziliga bitlar qiymatini qo‘shish orqali indekslaymiz.)*
- *PTE RAMdagi 4 KiB lik blokning boshini ko‘rsatadi. MMU yakuniy jismoniy manzilni olish uchun shu manzilga 0–11-bitlarni qo‘shadi. (12 bit = 4096 ta qiymat = 4 KiB)*

Ierarxik sahifalash joy muammosini hal qiladi, chunki daraxtning istalgan darajasida keyingi yozuvga ko‘rsatkich null (`0x0`) bo‘lishi mumkin. Shu tufayli sahifalar jadvalining butun-butun quyi daraxtlarini tushirib qoldirsa bo‘ladi, ya’ni virtual xotira makonining bog‘lanmagan sohalari RAMda umuman joy egallamaydi. Bog‘lanmagan xotira manzillarini qidirish tez muvaffaqiyatsiz tugaydi, chunki protsessor daraxtning yuqoriroq qismida bo‘sh yozuvni ko‘rishi bilanoq xato bera oladi. Sahifalar jadvali yozuvlarida mavjudlik bayrog‘i ham bor: uning yordamida manzil yaroqlidek ko‘rinsa ham, yozuvni yaroqsiz deb belgilash mumkin.

Ierarxik sahifalashning yana bir afzalligi — virtual xotira makonining katta qismlarini samarali almashtira olish. Virtual xotiraning katta bir qismi bitta jarayon uchun jismoniy xotiraning bir sohasiga, boshqa jarayon uchun esa boshqa sohasiga bog‘langan bo‘lishi mumkin. Yadro ikkala moslikni ham xotirada saqlab, jarayonni almashtirayotganda daraxtning yuqori darajasidagi ko‘rsatkichlarnigina yangilashi kifoya. Agar butun xotira makonining mosligi yozuvlarning yassi massivi sifatida saqlansa, yadro juda ko‘p yozuvni yangilashiga to‘g‘ri kelardi. Bu sekin bo‘lardi va baribir har bir jarayonning xotira mosliklarini alohida kuzatib borishni talab qilardi.

x86-64 “tarixan” 4 darajali sahifalashdan foydalanadi dedim, chunki yaqinda chiqqan protsessorlarda [5 darajali sahifalash](https://en.wikipedia.org/wiki/Intel_5-level_paging) joriy qilingan. 5 darajali sahifalash yana bir bilvosita daraja hamda yana 9 ta manzil biti qo‘shib, 57 bitli manzillar bilan manzil makonini 128 PiB gacha kengaytiradi. 5 darajali sahifalashni [2017-yildan beri](https://lwn.net/Articles/717293/) Linux, shuningdek, Windows 10 va 11 ning so‘nggi server versiyalari kabi operatsion tizimlar qo‘llab-quvvatlaydi.

> **Qo‘shimcha: jismoniy manzil makonining chegaralari**
>
> Operatsion tizimlar virtual manzillar uchun 64 bitning hammasini ishlatmaganidek, protsessorlar ham to‘liq 64 bitli jismoniy manzillardan foydalanmaydi. 4 darajali sahifalash standart bo‘lgan paytda x86-64 protsessorlari 46 bitdan ko‘pini ishlatmagan, ya’ni jismoniy manzil makoni atigi 64 TiB bilan cheklangan. 5 darajali sahifalash bilan bu 52 bitgacha kengaytirildi va 4 PiB jismoniy manzil makoni qo‘llab-quvvatlanadigan bo‘ldi.
>
> Operatsion tizim darajasida virtual manzil makoni jismoniy manzil makonidan katta bo‘lgani foydali. Linus Torvalds [aytganidek](https://www.realworldtech.com/forum/?threadid=76912&curpostid=76973): “\[U\] kattaroq bo‘lishi kerak, *kamida* ikki barobar, rostini aytsam, bu ham zo‘rg‘a yetadi, o‘n barobar yoki undan ko‘p bo‘lgani esa ancha yaxshi. Buni tushunmagan odam — ahmoq. Gap tamom”.

### Svoping va talab bo‘yicha sahifalash

Xotiraga murojaat bir necha sababga ko‘ra muvaffaqiyatsiz tugashi mumkin: manzil ruxsat etilgan oraliqdan tashqarida bo‘lishi, sahifalar jadvalida bog‘lanmagan bo‘lishi yoki yozuvi “mavjud emas” deb belgilangan bo‘lishi mumkin. Bu hollarning har birida MMU muammoni yadro hal qilishi uchun *sahifa xatosi* (page fault) deb ataladigan apparat uzilishini ishga tushiradi.

Ba’zi hollarda o‘qish chindan ham noto‘g‘ri yoki taqiqlangan bo‘ladi. Bunda yadro, ehtimol, dasturni [segmentatsiya xatosi](https://en.wikipedia.org/wiki/Segmentation_fault) (segmentation fault) bilan to‘xtatadi.

**Qobiq seansi**

```
$ ./program
Segmentation fault (core dumped)
$
```

> **Qo‘shimcha: segfault ontologiyasi**
>
> “Segmentatsiya xatosi” turli kontekstda turli ma’noni anglatadi. Xotira ruxsatsiz o‘qilganda MMU “segmentatsiya xatosi” deb ataladigan apparat uzilishini ishga tushiradi. Shu bilan birga, operatsion tizim xotiraga noqonuniy murojaat qilgan dasturni to‘xtatish uchun unga yuborishi mumkin bo‘lgan signal ham “segmentatsiya xatosi” deb ataladi.

Boshqa hollarda esa xotiraga murojaat *ataylab* muvaffaqiyatsiz tugatilishi mumkin. Bunda operatsion tizim xotirani to‘ldiradi va so‘ng *boshqaruvni qayta urinib ko‘rish uchun protsessorga qaytaradi*. Masalan, operatsion tizim diskdagi faylni aslida RAMga yuklamay turib virtual xotiraga bog‘lab qo‘yishi, keyin esa o‘sha manzil so‘ralib, sahifa xatosi yuz berganda uni jismoniy xotiraga yuklashi mumkin. Bu *talab bo‘yicha sahifalash* (demand paging) deb ataladi.

![Talab bo‘yicha sahifalash apparat uzilishlari yordamida qanday ishlashini ko‘rsatuvchi uch qismli komiks.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/demand-paging-with-page-faults-comic.png)

*Rasmdagi yozuvlar: 1-qism. Protsessor: “0xffff ni o‘qi”. MMU: “???” — SAHIFA XATOSI! 2-qism. Sahifa xatosiga ishlov beruvchi! Protsessor: “…ma’lumotlar RAMga yuklanyapti… Tayyor!” Uzilishdan qaytish. 3-qism. MMU (o‘ziga): “E, sahifa endi bor ekan-ku”. MMU: “Mana, xotirangiz!” Protsessor: “Rahmat!”*

Avvalo, bu diskdagi butun-butun fayllarni virtual xotiraga “yalqovlik bilan”, ya’ni faqat kerak bo‘lganda yuklanadigan qilib bog‘laydigan [mmap](https://man7.org/linux/man-pages/man2/mmap.2.html) kabi tizim chaqiruvlarini mumkin qiladi. Agar Facebookning sizib chiqqan til modeli uchun ishga tushirish muhiti bo‘lmish LLaMa.cpp bilan tanish bo‘lsangiz: yaqinda Jastin Tanni (Justine Tunney) uning butun yuklash mantig‘ini [mmapdan foydalanadigan qilib](https://justine.lol/mmap/), uni sezilarli darajada optimallashtirdi. (Agar u haqda oldin eshitmagan bo‘lsangiz, [ishlari bilan tanishing](https://justine.lol/)! Cosmopolitan Libc va APE juda zo‘r va ushbu maqola sizga yoqayotgan bo‘lsa, ular ham qiziq tuyulishi mumkin.)

> *Aftidan, Jastinning bu o‘zgarishdagi ishtiroki atrofida [bir](https://rentry.org/Jarted) [talay](https://news.ycombinator.com/item?id=35413289) [mojaro](https://news.ycombinator.com/item?id=35458004) bor ekan. Internetdagi notanish odamlar menga baqirmasligi uchungina aytib qo‘yyapman. Tan olaman, mojaroning ko‘p qismini o‘qimaganman, Jastinning ishlari zo‘rligi haqida aytganlarimning barchasi esa hamon rost.*

Dastur va uning kutubxonalarini ishga tushirganingizda yadro aslida xotiraga hech narsa yuklamaydi. U faqat faylning mmapini yaratadi. Protsessor kodni bajarishga uringan zahoti sahifa xatosi yuz beradi va yadro sahifani haqiqiy xotira bloki bilan almashtiradi.

Talab bo‘yicha sahifalash siz “svoping” (swapping) yoki “sahifalash” (paging) nomi bilan uchratgan bo‘lishingiz mumkin bo‘lgan usulga ham imkon beradi. Operatsion tizim xotira sahifalarini diskka yozib, ularni jismoniy xotiradan olib tashlash, ammo mavjudlik bayrog‘ini 0 ga qo‘ygan holda virtual xotirada qoldirish yo‘li bilan jismoniy xotirani bo‘shatishi mumkin. O‘sha virtual xotira o‘qilsa, operatsion tizim uni diskdan RAMga tiklab, mavjudlik bayrog‘ini yana 1 ga qo‘yadi. Diskdan yuklanayotgan xotiraga joy ochish uchun operatsion tizim RAMning boshqa bir qismini svop qilishiga to‘g‘ri kelishi mumkin. Diskdan o‘qish va unga yozish sekin, shuning uchun operatsion tizimlar samarali [sahifalarni almashtirish algoritmlari](https://en.wikipedia.org/wiki/Page_replacement_algorithm) yordamida svopingni imkon qadar kamaytirishga harakat qiladi.

Bir qiziq hiyla — sahifalar jadvalidagi jismoniy xotira ko‘rsatkichlaridan fayllarning jismoniy xotira qurilmasidagi joylashuvini saqlash uchun foydalanish. MMU mavjudlik bayrog‘i yo‘qligini ko‘rishi bilanoq sahifa xatosini beradi, shuning uchun ular yaroqsiz xotira manzili bo‘lishining ahamiyati yo‘q. Bu hamma holatda ham amaliy emas, lekin o‘ylab ko‘rish maroqli.

<a id="bob-6"></a>

## 6-bob: Forklar va sigirlar haqida gaplashamiz

Oxirgi savol: biz bu yerga qanday kelib qoldik? Birinchi jarayonlar qayerdan paydo bo‘ladi?

Maqola deyarli tugadi. So‘nggi to‘g‘ri chiziqdamiz. Hal qiluvchi zarbaga oz qoldi. Yam-yashil yaylovlar sari yo‘l olamiz. Va protsessor arxitekturasi haqidagi 15 000 so‘zlik maqolalarni o‘qimayotgan paytingizda nima qilsangiz, o‘shangacha, masalan, maysaga oyoq bosgunga qadar atigi bitta *6-bob uzunligi* qolganini anglatuvchi boshqa turli dahshatli iboralar.

Agar `execve` yangi dasturni joriy jarayonni almashtirish orqali boshlasa, yangi dasturni alohida, yangi jarayonda qanday ishga tushirish mumkin? Kompyuterda bir nechta ish qilmoqchi bo‘lsangiz, bu juda muhim imkoniyat: ilovani ikki marta bosib ochsangiz, u alohida ochiladi, undan oldingi dasturingiz esa ishlashda davom etadi.

Buning javobi — yana bir tizim chaqiruvi: butun ko‘p jarayonlilikning asosi bo‘lgan `fork`. `fork` aslida ancha sodda: u joriy jarayonni va uning xotirasini klonlaydi, saqlangan instruksiya ko‘rsatkichini aynan o‘z joyida qoldiradi va so‘ng ikkala jarayonning odatdagidek davom etishiga imkon beradi. Hech kim aralashmasa, dasturlar bir-biridan mustaqil ishlayveradi va barcha hisoblashlar ikki hissa ko‘payadi.

Yangi ishga tushgan jarayon “bola” (child), `fork`ni dastlab chaqirgan jarayon esa “ota” (parent) deb ataladi. Jarayon `fork`ni bir necha marta chaqirib, bir nechta bolaga ega bo‘lishi mumkin. Har bir bolaga 1 dan boshlanadigan *jarayon identifikatori* (process ID, PID) raqami beriladi.

Bir xil kodni o‘ylamay-netmay ikkilantirishdan foyda yo‘q, shuning uchun `fork` ota va bola jarayonda turli qiymat qaytaradi. Ota jarayonda u yangi bola jarayonning PIDini, bola jarayonda esa 0 qaytaradi. Shu tufayli yangi jarayonda boshqa ish bajarish mumkin bo‘ladi va fork qilish chinakam foyda keltiradi.

**`main.c`**

```c
pid_t pid = fork();

// Kod shu yerdan odatdagidek davom etadi, lekin endi
// ikkita "bir xil" jarayonda.
//
// Bir xil... fork qaytargan PIDdan tashqari!
//
// Dasturlarning har biri uchun o‘zi yagona emasligini
// bildiradigan birdan-bir belgi shu.

if (pid == 0) {
	// Biz bola jarayondamiz.
	// Biror hisob-kitob qilib, natijani otaga uzatamiz!
} else {
	// Biz ota jarayondamiz.
	// Ehtimol, avval nima qilayotgan bo‘lsak, davom ettiramiz.
}
```

Jarayonlarni fork qilishni birdaniga anglab olish biroz qiyin bo‘lishi mumkin. Bundan buyon uni tushunib oldingiz, deb hisoblayman. Agar tushunmagan bo‘lsangiz, ancha yaxshi tushuntirish uchun [mana bu ko‘rinishi rasvo saytga](https://www.csl.mtu.edu/cs4411.ck/www/NOTES/process/fork/create.html) qarang.

Xullas, Unix dasturlari yangi dasturni ishga tushirish uchun `fork`ni chaqiradi va shu zahoti bola jarayonda `execve`ni bajaradi. Bu *fork-exec qolipi* (fork-exec pattern) deb ataladi. Dasturni ishga tushirganingizda kompyuteringiz taxminan quyidagiga o‘xshash kodni bajaradi:

**`launcher.c`**

```c
pid_t pid = fork();

if (pid == 0) {
	// Bola jarayonni darhol yangi dastur bilan almashtiramiz.
	execve(...);
}

// Shu yerga yetib keldikmi, demak, jarayon almashtirilmagan. Biz otadamiz!
// Qulay tomoni, endi PID o‘zgaruvchisida yangi bola jarayonning PIDi ham
// bor, bordi-yu uni o‘ldirish kerak bo‘lib qolsa.

// Ota dastur shu yerdan davom etadi...
```

### Mo‘o‘o‘o‘o‘!

Boshqa dastur yuklanayotganda darrov hammasini tashlab yuborish uchungina jarayon xotirasini nusxalash biroz samarasiz tuyulishini payqagan bo‘lishingiz mumkin. Baxtimizga, bizda MMU bor. Sekin kechadigan ish — jismoniy xotiradagi ma’lumotlarni nusxalash, sahifalar jadvallarini nusxalash emas. Shuning uchun biz RAMni umuman *nusxalamaymiz*: yangi jarayon uchun eski jarayon sahifalar jadvalining nusxasini yaratamiz va undagi moslikni o‘sha jismoniy xotiraga qaratilgan holda qoldiramiz.

Lekin bola jarayon otadan mustaqil va ajratilgan bo‘lishi kerak-ku! Bola otaning xotirasiga yoki, aksincha, ota bolaning xotirasiga yozishi mumkin emas!

Tanishing: *COW* (copy on write — yozganda nusxalash) sahifalari. COW sahifalari bilan ikkala jarayon ham, modomiki xotiraga yozishga urinmasa, bir xil jismoniy manzillardan o‘qiydi. Ulardan biri xotiraga yozishga uringan zahoti o‘sha sahifa RAMda nusxalanadi. COW sahifalari butun xotira makonini boshidayoq klonlash uchun vaqt sarflamasdan ikkala jarayon xotirasini bir-biridan ajratib turish imkonini beradi. Fork-exec qolipi shuning uchun samarali: yangi bajariluvchi fayl yuklanguncha eski jarayon xotirasiga hech narsa yozilmaydi, demak, xotirani nusxalashga ham hojat qolmaydi.

Ko‘plab qiziq narsalar kabi COW ham sahifalash hiylalari va apparat uzilishlariga ishlov berish yordamida amalga oshirilgan. `fork` ota jarayonni klonlagach, ikkala jarayonning barcha sahifalarini faqat o‘qish uchun deb belgilaydi. Dastur xotiraga yozganda, xotira faqat o‘qish uchun bo‘lgani sababli yozish muvaffaqiyatsiz tugaydi. Bu segfaultni (apparat uzilishi ma’nosidagisini) ishga tushiradi va unga yadro ishlov beradi. Yadro xotirani nusxalaydi, sahifani yozishga ruxsat beradigan qilib yangilaydi va yozishga qayta urinib ko‘rish uchun uzilishdan qaytadi.

> *A: Tuq-tuq!*  
> *B: Kim u?*  
> *A: Gapni bo‘ladigan sigir.*  
> *B: Gapni bo‘ladigan sigir ki —*  
> *A:* ***MO‘O‘O‘O‘O‘!***

### Avvalda (“Ibtido” 1:1 emas)

Kompyuteringizdagi har bir jarayonni biror ota dastur fork-exec qilgan, faqat bittasi bundan mustasno: *init jarayoni*. Init jarayonini bevosita yadroning o‘zi qo‘lda tayyorlaydi. U foydalanuvchi muhitida ishga tushadigan birinchi va kompyuter o‘chirilayotganda eng oxirida to‘xtatiladigan dastur.

Bir zumda qora ekran paydo bo‘ladigan zo‘r narsani ko‘rishni xohlaysizmi? macOS yoki Linuxda bo‘lsangiz, ishingizni saqlang, terminalni oching va init jarayonini (PID 1) o‘ldiring:

**Qobiq seansi**

```
$ sudo kill 1
```

> *Muallifdan: afsuski, init jarayonlari haqidagi bilimlar faqat macOS va Linux kabi Unixga o‘xshash tizimlarga tegishli. Bundan keyin o‘rganadiganlaringizning aksariyati Windowsni tushunishga yaramaydi, chunki uning yadro arxitekturasi butunlay boshqacha.*
>
> *`execve` haqidagi bo‘limdagi kabi, buni ochiq aytib qo‘yyapman: NT yadrosi haqida yana bitta butun boshli maqola yozishim mumkin edi, lekin o‘zimni bundan tiyib turibman. (Hozircha.)*

Operatsion tizimingizni tashkil etadigan barcha dastur va xizmatlarni yaratish uchun init jarayoni javob beradi. Ularning ko‘pi esa, o‘z navbatida, o‘z xizmat va dasturlarini yaratadi.

![Jarayonlar daraxti. Ildizdagi tugun “init” deb nomlangan, nomsiz qolgan barcha bola tugunlarni init jarayoni yaratgan.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/init-process-tree.png)

Init jarayonini o‘ldirish uning barcha bolalarini va ularning ham barcha bolalarini o‘ldiradi, natijada operatsion tizim muhitingiz ishdan to‘xtaydi.

### Yadroga qaytamiz

[3-bobda](#bob-3) Linux yadrosi kodini ko‘rish bizga juda maroqli bo‘lgandi, shuning uchun yana shunday qilamiz! Bu safar yadro init jarayonini qanday boshlashidan boshlaymiz.

Kompyuteringiz taxminan quyidagi ketma-ketlikda yuklanadi:

1. Ona platada kichkina dastur o‘rnatilgan bo‘lib, u ulangan disklaringizdan *yuklagich* (bootloader) deb ataladigan dasturni qidiradi. U yuklagichlardan birini tanlab, mashina kodini RAMga yuklaydi va bajaradi.

   Yodda tuting: biz hali ishlab turgan operatsion tizim dunyosida emasmiz. Operatsion tizim yadrosi init jarayonini boshlamaguncha ko‘p jarayonlilik ham, tizim chaqiruvlari ham aslida mavjud emas. Initgacha bo‘lgan kontekstda dasturni “bajarish” — RAMdagi mashina kodiga qaytib kelishni kutmasdan to‘g‘ridan-to‘g‘ri sakrash degani.
2. Yuklagich yadroni topish, uni RAMga yuklash va bajarish uchun javob beradi. [GRUB](https://www.gnu.org/software/grub/) kabi ba’zi yuklagichlarni sozlash va/yoki ular orqali bir nechta operatsion tizimdan birini tanlash mumkin. BootX va Windows Boot Manager — mos ravishda macOS va Windowsning o‘rnatilgan yuklagichlari.
3. Endi yadro ishlayapti va katta tayyorgarlik ishlarini boshlaydi: uzilishlarga ishlov beruvchilarni o‘rnatadi, drayverlarni yuklaydi, dastlabki xotira mosligini yaratadi. Nihoyat, yadro imtiyoz darajasini foydalanuvchi rejimiga o‘tkazadi va init dasturini boshlaydi.
4. Nihoyat, operatsion tizimning foydalanuvchi muhitidamiz! Init dasturi init skriptlarini bajarishga, xizmatlarni boshlashga va qobiq yoki foydalanuvchi interfeysi kabi dasturlarni ishga tushirishga kirishadi.

#### Linuxni ishga tayyorlash

Linuxda 3-qadamning (yadroni ishga tayyorlash) asosiy qismi [init/main.c](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/init/main.c) faylidagi `start_kernel` funksiyasida bajariladi. Bu funksiya boshqa turli init funksiyalarini chaqiradigan 200 dan ortiq qatordan iborat, shuning uchun [uni to‘liq](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/init/main.c#L880-L1091) maqolaga kiritmayman, lekin ko‘z yugurtirib chiqishni tavsiya qilaman! `start_kernel` oxirida `arch_call_rest_init` nomli funksiya chaqiriladi:

[`start_kernel` @ `init/main.c`, 1087–1088-qatorlar](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/init/main.c#L1087-L1088)

```c
	/* __init bo‘lmagan qolgan ishlarni bajaramiz, endi tirikmiz */
	arch_call_rest_init();
```

> **`__init` bo‘lmagan degani nima?**
>
> `start_kernel` funksiyasi `asmlinkage __visible void __init __no_sanitize_address start_kernel(void)` ko‘rinishida aniqlangan. `__visible`, `__init` va `__no_sanitize_address` kabi g‘alati kalit so‘zlar — Linux yadrosida funksiyaga turli kod yoki xatti-harakat qo‘shish uchun ishlatiladigan C preprotsessori makroslari.
>
> Bu holatda `__init` — yuklanish jarayoni tugashi bilan funksiya va uning ma’lumotlarini xotiradan bo‘shatishni yadroga buyuradigan makros. Maqsad — shunchaki joyni tejash.
>
> U qanday ishlaydi? Juda chuqurlashmasdan aytganda, Linux yadrosining o‘zi ham ELF fayl sifatida joylangan. `__init` makrosi `__section(".init.text")` ga yoyiladi. Bu kompilyatorga kodni odatdagi `.text` seksiyasi o‘rniga `.init.text` nomli seksiyaga joylashni buyuradigan direktiva. Boshqa makroslar ma’lumotlar va konstantalarni ham maxsus init seksiyalariga joylash imkonini beradi, masalan, `__initdata` `__section(".init.data")` ga yoyiladi.

`arch_call_rest_init` — oddiy o‘rovchi funksiya, xolos:

[`init/main.c`, 832–835-qatorlar](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/init/main.c#L832-L835)

```c
void __init __weak arch_call_rest_init(void)
{
	rest_init();
}
```

Izohda “`__init` bo‘lmagan qolgan ishlarni bajaramiz” deyilgan edi, chunki `rest_init` `__init` makrosi bilan aniqlanmagan. Demak, init xotirasi tozalanayotganda u bo‘shatilmaydi:

[`init/main.c`, 689–690-qatorlar](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/init/main.c#L689-L690)

```c
noinline void __ref rest_init(void)
{
```

Endi `rest_init` init jarayoni uchun oqim (thread) yaratadi:

[`rest_init` @ `init/main.c`, 695–700-qatorlar](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/init/main.c#L695-L700)

```c
	/*
	 * init pid 1 ni olishi uchun avval uni yaratishimiz kerak, biroq
	 * init vazifasi oxir-oqibat kthreadlar yaratmoqchi bo‘ladi va uni
	 * kthreaddni yaratishdan oldin rejalashtirsak, OOPS yuz beradi.
	 */
	pid = user_mode_thread(kernel_init, NULL, CLONE_FS);
```

`user_mode_thread`ga uzatilgan `kernel_init` parametri — ba’zi tayyorgarlik vazifalarini yakunlaydigan, so‘ng bajarish uchun yaroqli init dasturini qidiradigan funksiya. Bu amal bir nechta asosiy sozlash ishidan boshlanadi. `free_initmem` chaqiriladigan joydan boshqa ularning ko‘pini o‘tkazib yuboraman. Yadro bizning `.init` seksiyalarimizni aynan shu yerda bo‘shatadi!

[`kernel_init` @ `init/main.c`, 1471-qator](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/init/main.c#L1471)

```c
	free_initmem();
```

Endi yadro ishga tushirish uchun mos init dasturini topishi mumkin:

[`kernel_init` @ `init/main.c`, 1495–1525-qatorlar](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/init/main.c#L1495-L1525)

```c
	/*
	 * Bittasi muvaffaqiyatli bo‘lguncha har birini sinab ko‘ramiz.
	 *
	 * Chindan ham buzilgan mashinani tiklamoqchi bo‘lsak, init
	 * o‘rniga Bourne shell ishlatilishi mumkin.
	 */
	if (execute_command) {
		ret = run_init_process(execute_command);
		if (!ret)
			return 0;
		panic("Requested init %s failed (error %d).",
		      execute_command, ret);
	}

	if (CONFIG_DEFAULT_INIT[0] != '\0') {
		ret = run_init_process(CONFIG_DEFAULT_INIT);
		if (ret)
			pr_err("Default init %s failed (error %d)\n",
			       CONFIG_DEFAULT_INIT, ret);
		else
			return 0;
	}

	if (!try_to_run_init_process("/sbin/init") ||
	    !try_to_run_init_process("/etc/init") ||
	    !try_to_run_init_process("/bin/init") ||
	    !try_to_run_init_process("/bin/sh"))
		return 0;

	panic("No working init found.  Try passing init= option to kernel. "
	      "See Linux Documentation/admin-guide/init.rst for guidance.");
```

Linuxda init dasturi deyarli har doim `/sbin/init` da joylashgan yoki unga simvolik havola qilingan bo‘ladi. Keng tarqalgan init dasturlari: [systemd](https://systemd.io/) (sayti g‘ayritabiiy darajada yaxshi), [OpenRC](https://wiki.gentoo.org/wiki/OpenRC/openrc-init) va [runit](http://smarden.org/runit/). Boshqa hech narsa topa olmasa, `kernel_init` `/bin/sh` ni ishga tushiradi. `/bin/sh` ni ham topa olmasa, demak, nimadir DAHSHATLI darajada noto‘g‘ri.

*macOSda ham init dasturi bor! U launchd deb ataladi va `/sbin/launchd` da joylashgan. Uni terminalda ishga tushirib ko‘ring, yadro bo‘lmaganingiz uchun dakki yeysiz.*

Shu yerdan boshlab yuklanish jarayonining 4-qadamidamiz: init jarayoni foydalanuvchi muhitida ishlayapti va fork-exec qolipi yordamida turli dasturlarni ishga tushira boshlaydi.

#### Fork paytida xotirani bog‘lash

Jarayonlar fork qilinayotganda Linux yadrosi xotiraning quyi yarmini qanday qayta bog‘lashi menga qiziq bo‘ldi, shuning uchun biroz titkilab ko‘rdim. Jarayonlarni fork qilishga oid kodning asosiy qismi [kernel/fork.c](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/kernel/fork.c) faylida bo‘lsa kerak. Fayl boshidagi izoh menga qayerga qarash kerakligini ko‘rsatib berdi:

[`kernel/fork.c`, 8–13-qatorlar](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/kernel/fork.c#L8-L13)

```c
/*
 *  'fork.c' da 'fork' tizim chaqiruvi uchun yordamchi funksiyalar bor
 * (entry.S va boshqalarga ham qarang).
 * Ko‘nikib olsangiz, fork ancha sodda, lekin xotirani boshqarish
 * rosa abgor qilishi mumkin. Qarang: 'mm/memory.c': 'copy_page_range()'
 */
```

Aftidan, bu `copy_page_range` funksiyasi xotira mosligi haqida ma’lumot olib, sahifalar jadvallarini nusxalaydi. U chaqiradigan funksiyalarga tez ko‘z yugurtirsam, sahifalar COW sahifalariga aylanishi uchun aynan shu yerda faqat o‘qish uchun qilib qo‘yilar ekan. Buni qilish kerakmi yoki yo‘qligini u `is_cow_mapping` funksiyasini chaqirib tekshiradi.

`is_cow_mapping` [include/linux/mm.h](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/include/linux/mm.h) faylida aniqlangan va xotira mosligidagi [bayroqlar](http://books.gigatux.nl/mirror/kerneldevelopment/0672327201/ch14lev1sec2.html) xotiraga yozish mumkinligini hamda u jarayonlar o‘rtasida bo‘lishilmasligini bildirsa, true qaytaradi. Umumiy xotirani COW qilish shart emas, chunki u aynan bo‘lishish uchun mo‘ljallangan. Sal tushunarsizroq bit niqoblashdan (bitmasking) zavqlaning:

[`include/linux/mm.h`, 1541–1544-qatorlar](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/include/linux/mm.h#L1541-L1544)

```c
static inline bool is_cow_mapping(vm_flags_t flags)
{
	return (flags & (VM_SHARED | VM_MAYWRITE)) == VM_MAYWRITE;
}
```

[kernel/fork.c](https://github.com/torvalds/linux/blob/22b8cc3e78f5448b4c5df00303817a9137cd663f/kernel/fork.c)ga qaytib, oddiygina Command-F bilan `copy_page_range`ni qidirsak, `dup_mmap` funksiyasidagi bitta chaqiruvni topamiz… uni `dup_mm` chaqiradi… uni esa `copy_mm` chaqiradi… va nihoyat, uni ulkan `copy_process` funksiyasi chaqiradi! `copy_process` — fork funksiyasining o‘zagi va ma’lum ma’noda Unix tizimlari dasturlarni bajarish usulining markaziy nuqtasi: ular doim ishga tushish paytida birinchi jarayon uchun yaratilgan andozani nusxalab, tahrirlaydi.

[Video: sigirlar & sigirlar & sigirlar (cows & cows & cows)](https://www.youtube.com/watch?v=FavUpD_IjVY)

### Xulosa qilib aytganda…

***Xo‘sh… dasturlar qanday ishlaydi?***

Eng quyi darajada: protsessorlar ahmoq. Ularda xotiraga ko‘rsatkich bor va ular instruksiyalarni ketma-ket bajaraveradi, toki boshqa joyga sakrashni buyuradigan instruksiyaga duch kelmaguncha.

Sakrash instruksiyalaridan tashqari, apparat va dasturiy uzilishlar ham bajarilish ketma-ketligini buzib, oldindan belgilangan joyga sakratishi mumkin, u yerdan qayerga sakrashni esa o‘sha joydagi kod tanlaydi. Protsessor yadrolari bir vaqtda bir nechta dasturni ishlata olmaydi, lekin taymer yordamida uzilishlarni qayta-qayta ishga tushirib, yadro kodiga turli kod ko‘rsatkichlari o‘rtasida almashish imkonini berish orqali buni taqlid qilish mumkin.

Dasturlar yaxlit, ajratilgan birlik sifatida ishlayotganiga ishontirib *aldanadi*. Foydalanuvchi rejimida tizim resurslariga bevosita murojaat qilishga yo‘l qo‘yilmaydi, xotira makoni sahifalash yordamida ajratiladi, tizim chaqiruvlari esa haqiqiy bajarilish konteksti haqida ko‘p narsa bilmasdan turib kiritish-chiqarishdan umumiy tarzda foydalanish uchun mo‘ljallangan. Tizim chaqiruvlari — protsessordan yadro kodining bir qismini bajarishni so‘raydigan instruksiyalar; bu kodning joylashuvini yadro ishga tushish paytida sozlab qo‘yadi.

***Lekin… dasturlar qanday ishlaydi?***

Kompyuter yoqilgach, yadro init jarayonini ishga tushiradi. Bu yuqoriroq abstraksiya darajasida ishlaydigan birinchi dastur: uning mashina kodi tizimga xos ko‘plab mayda tafsilotlar haqida qayg‘urmasa ham bo‘ladi. Init dasturi kompyuteringizning grafik muhitini chizadigan va boshqa dasturlarni ishga tushirish uchun javob beradigan dasturlarni ishga tushiradi.

Dasturni ishga tushirish uchun u fork tizim chaqiruvi bilan o‘zini klonlaydi. Bu klonlash samarali, chunki xotiraning barcha sahifalari COW va jismoniy RAM ichida xotirani nusxalash kerak emas. Linuxda bu ishni `copy_process` funksiyasi bajaradi.

Ikkala jarayon ham o‘zi fork qilingan jarayonmi, yo‘qmi, tekshiradi. Shunday bo‘lsa, exec tizim chaqiruvi yordamida yadrodan joriy jarayonni yangi dastur bilan almashtirishni so‘raydi.

Yangi dastur, ehtimol, ELF fayl bo‘ladi. Yadro uni tahlil qilib, dasturni qanday yuklash hamda uning kodi va ma’lumotlarini yangi virtual xotira xaritasining qayeriga joylash haqida ma’lumot topadi. Dastur dinamik bog‘langan bo‘lsa, yadro ELF interpretatorini ham tayyorlashi mumkin.

So‘ng yadro dasturning virtual xotira xaritasini yuklaydi va dastur ishlab turgan holda foydalanuvchi muhitiga qaytadi. Aslida bu protsessorning instruksiya ko‘rsatkichini yangi dastur kodining virtual xotiradagi boshiga o‘rnatishni anglatadi.

<a id="bob-7"></a>

## 7-bob: Epilog

Tabriklayman! Mana endi CPUdagi “U” o‘rnini uzil-kesil siz egalladingiz. Umid qilamanki, sizga maroqli bo‘ldi.

Sizni kuzatar ekanman, yana bir bor ta’kidlayman: hozirgina olgan barcha bilimlaringiz haqiqiy va amalda ishlab turibdi. Keyingi safar kompyuteringiz bir nechta ilovani qanday ishlatayotgani haqida o‘ylaganingizda taymer mikrosxemalari va apparat uzilishlarini ko‘z oldingizga keltirasiz, degan umiddaman. Biror antiqa dasturlash tilida dastur yozib, bog‘lovchi (linker) xatosiga duch kelganingizda esa o‘sha bog‘lovchi nima qilmoqchi bo‘layotgani haqida o‘ylab ko‘rasiz, deb umid qilaman.

Ushbu maqoladagi biror narsa haqida savolingiz (yoki tuzatishingiz) bo‘lsa, [lexi@hackclub.com](mailto:lexi@hackclub.com) manziliga yozing yoki [GitHubda](https://github.com/hackclub/putting-the-you-in-cpu/) issue yoxud PR oching.

![Tamom.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/the-end.png)

*Rasmdagi yozuv: “TAMOM.”*

… lekin shoshmang, hali bu hammasi emas!

### Bonus: C tushunchalarini “tarjima” qilamiz

Agar o‘zingiz quyi darajada dasturlagan bo‘lsangiz, stek (stack) va uyum (heap) nimaligini bilsangiz kerak, `malloc`dan ham foydalangan bo‘lishingiz mumkin. Lekin ular qanday amalga oshirilgani haqida ko‘p o‘ylamagan bo‘lishingiz ehtimoldan xoli emas!

Avvalo, oqimning steki — virtual xotiraning yuqoriroq qismiga bog‘langan, qat’iy hajmdagi xotira. Ko‘pchilik ([hammasi emas](https://stackoverflow.com/a/664779)) arxitekturalarda stek ko‘rsatkichi stek xotirasining yuqorisidan boshlanadi va o‘sgani sari pastga qarab siljiydi. Bog‘langan stek makonining hammasi uchun jismoniy xotira oldindan ajratilmaydi. Buning o‘rniga talab bo‘yicha sahifalash qo‘llanib, stek kadrlariga yetib borilgani sari xotira “yalqovlik bilan” ajratiladi.

`malloc` kabi uyumdan xotira ajratish funksiyalari tizim chaqiruvi emasligini eshitib ajablanishingiz mumkin. Uyum xotirasini boshqarishni libcning o‘zi ta’minlaydi! `malloc`, `free` va shu kabilar — murakkab amallar, xotira mosligi tafsilotlarini esa libcning o‘zi kuzatib boradi. Ichkarida foydalanuvchi muhitidagi uyum ajratgichi `mmap` (u faqat fayllarni emas, boshqa narsalarni ham bog‘lay oladi) va `sbrk` kabi tizim chaqiruvlaridan foydalanadi.

### Bonus: mayda-chuyda qiziqarli narsalar

Bularni qo‘yishga mantiqan mos joy topa olmadim, lekin menga qiziq tuyuldi, shuning uchun marhamat.

> *Linux foydalanuvchilari ko‘pchiligining hayoti, ehtimol, yetarlicha qiziqarli bo‘lsa kerakki, ular sahifalar jadvallari yadroda qanday ifodalanishini tasavvur qilishga kam vaqt sarflaydi.*
>
> *[Jonatan Korbet (Jonathan Corbet), LWN](https://lwn.net/Articles/106177/)*

Apparat uzilishlarining muqobil tasviri:

![To‘rt qismli mem-komiks: shoxdagi kichkina qush assembler instruksiyalarini aytyapti, katta qarg‘a esa baqirib uning gapini bo‘lyapti. Oxirgi qismda qush norozi qiyofada tikilib turibdi.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/hardware-interrupt-meme.png)

*Rasmdagi yozuvlar: Qush: “mov rax, rbx”. Qush: “add rax, rcx…” — Qarg‘a: “SALOM, BU MEN, KLAVIATURA”. Qarg‘a: “MENDA MUHIM XABAR BOR”. Qarg‘a: “E”.*

Shuni ham aytib o‘tay: ba’zi tizim chaqiruvlari yadro makoniga sakrash o‘rniga vDSO deb ataladigan usuldan foydalanadi. Bu haqda gapirishga vaqtim bo‘lmadi, lekin mavzu ancha qiziq, [u haqda](https://en.wikipedia.org/wiki/VDSO) [o‘qib chiqishni](https://man7.org/linux/man-pages/man7/vdso.7.html) [tavsiya qilaman](https://0xax.gitbooks.io/linux-insides/content/SysCall/linux-syscall-3.html).

Va nihoyat, “Unixparastlik” ayblovlariga javob: dasturlarni bajarishga oid ko‘p narsa faqat Unixga xos bo‘lib qolgani uchun chindan ham xijolatman. macOS yoki Linux foydalanuvchisi bo‘lsangiz, muammo yo‘q, lekin bu sizni Windows dasturlarni qanday bajarishi yoki tizim chaqiruvlariga qanday ishlov berishini tushunishga unchalik yaqinlashtirmaydi. Protsessor arxitekturasiga oid qismlar esa bir xil. Kelajakda Windows olamini yorituvchi maqola ham yozishni juda istardim.

### Minnatdorchilik

Ushbu maqolani yozish davomida GPT-3.5 va GPT-4 bilan ancha gaplashdim. Ular menga ko‘p yolg‘on gapirgan va bergan ma’lumotlarining aksariyati foydasiz bo‘lgan bo‘lsa-da, ba’zan muammolarni yechishda juda qo‘l kelgan. Cheklovlarini bilsangiz va har bir gapiga o‘ta shubha bilan qarasangiz, katta til modellarining yordami umuman olganda foydali bo‘lishi mumkin. Shunga qaramay, ular yozuvchilikda rasvo. Ular siz uchun yozishiga yo‘l qo‘ymang.

Eng muhimi, matnni o‘qib tekshirgan, meni ruhlantirgan va g‘oyalar o‘ylab topishga yordam bergan barcha insonlarga rahmat, ayniqsa: Ani, B, Ben, Keleb, Kara, polypixeldev, Pradyun, Spenser, Niki ([4-bobdagi](#bob-4) ajoyib elfni u chizgan) va mehribon ota-onam.

Agar o‘smir bo‘lsangiz, kompyuterlarni yaxshi ko‘rsangiz va hali [Hack Club Slack](https://hackclub.com/slack) hamjamiyatida bo‘lmasangiz, hoziroq qo‘shiling. Fikrlarim va yutuqlarimni bo‘lishadigan ajoyib odamlar hamjamiyati bo‘lmaganida, bu maqolani yozmagan bo‘lardim. Agar o‘smir bo‘lmasangiz, zo‘r ishlarni davom ettira olishimiz uchun [bizga pul bering](https://hackclub.com/philanthropy/).

Ushbu maqoladagi o‘rtamiyona rasmlarning hammasi [Figma](https://figma.com/)da chizilgan. Tahrirlash uchun [Obsidian](https://obsidian.md/)dan, ba’zan matnni avtomatik tekshirish (linting) uchun [Vale](https://vale.sh/)dan foydalandim. Maqolaning Markdown manbasi [GitHubda ochiq](https://github.com/hackclub/putting-the-you-in-cpu/) va kelgusi mayda e’tirozlarga ham ochiq, barcha rasmlar esa [Figma hamjamiyati sahifasida](https://www.figma.com/community/file/1260699047973407903) e’lon qilingan.

![Yalinchoq, yoqimtoy yuzli protsessor.](https://raw.githubusercontent.com/hackclub/putting-the-you-in-cpu/6b01d620fadbc825e663f3fb77ca2d4a197b2ca6/public/images/cpu-pleading-face.png)
