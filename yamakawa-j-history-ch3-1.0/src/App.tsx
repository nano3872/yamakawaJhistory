/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { Eye, RotateCcw, CheckCircle2, ArrowLeft, BookOpen, ChevronRight, History } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Section {
  id: number;
  title: string;
  content: string;
  answers: Record<number, string>;
}

const QUIZ_DATA: Section[] = [
  {
    id: 1,
    title: "1 古墳文化の展開",
    content: `第2章　古墳とヤマト政権
1 古墳文化の展開
古墳の出現とヤマト政権
弥生時代の後期には、すでに大きな墳丘をもつ墓が各地で営まれていたが、 [　1　] 世紀中頃から後半になると、より大規模な [　2　] をはじめとする古墳が西日本を中心に出現した。古墳時代前期の早い段階を出現期というが、これら出現期の古墳は、多くは [　2　] もしくは [　3　] で、長い木棺を [　4　] におさめた埋葬施設や、多数の銅鏡をはじめとする呪術的な [　5　] をもつなど、画一的な特徴をもっていた。出現期の古墳は、西日本では [　2　] が多かったのに対し、東日本では [　3　] が多い。
古墳が営まれた [　1　] 世紀中頃から [　6　] 世紀を [　7　] 時代と呼び、これを古墳がもっとも大型化する中期を中心に、前期（3世紀中頃〜4世紀後半）、中期（4世紀末〜5世紀末）、後期（6〜7世紀）に区分している。古墳時代後期のうち、末期は、 [　8　] に政治の中心があったことから [　8　] 時代とも呼ぶ。
古墳は各地の豪族たちの共通の意識のもとにつくり出された墓制で、その背景には古墳の出現に先だって広域の政治連合が形成されていたことが考えられる。出現期の古墳の中でもっとも規模が大きいものは、奈良県（大和）の [　9　] 古墳である。この時期には大和地方を中心とする近畿中央部の勢力によって政治連合が形成されていた。この大和地方を中心とする政治連合を [　10　] という。古墳は遅くとも [　11　] 世紀の中頃までに東北地方南部にまで波及したが、これも東日本の広大な地域が [　10　] に組み込まれたことを示している。

前期・中期の古墳
古墳には、前方後円墳・前方後方墳・円墳・方墳など様々な墳形がみられる。数が多いのは円墳や方墳であるが、大規模な古墳はいずれも前方後円墳であり、各地の有力な豪族たちが採用した墳形であった。弥生時代後期になると、円形や方形の墳丘墓ではその周溝に陸橋部をもつものが現れるが、その陸橋部が発達して突出部（前方部）となり、前方後円墳や前方後方墳になったと考えられている。古墳の墳丘上には [　12　] が並べられ、斜面は [　13　] でおおわれ、墳丘のまわりに濠をめぐらしたものも少なくない。 [　12　] は、前期には [　14　] [　12　] や家形埴輪、盾・靭・鎧・蓋などの [　15　] [　12　] が用いられた。
埋葬施設には、前期・中期は木棺や石棺を [　4　] におさめたものや棺を粘土でおおった [　16　] など竪穴系のものが営まれ、後期になると [　17　] が多くなる。 [　17　] は、死者をおさめる墓室である [　18　] と、 [　18　] と墳丘外部を結ぶ通路（羨道）をもち、追葬が可能となることが竪穴系の埋葬施設と異なる。中期の初め頃に朝鮮半島の影響を受けて九州北部に出現し、後期には日本の古墳の一般的な埋葬施設となった。 [　5　] については、前期には鉄製の武器や農工具などとともに、中国の三国時代の魏の鏡と考えられる [　19　] をはじめとする多量の銅鏡や腕輪形石製品など呪術的・宗教的色彩の強いものが多く、この時期の古墳の被葬者である各地の豪族たちは [　20　] 的な性格をもっていたことをうかがわせる。中期になると、 [　5　] の中に鉄製の武器・武具が多くなり、馬具なども加わって被葬者の [　21　] 的性格が強まったことを示している。
最大の規模をもつ古墳は、中期に造営された大阪府の [　22　] 古墳（仁徳天皇陵古墳）で、墳丘の長さが486mあり、2〜3重の周濠をめぐらしている。さらにそのまわりの従属的な小型の古墳である陪家が営まれた区域も含めると、その墓域は80haにもおよぶ。第2位の規模をもつ大阪府の [　23　] 古墳（応神天皇陵古墳）などとともに、 [　24　] 世紀のヤマト政権の [　25　] の墓と考えられる。中期の大規模な前方後円墳は近畿中央部だけでなく、群馬県（上毛野）・岡山県（吉備）・宮崎県（日向）などにもみられる。とくに岡山県の [　26　] 古墳は墳丘の長さが360mもあり、日本列島の古墳の中で第4位の規模をもつ。このことは、ヤマト政権と呼ばれる政治的な連合体において、これらの地域が重要な位置を占めていたことを示している。

東アジア諸国との交渉
中国では三国時代のあと晋が国内を統一したが、 [　24　] 世紀初めには北方の [　27　] をはじめとする諸民族（五胡）の侵入を受けて南に移り、南北分裂の南北朝時代を迎えた。このため、周辺諸民族に対する中国の支配力は弱まり、東アジアの諸地域は国家形成へと進んだ。中国東北部からおこった [　28　] は、朝鮮半島北部に領土を広げ、 [　29　] 年には楽浪郡を滅ぼした。一方、朝鮮半島南部では [　30　] ・ [　31　] ・ [　32　] というそれぞれ小国の連合が形成されていたが、4世紀には [　30　] から [　33　] が、 [　32　] から [　34　] がおこり、国家を形成した。馬韓諸国では百済が、辰韓諸国では新羅が台頭したのに対し、 [　31　] と呼ばれた朝鮮半島南部の地域では4〜6世紀になっても連合的な状態が続いた。
朝鮮半島南部の鉄資源を確保するために、早くからかつての [　31　] の地の [　35　] 諸国と密接な関係をもっていた [　36　] （ヤマト政権）は、4世紀後半に [　28　] が南下策を進めると、 [　33　] や [　35　] とともに [　28　] と争うことになった。 [　28　] の都であった丸都（中国吉林省集安市）にある [　37　] 碑の碑文には、倭が [　28　] と交戦したことが記されている。朝鮮半島から乗馬の風習を学び、 [　24　] 世紀になると日本列島の古墳にも馬具が副葬されるようになった。この間、倭は [　33　] や [　35　] から様々な技術を学び、また多くの [　38　] が海を渡って、多様な技術や文化を日本列島に伝えた。
さらに、朝鮮半島南部をめぐる外交・軍事上の立場を有利にするため、 [　24　] 世紀初めから約1世紀近くのあいだ、 [　39　] ・ [　40　] ・ [　41　] ・ [　42　] ・ [　43　] と記された [　44　] があいついで中国の南朝に朝貢している。『 [　45　] 』倭国伝に記されている倭の五王のうち、済とその子である興と武については『古事記』『日本書紀』にみられる [　46　] とその子の安康・ [　47　] の各天皇に当てることにほとんど異論はないが、讃については応神・仁徳・履中天皇を当てる諸説があり、珍については仁徳・反正天皇を当てる2説がある。

大陸文化の需要
このような朝鮮半島や中国との盛んな交渉の中で、より進んだ鉄器・須恵器の生産、機織り・金属工芸・土木などの諸技術が、主として朝鮮半島からやってきた [　38　] によって伝えられた。8世紀初めにできた歴史書である『古事記』『日本書紀』には、文筆や諸技術でヤマト政権を支えた [　48　] ・ [　49　] ・ [　50　] らの祖先とされる [　51　] ・ [　52　] ・ [　53　] らの渡来の説話が記されている。
ヤマト政権は渡来人を [　54　] （鉄器の生産）・ [　55　] （須恵器の生産）・錦織部・鞍作部などと呼ばれる技術者集団に組織し、各地に居住させた。また、 [　56　] の使用も始まり、埼玉県の [　57　] 出土の鉄剣の銘文などにみえるように、 [　56　] の音を借りて倭の人の名や地名などを書き表すようになった。 [　56　] を用いてヤマト政権の様々な記録や出納・外交文書などの作成に当たったのも、 [　58　] などと呼ばれる渡来人であった。
6世紀には [　33　] から渡来した [　59　] により儒教が伝えられたほか、医・易・暦などの学術も支配者層に受け入れられ、仏教も朝鮮半島から伝えられた。日本にもたらされた仏教は、西域（中国の西方にある地域）・中国・朝鮮半島を経て公式に伝えられた。 [　33　] の [　60　] が [　61　] 天皇の時に仏像・経論などを伝えたとされるが、その年代については [　62　] 年とする説と [　63　] 年（『日本書紀』）とする説があり、前者の説が有力である。『古事記』『日本書紀』のもとになった [　64　] （大王の系譜を中心とする伝承）や [　65　] （朝廷の伝承・説話）も、この頃にまとめられはじめたと考えられている。

後期の古墳
6世紀の古墳時代後期になると、古墳自体にも大きな変化が現れた。従来の竪穴系の埋葬施設にかわって朝鮮半島から伝わった [　17　] が一般化し、新しい葬送儀礼にともなう多量の土器の副葬が始まった。また、墓室を丘陵や山の斜面に掘り込んだ横穴が各地に出現した。埴輪も人物埴輪・動物埴輪などの [　66　] 埴輪がさかんに用いられるようになる。古墳のまわりや墳丘上に並べられた人物埴輪・動物埴輪の群像は、葬送儀礼ないしは生前の首長が儀礼をとりおこなう様子を再現したものであろう。そのほか九州北部の古墳には、石の埴輪である石人・石馬も立てられた。さらに九州各地や茨城県・福島県などでは、古墳や横穴の墓室に彩色あるいは線刻による壁画をもつ [　67　] 古墳がつくられるなど、古墳の地域的特色が強くなった。
一方、5世紀後半から6世紀には古墳のあり方にも変化がみられる。近畿中央部では大規模な前方後円墳が依然として営まれたのに対し、それまで近畿についで巨大な前方後円墳を営んだ吉備地方などで、大きな古墳がみられなくなった。これは各地の豪族が連合して政権をつくるかたちから、大王を中心とした近畿地方の勢力に各地の豪族が服属するかたちへと、ヤマト政権の性格が大きく変化したことを示している。ヤマト政権の変化と関連して、小型古墳の爆発的な増加があり、山間や小島にまで広く [　68　] と呼ばれる小型古墳が数多く集まった古墳群が営まれるようになった。これは、古墳の造営など考えられなかった有力農民層までが、古墳をつくるようになったことの現れである。そして、本来は豪族だけで構成されていたヤマト政権の身分制度に、新たに台頭してきた有力農民層を組み入れて、ヤマト政権が直接支配下におこうとしたものと考えられる。

古墳時代の人々の生活
古墳時代は支配者である豪族と被支配者である民衆の生活がはっきり分離した時代でもあった。豪族は民衆の住む集落から離れた場所に、周囲に濠や柵列をめぐらした [　69　] を営んだ。この [　69　] は、豪族がまつりごとをとりおこなう場所で、また生活の場でもあった。さらに余剰生産物を蓄える倉庫群もおかれた。
民衆の住む集落には濠などはみられず、複数の竪穴住居と平地建物、さらに高床倉庫などからなる基本単位（屋敷地）がいくつか集まって構成された。5世紀になると朝鮮半島の影響を受け、竪穴住居の壁にカマドが設けられるようになった。土器は、古墳時代前期から中期の中頃までは弥生土器の系譜を引く赤焼きの [　70　] が用いられたが、5世紀には朝鮮半島から硬質で灰色の [　71　] の製作技術が伝えられ、 [　70　] とともに用いられるようになった。衣服は、男性が衣と乗馬ズボン風の袴、女性が衣とスカート風の裳という上下にわかれたものが多かったようで、古墳の人物埴輪に表現されている。
農耕に関する祭祀は、古墳時代の人々にとってもっとも大切なものであり、なかでも豊作を祈る春の [　72　] や収穫を感謝する秋の [　73　] は重要なものであった。弥生時代の青銅製祭器にかわって、古墳の副葬品にもみられる銅鏡や鉄製の武器・農工具が重要な祭器になり、5世紀になると、それらの品々の模造品を石などで大量につくって祭りに用いるようになった。
人々は、円錐形の整った形の山や高い樹木、巨大な岩、絶海の孤島、川の淵などを神のやどる所と考え、祭祀の対象とした。それらの中には、現在も残る神社につながるものもある。三輪山を神体とし、拝殿のみで本殿のない奈良県 [　74　] 神社や、玄界灘の孤島 [　75　] を神としてまつる福岡県宗像大社の沖津宮などでは、いずれも古墳時代の祭祀遺跡・祭祀遺物が発見されている。穢れをはらい、災いを免れるための禊や [　76　] 、鹿の骨を焼いてその割れ目から吉凶を占う [　77　] 、さらに裁判に際して、熱湯に手を入れさせ、手がただれるかどうかで真偽を判断する神判の [　78　] などの呪術的な風習もおこなわれた。

ヤマト政権と政治制度
5世紀後半から6世紀にかけて、大王を中心としたヤマト政権は、東北地方南部から九州におよぶ地方豪族を包み込んだ支配体制を形成していった。 [　45　] には、倭の五王が中国の南朝に朝貢して倭王と認められたことや、478年の倭王 [　43　] の上表文に、倭の王権が勢力を拡大して東・西・海北の地方豪族たちを服属させたという記事がみえる。そのことは、この時代の大規模な前方後円墳が近畿を中心として展開したことにもうかがえる。また、埼玉県の [　57　] 古墳出土の鉄剣銘と熊本県の [　79　] 古墳出土の鉄刀銘には、ともに「獲加多支鹵大王」という大王名が記され、その統治を助けた豪族名がそれぞれみられる。この大王は倭王 [　43　] であり、 [　47　] 天皇に当たる。
ヤマト政権は、5世紀から6世紀にかけて [　80　] と呼ばれる支配の仕組みをつくり上げていった。豪族たちは血縁やその他の政治的関係をもとに構成された [　81　] と呼ばれる組織に編成され、氏単位にヤマト政権の職務を分担し、大王は彼らに [　82　] （カバネ）を与えた。地名を氏の名とした近畿の葛城・平群・蘇我などの有力豪族に [　83　] 、職掌を氏の名とした大伴・物部などの有力豪族に [　84　] 、有力地方豪族に [　85　] 、地方豪族に [　86　] の [　82　] を与えた。
中央の政治は臣・連姓の豪族から [　87　] ・ [　88　] が任じられてその中枢を担ったとされ、その下の [　89　] が、職務に奉仕する [　90　] やそれを支える部と呼ばれる集団を率いて軍事・財政・祭祀・外交や文書行政などの職掌を分担した。また新しい知識・技術を伝えた渡来人たちも、伴造や伴に編成され、品部の集団がそれを支えた。奈良盆地南部には、大王の住む [　91　] を中心に有力豪族の皇子宮やヤマト政権を構成する中央有力豪族の邸宅が集中し、それぞれの中心の中小豪族、地方豪族や伴などが奉仕していた。有力な豪族は、それぞれ私有地である [　92　] や私有民である [　93　] を領有して、それらを経済的な基盤とした。
大王権力の拡大に対しては、地方豪族の抵抗もあった。とくに6世紀初めには、新羅と結んで [　94　] が大規模な戦乱をおこした。大王軍はこの [　95　] を2年がかりで制圧し、九州北部に [　96　] を設けた。ヤマト政権はこうした地方豪族の抵抗を排しながら彼らを従属させ、列島各地に直轄領としての [　96　] や、直轄民としての [　97　] の部を設けていった。6世紀には地方豪族は [　85　] に任じられ、その地方の支配権をヤマト政権から保障される一方、大王のもとにその子弟を舎人・采女として出仕させ、地方の特産物を貢献し、 [　96　] や [　97　] の管理をおこない、軍事行動にも参加するなどして、ヤマト政権に奉仕するようになった。

古墳の終末
6世紀末から7世紀初めになると、各地の有力な豪族たちが営んでいた前方後円墳の造営が終わる。各地でその時期がほぼそろっているのは、ヤマト政権による強力な規制の結果であろう。この時期、中国では [　98　] が南北統一を果たし、朝鮮半島にも進出する姿勢を示していた。こうした東アジアの国際情勢の大きな変化から、倭も大王を中心とする中央集権的な国家形成を目指すようになり、古い豪族連合体制やその象徴である前方後円墳の造営と決別したと思われる。
前方後円墳の造営が停止されても、古墳の造営は100年間ほど続いた。考古学ではこの時期を古墳時代終末期、この時期の古墳を [　99　] と呼んでいる。さらに7世紀中頃には、大王の墓が [　100　] になった。こうした前方後円墳の造営停止、大王墓の八角墳化、さらに有力豪族層の古墳造営の停止などは、まさに統一国家の形成から律令国家への動きに対応するものといえる。`,
    answers: {
      1: "3", 2: "前方後円墳", 3: "前方後方墳", 4: "竪穴式石室", 5: "副葬品", 6: "7", 7: "古墳", 8: "飛鳥", 9: "箸墓", 10: "ヤマト政権", 11: "4", 12: "埴輪", 13: "葺石", 14: "円筒", 15: "器財", 16: "粘土槨", 17: "横穴式石室", 18: "玄室", 19: "三角縁神獣鏡", 20: "司祭者", 21: "武人", 22: "大仙陵", 23: "誉田御廟山", 24: "5", 25: "大王", 26: "造山", 27: "鮮卑", 28: "高句麗", 29: "313", 30: "馬韓", 31: "弁韓", 32: "辰韓", 33: "百済", 34: "新羅", 35: "加耶", 36: "倭", 37: "広開土王", 38: "渡来人", 39: "讃", 40: "珍", 41: "済", 42: "興", 43: "武", 44: "倭の五王", 45: "宋書", 46: "允恭", 47: "雄略", 48: "西文氏", 49: "東漢氏", 50: "秦氏", 51: "王仁", 52: "阿知使主", 53: "弓月君", 54: "韓鍛冶部", 55: "陶作部", 56: "漢字", 57: "稲荷山古墳", 58: "史部", 59: "五経博士", 60: "聖明王", 61: "欽明", 62: "538", 63: "552", 64: "帝紀", 65: "旧辞", 66: "形象", 67: "装飾", 68: "群集墳", 69: "居館", 70: "土師器", 71: "須恵器", 72: "祈年の祭り", 73: "新嘗の祭り", 74: "大神", 75: "沖ノ島", 76: "祓", 77: "太占", 78: "盟神探湯", 79: "江田船山", 80: "氏姓制度", 81: "氏", 82: "姓", 83: "臣", 84: "連", 85: "国造", 86: "直", 87: "大臣", 88: "大連", 89: "伴造", 90: "伴", 91: "宮", 92: "田荘", 93: "部曲", 94: "筑紫国造磐井", 95: "磐井の乱", 96: "屯倉", 97: "名代・子代", 98: "隋", 99: "終末期古墳", 100: "八角墳"
    }
  },
  {
    id: 2,
    title: "2 飛鳥の朝廷",
    content: `2 飛鳥の朝廷
東アジアの動向とヤマト政権の発展
6世紀の朝鮮半島では、 [　1　] の圧迫を受けた百済や新羅が勢力を南に広げ、加耶諸国は [　2　] 年までににつぎつぎに百済や新羅の支配下に入った。そして、加耶と結びつきのあったヤマト政権の朝鮮半島での影響力は後退した。6世紀初めの政治を主導した [　3　] 氏は、朝鮮半島への政策をめぐり勢力を失った。6世紀中頃には、伝統的な在来の信仰を重んじる [　4　] 氏・中臣氏と、先進文化とともに仏教の受容に積極的な新興の [　5　] とが対立するようになった。 [　5　] 氏は渡来人と結んで朝廷（ヤマト政権の王権組織）の財政権を握り、政治機構の整備や仏教の受容に積極的に進めた。 [　6　] は王権の財物をおさめた斎蔵・内蔵・大蔵の三蔵を管理し、 [　7　] の経営にも関与したと伝えられる。
589年に中国で [　8　] が南北朝を統一し、高句麗などの周辺地域に進出しはじめると、東アジアは激動の時代を迎えた。倭では、大臣 [　6　] が [　9　] 年に大連 [　10　] を滅ぼし、 [　11　] 年には [　12　] 天皇を暗殺して政治権力を握った。そして、敏達天皇の后であった [　13　] 天皇が新たに即位し、国際的な緊張のもとで [　6　] や [　13　] 天皇の甥の [　14　] らが協力して国家組織の形成を進めた。 [　15　] 年には [　16　] 、翌 [　17　] 年には [　18　] が定められた。中国との外交も [　19　] の派遣により再開され、『 [　20　] 』にみえる [　21　] 年の派遣に続けて [　22　] 年には [　23　] が [　19　] として中国に渡った。この時の [　8　] への国書は倭の五王時代とは異なり、中国皇帝に臣属しない形式をとり、 [　24　] から無礼とされた。
[　25　] 年に [　8　] が滅んで [　26　] がおこり、強大な帝国を築くと、倭は [　27　] 年の [　28　] をはじめとして引き続き [　19　] を派遣し、東アジアの新しい動向に応じて中央集権体制の確立を目指した。 [　19　] に同行した [　29　] ・南淵請安・ [　30　] らの留学生・学問僧は、長期の滞在ののち中国の制度・思想・文化についての新知識を伝えて7世紀半ば以降の政治に大きな影響を与えた。

飛鳥の朝廷と文化
6世紀末から、奈良盆地南部の [　31　] の地に大王の王宮（ [　32　] ）がつぎつぎに営まれた。7世紀前半に、蘇我氏や王族により広められた仏教中心の文化を [　33　] 文化という。百済の僧 [　34　] が暦法を、高句麗の僧 [　35　] が彩色・紙・墨の技法を伝えたという。蘇我氏による [　36　] （法興寺）や、舒明天皇創建と伝える百済大寺、 [　14　] 創建といわれる [　37　] ・法隆寺（斑鳩寺）などが建立された。 [　6　] は、はじめて塔・金堂などの本格的伽藍をもつ [　36　] を [　38　] 年に完成させた。また、『日本書紀』には [　39　] 年に法隆寺が焼失した記事がある。仏像彫刻では、 [　40　] の作といわれる金銅像の法隆寺金堂釈迦三尊像のほか、 [　41　] 弥勒菩薩半跏思惟像などがある。また、工芸品では法隆寺 [　42　] や [　41　] [　43　] などが知られる。`,
    answers: {
      1: "高句麗", 2: "562", 3: "大伴", 4: "物部", 5: "蘇我氏", 6: "蘇我馬子", 7: "屯倉", 8: "隋", 9: "587", 10: "物部守屋", 11: "592", 12: "崇峻", 13: "推古", 14: "厩戸王", 15: "603", 16: "冠位十二階", 17: "604", 18: "憲法十七条", 19: "遣隋使", 20: "隋書", 21: "600", 22: "607", 23: "小野妹子", 24: "煬帝", 25: "618", 26: "唐", 27: "630", 28: "犬上御田鍬", 29: "高向玄理", 30: "旻", 31: "飛鳥", 32: "大王宮", 33: "飛鳥", 34: "観勒", 35: "曇徴", 36: "飛鳥寺", 37: "四天王寺", 38: "596", 39: "670", 40: "鞍作鳥", 41: "広隆寺", 42: "玉虫厨子", 43: "天寿国繍帳"
    }
  }
];

