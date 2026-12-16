/* Curso 2 — A2.1 (Word: «Nivel básico A2.1» · EOI: A1.2 · referencia: Minna no Nihongo 13–25) */
JP.addCourse({
  id: 'c2', n: 2, short: 'Curso 2', level: 'A2.1', jp: '初級Ⅱ', title: 'Curso 2 · A2.1 — Nivel básico',
  sub: 'Word: Nivel básico A2.1 · EOI: A1.2 · referencia: Minna no Nihongo 13–25',
  desc: 'La forma ‑て, la forma breve (diccionario, ‑ない, ‑た), el estilo informal, permiso y obligación, comparaciones, condicionales y favores, con 167 kanji.'
});

/* ============================ UNIDAD 1 ============================ */
JP.addUnit('c2', {
  id: 'c2u1', title: 'Los grupos verbales y la forma ‑て',
  desc: 'Grupos I, II y III; forma de diccionario; forma ‑て; ‑てください, ‑ています, ‑てから; unir adjetivos.',
  lessons: [
    {
      id: 'c2u1l1', t: 'Los grupos verbales y la forma de diccionario', tem: ['c2.26', 'c2.28'],
      obj: ['Clasificar cualquier verbo en el grupo I, II o III.', 'Formar la forma de diccionario a partir de la forma ‑ます.', 'Usar la forma de diccionario en frases informales.'],
      intro: 'Hasta ahora has usado los verbos en forma ‑ます. Para avanzar necesitas conocer su **raíz** y su **grupo**, porque todas las demás formas (‑て, ‑ない, ‑た, potencial…) se construyen a partir de ellos.',
      pts: [
        {
          t: 'Tres grupos verbales',
          exp: `- **Grupo I** (五段, godan): la sílaba antes de ます está en la columna **‑i**: 書[か]きます, 飲[の]みます, 買[か]います, 待[ま]ちます, 取[と]ります, 話[はな]します, 泳[およ]ぎます, 遊[あそ]びます.
- **Grupo II** (一段, ichidan): la sílaba antes de ます está en la columna **‑e** (食[た]べます, 寝[ね]ます) y algunos verbos en **‑i**: 見[み]ます, 起[お]きます, 借[か]ります, いれます, います, できます, 浴[あ]びます.
- **Grupo III** (irregulares): **します** (y todos los 〜します: 勉強します) y **来[き]ます**.

Los verbos del grupo II terminados en ‑i hay que memorizarlos: son pocos y muy frecuentes.`,
          ex: [['書[か]きます → 書[か]く', 'escribir (grupo I)', 'v'], ['食[た]べます → 食[た]べる', 'comer (grupo II)', 'v'], ['見[み]ます → 見[み]る', 'ver (grupo II)', 'v'], ['します → する', 'hacer (grupo III)', 'v'], ['来[き]ます → 来[く]る', 'venir (grupo III)', 'v']],
          err: ['Pensar que 借ります es del grupo I porque acaba en ‑ります: es del grupo II (借りる).', 'Pensar que 帰ります es del grupo II: es del grupo I (帰る → 帰らない).']
        },
        {
          t: 'Forma de diccionario', str: 'Grupo I: ‑i ます → ‑u\nGrupo II: ‑ます → ‑る\nGrupo III: します → する ／ 来ます → 来る',
          exp: `Es la forma que aparece en los diccionarios y la forma **informal** del presente afirmativo.
- Grupo I: la sílaba en ‑i pasa a ‑u: 書き → **書く**, 飲み → **飲む**, 買い → **買う**, 待ち → **待つ**, 取り → **取る**, 話し → **話す**, 泳ぎ → **泳ぐ**, 遊び → **遊ぶ**.
- Grupo II: se cambia ます por **る**: 食べ → 食べる.
- Grupo III: **する**, **来**[く]**る**.

En registro informal la frase termina directamente en esta forma.`,
          ex: [['あした 、 京都[きょうと] へ {行[い]く} 。', 'Mañana voy a Kioto. (informal)'], ['毎晩[まいばん] 十一時[じゅういちじ] に {寝[ね]る} 。', 'Me acuesto cada noche a las once. (informal)'], ['週末[しゅうまつ] は 何[なに] を {する} ？', '¿Qué haces el fin de semana? (informal)', '?'], ['友達[ともだち] が うち に {来[く]る} 。', 'Viene un amigo a casa. (informal)'], ['毎朝[まいあさ] コーヒー を {飲[の]む} 。', 'Tomo café todas las mañanas. (informal)']],
          err: ['Decir 来る como «kiru»: se lee くる.', 'Formar 書きる: en el grupo I no se añade る.']
        }
      ],
      sum: ['Grupo I: ‑iます (書きます); grupo II: ‑eます y algunos ‑iます (食べます, 見ます); grupo III: します, 来ます.', 'Diccionario: 書く, 食べる, する, 来る.'],
      quiz: [
        ['¿A qué grupo pertenece 起きます?', ['II', 'I', 'III', 'Es irregular'], 0, '起きます es uno de los verbos del grupo II terminados en ‑i (起きる).', null, 0],
        ['Forma de diccionario de 待ちます:', ['待つ', '待ちる', '待る', '待う'], 0, 'Grupo I: ち (‑i) → つ (‑u).', null, 1],
        ['Forma de diccionario de 来ます:', ['くる', 'きる', 'こる', 'きます'], 0, 'Irregular: 来ます → 来る (くる).', null, 1],
        ['¿A qué grupo pertenece 帰ります?', ['I', 'II', 'III', 'No tiene grupo'], 0, 'Aunque acabe en ‑ります, 帰る es del grupo I (帰らない, 帰って).', null, 0]
      ]
    },
    {
      id: 'c2u1l2', t: 'La forma ‑て: cómo se forma', tem: ['c2.27', 'c2.3'],
      obj: ['Formar la forma ‑て de cualquier verbo.', 'Unir acciones sucesivas con ‑て.'],
      pts: [
        {
          t: 'Reglas de la forma ‑て',
          exp: `| grupo | terminación (diccionario) | forma ‑て | ejemplo |
|---|---|---|---|
| I | う・つ・る | **って** | 買う → 買って, 待つ → 待って, 取る → 取って |
| I | む・ぶ・ぬ | **んで** | 飲む → 飲んで, 遊ぶ → 遊んで |
| I | く | **いて** | 書く → 書いて |
| I | ぐ | **いで** | 泳ぐ → 泳いで |
| I | す | **して** | 話す → 話して |
| I | excepción | | **行く → 行って** |
| II | る | **て** | 食べる → 食べて, 見る → 見て |
| III | | | する → して, 来る → 来[き]て |

Truco: la forma ‑た se forma igual cambiando て por た.`,
          ex: [['手[て] を {洗[あら]って} 、 ごはん を 食[た]べます 。', 'Me lavo las manos y como.'], ['駅[えき] まで {歩[ある]いて} 行[い]きます 。', 'Voy andando hasta la estación.'], ['シャワー を {浴[あ]びて} 、 寝[ね]ます 。', 'Me ducho y me acuesto.'], ['京都[きょうと] へ {行[い]って} 、 お寺[てら] を 見[み]ました 。', 'Fui a Kioto y vi templos.'], ['宿題[しゅくだい] を {して} 、 テレビ を 見[み]ました 。', 'Hice los deberes y vi la tele.']],
          err: ['«行いて» ✗ → 行って (única excepción del grupo I).', '«飲みて» ✗: se forma desde el diccionario, no desde la raíz ‑ます (grupo I).']
        },
        {
          t: 'Verbos en ‑る del grupo I',
          exp: 'Algunos verbos terminan en ‑iru / ‑eru pero son del **grupo I**, y por tanto hacen ‑って: **帰**[かえ]**る** → 帰って, **入**[はい]**る** → 入って, **走**[はし]**る** → 走って, **知**[し]**る** → 知って, **切**[き]**る** → 切って, **要**[い]**る** → 要って. En forma ‑ます se reconocen porque hacen ‑ります: 帰ります, 入ります.',
          ex: [['お風呂[ふろ] に {入[はい]って} 、 寝[ね]ます 。', 'Me baño y me acuesto.'], ['うち へ {帰[かえ]って} 、 勉強[べんきょう] しました 。', 'Volví a casa y estudié.'], ['駅[えき] まで {走[はし]って} 行[い]きました 。', 'Fui corriendo a la estación.']],
          err: ['«帰て» ✗ → 帰って.']
        }
      ],
      sum: ['う・つ・る → って; む・ぶ・ぬ → んで; く → いて; ぐ → いで; す → して.', '行く → 行って; grupo II: ‑て; する → して; 来る → 来て.', '帰る・入る・走る・知る son del grupo I.'],
      quiz: [
        ['Forma ‑て de 飲む:', ['飲んで', '飲って', '飲みて', '飲いで'], 0, 'む → んで.', null, 0],
        ['Forma ‑て de 行く:', ['行って', '行いて', '行きて', '行んで'], 0, '行く es la excepción: 行って.', null, 0],
        ['Forma ‑て de 話す:', ['話して', '話って', '話いて', '話んで'], 0, 'す → して.', null, 0],
        ['Forma ‑て de 帰る:', ['帰って', '帰て', '帰りて', '帰んで'], 0, '帰る es del grupo I: る → って.', null, 1]
      ]
    },
    {
      id: 'c2u1l3', t: '‑てください y ‑ています', tem: ['c2.27', 'c2.40'],
      obj: ['Pedir algo con ‑てください.', 'Describir acciones en curso con ‑ています.', 'Expresar hábitos, estados y profesiones con ‑ています.'],
      pts: [
        {
          t: '‑てください: pedir que alguien haga algo', str: 'V‑て ください。',
          exp: '**‑てください** = «haga…, por favor». Es una petición cortés, aunque directa; para más cortesía se dice **‑てくださいませんか**.',
          ex: [['ちょっと {待[ま]って} ください 。', 'Espere un momento, por favor.'], ['ここ に 名前[なまえ] を {書[か]いて} ください 。', 'Escriba aquí su nombre, por favor.'], ['もう すこし ゆっくり {話[はな]して} ください 。', 'Hable un poco más despacio, por favor.'], ['すみません が 、 塩[しお] を {取[と]って} ください 。', 'Perdone, ¿me pasa la sal?']],
          cmp: '**N をください** (deme una cosa) / **V‑てください** (haga una acción).',
          err: ['«待ちてください» ✗ → 待ってください.']
        },
        {
          t: '‑ています: acción en curso', str: 'V‑て います。',
          exp: '**‑ています** describe una acción **que está ocurriendo** ahora: «estar + gerundio».',
          ex: [['今[いま] 雨[あめ] が {降[ふ]って} います 。', 'Ahora está lloviendo.'], ['マリア さん は 図書館[としょかん] で 勉強[べんきょう] して います 。', 'María está estudiando en la biblioteca.'], ['何[なに] を {して} います か 。', '¿Qué estás haciendo?', '?']],
          err: ['Usar ‑ます para algo que ocurre en este momento: 今雨が降ります ✗.']
        },
        {
          t: '‑ています: hábito, estado y profesión',
          exp: `Además de la acción en curso, ‑ています expresa:
- **Hábitos** o acciones repetidas: 毎朝ジョギングをしています.
- **Estados** resultantes: 住[す]んでいます (vivo en), 結婚[けっこん]しています (estoy casado), 知[し]っています (lo sé, lo conozco).
- **Profesión**: 銀行で働いています.

La negación de 知っています es **知りません** (no 知っていません).`,
          ex: [['毎朝[まいあさ] ジョギング を して います 。', 'Hago footing todas las mañanas.'], ['私[わたし] は 大阪[おおさか] に {住[す]んで} います 。', 'Vivo en Osaka.'], ['姉[あね] は 結婚[けっこん] して います 。', 'Mi hermana mayor está casada.'], ['田中[たなか] さん を {知[し]って} います か 。', '¿Conoces al señor Tanaka?', '?'], ['いいえ 、 知[し]りません 。', 'No, no lo conozco.', '-']],
          err: ['«知っていません» ✗ → 知りません.', '«大阪に住みます» para decir dónde vives: indica intención futura; lo correcto es 住んでいます.']
        }
      ],
      dlgT: 'En la recepción de un hotel.',
      dlg: [['受付', 'いらっしゃいませ 。 ここ に お名前[なまえ] を 書[か]いて ください 。', 'Bienvenido. Escriba aquí su nombre, por favor.'], ['マリア', 'はい 。 … これ で いい です か 。', 'Sí… ¿Así está bien?'], ['受付', 'はい 。 少々[しょうしょう] 待[ま]って ください 。', 'Sí. Espere un momento, por favor.']],
      sum: ['V‑てください = pídele a alguien que haga algo.', 'V‑ています = está haciendo / hábito / estado (住んでいます, 知っています).', '知っています ↔ 知りません.'],
      quiz: [
        ['«¿Qué estás haciendo?»', ['何をしていますか。', '何をしますか。', '何をしてください。', '何がしていますか。'], 0, 'Acción en curso: ‑ています.', null, 1],
        ['«Vivo en Madrid»:', ['マドリードに住んでいます。', 'マドリードに住みます。', 'マドリードで住んでいます。', 'マドリードを住んでいます。'], 0, 'Lugar de residencia con に + 住んでいます (estado).', null, 2],
        ['Respuesta negativa a 「田中さんを知っていますか」:', ['いいえ、知りません。', 'いいえ、知っていません。', 'いいえ、知らないです。', 'いいえ、知りませんでした。'], 0, 'La forma cortés negativa es 知りません.', null, 2]
      ]
    },
    {
      id: 'c2u1l4', t: 'Unir acciones y adjetivos: ‑て, ‑てから, ‑くて／‑で', tem: ['c2.3', 'c2.20', 'c2.36', 'c2.13'],
      obj: ['Encadenar acciones con ‑て.', 'Marcar «después de» con ‑てから.', 'Unir adjetivos y sustantivos con ‑くて / ‑で.'],
      pts: [
        {
          t: 'Secuencia de acciones con ‑て', str: 'V1‑て、V2‑て、V3。',
          exp: 'La forma ‑て **encadena acciones en orden**. El **tiempo** (presente o pasado) y la cortesía los marca solo el **último verbo**.',
          ex: [['朝[あさ] 起[お]きて 、 顔[かお] を {洗[あら]って} 、 朝[あさ]ごはん を 食[た]べます 。', 'Por la mañana me levanto, me lavo la cara y desayuno.'], ['神戸[こうべ] へ {行[い]って} 、 友達[ともだち] に 会[あ]いました 。', 'Fui a Kobe y vi a un amigo.']],
          err: ['Poner todos los verbos en ‑ました: 起きました、洗いました、… es correcto pero suena entrecortado.']
        },
        {
          t: '‑てから: después de', str: 'V1‑てから、V2。',
          exp: '**‑てから** subraya que **primero** ocurre V1 y **solo después** V2.',
          ex: [['宿題[しゅくだい] を {してから} 、 テレビ を 見[み]ます 。', 'Veo la tele después de hacer los deberes.'], ['お金[かね] を {入[い]れてから} 、 ボタン を 押[お]して ください 。', 'Primero meta el dinero y después pulse el botón.'], ['日本[にほん] へ {来[き]てから} 、 もう 三年[さんねん] です 。', 'Ya hace tres años que vine a Japón.']],
          cmp: '**‑て** = secuencia neutra (y). **‑てから** = condición de orden (primero esto, luego lo otro).',
          err: ['«宿題をしたから» confundiéndolo con から causal: ‑てから va con la forma ‑て.']
        },
        {
          t: 'Unir adjetivos y sustantivos: ‑くて / ‑で', str: 'Adj‑い → ‑くて\nAdj‑な / N → ‑で',
          exp: 'Para decir «A y B» con adjetivos: los ‑い cambian い por **くて** (広い → 広くて; いい → **よくて**); los ‑な y los sustantivos añaden **で** (静かで, 学生で). Solo se unen cualidades del mismo signo (las dos positivas o las dos negativas); para oponerlas se usa が.',
          ex: [['この へや は {広[ひろ]くて} 明[あか]るい です 。', 'Esta habitación es amplia y luminosa.'], ['{安[やす]くて} 便利[べんり]な レストラン です 。', 'Es un restaurante barato y práctico.'], ['田中[たなか] さん は {親切[しんせつ]で} おもしろい 人[ひと] です 。', 'El señor Tanaka es una persona amable y divertida.'], ['マリア さん は 学生[がくせい] で 、 スペイン人[じん] です 。', 'María es estudiante y es española.']],
          err: ['«いいくて» ✗ → よくて.', '«静かくて» ✗ → 静かで.', '«安くておいしくないです» ✗ (positivo + negativo) → 安いですが、おいしくないです.']
        }
      ],
      sum: ['V‑て、V‑て、V (el último marca el tiempo).', 'V‑てから = después de.', 'Adj‑くて / Adj‑な・N + で = «y».'],
      quiz: [
        ['«Esta tienda es barata y está limpia»:', ['この店は安くてきれいです。', 'この店は安いできれいです。', 'この店は安くきれいです。', 'この店は安いときれいです。'], 0, 'Adjetivo ‑い: 安い → 安くて.', null, 2],
        ['«Después de cenar, me ducho»:', ['晩ごはんを食べてから、シャワーを浴びます。', '晩ごはんを食べたから、シャワーを浴びます。', '晩ごはんを食べるから、シャワーを浴びます。', '晩ごはんを食べてまえに、シャワーを浴びます。'], 0, '‑てから = después de.', null, 1],
        ['«Es amable y guapa»: きれい＿＿親切です。', ['で', 'くて', 'と', 'て'], 0, 'きれい es adjetivo ‑な → きれいで.', null, 2]
      ]
    }
  ]
});
JP.reading('c2u1', {
  t: 'La mañana de Ken', es: 'Ken se levanta todos los días a las seis y media. Se ducha y desayuna. Después de desayunar, lee el periódico. Ken vive en Yokohama y trabaja en una empresa de Tokio. Va a la empresa en tren. El tren va lleno, pero es rápido y práctico.',
  jp: ['ケン さん は 毎日[まいにち] 六時[ろくじ] 半[はん] に 起[お]きます 。', 'シャワー を 浴[あ]びて 、 朝[あさ]ごはん を 食[た]べます 。', '朝[あさ]ごはん を 食[た]べてから 、 新聞[しんぶん] を 読[よ]みます 。', 'ケン さん は 横浜[よこはま] に 住[す]んで いて 、 東京[とうきょう] の 会社[かいしゃ] で 働[はたら]いて います 。', '会社[かいしゃ] へ は 電車[でんしゃ] で 行[い]きます 。 電車[でんしゃ] は こんで います が 、 速[はや]くて 便利[べんり] です 。'],
  q: [['¿Qué hace Ken después de desayunar?', ['Lee el periódico', 'Se ducha', 'Va al trabajo andando', 'Se acuesta'], 0, '朝ごはんを食べてから、新聞を読みます.'], ['¿Dónde vive Ken?', ['En Yokohama', 'En Tokio', 'En Osaka', 'No se dice'], 0, '横浜に住んでいて…'], ['¿Cómo es el tren, según el texto?', ['Va lleno, pero es rápido y práctico', 'Es lento y caro', 'Va vacío', 'Es barato y limpio'], 0, 'こんでいますが、速くて便利です.']]
});

