---
title: "Çiziqli fazo, ölçam va bazis"
date: 2021-06-05
path: 2021/06/05/chiziqli-fazo
---

## Kiriş qismi
### Mavzuning dolzarbligi

Çiziqli fazo. Ölçam va Bazis. Turli bazislarda vektor orasidagi boğlaniş mavzusi böyiça öquv qöllanma materiallari yetarli emas va matinlarda bazi kamçiliklar mavjud.

### Maqsad va vazifalar
Çiziqli fazo. Ölçam va Bazis. Turli bazislarda vektor orasidagi boğlaniş böyiça tarif teorema isbot formulalar va misollar keltirib ötilgan, mavzuni özlaştiriş qulay bölişi uçun bazi özgartirişlar kiritildi.

## Asosiy qisim
### Çiziqli fazo. Ölçam va bazis.Turli bazislarda vector koordinatalari orasidagi boğlaniş.

Bizga $V$ töplam berilgan bölsin. $\forall x,y \in V$ elementlarga ularning yiğindisi deb ataluvçi $z \in V$ elementni mos qöyib, uni $z:=x+y$ körinişda belgilab olamiz. Şuningdek, biror $\mathbb K(\mathbb R,\mathbb C)$ maydondan olingan ixtiyoriy $\lambda \in \mathbb K$ sonini $x \in V$ elementga köpaytmasi sifatida $y \in V$ elementni mos qöyamiz va uni $y:=\lambda \cdot x$ körinişda belgilaymiz.

**Tarif 1.** *Agar $V$ töplamda aniqlangan qöşiş va songa köpaytiriş amallari quyidagi şartlarini  qanoatlantirsa, $V$ töplam çiziqli fazo deyiladi:*

1) $x+y=y+x$ (kommutativ şarti);
2) $(x+y)+z=x+(y+z)$ (assosiativlik şarti);
3) şunday $0 \in V$ element mavjud bölib, har qanday $x \in V$ uçun $x+0=0+x=x$, bu yerdagi 0 elementi **nol element** deyiladi;
4) har qanday $x \in V$ uçun $-x \in V$ bilan belgilanadigan şunday element mavjud bölib, $x+(-x)=(-x)+x=0$;
5) $1 \cdot x=x$;
6) $\alpha\cdot(\beta\cdot x)=\alpha\beta\cdot x= \beta\cdot(\alpha\cdot x)$
7) $(\alpha+\beta)\cdot x=\alpha\cdot x+\beta\cdot x$
8) $\alpha\cdot(x+y)=\alpha\cdot x + \alpha\cdot y$.

*bu yerda, $\alpha,\beta\in\mathbb{K}, x,y \in V$.*

**Misol 1.**

a) Haqiqiy (kompleks) sonlar maydoni $\mathbb{R}(\mathbb{C})$ öz ustida çizqli fazo taşkil etadi.

b) Teksilkdagi (fazodagi) vektorlar töplami vektorlarni qöşiş va songa köpaytiriş amallariga nisbatan çiziqli fazo taşkil etadi.

c) Darajasi n dan oşmaydigan haqiqiy (kompleks) koeffitseientli barça köphadlar töplami köphadlarni qöşiş va köphadni songa köpaytiriş amallariga nisbatan çiziqli fazo taşkil etadi.

d) Barça $n \times m$ - tartibli matritsalar töplami matritsalarni qöşiş va matritsani songa köpaytiriş amallariga nisbatan çiziqli fazo taşkil etadi.

Çiziqli fazo elementlarini __*vektorlar*__ deb ataş qabul qilingan. Agar çiziqli fazo haqiqiy (kompleks) sonlar maydonida berilgan bölsa __*haqiqiy (kompleks) çiziqli fazo*__ deyiladi.

Bizga $V$ çiziqli fazo berilgan bölib, $x_1,x_2,\dots, x_n$ vektorlar çiziqli fazoning elementlari bölsin. $a_1 x_1+a_2x_2+\dots+a_nx_n$ yiğindi vektorlarning çiziqli kombinatsiyasi deyiladi, bu yerda $a_i\in\mathbb{K}$.

**Tarif 2.** *Agar kamida bittaasi noldan farqli bölgan $a_1,a_2,\dots,a_n$ sonlar mavjud bölib,*

