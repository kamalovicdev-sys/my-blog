---
title: >-
  Smart-Distribution analitikasi: raqamlar qayerdan olinadi va nega aynan
  shunday hisoblanadi
date: '2026-12-04'
description: >-
  Bu maqola Smart Distribution'dagi har bir analitik raqam qanday hisoblanishini
  tushuntiradi. U buxgalterlar, distribyutor egalari, menejerlar va dasturchilar
  uchun yozilgan...
cover: ../images/screenshot-from-2026-12-04-10-18-35.webp
draft: true
---

Bu maqola Smart Distribution'dagi har bir analitik raqam qanday hisoblanishini tushuntiradi. U buxgalterlar,
distribyutor egalari, menejerlar va dasturchilar uchun yozilgan. Har bo'limda uch narsa bor:

1. **Nima ko'rsatiladi** — ekrandagi grafik yoki ko'rsatkich.
2. **Qanday hisoblanadi** — oddiy so'z bilan va formula bilan.
3. **Nega aynan shunday** — boshqa usul nima uchun xato natija berardi.

> Rasmlardagi raqamlar — demo kompaniyadan («Demo Distribyutsiya», 18 do'kon, bir yillik tarix). Ular namuna:
> sizning kompaniyangizda raqamlar boshqacha bo'ladi, lekin formulalar aynan shu.

---

## Mundarija

1. [Asosiy qoidalar: hammasining poydevori](#1-asosiy-qoidalar-hammasining-poydevori)
2. [Tushunchalar lug'ati](#2-tushunchalar-lugati)
3. [Dashboard](#3-dashboard)
4. [Foyda: kaskad, kesimlar, foyda va zarar](#4-foyda-kaskad-kesimlar-foyda-va-zarar)
5. [Pul oqimi va prognoz](#5-pul-oqimi-va-prognoz)
6. [Debitorlik: qarz, qarz yoshi, kredit reytingi](#6-debitorlik-qarz-qarz-yoshi-kredit-reytingi)
7. [Reja va fakt](#7-reja-va-fakt)
8. [Ombor tahlili](#8-ombor-tahlili)
9. [Talab prognozi](#9-talab-prognozi)
10. [Mijozlar: RFM va kohortalar](#10-mijozlar-rfm-va-kohortalar)
11. [Logistika va mijozga xizmat narxi](#11-logistika-va-mijozga-xizmat-narxi)
12. [Buyurtmalar vaqti](#12-buyurtmalar-vaqti)
13. [Savdo agentlari va tashriflar](#13-savdo-agentlari-va-tashriflar)
14. [Aksiyalar samaradorligi](#14-aksiyalar-samaradorligi)
15. [Xarajat byudjeti va maosh](#15-xarajat-byudjeti-va-maosh)
16. [Boshqaruv balansi](#16-boshqaruv-balansi)
17. [Ertalabki ogohlantirishlar](#17-ertalabki-ogohlantirishlar)
18. [Raqamlar bir-biriga tushishi qanday kafolatlanadi](#18-raqamlar-bir-biriga-tushishi-qanday-kafolatlanadi)

---

## 1. Asosiy qoidalar: hammasining poydevori

### 1.1. Bitta manba — hujjatlar

Analitika uchun hech narsa qo'lda kiritilmaydi. Har bir raqam kundalik ishda allaqachon yaratilgan hujjatlardan
olinadi:

| Hujjat | Qayerda paydo bo'ladi | Analitikada nima beradi |
|---|---|---|
| Buyurtma va uning qatorlari | Do'kon yoki agent buyurtma beradi | Sotuv, chegirma, tannarx, bepul donalar |
| Qarz daftari (`ledger_entries`) | Yetkazish, to'lov, qaytarish, tuzatish | Qarz, tushum, qarz yoshi, kredit reytingi |
| Ombor harakati (`stock_movements`) | Kirim, chiqim, ko'chirish, hisobdan chiqarish | Qoldiq, aylanish, yo'qotishlar, prognoz |
| Qaytarish | Do'kon tovarni qaytaradi | Qaytarish summasi, omborga qaytgan tannarx |
| Kassa harakati va xarajatlar | Kassir, buxgalter | Pul oqimi, xarajatlar, sof foyda |

**Nega aynan shunday?** Ikkinchi marta kiritilgan raqam ertami-kechmi birinchisidan farq qiladi. Hamma hisobot
bitta manbadan olinsa, «Dashboard bir narsa, Excel boshqa narsa ko'rsatyapti» degan holat bo'lmaydi.

### 1.2. Sotuv — yetkazilgan paytda

Buyurtma **berilgani** hali sotuv emas: u bekor qilinishi, o'zgartirilishi mumkin. Sotuv deb faqat
**yetkazilgan** (`delivered`) buyurtma hisoblanadi va u **yetkazilgan kuniga** yoziladi:

$$
\text{Sotuv} = \sum_{o \,\in\, Y} \text{summa}_o
$$

Bu yerda $Y$ — davr ichida yetkazilgan buyurtmalar, $\text{summa}_o$ — $o$ buyurtmaning summasi.

**Nega aynan shunday?** Buxgalteriyadagi hisoblash tamoyili (accrual) bo'yicha daromad tovar xaridorga
topshirilganda paydo bo'ladi. Agar sotuvni buyurtma berilgan kun bo'yicha olsak, keyin bekor qilingan
buyurtmalar o'tgan oylarning sotuvini sun'iy oshirib qo'yardi va ularni qayta hisoblashga to'g'ri kelardi.

Berilgan buyurtmalar alohida ko'rsatkich sifatida ko'rinadi («Berilgan buyurtmalar»). U talabni ko'rsatadi,
sotuvni emas.

### 1.3. Kun chegarasi — Toshkent vaqti bilan

Server vaqtni UTC'da saqlaydi, lekin «bugun», «shu oy» kabi davrlar **mahalliy kun** bo'yicha olinadi
(`TIMEZONE`, standart — `Asia/Tashkent`, UTC+5). Davr Toshkent vaqti bilan quyidagi oraliq:

$$
\text{davr} = \big[\, d_{\text{bosh}}\ 00{:}00,\ \ d_{\text{oxir}} + 1\ 00{:}00 \,\big)
$$

**Nega aynan shunday?** UTC bo'yicha kun Toshkentda ertalab 05:00 da almashadi. Shunda kechqurun 23:30 da
yetkazilgan buyurtma «ertangi kun»ga tushib qolardi.

### 1.4. Oldingi davr bilan solishtirish

Har bir ko'rsatkich yonidagi ↗ / ↘ foiz — xuddi shu uzunlikdagi oldingi davrga nisbatan o'zgarish:

$$
\Delta\% = \frac{\text{joriy} - \text{oldingi}}{|\text{oldingi}|} \times 100
$$

Oldingi davr 0 bo'lsa, o'zgarish ko'rsatilmaydi: «0 dan 5 mln ga o'sish» cheksiz foiz bo'lardi va hech narsa
anglatmasdi.

### 1.5. Summalar — so'mda va butun sonda

Barcha summalar so'mda, tiyinsiz butun son sifatida saqlanadi. Boshqa valyutada ko'rsatish (masalan, obuna
sahifasida) faqat ma'lumot uchun, Markaziy bank kursi bo'yicha.

---

## 2. Tushunchalar lug'ati

Quyidagi belgilar butun maqola davomida ishlatiladi. $i$ — buyurtma qatori, $q_i$ — sotilgan dona, $b_i$ —
aksiya bo'yicha bepul berilgan dona.

| Tushuncha | Formula | Izoh |
|---|---|---|
| Asl narx bo'yicha summa | $L = \sum_i p^{\text{asl}}_i \cdot q_i$ | Prays-list narxi |
| Chegirma | $D = L - S$ | Narx turi va aksiyalar farqi |
| **Sotuv** | $S = \sum_i \text{summa}_i$ | Do'kon to'lashi kerak bo'lgan summa |
| Qaytarish | $R$ | Qarzdan ayrilgan qaytarishlar, qaytarilgan kuni |
| **Sof sotuv** | $N = S - R$ | |
| Sotilgan tovar tannarxi | $C_{\text{sot}} = \sum_i c_i \cdot q_i$ | $c_i$ — tasdiqlash paytidagi tannarx |
| Bepul donalar tannarxi | $C_{\text{bonus}} = \sum_i c_i \cdot b_i$ | Aksiya «2 taga 1 bepul» |
| Omborga qaytgan tannarx | $C_{\text{qayt}}$ | Yaroqli qaytgan tovar, sotilgan paytdagi tannarxda |
| Jami tannarx | $C = C_{\text{sot}} + C_{\text{bonus}} - C_{\text{qayt}}$ | |
| **Yalpi foyda** | $G = N - C$ | |
| **Marja** | $m = G / N$ | Sof sotuvga nisbatan, % |
| Xarajatlar | $E$ | Yoqilg'i, ijara, maosh, … |
| **Sof foyda** | $P = G - E$ | |
| Sof marja | $P / N$ | % |

---

## 3. Dashboard

### 3.1. Asosiy ko'rsatkichlar

![02-dashboard-korsatkichlar](../images/02-dashboard-korsatkichlar.webp)

| Ko'rsatkich | Qanday hisoblanadi |
|---|---|
| **Sotuv** | Davrda yetkazilgan buyurtmalar summasi $S$. Ostida — shu davrdagi qaytarishlar $R$ |
| **Yalpi foyda** | Foyda kaskadidagi $G$ (4-bo'lim); ostida marja $m = G/N$ |
| **Tushum** | Davrda qabul qilingan to'lovlar: qarz daftaridagi `PAYMENT` yozuvlar yig'indisi (naqd, Click, Payme, o'tkazma) |
| **O'rtacha chek** | Sotuv ÷ yetkazilgan buyurtmalar soni |
| **Yetkazilgan buyurtmalar** | Davrda yetkazilganlar soni |
| **Berilgan buyurtmalar** | Davrda berilgan buyurtmalar soni va summasi (to'lanmay qolib tizim bekor qilganlari kirmaydi) |
| **Faol do'konlar** | Davrda kamida bitta buyurtmasi yetkazilgan do'konlar ÷ jami faol do'konlar |
| **Bekor qilinganlar** | Bekor qilingan ÷ berilgan buyurtmalar, % |

Rasmdagi misolni tekshiramiz (30 kun):

$$
\text{O'rtacha chek} = \frac{922{,}1\ \text{mln}}{347} \approx 2{,}66\ \text{mln}
$$

$$
m = \frac{110{,}6}{922{,}1 - 2{,}59} \approx 12\%
$$

**Nega Sotuv va Tushum alohida?** Sotuv — qancha tovar topshirdik, Tushum — qancha pul oldik. Qarzga savdo
qiladigan distribyutorda ular hech qachon teng bo'lmaydi. Ularning farqi qarz qanday o'zgarganini ko'rsatadi:
tushum sotuvdan kam bo'lsa, qarz o'syapti.

### 3.2. Sotuv dinamikasi

![01-sotuv-dinamikasi](../images/01-sotuv-dinamikasi.webp)

- **Sotuv** (yashil chiziq) — kun bo'yicha $S$.
- **Tushum** (ko'k punktir) — kun bo'yicha qabul qilingan to'lovlar.
- **Buyurtmalar** (kulrang ustun) — kun bo'yicha yetkazilgan buyurtmalar soni.

Davr uzunligiga qarab nuqta kun, hafta yoki oy bo'ladi. Ma'lumoti yo'q kunlar ham 0 bilan ko'rsatiladi — bo'sh
kun ham ma'lumot.

---

## 4. Foyda: kaskad, kesimlar, foyda va zarar

### 4.1. Foyda kaskadi (pog'onasi)

![03-foyda-kaskadi](../images/03-foyda-kaskadi.webp)

Kaskad asl narxdan yalpi foydagacha har bir qadam qancha kamaytirgan yoki oshirganini ko'rsatadi:

$$
\begin{aligned}
S &= L - D && \text{(sotuv)} \\
N &= S - R && \text{(sof sotuv)} \\
G &= N - C_{\text{sot}} - C_{\text{bonus}} + C_{\text{qayt}} && \text{(yalpi foyda)}
\end{aligned}
$$

Rasmdagi 90 kunlik misol:

$$
\begin{aligned}
S &= 2{,}84\ \text{mlrd}, \quad R = 9{,}2\ \text{mln} \\
N &= 2{,}84\ \text{mlrd} - 9{,}2\ \text{mln} = 2{,}83\ \text{mlrd} \\
G &= 2{,}83\ \text{mlrd} - 2{,}49\ \text{mlrd} + 3{,}66\ \text{mln} \\
  &\approx 335{,}9\ \text{mln} \\
m &= 335{,}9 / 2\,830 \approx 11{,}9\%
\end{aligned}
$$

**Nega aynan shunday?**

- **Tannarx — tasdiqlash paytidagi.** Mahsulot tannarxi vaqt o'tishi bilan o'zgaradi (yangi kirim boshqa narxda
  keladi). Buyurtma tasdiqlanganda tovar ombordan chiqadi va shu paytdagi tannarx qatorga yozib qo'yiladi.
  Keyinchalik narx o'zgarsa ham o'tgan oylarning foydasi «siljimaydi».
- **Bepul donalar ham xarajat.** «2 taga 1 bepul» aksiyasida bepul dona ham ombordan chiqadi. Uning tannarxini
  hisobga olmasak, aksiya bepul bo'lib ko'rinardi.
- **Qaytarish — qaytarilgan kuni.** Agar qaytarishni asl sotuv oyiga yozsak, yopilgan oylarning raqamlari har gal
  o'zgarib turardi. Shuning uchun qaytarish sodir bo'lgan davrda sotuvdan ayriladi.
- **Omborga qaytgan tovar xarajatni kamaytiradi.** Yaroqli qaytgan tovar yana sotiladi, shuning uchun uning
  tannarxi (sotilgan paytdagi narxda) xarajatdan ayriladi. Yaroqsizi — yo'qotish, u ayrilmaydi.
- **Marja sof sotuvga nisbatan.** Qaytarilgan tovardan daromad yo'q. Marjani qaytarishgacha bo'lgan sotuvga
  bo'lsak, u haqiqatdagidan yuqori chiqardi.

Bu hisob bitta funksiyada (`analytics.profit_waterfall`) yozilgan. Dashboard, Excel hisobot, Rentabellik,
reja-fakt, maosh va ogohlantirishlar foydani shu funksiyadan oladi.

### 4.2. Kesimlar: mahsulot, toifa, do'kon, hudud, haydovchi, agent

Rentabellik sahifasida xuddi shu formula har bir kesim $k$ uchun alohida hisoblanadi:

$$
G_k = (S_k - R_k) - (C_{\text{sot},k} + C_{\text{bonus},k} - C_{\text{qayt},k})
$$

$$
m_k = \frac{G_k}{N_k}
$$

Qaytarishlar quyidagicha taqsimlanadi:

| Kesim | Qaytarish qaysi qatorga yoziladi |
|---|---|
| Mahsulot, toifa | Qaytarilgan mahsulotga (qaytarish qatori bo'yicha) |
| Do'kon, hudud, narx turi | Qaytargan do'konga |
| Haydovchi, agent | Asl buyurtmani yetkazgan haydovchiga yoki mas'ul agentga |

**Nega aynan shunday?** Shunda har qanday kesim yig'indisi umumiy natijaga teng bo'ladi:

$$
\sum_k G_k = G
$$

Bu shart avtomatik testlar bilan tekshiriladi. Mahsulotlar foydalarini qo'shgan buxgalter Dashboard'dagi bilan
bir xil raqam oladi.

### 4.3. Foyda va zarar hisoboti (P&L)

![04-foyda-va-zarar](../images/04-foyda-va-zarar.webp)

$$
P = G - E, \qquad \text{sof marja} = \frac{P}{N} \times 100\%
$$

Rasmdagi bir yillik misol:

$$
\begin{aligned}
G &= 8\,417\,270\,000 - 7\,414\,060\,900 \\
  &= 1\,003\,209\,100 \\
P &= 1\,003\,209\,100 - 472\,022\,000 \\
  &= 531\,187\,100 \\
\text{sof marja} &= 531\,187\,100 / 8\,417\,270\,000 \\
  &\approx 6{,}3\%
\end{aligned}
$$

Xarajat ixtiyoriy kunga emas, **sarflangan sanasi** bo'yicha davrga tushadi. Maosh «Motivatsiya» bo'limida
xarajatga yozilganda oy oxiri sanasi bilan kiradi.

---

## 5. Pul oqimi va prognoz

### 5.1. Kirim, chiqim va qoldiq

![05-pul-oqimi](../images/05-pul-oqimi.webp)

Pul harakatlari ham hujjatlardan olinadi: do'kon to'lovi kirim, ta'minotchiga to'lov va xarajat chiqim.
Hisoblar: kassa, bank, Click, Payme hamda **xodimlardagi naqd** (haydovchi olgan, lekin kassaga hali topshirmagan
pul).

$$
\text{Qoldiq}_{t} = \text{Qoldiq}_{t-1} + \text{Kirim}_t - \text{Chiqim}_t
$$

Haydovchidagi naqd — u do'konlardan olgan naqd to'lovlardan kassaga topshirganini ayirgani:

$$
\text{Naqd}_{\text{haydovchi}} = \sum \text{olingan} - \sum \text{topshirilgan}
$$

Grafikda ustunlar kunlik kirim (yashil) va chiqim (qizil), chiziq esa umumiy qoldiq (o'ng o'q).

### 5.2. Keyingi 4 hafta prognozi

![06-pul-oqimi-prognoz](../images/06-pul-oqimi-prognoz.webp)

So'nggi 28 kunlik o'rtacha kunlik tushum $\bar{I}$ va kunlik xarajat $\bar{E}$:

$$
\bar{I} = \frac{\text{28 kun tushumi}}{28}
$$

$$
\bar{E} = \frac{\text{28 kun xarajati}}{28}
$$

Har bir keyingi hafta $k = 1, 2, 3, 4$ uchun:

$$
\text{Qoldiq}_{k} = \text{Qoldiq}_{k-1} + 7\bar{I} - T_k - 7\bar{E}
$$

Bu yerda $T_k$ — $k$-haftada **muddati keladigan** ta'minotchi qarzlari. Muddati o'tganlari 1-haftaga
qo'shiladi.

Misol: kuniga 30,8 mln tushum $\Rightarrow$ haftasiga $7 \times 30{,}8 = 215{,}4$ mln.

**Nega aynan shunday?**

- **Tushum va xarajat — o'rtacha bilan.** Ular har kuni bo'ladi va 28 kunlik o'rtacha haftalik tebranishni
  tekislaydi.
- **Ta'minotchi to'lovlari — aniq sanalar bilan.** Ular katta va kamdan-kam bo'ladi. O'rtacha qilinsa, qaysi
  haftada pul yetmasligi yashirinib qolardi.

Qoldiq manfiy bo'ladigan birinchi hafta «pul uzilishi» deb belgilanadi va egasiga ogohlantirish ketadi.

---

## 6. Debitorlik: qarz, qarz yoshi, kredit reytingi

### 6.1. Qarz daftari — yagona haqiqat

Do'kon qarzi **daftardagi yozuvlar yig'indisi** sifatida hisoblanadi:

| Yozuv | Belgi |
|---|---|
| Yetkazilgan buyurtma | $+$ |
| To'lov | $-$ |
| Qaytarish | $-$ |
| Pul qaytarildi (refund) | $+$ |
| Qo'lda tuzatish | $\pm$ |

$$
\text{Qarz} = \sum \text{yozuvlar} + \text{yo'ldagi oldindan to'lov}
$$

- Musbat qiymat — qarz, manfiy — **avans**.
- Yo'ldagi (hali yetkazilmagan) buyurtma uchun oldindan to'langan pul avans hisoblanmaydi. U o'sha buyurtmaga band.

**To'lovni taqsimlash (FIFO).** Buyurtma ko'rsatilmagan to'lov eng eski yetkazilgan to'lanmagan buyurtmalarga
taqsimlanadi. Ortgani avans bo'lib qoladi va keyingi yetkazilgan buyurtmani avtomatik yopadi. Buyurtma
ko'rsatilgan to'lov (masalan, haydovchi yetkazishda olgan naqd) avval o'sha buyurtmaga yoziladi.

**Nega aynan shunday?** Yozuvlar o'chirilmaydi va tahrirlanmaydi — xato teskari yozuv bilan tuzatiladi.
Shuning uchun istalgan sanadagi qarzni qayta tiklash mumkin (akt sverka). Har doim bajariladigan shart:

$$
\max(\text{Qarz}, 0) = \sum_{o \,\in\, Y} (\text{summa}_o - \text{to'langan}_o)
$$

Bu yerda $Y$ — yetkazilgan buyurtmalar. Bu shart avtomatik test bilan tekshiriladi.

### 6.2. Qarz yoshi va qarz dinamikasi

![08-qarz-yoshi](../images/08-qarz-yoshi.webp)

**Qarz yoshi** — to'lanmagan qarz necha kundan beri turgani: 0–7, 8–30, 31–60, 60+ kun. Hisoblash tartibi:

1. Buyurtmaga bog'langan yozuvlar o'sha buyurtma ichida hisoblanadi.
2. Bog'lanmagan to'lovlar va tuzatishlar eng eski qarzlarni yopadi (FIFO).
3. Qolgan har bir qarz bo'lagi yetkazilgan sanasidan bugungacha o'tgan kunlar bo'yicha guruhga tushadi.

Qarz muddati $T$ dan ($T$ — kompaniya sozlamasi) eski bo'laklar kechikkan qarzni tashkil qiladi:

$$
\text{kechikkan qarz} = \sum_{\text{yoshi} \,>\, T} \text{bo'lak}
$$

**Davrdagi harakat** qarz qanday o'zgarganini ko'rsatadi:

$$
\begin{aligned}
\text{Qarz}_{\text{oxir}} = {} & \text{Qarz}_{\text{bosh}} + \text{Yangi qarz} \\
& - \text{Tushum} - \text{Qaytarish}
\end{aligned}
$$

Rasmdagi 90 kunlik misol (mln so'm):

$$
29{,}70 + 2\,835{,}90 - 2\,805{,}09 - 9{,}20 = 51{,}31
$$

Natija «Qarz dinamikasi» grafigidagi dekabr ustuniga (51,3 mln) teng.

### 6.3. DSO va yig'ish samaradorligi

**DSO** (Days Sales Outstanding) — do'konlar qarzni o'rtacha necha kunda to'lashi:

$$
\text{DSO} = \frac{\text{hozirgi qarz}}{\text{davrdagi yangi qarz}} \times \text{davr kunlari}
$$

**Yig'ish samaradorligi** — to'lanishi kerak bo'lgan pulning qancha qismi yig'ilgani:

$$
\text{Yig'ish} = \frac{\text{Tushum}}{\text{Qarz}_{\text{bosh}} + \text{Yangi qarz}} \times 100\%
$$

### 6.4. Kredit reytingi va qarz limiti tavsiyasi

![09-kredit-reytingi](../images/09-kredit-reytingi.webp)

Har bir do'kon uchun so'nggi 180 kun bo'yicha to'rtta o'lchov olinadi:

- $\bar{t}$ — qarzni o'rtacha necha kunda to'lagani (summa bo'yicha tortilgan o'rtacha);
- $\ell$ — muddatidan kech to'langan qarz ulushi, %;
- $O$ — hozir muddati o'tgan qarz;
- $M$ — oylik xarid (so'nggi 90 kun / 3).

Qarz muddati $T$ (kompaniya sozlamasi, masalan 14 kun) bilan ball quyidagicha hisoblanadi:

$$
\begin{aligned}
\text{Ball} = 100\ &- \min\big(25,\ 1{,}5 \cdot \max(0,\ \bar{t} - T)\big) \\
&- \min\big(30,\ 0{,}6\,\ell\big) \\
&- \min\big(40,\ 100 \cdot O / M\big) \\
&+ 5^{*}
\end{aligned}
$$

$^{*}$ +5 bonus — do'kon bilan 180 kundan ko'p ishlangan va hozir kechikkan qarzi yo'q bo'lsa.

Ball 0 dan 100 gacha cheklanadi va harfga aylanadi:

| Baho | Ball | Limit koeffitsienti $k$ |
|---|---|---|
| A | $\ge 80$ | 1,5 |
| B | 60–79 | 1,0 |
| C | 40–59 | 0,5 |
| D | $< 40$ | 0 — qarzga berilmaydi |
| Yangi | 3 tadan kam buyurtma yoki 2 oydan kam tarix | baholanmaydi |

**Limit tavsiyasi** — do'kon qarz muddati va yana bir hafta davomida qancha xarid qilsa, shuncha:

$$
\text{Limit} = M \cdot \frac{T + 7}{30} \cdot k
$$

Natija yaxlitlanadi: 1 mln dan katta bo'lsa 100 ming, kichik bo'lsa 50 ming so'mgacha.

**Rasmdan misol — «Saodat market».** Berilganlar: $\bar{t} = 0$, $\ell = 15{,}8\%$, $O = 1{,}34$ mln,
$M = 38{,}4$ mln, $T = 14$.

$$
\begin{aligned}
\text{Ball} &= 100 - 0{,}6 \cdot 15{,}8 - 100 \cdot \frac{1{,}34}{38{,}4} \\
&\approx 100 - 9{,}5 - 3{,}5 = 87 \ \Rightarrow\ \text{A}
\end{aligned}
$$

$$
\text{Limit} = 38{,}4 \cdot \frac{14 + 7}{30} \cdot 1{,}5 \approx 40{,}4\ \text{mln}
$$

Kechikkan qarz bo'lgani uchun +5 bonus berilmadi.

**Nega aynan shunday?**

- **Ball uch tomonni hisobga oladi.** Faqat «qarzi bor-yo'q»ga qarash adolatsiz: ko'p savdo qiladigan do'konning
  qarzi tabiiy ravishda katta. Shuning uchun muddati o'tgan qarz oylik xaridga nisbatan olinadi.
- **Har bir jarima chegaralangan.** Bitta yomon ko'rsatkich do'konni butunlay nolga tushirib yubormaydi.
- **Limit xariddan kelib chiqadi.** U do'kon odatda qancha olishiga bog'liq, o'ylab topilgan raqamga emas.

---

## 7. Reja va fakt

![07-reja-fakt](../images/07-reja-fakt.webp)

Fakt — **sof sotuv** ($N$, qaytarishlar ayrilgan). $D$ kunlik oyning $d$-kunida:

$$
\text{Bajarilish} = \frac{\text{Fakt}}{\text{Reja}} \times 100\%
$$

$$
\text{Bugungi me'yor} = \frac{d}{D} \times 100\%
$$

Misol: 4-dekabrda me'yor $4/31 = 12{,}9\%$.

Joriy sur'atda oy oxirigacha kutiladigan natija:

$$
\text{Prognoz} = \text{Fakt} \cdot \frac{D}{d}
$$

Bajarilish me'yordan pastda bo'lsa, «Me'yordan ortda» belgisi chiqadi. Oyning 5-kunidan boshlab 10 punktdan
ko'proq ortda qolinsa, egasiga ertalabki ogohlantirish ketadi. Reja kompaniya, haydovchi, toifa, hudud va agent
bo'yicha qo'yilishi mumkin.

**Nega aynan sof sotuv?** Agar fakt qaytarishlarsiz sotuv bo'lsa, agent oy oxirida ko'p tovar «itarib»,
keyingi oy uni qaytarib olishi mumkin edi. Sof sotuv faqat haqiqatda qolgan savdoni hisoblaydi. Maosh bonusi ham
shu raqamdan olinadi.

---

## 8. Ombor tahlili

### 8.1. Asosiy ko'rsatkichlar

![10-ombor-korsatkichlar](../images/10-ombor-korsatkichlar.webp)

$$
\text{Ombor qiymati} = \sum \text{qoldiq} \times \text{tannarx}
$$

$C_{\text{davr}}$ — davrda sotilgan tovar tannarxi, $V$ — ombor qiymati:

$$
\text{Aylanish} = \frac{C_{\text{davr}}}{V}
$$

$$
\text{Zaxira necha kunga} = \frac{V}{C_{\text{davr}} / \text{davr kunlari}}
$$

Rasmdagi misol (90 kun): sotilgan tovar tannarxi 2,49 mlrd, ombor qiymati 1,27 mlrd.

$$
\frac{2{,}49}{1{,}27} \approx 1{,}97 \qquad \frac{1{,}27}{2{,}49/90} \approx 46\ \text{kun}
$$

Bu yerda **yo'qotishlar** — hisobdan chiqarilgan (muddati o'tgan, singan) va inventarizatsiyada kam chiqqan tovar
tannarxi.

### 8.2. ABC / XYZ matritsa

![11-abc-xyz](../images/11-abc-xyz.webp)

**ABC — qaysi mahsulot pulni olib keladi.** Mahsulotlar sotuv bo'yicha kamayish tartibida saralanadi. Mahsulot
kimga tushishi undan **oldingi** jamg'arilgan ulushga qarab aniqlanadi:

$$
u_j = \frac{\sum_{i<j} S_i}{\sum_i S_i}
$$

$$
\text{sinf} =
\begin{cases}
A, & u_j < 0{,}80 \\
B, & 0{,}80 \le u_j < 0{,}95 \\
C, & u_j \ge 0{,}95
\end{cases}
$$

**XYZ — talab qanchalik barqaror.** Haftalik sotuvning o'rtachasi $\mu$ va standart chetlanishi $\sigma$ dan
variatsiya koeffitsienti olinadi:

$$
CV = \frac{\sigma}{\mu}
$$

$$
\text{sinf} =
\begin{cases}
X, & CV \le 0{,}5 \\
Y, & 0{,}5 < CV \le 1 \\
Z, & CV > 1
\end{cases}
$$

X — barqaror, Y — o'zgaruvchan, Z — tasodifiy talab.

**Nega aynan shunday?** Ikki o'lchov birga qaror beradi:

- **AX** — ko'p va barqaror sotiladi: hech qachon tugamasligi kerak.
- **CZ** — kam va tasodifiy sotiladi: kam saqlash, kerak bo'lganda buyurtma qilish kerak.

Rasmda 19 ta mahsulot AX guruhida va ular sotuvning katta qismini (2,23 mlrd) beradi.

### 8.3. «Buyurtma berish kerak»

$v$ — kunlik sotuv tezligi (so'nggi 30 kun sotuvi ÷ 30):

$$
v = \frac{\text{30 kun sotuvi (dona)}}{30}
$$

$$
\text{necha kunga yetadi} = \frac{\text{qoldiq}}{v}
$$

Agar qoldiq «yetkazish muddati (7 kun) + xavfsizlik zaxirasi (7 kun)» dan kam kunga yetsa, mahsulot ro'yxatga
tushadi:

$$
\text{tavsiya} = \lceil v \cdot (7 + 7) \rceil - \text{qoldiq}
$$

**O'lik zaxira** — qoldig'i bor, lekin 60 kundan beri sotilmagan tovar. Yaroqlilik bo'limi muddati yaqin va o'tgan
partiyalarni ko'rsatadi.

---

## 9. Talab prognozi

![12-talab-prognozi](../images/12-talab-prognozi.webp)

Har bir mahsulot uchun keyingi 4 hafta talabi haftalik sotuvdan (ombordan chiqqan dona, bekor qilinganlar
ayrilgan) prognoz qilinadi. Usul tarix uzunligiga qarab tanlanadi:

| Tarix | Usul |
|---|---|
| 60+ hafta | Mavsumiy — o'tgan yilning shu haftalari bo'yicha |
| 8+ hafta | Trend — Xolt usuli |
| Kamroq | Oddiy o'rtacha |

**Trend (so'nuvchi trendli Xolt usuli).** $y_t$ — $t$-hafta sotuvi, $\ell_t$ — daraja, $b_t$ — trend,
$\hat{y}_{t+h}$ — $h$ hafta keyingi prognoz:

$$
\begin{aligned}
\ell_t &= \alpha\, y_t + (1-\alpha)(\ell_{t-1} + \varphi\, b_{t-1}) \\
b_t &= \beta(\ell_t - \ell_{t-1}) + (1-\beta)\,\varphi\, b_{t-1} \\
\hat{y}_{t+h} &= \ell_t + (\varphi + \varphi^2 + \dots + \varphi^h)\, b_t
\end{aligned}
$$

Parametrlar: $\alpha = 0{,}4$, $\beta = 0{,}2$, $\varphi = 0{,}9$.

**Mavsumiy usul.** $\bar{y}_8$ — so'nggi 8 hafta o'rtachasi. O'tgan yildagi o'zgarish nisbati $r_h$:
o'tgan yilning $t+h$ haftasi atrofidagi o'rtacha ÷ o'tgan yilning shu 8 haftasi o'rtachasi. Prognoz:

$$
\hat{y}_{t+h} = \bar{y}_8 \cdot \operatorname{clip}(r_h,\ 0{,}3,\ 3)
$$

Bu yerda $\operatorname{clip}$ nisbatni 0,3 dan 3 gacha chegaralaydi.

**Prognoz aniqligi** oxirgi 4 haftani «orqaga sinash» bilan o'lchanadi. Model shu haftalarni bilmagan holda
prognoz qiladi, natija haqiqiy sotuv bilan solishtiriladi:

$$
\text{Aniqlik} = 100\% - \frac{\sum |a_t - f_t|}{\sum a_t} \times 100\%
$$

Bu yerda $a_t$ — haqiqiy sotuv, $f_t$ — prognoz.

**Qoldiq necha haftaga yetadi:**

$$
\frac{\text{qoldiq}}{\text{4 hafta prognozi} / 4}
$$

**Nega aynan shunday?**

- **So'nuvchi trend ($\varphi < 1$).** Oddiy trend o'sishni cheksiz davom ettiradi — 4 hafta keyin haddan
  oshib ketadi. So'nuvchi trend o'sishni sekinlashtiradi.
- **Mavsumiy nisbat 0,3–3 oralig'ida cheklangan.** O'tgan yilgi bitta g'alati hafta prognozni buzib yubormaydi.
- **Aniqlik orqaga sinov bilan.** «Model qanchalik ishonchli» degan savolga taxmin emas, o'lchov javob beradi.

Xarid tavsiyasi (Xaridlar bo'limi) ham shu prognozdan foydalanadi. $t_{\text{yetk}}$ — ta'minotchining
yetkazish muddati (kun):

$$
\text{buyurtma nuqtasi} = v \cdot (t_{\text{yetk}} + 3)
$$

Bu yerda 3 kun — xavfsizlik zaxirasi.

---

## 10. Mijozlar: RFM va kohortalar

### 10.1. RFM segmentlari

![13-rfm-segmentlar](../images/13-rfm-segmentlar.webp)

So'nggi 90 kun bo'yicha har bir do'kon uchun uchta o'lchov olinadi:

- **R** (Recency) — oxirgi buyurtmadan beri o'tgan kunlar (kam — yaxshi);
- **F** (Frequency) — buyurtmalar soni;
- **M** (Monetary) — xarid summasi.

R va F do'konlar orasidagi o'rniga qarab 1–5 ball oladi (kvintil): eng yaxshi 20% — 5, eng yomon 20% — 1.

| Segment | Qoida | Ma'nosi |
|---|---|---|
| Yangi | Birinchi buyurtma yaqinda va $F \le 1$ | Birinchi buyurtma |
| Eng yaxshilar | $R \ge 4$ va $F \ge 4$ | Tez-tez va yaqinda oladi |
| Sodiq | $F \ge 4$ | Muntazam oladi |
| Istiqbolli | $R \ge 4$ | Yaqinda oldi, hali kam |
| Xavf ostida | $R \le 2$ va $F \ge 3$ | Oldin ko'p olardi, endi kamaydi |
| Uxlab qolgan | $R \le 2$ | Uzoq vaqtdan beri olmagan |
| E'tibor kerak | qolganlari | O'rtacha faollik |

**Nega aynan shunday?** Summa (M) faqat ko'rsatiladi, segmentga ta'sir qilmaydi. Katta do'kon har doim ko'p
oladi, lekin uni yo'qotish xavfi xarid miqdoriga emas, faollik pasayishiga qarab aniqlanadi. Kvintil ballar
kompaniya hajmiga moslashadi: 20 do'konli va 2000 do'konli distribyutorda bir xil ishlaydi.

### 10.2. Kohortalar: do'konlar qaytib kelishi

![14-kohortalar](../images/14-kohortalar.webp)

Do'konlar birinchi yetkazilgan buyurtma oyi bo'yicha guruhlanadi (kohorta). Belgilar:

- $n_0$ — kohorta hajmi (shu oyda birinchi buyurtmasi yetkazilgan do'konlar);
- $n_k$ — ulardan $k$-oyda yana buyurtma olganlari;
- $S_0$, $S_k$ — kohortaning birinchi oydagi va $k$-oydagi sotuvi.

$$
\text{Qaytish}_k = \frac{n_k}{n_0} \times 100\%
$$

$$
\text{Sotuv saqlanishi}_k = \frac{S_k}{S_0} \times 100\%
$$

«O'rtacha» qatori kohortalar hajmi bo'yicha tortilgan o'rtacha bo'lib, faqat tugagan oylardan olinadi.

**Nega aynan shunday?** Umumiy sotuv o'sishi yangi do'konlar qo'shilishi bilan eskilarni yo'qotishni yashirishi
mumkin. Kohorta har bir guruh qancha ushlab qolinganini alohida ko'rsatadi.

Mijozlar sahifasida yana:

- **yangi do'konlar** — birinchi buyurtmasi shu davrda;
- **yo'qotilgan do'konlar** — oldingi davrda olgan, bu davrda olmagan;
- **mijozlar ABC'si** — do'konlar sotuv bo'yicha 80/15/5 tamoyilida.

---

## 11. Logistika va mijozga xizmat narxi

### 11.1. Buyurtma tsikli va OTIF

Buyurtma tsikli bosqichlarga bo'linadi: berildi → tasdiqlandi → haydovchiga berildi → yo'lga chiqdi →
yetkazildi. Har bosqich uchun o'rtacha va mediana vaqt ko'rsatiladi.

**OTIF** (On Time In Full — o'z vaqtida va to'liq). Belgilar:

- $n$ — davrda yetkazilgan buyurtmalar;
- $n_{24}$ — ulardan berilganidan 24 soat ichida yetkazilganlari;
- $n_{\text{to'liq}}$ — tahrirlanmagan va qaytarilmaganlari;
- $n_{\text{OTIF}}$ — ikkala shart ham bajarilganlari.

$$
\text{On time} = \frac{n_{24}}{n}, \qquad \text{In full} = \frac{n_{\text{to'liq}}}{n}
$$

$$
\text{OTIF} = \frac{n_{\text{OTIF}}}{n}
$$

### 11.2. Mijozga xizmat narxi (cost to serve)

![15-xizmat-narxi](../images/15-xizmat-narxi.webp)

Logistika xarajati $Z$ — yoqilg'i, transport va haydovchilar maoshi — davrdagi yetkazishlarga taqsimlanadi:

- **yarmi** har bir yetkazishga teng ulushda;
- **yarmi** ombordan do'kongacha masofaga qarab (borish-qaytish).

$n$ — yetkazishlar soni, $K$ — jami kilometr. Unda bitta yetkazish ulushi va 1 km narxi:

$$
\frac{0{,}5\, Z}{n} \qquad \text{va} \qquad \frac{0{,}5\, Z}{K}
$$

Do'kon xizmat narxi $X_j$ ($n_j$ — do'konga yetkazishlar, $K_j$ — do'kongacha kilometrlar):

$$
X_j = \frac{0{,}5\,Z}{n}\, n_j + \frac{0{,}5\,Z}{K}\, K_j
$$

Masofa koordinatalardan **gaversinus** (haversine) formulasi bilan hisoblanadi:

$$
d = 2R \arcsin\!\sqrt{\sin^2\!\frac{\Delta\phi}{2} + \cos\phi_1 \cos\phi_2 \sin^2\!\frac{\Delta\lambda}{2}}
$$

Bu yerda $R = 6371$ km — Yer radiusi, $\phi$ — kenglik, $\lambda$ — uzunlik. Yo'l egriligi uchun 1,3 ga
ko'paytiriladi, borish-qaytish uchun ikki baravar olinadi:

$$
K_{\text{reys}} = 2 \cdot 1{,}3 \cdot d
$$

Do'konning **haqiqiy hissasi** ($G_j$ — do'kon yalpi foydasi):

$$
\text{Haqiqiy hissa} = G_j - X_j
$$

**Minimal foydali buyurtma** — bitta yetkazish narxini yalpi foyda qoplaydigan eng kichik summa:

$$
\text{Minimal buyurtma} = \frac{Z / n}{m}
$$

Rasmdan misol: bitta yetkazish 76 ming, marja ≈ 11,9%.

$$
\frac{76\,000}{0{,}119} \approx 639{,}7\ \text{ming}
$$

Bundan kichik buyurtma yetkazish xarajatini ham qoplamaydi.

**Nega aynan shunday?**

- **Xarajat ikki usulda taqsimlanadi.** Uzoqdagi do'konga borish qimmat — masofa ulushi buni hisobga oladi.
  Lekin har bir to'xtash (yuk tushirish, hujjat, kutish) ham vaqt oladi — teng ulush buni hisobga oladi.
- **Haqiqiy hissa yashirin zararni ochadi.** Yalpi foydasi yaxshi, lekin uzoqda turgan va kichik buyurtma
  beradigan do'kon aslida zararli bo'lishi mumkin. Bu ko'rsatkich shuni ko'rsatadi.

---

## 12. Buyurtmalar vaqti

![16-buyurtmalar-vaqti](../images/16-buyurtmalar-vaqti.webp)

Har bir katak hafta kuni va soat kesimida davrda **berilgan** buyurtmalar sonini ko'rsatadi. Rang qancha to'q
bo'lsa, buyurtma shuncha ko'p. Vaqt Toshkent vaqti bo'yicha olinadi.

**Nega kerak?** Operator va omborchi ish vaqtini, avtomatik taqsimlash vaqtini va aksiya e'lonlari vaqtini
do'konlar haqiqatda buyurtma beradigan soatlarga moslash uchun.

---

## 13. Savdo agentlari va tashriflar

![17-tashriflar](../images/17-tashriflar.webp)

| Ko'rsatkich | Qanday hisoblanadi |
|---|---|
| Reja bajarilishi | Bajarilgan rejadagi tashriflar ÷ rejadagi tashriflar |
| Buyurtmaga o'tish (strike rate) | Buyurtma bilan tugagan tashriflar ÷ jami tashriflar |
| GPS belgisi | Telefon koordinatasi bor tashriflar ulushi |
| O'rtacha masofa | Agent belgisidan do'kongacha, metr (gaversinus) |
| 300 m dan uzoq | Do'kondan 300 metrdan uzoqda qo'yilgan belgilar soni |
| Majburiy assortiment qamrovi | Shu tovarni olgan do'konlar ÷ agent orqali buyurtma bergan do'konlar |

Rasmdan misol:

$$
\frac{76}{139} \approx 54{,}7\% \qquad \frac{139}{156} \approx 89{,}1\%
$$

Ya'ni tashriflarning 54,7% i buyurtma bilan tugagan, reja 89,1% bajarilgan.

**Buyurtmasiz tashrif sabablari** (tovar yetarli, puli yo'q, do'kon yopiq, egasi yo'q, raqobatchidan oladi)
«nega sotuv bo'lmadi» degan savolga javob beradi.

Agentlar hisobotida sof sotuv va foyda buyurtmaning **mas'ul agenti** bo'yicha olinadi. Bu buyurtmani kim
berganidan qat'i nazar — do'kon o'zi bergan bo'lsa ham.

---

## 14. Aksiyalar samaradorligi

Belgilar: $S_1$, $G_1$ — aksiya davridagi sotuv va yalpi foyda; $S_0$, $G_0$ — aksiyadan oldingi xuddi shunday
uzunlikdagi davrda. Ikkalasi ham faqat aksiyadagi mahsulotlar bo'yicha.

$$
\text{Aksiya narxi} = \text{chegirma} + \text{bepul donalar tannarxi}
$$

$$
\text{O'sish (uplift)} = \frac{S_1 - S_0}{S_0} \times 100\%
$$

$$
\text{ROI} = \frac{G_1 - G_0}{\text{Aksiya narxi}} \times 100\%
$$

**Nega aynan shunday?** «Aksiya bilan ko'p sotildi» yetarli emas: aksiya bo'lmaganda ham sotilardi. Shuning uchun
aksiyadagi mahsulotlarning **aksiyadan oldingi xuddi shunday uzunlikdagi davrga** nisbatan qo'shimcha foydasi
aksiyaga ketgan pul bilan solishtiriladi.

---

## 15. Xarajat byudjeti va maosh

### 15.1. Byudjet va «me'yordan tez» belgisi

Har xarajat turi $c$ uchun oylik byudjet beriladi. Oy ichidagi me'yor **chiziqli emas**: oldingi 3 oyda oyning
shu kunigacha odatda qancha sarflangani olinadi. $X_c(1..d)$ — oldingi 3 oyda oylarning 1-dan $d$-kunigacha
sarflangan, $X_c$ — o'sha 3 oyda jami sarflangan:

$$
\text{Me'yor}_c(d) = \frac{X_c(1..d)}{X_c} \times 100\%
$$

Xarajat turi «me'yordan tez» deb belgilanadi, agar:

$$
\frac{\text{Fakt}_c}{\text{Byudjet}_c} \times 100\% > \text{Me'yor}_c(d) + 10
$$

**Nega aynan shunday?** Ijara yoki maosh oy boshida bir martada to'lanadi. Chiziqli me'yor bilan 3-kuni
«byudjetning 100% i sarflandi» degan yolg'on signal chiqardi. Odatdagi sur'at bilan esa 3-kuni 100% normal deb
qabul qilinadi. Tarixi yo'q xarajat turi uchun oyning o'tgan qismi olinadi.

### 15.2. Maosh

Agent va haydovchi uchun sxema bo'yicha:

$$
\begin{aligned}
\text{Maosh} = {} & F + p_s \cdot N_x + p_c \cdot Y_x \\
& + a \cdot n_x + B \cdot [\text{reja bajarildi}]
\end{aligned}
$$

| Belgi | Ma'nosi |
|---|---|
| $F$ | Belgilangan qism |
| $p_s$ | Sof sotuvdan foiz |
| $N_x$ | Xodimning sof sotuvi |
| $p_c$ | Yig'ilgan puldan foiz |
| $Y_x$ | Xodim do'kondan yig'ib kelgan pul |
| $a$ | Har bir yetkazilgan buyurtma uchun summa |
| $n_x$ | Xodim yetkazgan buyurtmalar soni |
| $B$ | Reja uchun bonus |
| $[\dots]$ | Reja chegarasi bajarilsa — 1, aks holda — 0 |

Sof sotuv ($N_x$) — agent uchun mas'ul agenti shu xodim bo'lgan buyurtmalar, haydovchi uchun u yetkazgan
buyurtmalar (qaytarishlar ayrilgan).

---

## 16. Boshqaruv balansi

Har oy oxiri va bugun uchun hujjatlardan tuziladi:

$$
\begin{aligned}
\text{Aktivlar} = {} & \text{Pul} + \text{Debitorlik} + \text{Ombor} \\
& + \text{Yo'ldagi tovar} + \text{Ta'minotchiga avans}
\end{aligned}
$$

$$
\text{Majburiyatlar} = \text{Ta'minotchiga qarz} + \text{Do'konlar avansi}
$$

$$
\text{O'z kapitali} = \text{Aktivlar} - \text{Majburiyatlar}
$$

- **Ombor** — o'sha kun oxiridagi qoldiq × joriy o'rtacha tannarx. Qoldiq bugungi qoldiqdan keyingi
  harakatlarni orqaga ayirib tiklanadi.
- **Yo'ldagi tovar** — ombordan chiqqan (tasdiqlangan), lekin hali yetkazilmagan buyurtmalar tannarxi.

---

## 17. Ertalabki ogohlantirishlar

Egasi har kuni ilovaga qaramasa ham muhim og'ishlarni bilishi kerak. Worker har 10 daqiqada quyidagi qoidalarni
tekshiradi va **kuniga bitta** xabar yuboradi. Xuddi shu ro'yxat Dashboard'dagi «Diqqat» kartasida ham chiqadi.

| Ogohlantirish | Qoida |
|---|---|
| Reja ortda | Oyning 5-kunidan boshlab bajarilish me'yordan 10 punktdan ko'proq ortda |
| Pul uzilishi | 4 haftalik prognozda qoldiq manfiy (5-bo'lim) |
| Ta'minotchiga kechikkan qarz | To'lov muddati o'tgan |
| Tovar tugayapti | So'nggi 14 kun sotuv tezligida 3 kunga yetmaydi |
| Marja tushdi | So'nggi 7 kun yalpi marjasi oldingi 28 kunnikidan 3 punktdan ko'proq past |
| Topshirilmagan naqd | Haydovchi yoki agent kechagi naqd pulni kassaga topshirmagan |
| Byudjetdan oshish | 15.1-dagi «me'yordan tez» belgisi |

---

## 18. Raqamlar bir-biriga tushishi qanday kafolatlanadi

Analitika ishonchli bo'lishi uchun bir xil narsa turli ekranlarda bir xil ko'rinishi shart. Buning uchun
quyidagi shartlar **avtomatik testlar** bilan har o'zgarishda tekshiriladi:

1. **Foyda hamma joyda bitta.** Dashboard, Excel hisobot, Rentabellik, reja-fakt, maosh va ogohlantirishlar
   foydani bitta funksiyadan oladi.
2. **Kesimlar yig'indisi jamiga teng:**

   $$
   \begin{aligned}
   G_{\text{Dashboard}} &= \sum_{\text{mahsulot}} G = \sum_{\text{do'kon}} G \\
   &= \sum_{\text{kun}} G = \sum_{\text{haydovchi}} G
   \end{aligned}
   $$

3. **Qarz daftari buyurtmalarga teng:**

   $$
   \max(\text{Qarz}, 0) = \sum_{o \,\in\, Y} (\text{summa}_o - \text{to'langan}_o)
   $$

   Bu shart har bir pul amalidan keyin tekshiriladi: yetkazish, to'lov, bekor qilish, qaytarish, tuzatish,
   avans.
4. **Qarz hamma ekranda bir xil.** Do'kon ilovasi, do'kon kartasi, «Qarzlar» va Dashboard bir xil raqamni
   ko'rsatadi.
5. **Ombor qoldig'i harakatlar jurnaliga teng.** Partiyalar yig'indisi qoldiqdan oshmaydi. Tasdiqlangan buyurtma
   ombordan aynan o'z donasini chiqargan, bekor qilingani qaytargan.
6. **Kirish huquqlari.** Har bir rol faqat o'ziga ruxsat etilgan ma'lumotni ko'radi:
   - omborchi buyurtma summalarini ko'rmaydi;
   - do'kon tannarx va foydani ko'rmaydi;
   - haydovchi faqat o'z buyurtmalarini ko'radi.

   Bu 14 xil foydalanuvchi bilan barcha endpointlarda tekshiriladi.

Shu shartlar serverdagi haqiqiy (demo) ma'lumotda ham faqat o'qish rejimida tekshirildi: 54 ta tekshiruvning
hammasi o'tdi.

---

## Xulosa

Smart Distribution analitikasi to'rtta oddiy qoidaga tayanadi:

1. **Hamma raqam hujjatdan olinadi** — qo'lda kiritilgan yoki takrorlangan ma'lumot yo'q.
2. **Har bir hodisa sodir bo'lgan kuniga yoziladi.** Sotuv — yetkazilganda, qaytarish — qaytarilganda,
   xarajat — sarflanganda. Shuning uchun yopilgan oylar o'zgarmaydi.
3. **Tannarx — tovar ombordan chiqqan paytdagi qiymat.** Keyingi narx o'zgarishlari o'tgan foydani buzmaydi.
4. **Bitta tushuncha — bitta formula.** Shuning uchun Dashboard, Excel, kesimlar va reja bir-biriga tushadi.

Prognozlar (pul oqimi, talab, reja) — taxmin, lekin ularning aniqligi ham o'lchanadi va ekranda ko'rsatiladi.