/* ============================ UNIDAD 2 ============================ */
JP.addUnit('c2', {
  id: 'c2u2', title: 'Permiso, prohibición y obligación',
  desc: 'Forma ‑ない; ‑ないでください; ‑てもいいです; ‑てはいけません; ‑なければなりません; ‑なくてもいいです.',
  lessons: [
    {
      id: 'c2u2l1', t: 'La forma ‑ない y ‑ないでください', tem: ['c2.28', 'c2.4'],
      obj: ['Formar la forma ‑ない de cualquier verbo.', 'Pedir que no se haga algo con ‑ないでください.'],
      pts: [
        {
          t: 'Formación de la forma ‑ない', str: 'Grupo I: ‑u → ‑a ない (う → わない)\nGrupo II: ‑る → ‑ない\nGrupo III: しない ／ 来[こ]ない',
          exp: `Es el **negativo informal** del presente.
- Grupo I: la última sílaba pasa a la columna **‑a** + ない: 書く → **書かない**, 飲む → 飲まない, 待つ → 待たない, 取る → 取らない. Ojo: ‑う → **‑わない** (買う → 買わない). Y **ある → ない**.
- Grupo II: 食べる → **食べない**, 見る → 見ない.
- Grupo III: する → **しない**, 来る → **来**[こ]**ない**.`,
          ex: [['あした は 学校[がっこう] へ {行[い]かない} 。', 'Mañana no voy a clase. (informal)', '-'], ['肉[にく] は {食[た]べない} 。', 'No como carne. (informal)', '-'], ['きょう は 何[なに] も {しない} 。', 'Hoy no hago nada. (informal)', '-'], ['田中[たなか] さん は {来[こ]ない} 。', 'El señor Tanaka no viene. (informal)', '-'], ['時間[じかん] が {ない} 。', 'No hay tiempo. (informal)', '-']],
          err: ['«買あない» ✗ → 買わない.', '«あらない» ✗ → ない.', '«来ない» leído きない ✗ → こない.']
        },
        {
          t: '‑ないでください: «no haga…, por favor»', str: 'V‑ないで ください。',
          exp: '**‑ないでください** pide amablemente que **no** se haga algo.',
          ex: [['ここ で 写真[しゃしん] を {撮[と]らないで} ください 。', 'No haga fotos aquí, por favor.', '-'], ['心配[しんぱい] {しないで} ください 。', 'No se preocupe.', '-'], ['この へや に {入[はい]らないで} ください 。', 'No entre en esta habitación, por favor.', '-'], ['宿題[しゅくだい] を {忘[わす]れないで} ください 。', 'No olvidéis los deberes.', '-']],
          err: ['«撮りませんでください» ✗ → 撮らないでください.']
        }
      ],
      sum: ['‑ない: grupo I ‑a + ない (買わない), grupo II ‑ない, しない, 来ない; ある → ない.', 'V‑ないでください = no haga…'],
      quiz: [
        ['Forma ‑ない de 会う:', ['会わない', '会あない', '会ない', '会いない'], 0, 'Los verbos en ‑う hacen ‑わない.', null, 0],
        ['Forma ‑ない de 来る:', ['こない', 'きない', 'くない', 'こらない'], 0, '来る → 来ない (こない).', null, 0],
        ['«No fume aquí, por favor»:', ['ここでたばこを吸わないでください。', 'ここでたばこを吸ってください。', 'ここでたばこを吸いませんください。', 'ここでたばこを吸わないください。'], 0, 'V‑ないでください.', null, 1]
      ]
    },
    {
      id: 'c2u2l2', t: 'Permiso y prohibición: ‑てもいいです / ‑てはいけません', tem: ['c2.4', 'c2.40'],
      obj: ['Pedir y dar permiso.', 'Expresar prohibiciones.', 'Responder con cortesía a una petición de permiso.'],
      pts: [
        {
          t: '‑てもいいです: permiso', str: 'V‑ても いいです(か)。',
          exp: '**‑てもいいです** = «puedes / se puede…». Con か, pide permiso: 〜てもいいですか («¿puedo…?»). Respuestas: ええ、どうぞ / いいですよ.',
          ex: [['ここ で 写真[しゃしん] を {撮[と]っても} いい です か 。', '¿Puedo hacer fotos aquí?', '?'], ['ええ 、 いい です よ 。', 'Sí, claro.'], ['窓[まど] を {開[あ]けても} いい です か 。', '¿Puedo abrir la ventana?', '?'], ['この 辞書[じしょ] を {使[つか]っても} いい です 。', 'Puedes usar este diccionario.']],
          err: ['Negarse con «いいえ、いけません»: suena muy brusco; mejor «すみません、ちょっと…».']
        },
        {
          t: '‑てはいけません: prohibición', str: 'V‑ては いけません。',
          exp: '**‑てはいけません** = «no se puede / está prohibido». Suena a **norma**; se usa para reglas o de superior a inferior. は se pronuncia «wa»: ‑tewa. En conversación se contrae: ‑ちゃだめ.',
          ex: [['ここ で たばこ を {吸[す]っては} いけません 。', 'Aquí no se puede fumar.', '-'], ['試験中[しけんちゅう] に {話[はな]しては} いけません 。', 'No se puede hablar durante el examen.', '-'], ['ここ に 車[くるま] を {止[と]めては} いけません 。', 'No se puede aparcar aquí.', '-']],
          cmp: '**‑てはいけません** (norma, prohibición) / **‑ないでください** (petición amable).',
          pron: 'ては se pronuncia «te‑wa».',
          err: ['Usar ‑てはいけません con un superior: suena a orden.']
        }
      ],
      dlgT: 'En un museo.',
      dlg: [['マリア', 'すみません 、 ここ で 写真[しゃしん] を 撮[と]っても いい です か 。', 'Perdone, ¿puedo hacer fotos aquí?'], ['係員', 'すみません 、 ここ で は 撮[と]っては いけません 。', 'Lo siento, aquí no se pueden hacer fotos.'], ['マリア', 'そう です か 。 わかりました 。', 'Ah, vale. Entendido.']],
      sum: ['V‑てもいいですか = ¿puedo…?', 'V‑てはいけません = está prohibido.', 'Negarse con tacto: すみません、ちょっと….'],
      quiz: [
        ['«¿Puedo sentarme aquí?»', ['ここに座ってもいいですか。', 'ここに座ってはいけませんか。', 'ここに座らないでください。', 'ここに座りてもいいですか。'], 0, '‑てもいいですか pide permiso.', null, 0],
        ['Un cartel dice que no se puede entrar. ¿Cómo se expresa?', ['入ってはいけません。', '入ってもいいです。', '入らないでもいいです。', '入ってください。'], 0, 'Prohibición: ‑てはいけません.', null, 1],
        ['¿Cómo se pronuncia ては en 吸ってはいけません?', ['tewa', 'teha', 'tede', 'teba'], 0, 'La partícula は se pronuncia «wa».', null, 1]
      ]
    },
    {
      id: 'c2u2l3', t: 'Obligación: ‑なければなりません / ‑なくてもいいです', tem: ['c2.5', 'c2.4', 'c2.40'],
      obj: ['Expresar obligación con ‑なければなりません, ‑なくてはいけません y ‑ないと.', 'Decir que algo no es necesario con ‑なくてもいいです.'],
      pts: [
        {
          t: 'Obligación', str: 'V‑なければ なりません。\nV‑なくては いけません。\nV‑ないと。(coloquial)',
          exp: 'Se forman desde la forma ‑ない quitando い: 飲まない → 飲ま**なければなりません** / 飲ま**なくてはいけません** («tengo que beber»). Literalmente: «si no lo hago, no está bien». En conversación se abrevia: **‑ないと** (dejando la frase sin terminar) o ‑なきゃ.',
          ex: [['薬[くすり] を {飲[の]まなければ} なりません 。', 'Tengo que tomar la medicina.'], ['あした 早[はや]く {起[お]きなければ} なりません 。', 'Mañana tengo que levantarme temprano.'], ['レポート を {書[か]かなくては} いけません 。', 'Tengo que escribir el informe.'], ['もう {帰[かえ]らないと} 。', 'Ya tengo que irme. (coloquial)']],
          err: ['«飲みなければ» ✗: se parte de la forma ‑ない (飲まない).']
        },
        {
          t: '‑なくてもいいです: no hace falta', str: 'V‑なくても いいです。',
          exp: '**‑なくてもいいです** = «no hace falta…, no es necesario…». Es la respuesta negativa a 〜なければなりませんか.',
          ex: [['あした は {来[こ]なくても} いい です 。', 'Mañana no hace falta que vengas.'], ['靴[くつ] を {脱[ぬ]がなくても} いい です 。', 'No hace falta quitarse los zapatos.'], ['名前[なまえ] を 書[か]かなければ なりません か 。 ── いいえ 、 {書[か]かなくても} いい です 。', '¿Hay que escribir el nombre? — No, no hace falta.']],
          cmp: '**‑なくてもいい** (no es obligatorio) ≠ **‑てはいけない** (está prohibido).',
          err: ['Responder «いいえ、書かなければなりません»: si no es obligatorio se dice 書かなくてもいいです.']
        }
      ],
      sum: ['Obligación: ‑なければなりません / ‑なくてはいけません / ‑ないと.', 'No necesidad: ‑なくてもいいです.'],
      quiz: [
        ['«Tengo que trabajar el sábado»:', ['土曜日は働かなければなりません。', '土曜日は働かなくてもいいです。', '土曜日は働いてはいけません。', '土曜日は働きなければなりません。'], 0, 'Obligación: 働かない → 働かなければなりません.', null, 0],
        ['«No hace falta que traigas el diccionario»:', ['辞書を持ってこなくてもいいです。', '辞書を持ってきてはいけません。', '辞書を持ってこなければなりません。', '辞書を持ってきなくてもいいです。'], 0, '‑なくてもいい; 来る → 来ない (こない).', null, 1],
        ['¿Cuál es la forma coloquial de 行かなければなりません?', ['行かないと', '行かなくても', '行っては', '行かないで'], 0, '‑ないと (o ‑なきゃ) es la forma abreviada coloquial.', null, 0]
      ]
    }
  ]
});
JP.reading('c2u2', {
  t: 'Normas de la residencia', es: 'Normas de la residencia de estudiantes. 1. Hay que quitarse los zapatos en la entrada. 2. No se puede fumar en las habitaciones. 3. La basura hay que sacarla los lunes y los jueves. 4. Se puede usar la cocina hasta las diez de la noche. 5. No hace falta limpiar el baño: lo limpia la residencia.',
  jp: ['りょう の ルール', '一[いち] 、 げんかん で 靴[くつ] を 脱[ぬ]がなければ なりません 。', '二[に] 、 部屋[へや] で たばこ を 吸[す]っては いけません 。', '三[さん] 、 ごみ は 月曜日[げつようび] と 木曜日[もくようび] に 出[だ]さなければ なりません 。', '四[よん] 、 台所[だいどころ] は 夜[よる] 十時[じゅうじ] まで 使[つか]っても いい です 。', '五[ご] 、 おふろ の そうじ は しなくても いい です 。 りょう の 人[ひと] が します 。'],
  q: [['¿Qué está prohibido?', ['Fumar en las habitaciones', 'Usar la cocina', 'Sacar la basura', 'Quitarse los zapatos'], 0, 'たばこを吸ってはいけません.'], ['¿Qué no hace falta hacer?', ['Limpiar el baño', 'Quitarse los zapatos', 'Sacar la basura', 'Cerrar la cocina'], 0, 'そうじはしなくてもいいです.'], ['¿Hasta qué hora se puede usar la cocina?', ['Hasta las 22:00', 'Hasta las 20:00', 'Todo el día', 'Hasta las 10:00 de la mañana'], 0, '夜十時まで使ってもいいです.']]
});