$$
a_1x_1+a_2x_2+\dots+a_nx_n=0
$$

*tenglik örinli bölsa, u holda $x_1,x_2,\dots,x_n$ vektorlar **çiziqli boğliq** vektorlar deyiladi.*

Çiziqli boğliq bölmagan vektorlar çiziqli **erkli vektorlar** deyiladi. Yaʼni, (1) tenglik $a_1=a_2=\dots=a_n=0$ bölgan holdagina örinli bölsa, $x_1,x_2,\dots,x_n$ vektorlar çiziqli erkli vektorlar deyiladi.

**Tasdiq 1.** Agar $x_1,x_2,\dots,x_n$
vektorlar çiziqli boğliq bölsin. U holda (1) çiziqli kombinatsiyadagi koeffitsientlarning kamida bittasi noldan farqli. Umumiylikka ziyon yetkazmagan holda, $a_1\neq0$ deb olişimiz mumkin. U holda $a_1x_1=-a_2x_2-a_3x_3-\dots-a_nx_n$ tenglikdan

$$
 x_1=-\dfrac{a_2}{a_1}x_2-\dfrac{a_3}{a_1}x_3-\dots-\dfrac{a_n}{a_1}x_n
$$

kelib çiqadi. $\lambda=-\dfrac{a_i}{a_1}$, $2\leq i\leq n$ kabi belgilasak, $x_1$ vektor $x_1,x_2,\dots,x_n$ vektorlarning çiziqli kombinatsiyasi şaklida

$$
x_1 = \lambda_2 x_2 + \lambda_3 x_3 + \dots + \lambda_n x_n 
$$

kabi ifodalanişini hosil qilamiz.

Aksinça, agar $x_1$ vektor $x_1,x_2,\dots,x_n$ vektorlarning çiziqli kombinatsiyasi şaklida (3) kabi ifodalansa,

$$
x_1-\lambda_2x_2-\lambda_3x_3-\dots-\lambda_nx_n=0
$$

tenglikdan $x_1,x_2,\dots,x_n$ vektorlarning çiziqli boğliq ekanligi kelib çiqadi.

**Misol 2.** Agar $x_1,x_2,\dots,x_n$ vektorlar orasida nol vektor bölsa, u holda bu vektorlar çiziqli boğliq böladi.

Endi fazoning ölçami tuşunçasini kiritamiz.

**Tarif 3.** *Agar V çiziqli fazoda n ta çiziqli erkli vektorlar mavjud bölib, bundan ortiq sondagi çiziqli erkli vektorlar mavjud bölmasa, V çiziqli fazo n ölçamli fazo deyiladi. Çiziqli fazoning ölçami dim(V) kabi belgilanadi.*

*Agar $V$ fazoda çeksiz köp çiziqli erkli vektorlar mavjud bölsa, u holda V fazo **çeksiz ölçamli fazo** deyiladi.*

**Tarif 4.** *n ölçamli V fazodagi n ta çizqli erkli $ e_1, e_2, \dots, e_n $ vektorlar V fazoning bazisi deb ataladi.*

**Misol 3.**

a) Töğri çiziqdagi vektorlar töplamida har qanday ikki vektor proporsional, yaʼni çiziqli boğliqdir. Demak, töğri çiziq bir ölçamli fazoga misol böladi.

b) Tekislikda ikkita çiziqli erkli vector mavjud, ammo xar qanday uçta vektor çiziqli boğliq böladi. Bundan esa, tekislik ikki ölçamli çiziqli fazo ekanligi kelib çiqadi.

Bizga $n$ ölçamli $V$ çiziqli fazo va uning biror bazisi berilgan bölsin.

**Teorema 1.** *$n$ ölçamli $V$ çiziqli fazoning ixtiyoriy elementini bazis vektorlarining çiziqli kombinatsiyasi orqali yagona ravişda ifodalaş mumkin.*

**Isobt 1.** Bizga $x\in V$ element va $e_1,e_2,\dots,e_n$ bazis berilgan bölsin. Çiziqli fazo $n$ ölçamli bölganligi uçun $n+1$ ta vektordan iborat $x$ $ e_1, e_2, \dots, e_n $ vektorlar çiziqli böğliq böladi. Demak, kamida bittasi noldan farqli bölgan $a_0,a_1,a_2,\dots,a_n$ sonlar topilib,