const SUB_HEADINGS = [
  "古墳の出現とヤマト政権", "前期・中期の古墳", "東アジア諸国との交渉", 
  "大陸文化の需要", "後期の古墳", "古墳時代の人々の生活", 
  "ヤマト政権と政治制度", "古墳の終末",
  "東アジアの動向とヤマト政権の発展", "飛鳥の朝廷と文化"
];

export default function App() {
  const [view, setView] = useState<'title' | 'subSection' | 'quiz'>('title');
  const [selectedSectionId, setSelectedSectionId] = useState<number | null>(null);
  const [selectedSubSectionIndex, setSelectedSubSectionIndex] = useState<number | null>(null);
  const [revealedIds, setRevealedIds] = useState<Set<number>>(new Set());

  const selectedSection = useMemo(() => 
    QUIZ_DATA.find(s => s.id === selectedSectionId), 
  [selectedSectionId]);

  const subSections = useMemo(() => {
    if (!selectedSection) return [];
    const lines = selectedSection.content.split('\n');
    const result: { title: string; content: string }[] = [];
    let currentTitle = "";
    let currentContentLines: string[] = [];

    lines.forEach(line => {
      const trimmed = line.trim();
      if (SUB_HEADINGS.includes(trimmed)) {
        if (currentTitle) {
          result.push({ title: currentTitle, content: currentContentLines.join('\n') });
        }
        currentTitle = trimmed;
        currentContentLines = [];
      } else {
        currentContentLines.push(line);
      }
    });
    if (currentTitle) {
      result.push({ title: currentTitle, content: currentContentLines.join('\n') });
    }
    return result;
  }, [selectedSection]);

  const selectSection = (id: number) => {
    setSelectedSectionId(id);
    setView('subSection');
  };

  const startQuiz = (subIdx: number | null) => {
    setSelectedSubSectionIndex(subIdx);
    setRevealedIds(new Set());
    setView('quiz');
  };

  const goBack = () => {
    if (view === 'quiz') {
      setView('subSection');
    } else if (view === 'subSection') {
      setView('title');
      setSelectedSectionId(null);
    }
  };

  const toggleBlank = (id: number) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const activeContent = useMemo(() => {
    if (selectedSubSectionIndex !== null && subSections[selectedSubSectionIndex]) {
      return subSections[selectedSubSectionIndex].content;
    }
    return selectedSection?.content || "";
  }, [selectedSection, selectedSubSectionIndex, subSections]);

  const currentBlanks = useMemo(() => {
    if (!activeContent) return [];
    const matches = Array.from(activeContent.matchAll(/\[\s*(\d+)\s*\]/g));
    return Array.from(new Set(matches.map(m => parseInt(m[1], 10))));
  }, [activeContent]);

  const showAll = () => {
    if (!selectedSection) return;
    setRevealedIds(prev => {
      const next = new Set(prev);
      currentBlanks.forEach(id => next.add(id));
      return next;
    });
  };

  const hideAll = () => {
    setRevealedIds(prev => {
      const next = new Set(prev);
      currentBlanks.forEach(id => next.delete(id));
      return next;
    });
  };

  const parsedContent = useMemo(() => {
    if (!activeContent) return null;
    return activeContent.trim().split('\n').map((line, index) => {
      const trimmedLine = line.trim();
      if (!trimmedLine) return <div key={index} className="h-6" />;
      
      const parts = trimmedLine.split(/(\[\s*\d+\s*\])/g);
      return (
        <p key={index} className="mb-8 leading-[2.8] text-zinc-800 font-serif text-lg md:text-xl text-justify">
          {parts.map((part, partIdx) => {
            const match = part.match(/\[\s*(\d+)\s*\]/);
            if (match) {
              const id = parseInt(match[1], 10);
              const isRevealed = revealedIds.has(id);
              const answer = selectedSection.answers[id];
              return (
                <button
                  key={partIdx}
                  onClick={() => toggleBlank(id)}
                  className={`
                    relative inline-flex items-center justify-center px-1 py-0.5 mx-1 rounded-md transition-all duration-200
                    cursor-pointer border-b-2 font-serif align-middle transform active:scale-95
                    ${isRevealed 
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-600 font-bold shadow-sm' 
                      : 'bg-zinc-100 text-zinc-300 border-zinc-300 hover:border-emerald-400 hover:text-emerald-500'
                    }
                  `}
                >
                  <span className="grid grid-cols-1 grid-rows-1 items-center justify-center">
                    <span className={`col-start-1 row-start-1 px-2 whitespace-nowrap transition-opacity duration-200 ${isRevealed ? 'opacity-100' : 'opacity-0'}`}>
                      {answer}
                    </span>
                    <span className={`col-start-1 row-start-1 px-2 whitespace-nowrap transition-opacity duration-200 ${!isRevealed ? 'opacity-100' : 'opacity-0'}`}>
                      [ {id} ]
                    </span>
                  </span>
                </button>
              );
            }
            return <span key={partIdx}>{part}</span>;
          })}
        </p>
      );
    });
  }, [selectedSection, revealedIds]);

  const progress = currentBlanks.length > 0
    ? Math.round((currentBlanks.filter(id => revealedIds.has(id)).length / currentBlanks.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-[#fcfdfc] text-zinc-900 font-serif selection:bg-emerald-200 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {view === 'title' ? (
          <motion.div
            key="title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-emerald-50/50 to-white"
          >
            <div className="max-w-3xl w-full text-center space-y-12">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm font-bold tracking-widest uppercase">
                  <History size={16} />
                  <span>History Study App</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-black text-emerald-950 tracking-tight leading-tight">
                  山川出版社<br />
                  <span className="text-emerald-700">日本史探求</span>
                </h1>
                <p className="text-zinc-500 font-sans text-lg">
                  第2章　古墳とヤマト政権
                </p>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="grid gap-4"
              >
                {QUIZ_DATA.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => selectSection(section.id)}
                    className="group relative flex items-center justify-between p-6 bg-white border-2 border-emerald-100 rounded-3xl hover:border-emerald-500 hover:shadow-xl hover:shadow-emerald-900/5 transition-all text-left active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-700 font-bold text-xl group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                        {section.id}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-emerald-900">{section.title}</h3>
                        <p className="text-sm text-zinc-400 font-sans mt-1">
                          全 {Object.keys(section.answers).length} 問
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="text-emerald-200 group-hover:text-emerald-500 transition-colors" />
                  </button>
                ))}
              </motion.div>

              <footer className="pt-12 text-zinc-300 text-xs font-sans tracking-[0.4em] uppercase">
                &copy; YAMAKAWA NIHONSHI TANKYU
              </footer>
            </div>
          </motion.div>
        ) : view === 'subSection' ? (
          <motion.div
            key="subSection"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-emerald-50/50 to-white"
          >
            <div className="max-w-3xl w-full text-center space-y-12">
              <div className="space-y-4">
                <button
                  onClick={goBack}
                  className="inline-flex items-center gap-2 text-emerald-700 font-bold hover:text-emerald-900 transition-colors"
                >
                  <ArrowLeft size={20} />
                  <span>章選択に戻る</span>
                </button>
                <h2 className="text-3xl font-black text-emerald-950 tracking-tight">
                  {selectedSection?.title}
                </h2>
                <p className="text-zinc-500 font-sans">学習する範囲を選択してください</p>
              </div>

              <div className="grid gap-4">
                <button
                  onClick={() => startQuiz(null)}
                  className="group relative flex items-center justify-between p-6 bg-emerald-900 text-white border-2 border-emerald-900 rounded-3xl hover:bg-emerald-950 transition-all text-left active:scale-[0.98]"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-emerald-800 rounded-2xl flex items-center justify-center text-white font-bold text-xl">
                      <BookOpen size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">全範囲を演習</h3>
                      <p className="text-sm text-emerald-200 font-sans mt-1">
                        この章のすべての問題を解く
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="text-emerald-400" />
                </button>

                {subSections.map((sub, idx) => (
                  <button
                    key={idx}
                    onClick={() => startQuiz(idx)}
                    className="group relative flex items-center justify-between p-6 bg-white border-2 border-emerald-100 rounded-3xl hover:border-emerald-500 hover:shadow-xl hover:shadow-emerald-900/5 transition-all text-left active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-700 font-bold text-xl group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                        {idx + 1}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-emerald-900">{sub.title}</h3>
                      </div>
                    </div>
                    <ChevronRight className="text-emerald-200 group-hover:text-emerald-500 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col min-h-screen"
          >
            <header className="sticky top-0 z-[100] bg-white/80 backdrop-blur-md border-b border-emerald-50 px-4 py-4">
              <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={goBack}
                    className="p-2 hover:bg-emerald-50 text-emerald-800 rounded-xl transition-colors"
                  >
                    <ArrowLeft size={24} />
                  </button>
                  <div>
                    <h2 className="text-lg md:text-xl font-bold text-emerald-950 truncate max-w-[200px] md:max-w-none">
                      {selectedSubSectionIndex !== null ? subSections[selectedSubSectionIndex]?.title : selectedSection?.title}
                    </h2>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="w-24 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-emerald-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">{progress}%</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={showAll}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-emerald-900/10 active:scale-95"
                  >
                    <Eye size={16} />
                    <span className="hidden sm:inline">すべて表示</span>
                  </button>
                  <button
                    onClick={hideAll}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-50 rounded-xl text-sm font-bold transition-all active:scale-95"
                  >
                    <RotateCcw size={16} />
                    <span className="hidden sm:inline">リセット</span>
                  </button>
                </div>
              </div>
            </header>

            <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-12 md:py-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-8 md:p-16 rounded-[2.5rem] shadow-[0_20px_50px_-12px_rgba(6,78,59,0.05)] border border-emerald-50 relative"
              >
                <div className="absolute top-8 left-8 text-emerald-50/50">
                  <BookOpen size={48} />
                </div>
                
                <div className="relative z-10">
                  {parsedContent}
                </div>

                {progress === 100 && (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mt-16 p-8 bg-emerald-50 rounded-3xl border-2 border-emerald-100 text-center space-y-4"
                  >
                    <div className="inline-flex p-4 bg-emerald-500 text-white rounded-full shadow-lg shadow-emerald-500/20">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-emerald-900">素晴らしい！</h3>
                    <p className="text-emerald-700">{selectedSubSectionIndex !== null ? "この範囲" : "この章"}のすべての重要語句をマスターしました。</p>
                    <button
                      onClick={goBack}
                      className="px-8 py-3 bg-emerald-800 text-white rounded-2xl font-bold hover:bg-emerald-900 transition-colors"
                    >
                      タイトルへ戻る
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}