/* ============================ UNIDAD 3 ============================ */
JP.addUnit('c2', {
  id: 'c2u3', title: 'Forma breve y estilo informal',
  desc: 'Forma ‑た, forma breve completa, registros, でしょう, と思います, と言っていました, ことができます, ‑たことがあります, ‑たり.',
  lessons: [
    {
      id: 'c2u3l1', t: 'La forma ‑た y la forma breve completa', tem: ['c2.28', 'c2.29'],
      obj: ['Formar el pasado informal (‑た).', 'Conjugar verbos, adjetivos y sustantivos en forma breve.'],
      pts: [
        {
          t: 'La forma ‑た', str: 'forma ‑て → cambia て por た (で → だ)',
          exp: 'El pasado informal se forma **igual que la forma ‑て**, cambiando て/で por **た/だ**: 書いて → **書いた**, 飲んで → **飲んだ**, 行って → **行った**, 食べて → **食べた**, して → **した**, 来て → **来**[き]**た**.',
          ex: [['きのう 映画[えいが] を {見[み]た} 。', 'Ayer vi una película. (informal)', 'p'], ['昼[ひる]ごはん は もう {食[た]べた} ？', '¿Ya has comido? (informal)', '?'], ['週末[しゅうまつ] 京都[きょうと] へ {行[い]った} 。', 'El fin de semana fui a Kioto. (informal)', 'p'], ['宿題[しゅくだい] 、 もう {した} ？', '¿Ya has hecho los deberes? (informal)', '?']],
          err: ['«飲みた» ✗ → 飲んだ.']
        },
        {
          t: 'Forma breve: tabla completa',
          exp: `| | presente | negativo | pasado | pasado negativo |
|---|---|---|---|---|
| verbo | 行く | 行かない | 行った | 行かなかった |
| adj. ‑い | 高い | 高くない | 高かった | 高くなかった |
| adj. ‑な | 静かだ | 静かじゃない | 静かだった | 静かじゃなかった |
| sustantivo | 雨だ | 雨じゃない | 雨だった | 雨じゃなかった |

だ es la forma breve de です. Con adjetivos ‑い **nunca** se pone だ. En preguntas informales la だ suele desaparecer (ひま？).`,
          ex: [['この 本[ほん] 、 {おもしろかった} 。', 'Este libro estuvo interesante. (informal)', 'p'], ['きのう は {休[やす]みだった} 。', 'Ayer fue fiesta. (informal)', 'p'], ['あの 店[みせ] は {静[しず]かじゃない} 。', 'Esa tienda no es tranquila. (informal)', '-'], ['パーティー に {行[い]かなかった} 。', 'No fui a la fiesta. (informal)', 'pn']],
          err: ['«高いだ» ✗: los adjetivos ‑い no llevan だ.', '«静かかった» ✗ → 静かだった.']
        }
      ],
      sum: ['‑た = ‑て con た (飲んだ, 行った, 来た).', 'Forma breve de verbos, adjetivos y sustantivos (tabla).', 'Adjetivos ‑い sin だ.'],
      quiz: [
        ['Pasado informal de 書く:', ['書いた', '書きた', '書った', '書んだ'], 0, 'Como la forma ‑て (書いて): 書いた.', null, 0],
        ['Forma breve de 静かでした:', ['静かだった', '静かかった', '静かでしただ', '静かった'], 0, 'Adjetivos ‑な: 〜だった.', null, 1],
        ['¿Cuál es incorrecta?', ['高いだ', '高かった', '高くない', '高くなかった'], 0, 'Los adjetivos ‑い no llevan だ.', null, 1]
      ]
    },
    {
      id: 'c2u3l2', t: 'Estilo informal y registros', tem: ['c2.29', 'c2.37', 'c2.38'],
      obj: ['Saber cuándo usar la forma breve y cuándo la forma ‑ます.', 'Conocer los registros del japonés.', 'Usar los saludos de casa.'],
      pts: [
        {
          t: 'Cuándo usar cada forma',
          exp: `| registro | cuándo | ejemplo |
|---|---|---|
| 丁寧語[ていねいご] (‑ます/です) | desconocidos, compañeros, clientes | 行きますか |
| 普通体[ふつうたい] (forma breve) | familia, amigos; también textos escritos | 行く？ |
| タメ口[ぐち] | habla muy coloquial entre iguales | 行く？ うん、行く |
| 尊敬語[そんけいご] | ensalzar a otros (superiores, clientes) | いらっしゃいますか |
| 謙譲語[けんじょうご] | rebajarse uno mismo ante otros | まいります |

El keigo (尊敬語 y 謙譲語) se estudia a fondo en los cursos 4 y 5. En el habla informal se omiten partículas (コーヒー、飲む？), la pregunta se hace con entonación ascendente sin か y se responde うん (sí) / ううん (no).`,
          ex: [['コーヒー 、 飲[の]む ？', '¿Tomas café? (informal)', '?'], ['うん 、 {飲[の]む} 。', 'Sí, tomo. (informal)', 'i'], ['ううん 、 いらない 。', 'No, no quiero. (informal)', 'i'], ['あした 、 ひま ？', '¿Estás libre mañana? (informal)', '?'], ['コーヒー を 飲[の]みます か 。', '¿Toma café? (cortés)', 'f']],
          err: ['Hablar en forma breve con tu profesor o con un desconocido.', 'Usar か en preguntas informales: «飲むか？» suena brusco (masculino y duro).']
        },
        {
          t: 'Saludos de casa',
          exp: '- **いってきます** (me voy, y vuelvo) → **いってらっしゃい** (que te vaya bien).\n- **ただいま** (ya estoy en casa) → **おかえりなさい** (bienvenido; informal おかえり).',
          ex: [['いってきます 。', 'Me voy (hasta luego).'], ['いってらっしゃい 。', 'Que te vaya bien.'], ['ただいま 。', 'Ya estoy en casa.'], ['おかえりなさい 。', 'Bienvenido a casa.']],
          err: ['Decir さようなら al salir de casa: se dice いってきます.']
        }
      ],
      dlgT: 'Dos amigos (registro informal).',
      dlg: [['ケン', 'あした 、 ひま ？', '¿Estás libre mañana?'], ['ゆき', 'うん 、 ひま だ けど 。 どうして ？', 'Sí, estoy libre. ¿Por qué?'], ['ケン', '映画[えいが] 、 見[み]に 行[い]かない ？', '¿Vamos a ver una peli?'], ['ゆき', 'いい ね 。 行[い]こう 。', '¡Buena idea! Vamos.']],
      sum: ['‑ます/です con desconocidos y superiores; forma breve con amigos y familia.', 'Informal: sin か, うん / ううん.', 'いってきます ↔ いってらっしゃい; ただいま ↔ おかえりなさい.'],
      quiz: [
        ['Tu jefe te pregunta si irás a la reunión. Respondes:', ['はい、行きます。', 'うん、行く。', 'うん、行きます。', '行くよ。'], 0, 'Con un superior se usa la forma ‑ます.', null, 0],
        ['Al volver a casa dices…', ['ただいま。', 'いってきます。', 'おかえりなさい。', 'いってらっしゃい。'], 0, 'ただいま al llegar; la familia responde おかえりなさい.', null, 1],
        ['«No» en registro informal:', ['ううん', 'うん', 'はい', 'ええ'], 0, 'うん = sí, ううん = no (informal).', null, 0]
      ]
    },
    {
      id: 'c2u3l3', t: 'Suponer, opinar y transmitir: でしょう, と思います, と言っていました', tem: ['c2.30', 'c2.8', 'c2.41'],
      obj: ['Hacer suposiciones y pedir confirmación con でしょう.', 'Dar tu opinión con 〜と思います.', 'Transmitir lo que alguien ha dicho.'],
      pts: [
        {
          t: 'でしょう: suposición y confirmación', str: '[forma breve] でしょう\n(Adj‑な / N: sin だ)',
          exp: '**でしょう** expresa una **suposición** («probablemente») y, con entonación ascendente, **pide confirmación** («¿verdad que…?»). Va detrás de la forma breve; con adjetivos ‑な y sustantivos se quita だ (静かでしょう, 雨でしょう).',
          ex: [['あした は 雨[あめ] が {降[ふ]る} でしょう 。', 'Mañana probablemente lloverá.'], ['田中[たなか] さん は 来[く]る {でしょう} か 。', '¿Vendrá el señor Tanaka?', '?'], ['パーティー に 行[い]く でしょう ？', 'Vas a ir a la fiesta, ¿verdad?', '?']],
          err: ['«雨だでしょう» ✗ → 雨でしょう.']
        },
        {
          t: '〜と思います: opinión', str: '[forma breve] と 思います',
          exp: '**〜と思います** = «creo que…». Lo que se piensa va en **forma breve** (con だ en adjetivos ‑な y sustantivos). Para preguntar la opinión: **〜について どう思いますか**.',
          ex: [['あした は 晴[は]れる {と} 思[おも]います 。', 'Creo que mañana hará sol.'], ['この 映画[えいが] は おもしろい と 思[おも]います 。', 'Creo que esta película es interesante.'], ['日本[にほん] の 生活[せいかつ] に ついて どう 思[おも]います か 。', '¿Qué opinas de la vida en Japón?', '?'], ['田中[たなか] さん は {来[こ]ない} と 思[おも]います 。', 'Creo que el señor Tanaka no vendrá.', '-'], ['来年[らいねん] 日本[にほん] で 働[はたら]きたい と 思[おも]います 。', 'Pienso trabajar en Japón el año que viene.']],
          err: ['«晴れますと思います» ✗: lo citado va en forma breve.', '«静かと思います» ✗ → 静かだと思います.']
        },
        {
          t: '〜と言いました / 〜と言っていました', str: '「cita literal」と 言いました\n[forma breve] と 言っていました',
          exp: '**と** cita lo que alguien dice. Con comillas 「」 se reproduce literalmente; sin comillas, en forma breve (estilo indirecto). **〜と言っていました** se usa para **transmitir un mensaje** que alguien dejó.',
          ex: [['田中[たなか] さん は あした 休[やす]む と {言[い]って} いました 。', 'El señor Tanaka dijo que mañana descansa.'], ['先生[せんせい] は 「 がんばって ください 」 と 言[い]いました 。', 'El profesor dijo: «¡Ánimo!».'], ['ミラー さん は 何[なん] と 言[い]って いました か 。', '¿Qué dijo el señor Miller?', '?']],
          err: ['Olvidar と antes de 言います.']
        }
      ],
      sum: ['Forma breve + でしょう = probablemente / ¿verdad?', 'Forma breve + と思います = creo que.', 'と言いました (cita) / と言っていました (recado).'],
      quiz: [
        ['«Creo que es caro»:', ['高いと思います。', '高いだと思います。', '高いですと思います。', '高くと思います。'], 0, 'Adjetivo ‑い en forma breve, sin だ.', null, 1],
        ['«Creo que es un buen profesor»: いい先生＿＿と思います。', ['だ', 'です', 'の', '—'], 0, 'Con sustantivos y adj. ‑な, la forma breve lleva だ antes de と思います.', null, 1],
        ['«Mañana probablemente hará frío»:', ['あしたは寒いでしょう。', 'あしたは寒いだでしょう。', 'あしたは寒かったでしょう。', 'あしたは寒いと言いました。'], 0, 'Adj‑い + でしょう.', null, 0]
      ]
    },
    {
      id: 'c2u3l4', t: 'Capacidad, experiencia y sustantivar con こと', tem: ['c2.6', 'c2.14', 'c2.41'],
      obj: ['Expresar capacidad y posibilidad con ことができます.', 'Hablar de experiencias con ‑たことがあります.', 'Convertir un verbo en sustantivo con こと.', 'Expresar deseos con ぜひ.'],
      pts: [
        {
          t: 'Diccionario + ことができます', str: 'V(dic.) こと が できます。\nN が できます。',
          exp: '**ことができます** = «saber / poder hacer» (habilidad o posibilidad). Con sustantivos basta **N ができます** (日本語ができます).',
          ex: [['マリア さん は ピアノ を {弾[ひ]く} こと が できます 。', 'María sabe tocar el piano.'], ['ここ で カード で {払[はら]う} こと が できます か 。', '¿Se puede pagar con tarjeta aquí?', '?'], ['私[わたし] は 漢字[かんじ] を 読[よ]む こと が できません 。', 'No sé leer kanji.', '-'], ['日本語[にほんご] が できます 。', 'Sé japonés.']],
          err: ['«ピアノを弾きことができます» ✗: se usa la forma de diccionario (弾く).']
        },
        {
          t: '‑たことがあります: experiencia', str: 'V‑た こと が あります。',
          exp: '**‑たことがあります** = «haber hecho alguna vez». La negación **‑たことがありません** = «nunca he…».',
          ex: [['富士山[ふじさん] に {登[のぼ]った} こと が あります 。', 'He subido al monte Fuji.'], ['すし を {食[た]べた} こと が あります か 。', '¿Has comido sushi alguna vez?', '?'], ['日本[にほん] へ 行[い]った こと が ありません 。', 'Nunca he ido a Japón.', '-']],
          cmp: '**去年富士山に登りました** (hecho concreto) / **富士山に登ったことがあります** (experiencia vital).',
          err: ['Usarlo con cosas cotidianas: «ごはんを食べたことがあります» suena raro.']
        },
        {
          t: 'Sustantivar con こと', str: 'V(dic.) こと',
          exp: '**Verbo (diccionario) + こと** convierte la acción en sustantivo: 走ること = «correr, el hecho de correr». Así puede ser sujeto, objeto o tema.',
          ex: [['趣味[しゅみ] は {走[はし]る} こと です 。', 'Mi afición es correr.'], ['私[わたし] の 夢[ゆめ] は 日本[にほん] で 働[はたら]く こと です 。', 'Mi sueño es trabajar en Japón.'], ['料理[りょうり] を {作[つく]る} こと が 好[す]き です 。', 'Me gusta cocinar.']],
          err: ['«趣味は走ります» ✗ → 走ることです.']
        },
        {
          t: 'Deseos firmes: ぜひ‑たいです',
          exp: '**ぜひ** (sin falta, de todas todas) refuerza un deseo propio (ぜひ行きたいです) o una invitación (ぜひ来てください). **‑たいと思います** suaviza y expresa intención.',
          ex: [['ぜひ 京都[きょうと] へ {行[い]きたい} です 。', 'Quiero ir a Kioto sin falta.'], ['ぜひ 遊[あそ]び に 来[き]て ください 。', 'Ven a visitarnos sin falta.']],
          err: ['Usar ぜひ con negativos: ぜひ行きたくないです ✗.']
        }
      ],
      sum: ['V(dic.) ことができます = saber/poder.', 'V‑たことがあります = experiencia.', 'V(dic.) こと = sustantivo.', 'ぜひ‑たいです = deseo firme.'],
      quiz: [
        ['«¿Has estado alguna vez en Hokkaido?»', ['北海道へ行ったことがありますか。', '北海道へ行くことがありますか。', '北海道へ行ったがありますか。', '北海道へ行きましたことがありますか。'], 0, 'Experiencia: ‑たことがあります.', null, 1],
        ['«Mi afición es leer»:', ['趣味は本を読むことです。', '趣味は本を読みます。', '趣味は本を読んだことです。', '趣味は本を読むです。'], 0, 'Verbo + こと para sustantivar.', null, 2],
        ['«Sé nadar»:', ['泳ぐことができます。', '泳ぎことができます。', '泳いだことができます。', '泳ぐができます。'], 0, 'Diccionario + ことができます.', null, 0]
      ]
    },
    {
      id: 'c2u3l5', t: 'Varias acciones (‑たり) y orden temporal (まえに, ‑たあとで)', tem: ['c2.7', 'c2.3', 'c2.15', 'c2.42'],
      obj: ['Enumerar acciones como ejemplos con ‑たり‑たりします.', 'Ordenar acciones con 〜まえに y 〜たあとで.'],
      pts: [
        {
          t: '‑たり‑たりします', str: 'V1‑たり、V2‑たり します。',
          exp: 'Enumera **algunas** acciones como ejemplo, sin orden ni exhaustividad («entre otras cosas»). Se forma con la forma ‑た + り, y termina con **します** (que marca el tiempo).',
          ex: [['週末[しゅうまつ] は 本[ほん] を {読[よ]んだり} 、 映画[えいが] を 見[み]たり します 。', 'Los fines de semana leo, veo películas, etc.'], ['京都[きょうと] で お寺[てら] を 見[み]たり 、 買[か]い物[もの] を {したり} しました 。', 'En Kioto vi templos, fui de compras y demás.']],
          cmp: '**‑て** = todas las acciones, en orden. **‑たり** = solo algunas, como ejemplo.',
          err: ['Olvidar el します final.']
        },
        {
          t: 'V(dic.) まえに / V‑たあとで', str: 'V(dic.) まえに、…\nV‑た あとで、…',
          exp: '**まえに** va siempre con la **forma de diccionario** (aunque la frase sea pasada). **あとで** va con la **forma ‑た**.',
          ex: [['{寝[ね]る} まえに 、 歯[は] を みがきます 。', 'Antes de acostarme me lavo los dientes.'], ['日本[にほん] へ {来[く]る} まえに 、 日本語[にほんご] を 勉強[べんきょう] しました 。', 'Antes de venir a Japón estudié japonés.'], ['仕事[しごと] が {終[お]わった} あとで 、 ジム へ 行[い]きます 。', 'Después de terminar el trabajo voy al gimnasio.'], ['ごはん を 食[た]べた あとで 、 散歩[さんぽ] します 。', 'Después de comer doy un paseo.']],
          cmp: '**‑たあとで** = después (en general). **‑てから** = justo después / primero A.',
          err: ['«来たまえに» ✗ → 来るまえに.']
        }
      ],
      sum: ['V‑たり V‑たり します = hago cosas como…', 'V(dic.) まえに / V‑た あとで.'],
      quiz: [
        ['«Antes de comer, me lavo las manos»:', ['食べるまえに、手を洗います。', '食べたまえに、手を洗います。', '食べてまえに、手を洗います。', '食べますまえに、手を洗います。'], 0, 'まえに va con la forma de diccionario.', null, 1],
        ['«En vacaciones nadé, leí, etc.»', ['休みに泳いだり、本を読んだりしました。', '休みに泳いで、本を読んでしました。', '休みに泳いだり、本を読んだりです。', '休みに泳ぐたり、本を読むたりしました。'], 0, '‑たり‑たりします; el tiempo lo marca el verbo final.', null, 0]
      ]
    }
  ]
});
JP.reading('c2u3', {
  t: 'Mensaje a una amiga (informal)', es: 'Yuki: ¿Qué tal? El domingo fui al mar con Ken. Nadamos, comimos sandía… fue muy divertido. ¿Has estado alguna vez en la playa de Kamakura? Es muy bonita. Ken dijo que la próxima vez quiere ir contigo. ¡Vamos los tres! María.',
  jp: ['ゆき ちゃん 、 元気[げんき] ？', '日曜日[にちようび] 、 ケン と 海[うみ] へ 行[い]った よ 。', '泳[およ]いだり 、 すいか を 食[た]べたり して 、 すごく 楽[たの]しかった 。', '鎌倉[かまくら] の 海[うみ] へ 行[い]った こと 、 ある ？ とても きれい だ よ 。', 'ケン は 今度[こんど] ゆき ちゃん と いっしょに 行[い]きたい と 言[い]って いた 。 三人[さんにん] で 行[い]こう ね 。 マリア'],
  q: [['¿Con quién fue María al mar?', ['Con Ken', 'Con Yuki', 'Sola', 'Con su familia'], 0, 'ケンと海へ行ったよ.'], ['¿Qué dijo Ken?', ['Que la próxima vez quiere ir con Yuki', 'Que no le gustó el mar', 'Que quiere ir a Kioto', 'Que comió sandía'], 0, '今度ゆきちゃんといっしょに行きたいと言っていた.'], ['¿En qué registro está el mensaje y por qué?', ['Informal, porque es entre amigas', 'Formal, porque es escrito', 'Respetuoso, porque Yuki es mayor', 'Humilde'], 0, 'Formas breves (行った、楽しかった) y ちゃん: registro informal entre amigas.']]
});