$$
\alpha_0x+\alpha_1e_1+\alpha_2e_2+\dots+\alpha_ne_n=0
$$

böladi. Agar $a_0=0$ bölsa, $\alpha_1e_1+\alpha_2e_2+ \dots+\alpha_ne_n=0$ tenglikdan va $e_1,e_2,\dots,e_n$ vektorlarning çiziqli erkli ekanligidan $a_1=a_2=\dots=a_n=0$ ekanligi kelib çiqadi. Bu esa yuqoridagi mulohazaga zid. Demak, $a_0\neq 0$ bölib,

$$
x=-\dfrac{a_1}{a_0}e_1-\dfrac{a_2}{a_0}e_2-\dots-\dfrac{a_n}{a_0}e_n
$$

ekanligi kelib çiqadi, yaʼni $x\in V$ vektor $e_1,e_2,\dots,e_n$ vektorlarning çiziqli kombinatsiyasi orqali ifodalanadi.

Endi hosil qilingan ifodaning yagona ekanligini körsatamiz. Faraz qilaylik, x vektorning bazis vektorlar orqali ikki hil ifodasi mavjud bölsin, yaʼni:

$$
x=\xi_1e_1+\xi_2e_2+\dots+\xi_ne_n
$$

$$
x=\eta_1e_1+\eta_2e_2+\dots+\eta_ne_n
$$

Bu (7) va (8) ifodalarni tenglab,

$$
(\xi_1-\eta_1)e_1+(\xi_2-\eta_2)e_2+\dots+(\xi_n-\eta_n)e_n=0
$$

tenglikni hosil qilamiz.

$e_1,e_2,\dots,e_n$ vektorlar çiziqli erkli bölgani uçun, bu tenglik $\xi_1=\eta_1,\xi_2=\eta_2,\dots,\xi_n=\eta_n$ bölgandagina örinlidir.

**Tarif 5.** $e_1,e_2,\dots,e_n$ *vektorlar n ölçamli fazoning bazisi bölib, (7) bölsa, u holda $\xi_1,\xi_2,\dots,\xi_n$ sonlar* **$x$ vektorning $e_1,e_2,\dots,e_n$ bazisdagi koordinatalari** *deb ataladi.*

Teorema 1ga muvofiq, maʼlum $e_1,e_2,\dots,e_n$ bazisda xar bir vektor bir qiymatli aniqlanadigan koordinatalarga ega.

Agar $x$ va $y$ vektor $e_1,e_2,\dots,e_n$ bazisda mos ravişda $\xi_1,\xi_2,\dots,\xi_n$ va $v_1,v_2,\dots,v_n$ koordinatalarga ega bölsa, yaʼni

$$
x=\xi_1e_1+\xi_2e_2+\dots+\xi_ne_n
$$

$$
y=\nu_1e_1+\nu_2e_2+\dots+\nu_ne_n
$$

U holda $x+y$ vektor $\xi_1+\nu_1,\xi_2+\nu_2,\dots,\xi_n+\nu_n$ kordinatalarga ega böladi. yaʼni

$$
x+y=(\xi_1+\nu_1)e_1+(\xi_2+\nu_2)e_2+\dots+(\xi_n+\nu_n)e_n
$$

Şunday qilib, $x$ va $y$ vektorlarni qöşişda ularning bir hil bazisdagi koordinatalari yiğindisi olinadi.

$x$ vektorni $\lambda$ soniga köpaytirişda esa uning xar bir koordinatasi şu songa köpaytiriladi.

**Misol 4.**
a) Bizga $V=R^3$ uç ölçamli haqiqiy vektor fazo berilgan bölsin. Bu fazoda $e_1=(1,0,0),e_2=(0,1,0),e_3=(0,0,1)$ vektorlar bazis taşkil qiladi va ixtiyoriy $x=(x_1,x_2,x_3)$ vektorning uşbu bazisdagi kordinatalari $x_1,x_2,x_3$ böladi.

b) $V=P_n(t) $ darajasi n dan oşmaydigan köphadlardan iborat bölgan fazo bölsin. Bu fazoda $e_1=1,e_2=t,\dots,e_{n+1}=t^n$ vektorlar töplami bazis taşkil qiladi, yaʼni $dimP_n(t)=n+1$. Uşbu bazisda ixtiyoriy $f(t)=a_0t^n+a_1t^{n-1}+\dots+a_n$ köphad koordinatalari uning $a_0,a_1,\dots,a_n$ koeffitsientlaridan iborat böladi.

Agar $P_n(t)$ fazoda boşqa bazis

$$
e_1^\prime=1,e_2^\prime=t-a,\dots,e_{n+1}^\prime=(t-a)^n
$$

tanlasak, u holda $f(t)$ köphadning bu bazisdagi koordinatalarini topiş uçun uni Teylor qatoriga yoyiladi:

$$
f(t)=f(a)+f^\prime(a)(t-a)+\dots+\dfrac{f^{(n)}}{n!}(t-a)^n
$$

Demak, $f(t)$ köphadning (13) bazisdagi kordinatalari $f(a),f^\prime(a),\ddots,\dfrac{f^{(n)}(a)}{n!}$ körinişda böladi.

Endi çiziqli fazolar izomorfizmi tuşunçasini kiritamiz.

**Tarif 6.** Bizga $V$ va $V^\prime$ çiziqli fazolar berilgan bölsin. Agar $x\in V$ va $x^\prime\in V^\prime$ vektorlar orasida şunday özaro bir qiymatli $x\leftrightarrow x^\prime$ moslik örnatiş mumkin bölib, $x$ va $x^\prime$, hamda $y$ va $y^\prime$ vektorning mosligidan

1) $x+y$ vektor $ x^\prime + y^\prime $ vektorga mosligi;
2) $\lambda x$ vektor $\lambda x^\prime $ vektorga mosligi;

kelib çiqsa, u holda $V$ va $V^\prime$ çiziqli fazolar **izomorf fazolar** deyiladi.

**Teorema 2.** Bir hil ölçamga ega bölgan barça çiziqli fazolar bir-birlariga izomorfdir.

**Isbot 2.** Aytaylik, $V$ va $V^\prime$ çiziqli fazolar $n$ ölçamli fazolar bölsin. $V$ va $V^\prime$ fazolar mos ravişda $e_1,e_2,\dots e_n$ va $e^\prime_1,e^\prime_2,\dots,e^\prime_n$ bazislarni tanlab olamiz. $V$ fazodan olingan ixtiyoriy (10) vektorga $V^\prime$ fazodagi $x^\prime=\xi_1e^\prime_1+\xi_2e^\prime_2+\dots+\xi_ne^\prime_n$ vektorni mos qöyamiz.

Bu moslik özaro bir qiymatli böladi. Haqiqatan ham, har bir $x$ vektor (10) körinişida yagona ravişda tasvirlangani uçun $x^\prime$ vektor ham bir qiymatli aniqlangadi. $V$ va $V^\prime$ fazolarning teng ölçamli ekanligini eʼtiborga olsak, xar bir $x^\prime\in V^\prime$ vektorlarga V ning faqat bittagina elementi töğri keladi. Demak, bu moslik bir qiymatli moslik ekan.

Agar $x\leftrightarrow x^\prime$ va $y\leftrightarrow y^\prime$ bölib, $x=\xi_1e_1+\xi_2e_2+\dots+\xi_ne_n$ va $x=\eta_1e_1+\eta_2e_2+\dots+\eta_ne_n$ bölsa, u holda

$$
x+y=(\xi_1+\eta_1)e_1+(\xi_2+\eta_2)e_2+\dots+(\xi_n+\eta_n)e_n
$$

ekanligidan $x+y\leftrightarrow x^\prime+y^\prime$ kelib çiqadi. Xuddi şunday $\lambda x\leftrightarrow\lambda x^\prime$ moslik ham osongina kelib çiqadi.

Endi vektor fazoning bazisi özgarganda vektorning koordinatalarini qanday özgarişi keltiramiz.

Aytaylik, $n$ ölçamli $V$ vektor fazoda $e_1,e_2,\dots,e_n$ va $e^\prime_1,e^\prime_2,\dots,e^\prime_n$ bazislar berilgan bölib, x vektorning birinçi bazisdagi koordinatalari$\xi_1,\xi_2,\dots,\xi_n$ ikkinçi bazisdagi koordinatalari $\xi^\prime_1,\xi^\prime_2,\dots,\xi^\prime_n$ bölsin. U holda

$$
x=\xi_1e_1+\xi_2e_2+\dots+\xi_ne_n=\xi^\prime_1e^\prime_1+\xi^\prime_2e^\prime_2+\dots+\xi^\prime_ne^\prime_n
$$

Xar bir $e^\prime_i$ vektor $e_1,e_2,\dots,e_n$ vektorlar orqali quyidagiça ifodalansin:

$$
 \left\{
  \begin{array}{l}
e^\prime_1=a_{1,2}e_1+a_{2,1}+\dots+a_{n,1}e_n,\\
e^\prime_1=a_{1,2}e_1+a_{2,1}+\dots+a_{n,1}e_n,\\
\dots\\
e^\prime_1=a_{1,2}e_1+a_{2,1}+\dots+a_{n,1}e_n.
  \end{array}
 \right. 
$$

U holda birinçi bazisdan ikkinçi bazisga ötiş matritsasi $A=(a_{i,j})$ orqali ifodalanadi. Maʼlumki, uşbu matritsaning determinanti noldan farqli.

Yuqoridagi tenglikdan
$$$$
 \begin{array}{c}
   x=\xi_1e_1+\xi_2e_2+\dots+\xi_ne_n=\\
   =\xi^\prime_1(a_{1,1}e_1+a_{2,1}e_2+\dots+a_{n,1}e_n)+\\
   +\xi^\prime_2(a_{1,2}e_1+a_{2,2}e_2+\dots+a_{n,2}e_n)+\\
   +\dots+\\
   +\xi^\prime_n(a_{1,n}e_1+a_{2,n}e_2+\dots+a_{n,n}e_n).
  \end{array}
$$$$
Demak, berilgan $x$ vektorning kordinatalari orasida quyidagi munosabat örinli:

$$$$
 \left(
  \begin{array}{c}
   \xi_1\\
   \xi_2\\
   \vdots\\
   \xi_n
  \end{array}
 \right)
 =
 \left(
  \begin{array}{llll}
   a_{1,1} & a_{1,2} & \dots & a_{1,n} \\
   a_{2,1} & a_{2,2} & \dots & a_{2,n} \\
   \vdots & \vdots & \ddots & \vdots \\
   a_{n,1} & a_{n,2} & \dots & a_{n,n} \\
  \end{array}
 \right)
 \left(
  \begin{array}{c}
   \xi^\prime_1\\
   \xi^\prime_2\\
   \vdots \\
   \xi^\prime_n
  \end{array}
 \right)
$$$$
Bundan esa,

$$$$
 \left(
  \begin{array}{c}
   \xi^\prime_1\\
   \xi^\prime_2\\
   \vdots \\
   \xi^\prime_n
  \end{array}
 \right)
 =
 \left(
  \begin{array}{llll}
   a_{1,1} & a_{1,2} & \dots & a_{1,n} \\
   a_{2,1} & a_{2,2} & \dots & a_{2,n} \\
   \vdots & \vdots & \ddots & \vdots \\
   a_{n,1} & a_{n,2} & \dots & a_{n,n} \\
  \end{array}
 \right)^{-1}
 \cdot
 \left(
  \begin{array}{c}
   \xi_1\\
   \xi_2\\
   \vdots\\
   \xi_n
  \end{array}
 \right)
$$$$
hosil böladi.

## Yakuniy qisim
### Xulosa
Şunday qilib, $x$ vektorning ikkinçi bazisdagi koordinatalari, birinçi bazisdan ikkinçi bazisga ötiş matritsasi teskarisi bilan birinçi bazisdagi koordinatalari köpaytmasiga teng.

### Foydalanilgan adabiyotlar
Darsda körsatilgan mavzu böyiça qöllanmani nuşasini LaTeX da qaytadan yozib çiqdim asosiy foydalanilgan adabiyotni aniqlaştirganimdan keyin yozib qöyaman.

P.S. Bu olingan materialdan bir qança hato kamçiliklarini töğirlab yozdim.
