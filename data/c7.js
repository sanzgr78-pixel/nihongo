/* Curso 7 — B2.2 (Word: «Nivel intermedio B2.2») */
JP.addCourse({
  id: 'c7', n: 7, short: 'Curso 7', level: 'B2.2', jp: '中上級Ⅱ', title: 'Curso 7 · B2.2 — Nivel intermedio alto',
  sub: 'Word: Nivel intermedio B2.2',
  desc: 'Lenguaje escrito y de género, énfasis (こそ, さえ, すら), expresiones de tiempo, progreso y correlación, argumentación (にほかならない, おそれがある, にいわせれば…), y estrategias para presentar datos, escribir cartas y hablar en público, con 202 kanji.'
});

/* ============================ UNIDAD 1 ============================ */
JP.addUnit('c7', {
  id: 'c7u1', title: 'Registro, género y énfasis',
  desc: 'Lenguaje escrito (のであろう); habla femenina y masculina; こそ, まで, さえ, すら; ひとつとして〜ない; はともかく; ぞ; までもない; たとえ〜としても; sufijos ずつ, だらけ, まみれ, っぽい, ふう, plurales; usos de もの.',
  lessons: [
    {
      id: 'c7u1l1', t: 'Lenguaje escrito y habla de género', tem: ['c7.1', 'c7.9', 'c7.27'],
      obj: ['Dominar las formas del estilo escrito (である, のであろう, であった).', 'Reconocer los rasgos del habla femenina y masculina.'],
      pts: [
        {
          t: 'Estilo escrito: である, のである, であった, のであろう',
          exp: 'En ensayos, artículos de opinión y textos académicos: **である** (presente), **であった** (pasado), **のである** (explicación, énfasis), **であろう / のであろう** (suposición). Además: **〜と考えられる / 〜と言える** (impersonal), **〜ず** (negación), **〜し、** / raíz como enlace.',
          ex: [['環境[かんきょう] 問題[もんだい] は 、 一[ひと]つ の 国[くに] だけ で は 解決[かいけつ] できない {のである} 。', 'Los problemas medioambientales no pueden resolverse desde un solo país. (escrito)'], ['当時[とうじ] の 人々[ひとびと] に とって 、 それ は 大[おお]きな 驚[おどろ]き で あった 。', 'Para la gente de entonces, aquello fue una gran sorpresa. (escrito)'], ['今後[こんご] も この 傾向[けいこう] は 続[つづ]く の で あろう 。', 'Es probable que esta tendencia continúe en adelante. (escrito)']],
          err: ['Terminar un ensayo con 〜と思います repetidamente: en estilo escrito, 〜と考えられる / 〜のではないだろうか.']
        },
        {
          t: 'Habla femenina y masculina',
          exp: `| rasgo | femenino (tradicional) | masculino |
|---|---|---|
| finales | **わ**, **かしら**, **のよ**, **なの** | **ぞ**, **ぜ**, **な**, **かなあ**, **だろう** |
| pronombres | あたし | ぼく, おれ |
| imperativo | 〜てちょうだい | 〜しろ, 〜な |

Hoy muchas de estas marcas son **estilizadas** (novelas, anime, personas mayores); los jóvenes de ambos sexos hablan de forma bastante neutra. Conviene **reconocerlas** más que imitarlas.`,
          ex: [['明日[あした] は 晴[は]れる {かしら} 。', '¿Hará sol mañana? (femenino)', '?'], ['すてきな 服[ふく] だ わ 。', '¡Qué ropa tan bonita! (femenino)'], ['明日[あした] は 晴[は]れる {かなあ} 。', '¿Hará sol mañana? (masculino / neutro)', '?'], ['もう 行[い]く ぞ 。', '¡Me voy ya! (masculino)']],
          err: ['Usar わ o ぞ sin conocer su efecto: pueden sonar artificiales o groseros.']
        }
      ],
      sum: ['である, であった, のである, のであろう; と考えられる.', 'Femenino: わ, かしら, のよ; masculino: ぞ, ぜ, な, かなあ.'],
      quiz: [
        ['Equivalente escrito de 「〜でしょう」:', ['〜であろう', '〜であった', '〜かしら', '〜だぞ'], 0, 'でしょう → であろう.', null, 0],
        ['¿Cuál es una marca de habla femenina tradicional?', ['かしら', 'ぞ', 'ぜ', 'おれ'], 0, 'かしら = «me pregunto si…» (femenino).', null, 1],
        ['«¡Vamos!» (masculino, enérgico):', ['行くぞ。', '行くわ。', '行くかしら。', '行くのよ。'], 0, 'ぞ: énfasis masculino.', null, 1]
      ]
    },
    {
      id: 'c7u1l2', t: 'Énfasis: こそ, まで, さえ, すら, ひとつとして', tem: ['c7.10', 'c7.7', 'c7.8'],
      obj: ['Enfatizar con こそ y まで.', 'Expresar casos extremos con さえ / すら.', 'Usar ひとつとして〜ない, はともかく, ぞ, しか〜ない, までもない, たとえ〜としても, とか y をはじめ.'],
      pts: [
        {
          t: 'こそ, まで, さえ, すら',
          exp: '- **こそ** = «precisamente, justamente (este y no otro)»: 今年こそ合格する; **〜からこそ** = precisamente porque.\n- **まで** = «incluso, hasta» (sorpresa): 先生まで笑った.\n- **さえ / すら** = «ni siquiera / incluso» (caso extremo); すら es más escrito: 名前すら知らない.',
          ex: [['今年[ことし] {こそ} 、 日本語[にほんご] 能力[のうりょく] 試験[しけん] に 合格[ごうかく] したい 。', 'Este año sí que quiero aprobar el examen de japonés.'], ['好[す]きだ から こそ 、 厳[きび]しく 言[い]う の だ 。', 'Precisamente porque te aprecio, te lo digo con dureza.'], ['あの 人[ひと] の 名前[なまえ] {すら} 覚[おぼ]えて いない 。', 'No recuerdo ni siquiera el nombre de esa persona.', '-'], ['いつも 冷静[れいせい]な 部長[ぶちょう] まで 怒[おこ]り出[だ]した 。', 'Hasta el director, siempre tan tranquilo, se enfadó.']],
          err: ['«こちらこそ» es una fórmula fija: «el placer es mío / soy yo quien…».']
        },
        {
          t: 'ひとつとして〜ない, はともかく, ぞ, しか〜ない',
          exp: '- **ひとつとして / 一人として〜ない** = «ni uno solo».\n- **Xはともかく(として)** = «dejando aparte X»: 味はともかく、量が多い.\n- **ぞ** = final enfático masculino («¡…!»); también para hablarse a uno mismo: よし、やるぞ.\n- **やるしかない** = no queda otra que hacerlo (repaso).',
          ex: [['会議[かいぎ] で は 一人[ひとり] と して 反対[はんたい] する 人[ひと] は いなかった 。', 'En la reunión no hubo ni una sola persona en contra.', '-'], ['味[あじ] は {ともかく} 、 この 店[みせ] は 量[りょう] が 多[おお]い 。', 'Dejando aparte el sabor, en este local las raciones son grandes.'], ['よし 、 明日[あした] から 頑張[がんば]る ぞ 。', '¡Venga, a partir de mañana me esfuerzo!'], ['ここ まで 来[き]たら 、 やる しか ない 。', 'Llegados a este punto, no queda otra que hacerlo.']],
          err: ['«一つとしてある» ✗: exige negativo.']
        },
        {
          t: 'までもない, たとえ〜としても, とか, をはじめ',
          exp: '- **V(dic.) までもない** = «no hace falta llegar a…» (es obvio): 言うまでもない.\n- **たとえ〜としても** = «aun en el supuesto de que» (más hipotético que たとえ〜ても).\n- **とか** = «o algo así» / transmitir algo oído de forma vaga: 田中さん、辞めるとか.\n- **をはじめ** = empezando por (repaso).',
          ex: [['健康[けんこう] が 大切[たいせつ] な こと は 言[い]う {までもない} 。', 'Ni que decir tiene que la salud es importante.'], ['たとえ 失敗[しっぱい] した と して も 、 挑戦[ちょうせん] する こと に 意味[いみ] が ある 。', 'Aun en el caso de fracasar, intentarlo tiene sentido.'], ['田中[たなか] さん 、 会社[かいしゃ] を 辞[や]める とか 。', 'Dicen no sé qué de que Tanaka deja la empresa.'], ['社長[しゃちょう] を はじめ 、 社員[しゃいん] 全員[ぜんいん] が 出席[しゅっせき] した 。', 'Asistieron todos los empleados, empezando por el presidente.']],
          err: ['«言わなくまでもない» ✗ → 言うまでもない.']
        }
      ],
      sum: ['こそ (precisamente), からこそ, まで (incluso), さえ / すら (ni siquiera).', 'ひとつとして〜ない; はともかく; ぞ; しかない.', 'までもない; たとえ〜としても; とか; をはじめ.'],
      quiz: [
        ['«El año que viene sí que voy a Japón»:', ['来年こそ日本へ行く。', '来年すら日本へ行く。', '来年まで日本へ行く。', '来年はともかく日本へ行く。'], 0, 'こそ = precisamente este.', null, 0],
        ['«Ni que decir tiene»:', ['言うまでもない。', '言うしかない。', '言うこそない。', '言ってすらない。'], 0, 'V + までもない.', null, 2],
        ['«No hubo ni un solo error»:', ['間違いは一つとしてなかった。', '間違いは一つとしてあった。', '間違いは一つこそなかった。', '間違いは一つまでなかった。'], 0, 'ひとつとして + negativo.', null, 1]
      ]
    },
    {
      id: 'c7u1l3', t: 'Sufijos y usos de もの', tem: ['c7.4', 'c7.5'],
      obj: ['Usar ずつ, だらけ, まみれ, っぽい, ふう y los plurales がた, たち, ら.', 'Usar もの para razón, consejo y añoranza.'],
      pts: [
        {
          t: 'Sufijos',
          exp: `| sufijo | significado | ejemplo |
|---|---|---|
| **‑ずつ** | cada uno, poco a poco | 一人二つずつ, 少しずつ |
| **‑だらけ** | lleno de (negativo, cosas por todas partes) | 間違いだらけ, 傷だらけ |
| **‑まみれ** | cubierto de (sustancia pegada) | 泥まみれ, 汗まみれ |
| **‑っぽい** | que tiende a, que parece | 忘れっぽい, 子供っぽい, 白っぽい |
| **‑ふう** | al estilo de | 和風, 洋風, 学生風 |
| **‑がた / ‑たち / ‑ら** | plurales: respetuoso / neutro / informal o escrito | 先生方, 子供たち, 彼ら |`,
          ex: [['お菓子[かし] を 一人[ひとり] 二[ふた]つ {ずつ} 取[と]って ください 。', 'Coged dos dulces cada uno.'], ['この 作文[さくぶん] は 間違[まちが]い {だらけ} だ 。', 'Esta redacción está llena de errores.'], ['子供[こども] たち は 泥[どろ] まみれ に なって 遊[あそ]んで いた 。', 'Los niños jugaban cubiertos de barro.'], ['最近[さいきん] 、 忘[わす]れっぽく なった 。', 'Últimamente me he vuelto olvidadizo.'], ['和風[わふう] の 部屋[へや] に 泊[と]まりたい 。', 'Quiero alojarme en una habitación de estilo japonés.'], ['先生方[せんせいがた] 、 どうぞ こちら へ 。', 'Profesores, por aquí, por favor.']],
          err: ['«泥だらけ» y «泥まみれ» se usan ambos; «間違いまみれ» ✗ (まみれ es para sustancias).']
        },
        {
          t: 'Usos de もの',
          exp: '- **〜ですもの / 〜もん** = razón con tono de excusa (femenino, infantil): だって、疲れたんですもの.\n- **V(dic.) ものだ** = lo que se debe hacer por norma social: 人の話は最後まで聞くものだ. Negativo: **〜ものではない**.\n- **V‑た ものだ** = añoranza, «solía…»: 昔はよくここで遊んだものだ.\n- **ものだ** también expresa emoción: 時間がたつのは早いものだ.',
          ex: [['人[ひと] の 悪口[わるぐち] は 言[い]う {もの} で は ない 。', 'No se debe hablar mal de los demás.', '-'], ['子供[こども] の ころ は 、 よく この 川[かわ] で 泳[およ]いだ もの だ 。', 'De niño solía nadar a menudo en este río.'], ['時間[じかん] が たつ の は 早[はや]い もの です ね 。', '¡Qué rápido pasa el tiempo!'], ['だって 、 知[し]らなかった ん です もの 。', 'Es que no lo sabía… (excusa)']],
          err: ['Confundir ものだ (norma/añoranza) con ものですから (excusa, curso 5).']
        }
      ],
      sum: ['ずつ, だらけ, まみれ, っぽい, ふう; がた / たち / ら.', 'ものだ (norma / emoción), ‑たものだ (solía), ものではない, ですもの.'],
      quiz: [
        ['«Una habitación llena de polvo»:', ['ほこりだらけの部屋', 'ほこりずつの部屋', 'ほこりっぽいの部屋', 'ほこり風の部屋'], 0, 'だらけ = lleno de (negativo).', null, 0],
        ['«De joven solía viajar mucho»:', ['若いころはよく旅行したものだ。', '若いころはよく旅行するものだ。', '若いころはよく旅行したものではない。', '若いころはよく旅行したっぽい。'], 0, 'V‑た + ものだ = añoranza.', null, 1],
        ['Plural respetuoso de 先生:', ['先生方', '先生ら', '先生ずつ', '先生っぽい'], 0, '‑がた: plural respetuoso.', null, 0]
      ]
    }
  ]
});
JP.reading('c7u1', {
  t: 'Recuerdos de infancia', es: 'De niño solía jugar cada día en el río que había detrás de casa hasta acabar lleno de barro. Por mucho que mi madre se enfadara, no le hacía caso en absoluto. Ahora que soy padre, ni que decir tiene que entiendo los sentimientos de mi madre. Precisamente porque se preocupaba por mí, se enfadaba. ¡Qué rápido pasa el tiempo!',
  jp: ['子供[こども] の ころ 、 家[いえ] の 裏[うら] の 川[かわ] で 毎日[まいにち] 泥[どろ] だらけ に なって 遊[あそ]んだ もの だ 。', '母[はは] が いくら 怒[おこ]って も 、 少[すこ]し も 聞[き]かなかった 。', '自分[じぶん] が 親[おや] に なった 今[いま] 、 母[はは] の 気持[きも]ち が よく わかる の は 言[い]う まで も ない 。', '私[わたし] の こと が 心配[しんぱい] だった から こそ 、 母[はは] は 怒[おこ]った の で ある 。', '時[とき] が たつ の は 本当[ほんとう] に 早[はや]い もの だ 。'],
  q: [['¿Qué solía hacer el autor de niño?', ['Jugar en el río hasta llenarse de barro', 'Estudiar', 'Ayudar a su madre', 'Nadar en el mar'], 0, '泥だらけになって遊んだものだ.'], ['¿Por qué se enfadaba su madre, según él ahora?', ['Precisamente porque se preocupaba por él', 'Porque estaba cansada', 'Porque no le quería', 'Por el ruido'], 0, '心配だったからこそ….'], ['¿Qué expresa 早いものだ?', ['Una emoción (¡qué rápido!)', 'Una norma social', 'Una excusa', 'Una orden'], 0, 'ものだ de emoción.']]
});

/* ============================ UNIDAD 2 ============================ */
JP.addUnit('c7', {
  id: 'c7u2', title: 'Tiempo, progreso y correlación',
  desc: 'たとたんに, かと思ったら, か〜ないかのうちに, てからでないと, に先立って, てからというもの, て以来; いっぽうだ, ばかりだ, つつある; につれて, にしたがって, にともなって, とともに, ば〜ほど, ば〜だけ; から〜にかけて, にいたるまで, からといって; を通して; をこめて.',
  lessons: [
    {
      id: 'c7u2l1', t: 'Simultaneidad y sucesión', tem: ['c7.12', 'c7.15'],
      obj: ['Expresar inmediatez con たとたんに, かと思ったら, か〜ないかのうちに.', 'Expresar anterioridad y continuidad con に先立って, てからというもの, て以来.'],
      pts: [
        {
          t: 'Inmediatez',
          exp: `| expresión | matiz | ejemplo |
|---|---|---|
| **‑たとたん(に)** | justo al…, (algo inesperado) | 座ったとたんに寝てしまった |
| **‑たかと思ったら / ‑たかと思うと** | nada más…, (cambio rápido) | 泣いたかと思ったら、もう笑っている |
| **V(dic.)か V‑ないかのうちに** | casi al mismo tiempo, sin dar tiempo | ベルが鳴るか鳴らないかのうちに |
| **‑てからでないと** | no sin antes (repaso) | 確認してからでないと |`,
          ex: [['ベル が 鳴[な]る か 鳴[な]らない か の {うちに} 、 学生[がくせい] たち は 教室[きょうしつ] を 飛[と]び出[だ]した 。', 'Casi antes de que sonara el timbre, los alumnos salieron disparados del aula.'], ['赤[あか]ちゃん は 泣[な]いた か と 思[おも]ったら 、 もう 笑[わら]って いる 。', 'El bebé, nada más llorar, ya está riendo.'], ['電車[でんしゃ] に 座[すわ]った {とたん} に 、 寝[ね]て しまった 。', 'Nada más sentarme en el tren, me quedé dormido.']],
          err: ['Usar estas expresiones para acciones propias planificadas.']
        },
        {
          t: 'に先立って, てからというもの, て以来, を通して, をこめて',
          exp: '- **N / V(dic.) + に先立って** = «antes de» (formal, preparación): 開会に先立って.\n- **‑てからというもの** = «desde que… (todo cambió)»: 子供が生まれてからというもの.\n- **‑て以来** = «desde que» (neutro): 卒業して以来.\n- **を通して / を通じて** = «a través de» (repaso).\n- **をこめて** = «con (sentimiento)»: 心をこめて, 感謝をこめて.',
          ex: [['工事[こうじ] に {先立[さきだ]って} 、 住民[じゅうみん] 説明会[せつめいかい] が 開[ひら]かれた 。', 'Antes de las obras se celebró una reunión informativa para los vecinos.'], ['日本[にほん] に 来[き]て から と いう もの 、 毎日[まいにち] が 新[あたら]しい 発見[はっけん] の 連続[れんぞく] だ 。', 'Desde que vine a Japón, cada día es una sucesión de descubrimientos.'], ['大学[だいがく] を 卒業[そつぎょう] して 以来[いらい] 、 彼[かれ] に は 会[あ]って いない 。', 'No lo he visto desde que nos graduamos.', '-'], ['心[こころ] を こめて 手紙[てがみ] を 書[か]いた 。', 'Escribí la carta con todo mi cariño.'], ['ボランティア 活動[かつどう] を 通[とお]して 、 多[おお]く の こと を 学[まな]んだ 。', 'A través del voluntariado aprendí muchas cosas.']],
          err: ['«卒業した以来» ✗ → 卒業して以来.']
        }
      ],
      sum: ['たとたん; たかと思ったら; か〜ないかのうちに; てからでないと.', 'に先立って; てからというもの; て以来; を通して; をこめて.'],
      quiz: [
        ['«Desde que me casé, no he vuelto a mi país»:', ['結婚して以来、国に帰っていない。', '結婚した以来、国に帰っていない。', '結婚するに先立って、国に帰っていない。', '結婚したとたん、国に帰っていない。'], 0, '‑て以来.', null, 1],
        ['«Con gratitud»:', ['感謝をこめて', '感謝を通して', '感謝に先立って', '感謝以来'], 0, 'をこめて = con (sentimiento).', null, 1],
        ['«Antes de la inauguración, habló el alcalde»:', ['開会に先立って、市長があいさつした。', '開会して以来、市長があいさつした。', '開会したとたん、市長があいさつした。', '開会をこめて、市長があいさつした。'], 0, 'に先立って = antes de (formal).', null, 1]
      ]
    },
    {
      id: 'c7u2l2', t: 'Progreso y correlación', tem: ['c7.13', 'c7.14', 'c7.16'],
      obj: ['Expresar tendencias con いっぽうだ, ばかりだ, つつある.', 'Expresar correlación con につれて, にしたがって, にともなって, とともに, ば〜ほど.', 'Usar ば〜だけ y raíz + もせずに.'],
      pts: [
        {
          t: 'Progreso',
          exp: '- **V(dic.) + 一方**[いっぽう]**だ** = «no deja de (aumentar / empeorar)»: 物価は上がる一方だ.\n- **V(dic.) + ばかりだ** = «no hace más que (empeorar)» (negativo): 悪くなるばかりだ.\n- **Raíz + つつある** = «está en proceso de» (escrito): 回復しつつある.',
          ex: [['都市[とし] の 人口[じんこう] は 増[ふ]える {一方[いっぽう]} だ 。', 'La población de las ciudades no deja de aumentar.'], ['薬[くすり] を 飲[の]んで も 、 症状[しょうじょう] は 悪[わる]く なる ばかり だ 。', 'Aunque tome medicinas, los síntomas no hacen más que empeorar.'], ['経済[けいざい] は 回復[かいふく] し{つつ} ある 。', 'La economía se está recuperando. (escrito)']],
          err: ['«よくなるばかりだ» suena raro: ばかりだ se usa con cambios negativos.']
        },
        {
          t: 'Correlación',
          exp: `| expresión | ejemplo |
|---|---|
| **〜につれて** (a medida que) | 年をとるにつれて |
| **〜にしたがって** (conforme, también «siguiendo») | 上に行くにしたがって寒くなる |
| **〜にともなって** (paralelamente, formal) | 人口の増加にともなって |
| **〜とともに** (a la vez que, junto con) | 時代とともに |
| **〜ば〜ほど** (cuanto más… más; repaso) | 読めば読むほど |
| **〜ば〜だけ** (en la medida en que) | 練習すれば練習しただけ上手になる |`,
          ex: [['年[とし] を とる {につれて} 、 時間[じかん] が 早[はや]く 感[かん]じられる 。', 'A medida que uno envejece, el tiempo parece pasar más rápido.'], ['山[やま] を 登[のぼ]る に したがって 、 気温[きおん] が 下[さ]がる 。', 'Conforme se sube la montaña, baja la temperatura.'], ['人口[じんこう] の 増加[ぞうか] に ともなって 、 住宅[じゅうたく] 問題[もんだい] が 深刻[しんこく] に なった 。', 'Paralelamente al aumento de población, el problema de la vivienda se agravó.'], ['時代[じだい] と ともに 、 言葉[ことば] も 変[か]わって いく 。', 'Con los tiempos, también el idioma va cambiando.'], ['練習[れんしゅう] すれば 練習[れんしゅう] した {だけ} 上手[じょうず] に なる 。', 'En la medida en que practiques, mejorarás.']],
          err: ['Usar につれて con un cambio puntual: exige cambios graduales en ambos lados.']
        },
        {
          t: 'Raíz + もせずに',
          exp: '**Raíz + もせずに** = «sin siquiera…» (crítica): 調べもせずに, 確かめもせずに.',
          ex: [['よく 調[しら]べ も せず に 、 買[か]って しまった 。', 'Lo compré sin siquiera informarme bien.']],
          err: ['«調べるもせずに» ✗ → 調べもせずに.']
        }
      ],
      sum: ['一方だ (no deja de), ばかりだ (no hace más que empeorar), つつある (en proceso).', 'につれて, にしたがって, にともなって, とともに, ば〜ほど, ば〜だけ.', 'Raíz + もせずに = sin siquiera.'],
      quiz: [
        ['«Los precios no dejan de subir»:', ['物価は上がる一方だ。', '物価は上がりつつだ。', '物価は上がるにつれてだ。', '物価は上がったばかりだ。'], 0, 'V(dic.) + 一方だ.', null, 0],
        ['«A medida que pasa el tiempo, el dolor disminuye»:', ['時間がたつにつれて、痛みが減っていく。', '時間がたつ一方で、痛みが減っていく。', '時間がたつつつ、痛みが減っていく。', '時間がたったとたん、痛みが減っていく。'], 0, 'につれて = a medida que.', null, 1],
        ['«Se fue sin siquiera despedirse»:', ['あいさつもせずに帰った。', 'あいさつするもせずに帰った。', 'あいさつもしないずに帰った。', 'あいさつせずもに帰った。'], 0, 'N / raíz + もせずに.', null, 2]
      ]
    },
    {
      id: 'c7u2l3', t: 'Alcance y matiz: から〜にかけて, にいたるまで, からといって', tem: ['c7.6', 'c7.15'],
      obj: ['Repasar y ampliar から〜にかけて y から〜にいたるまで.', 'Usar からといって + negativo.'],
      pts: [
        {
          t: 'Alcance (repaso y ampliación)',
          exp: '**から〜にかけて** marca un alcance aproximado; **から〜にいたるまで** subraya que se incluye **todo**, hasta el extremo más inesperado: 食べ物から服にいたるまで.',
          ex: [['年末[ねんまつ] から 年始[ねんし] {にかけて} 、 道路[どうろ] が 混[こ]み合[あ]う 。', 'De finales a principios de año, las carreteras se congestionan.'], ['彼[かれ] は 食[た]べ物[もの] から 服[ふく] に {いたるまで} 、 すべて 母親[ははおや] に 選[えら]んで もらって いる 。', 'Desde la comida hasta la ropa, todo se lo elige su madre.']],
          err: ['Usar にいたるまで para un intervalo neutro: implica énfasis.']
        },
        {
          t: 'からといって + negativo',
          exp: '**XからといってYない / Yとはかぎらない / Yわけではない** = «que X no significa (necesariamente) Y». Muy útil para matizar generalizaciones.',
          ex: [['新聞[しんぶん] に 書[か]いて ある から と いって 、 全部[ぜんぶ] 正[ただ]しい と は {かぎらない} 。', 'Que algo esté escrito en el periódico no significa que todo sea correcto.', '-'], ['日本人[にほんじん] だ から と いって 、 敬語[けいご] が 上手[じょうず]な わけ で は ない 。', 'Por ser japonés no se domina necesariamente el keigo.', '-']],
          err: ['Terminar la frase en afirmativo: からといって pide una conclusión negada o matizada.']
        }
      ],
      sum: ['から〜にかけて (aprox.) / から〜にいたるまで (todo, con énfasis).', 'からといって + negativo / とはかぎらない / わけではない.'],
      quiz: [
        ['«Que sea barato no significa que sea malo»:', ['安いからといって、悪いとはかぎらない。', '安いからといって、悪い。', '安いからこそ、悪いとはかぎらない。', '安いにいたるまで、悪いとはかぎらない。'], 0, 'からといって〜とはかぎらない.', null, 1],
        ['«Desde niños hasta ancianos, todos»:', ['子供からお年寄りにいたるまで', '子供からお年寄りにつれて', '子供からお年寄り以来', '子供からお年寄りに先立って'], 0, 'から〜にいたるまで.', null, 0]
      ]
    }
  ]
});
JP.reading('c7u2', {
  t: 'El envejecimiento de la población', es: 'En Japón, el número de mayores no deja de aumentar. A medida que avanza el envejecimiento, la escasez de cuidadores se está convirtiendo en un problema grave. Paralelamente al descenso de la población activa, también aumenta la carga de la seguridad social. Que la población envejezca no significa que la sociedad pierda necesariamente su vitalidad, pero hacen falta medidas de inmediato.',
  jp: ['日本[にほん] で は 、 高齢者[こうれいしゃ] の 数[かず] が 増[ふ]える 一方[いっぽう] で ある 。', '高齢化[こうれいか] が 進[すす]む に つれて 、 介護[かいご] を する 人[ひと] の 不足[ふそく] が 深刻[しんこく]な 問題[もんだい] に なり つつ ある 。', '働[はたら]く 世代[せだい] の 減少[げんしょう] に ともなって 、 社会[しゃかい] 保障[ほしょう] の 負担[ふたん] も 大[おお]きく なって いる 。', '高齢化[こうれいか] が 進[すす]む から と いって 、 社会[しゃかい] が 必[かなら]ず 活力[かつりょく] を 失[うしな]う と は かぎらない が 、 すぐ に 対策[たいさく] が 必要[ひつよう] で ある 。'],
  q: [['¿Qué expresa 増える一方である?', ['Que no deja de aumentar', 'Que ha dejado de aumentar', 'Que aumenta a veces', 'Que disminuye'], 0, '一方だ = tendencia continua.'], ['¿Qué problema se está agravando?', ['La escasez de cuidadores', 'El paro juvenil', 'La contaminación', 'El precio de la vivienda'], 0, '介護をする人の不足.'], ['¿Qué opina el autor?', ['Que no es inevitable perder vitalidad, pero hacen falta medidas ya', 'Que la sociedad está perdida', 'Que no hay problema', 'Que hay que dejar de trabajar'], 0, 'からといって〜とはかぎらないが、すぐに対策が必要である.']]
});

/* ============================ UNIDAD 3 ============================ */
JP.addUnit('c7', {
  id: 'c7u3', title: 'Argumentar con precisión',
  desc: 'ばかりでなく, にほかならない, しだい; きっかけ, 可能性, うえで, おそれがある; にいわせれば, といえる, というより, におよぶ; volitivo + potencial negativo; ぬき; ‑きる; ほど〜はない; preguntas retóricas; adverbios y enlaces.',
  lessons: [
    {
      id: 'c7u3l1', t: 'Causa, posibilidad y riesgo', tem: ['c7.2', 'c7.3'],
      obj: ['Usar ばかりでなく, にほかならない y しだい.', 'Expresar desencadenantes con きっかけ.', 'Hablar de probabilidad y riesgo con 可能性 y おそれがある.'],
      pts: [
        {
          t: 'ばかりでなく, にほかならない, しだい',
          exp: '- **〜ばかりでなく** = «no solo… sino (también)» (≈ だけでなく, más escrito).\n- **〜にほかならない** = «no es otra cosa que, es precisamente»: 成功は努力の結果にほかならない.\n- **しだい** como enlace (= en cuanto, repaso) y al final de frase: **〜という次第です** = «así es como / esa es la razón» (formal): ご報告する次第です.',
          ex: [['この 本[ほん] は 子供[こども] {ばかりでなく} 大人[おとな] に も 人気[にんき] が ある 。', 'Este libro es popular no solo entre niños sino también entre adultos.'], ['彼[かれ] の 成功[せいこう] は 努力[どりょく] の 結果[けっか] {にほかならない} 。', 'Su éxito no es otra cosa que el resultado de su esfuerzo.'], ['以上[いじょう] 、 ご報告[ほうこく] いたします 次第[しだい] です 。', 'Este es, pues, el informe que le presento. (formal)']],
          err: ['Usar にほかならない en conversación casual: es muy formal.']
        },
        {
          t: 'きっかけ, 可能性, うえで, おそれがある',
          exp: '- **N をきっかけに / それがきっかけで** = «a raíz de, con motivo de».\n- **〜可能性がある / 高い / 低い** = hay posibilidad (alta / baja) de.\n- **〜うえで** = «a la hora de» (repaso); **‑たうえで** = después de y teniéndolo en cuenta.\n- **〜おそれがある** = «existe el riesgo de» (algo malo; noticias, avisos).',
          ex: [['留学[りゅうがく] を {きっかけ} に 、 日本[にほん] の 文化[ぶんか] に 興味[きょうみ] を 持[も]った 。', 'A raíz de mi estancia de estudios, me interesé por la cultura japonesa.'], ['明日[あした] は 雪[ゆき] が 降[ふ]る 可能性[かのうせい] が 高[たか]い 。', 'Es muy probable que mañana nieve.'], ['台風[たいふう] が 上陸[じょうりく] する {おそれ} が ある 。', 'Existe el riesgo de que el tifón toque tierra.'], ['両親[りょうしん] と 相談[そうだん] した うえで 、 決[き]めます 。', 'Lo decidiré después de consultarlo con mis padres.']],
          err: ['Usar おそれがある con cosas positivas: «合格するおそれがある» ✗.']
        }
      ],
      sum: ['ばかりでなく; にほかならない; 〜次第です.', 'をきっかけに; 可能性が高い; ‑たうえで; おそれがある.'],
      quiz: [
        ['«Hay riesgo de que se desborde el río»:', ['川があふれるおそれがある。', '川があふれる可能性にほかならない。', '川があふれるきっかけがある。', '川があふれるばかりでない。'], 0, 'おそれがある = riesgo (negativo).', null, 1],
        ['«A raíz de aquel viaje, empecé a estudiar japonés»:', ['その旅行をきっかけに、日本語の勉強を始めた。', 'その旅行のおそれに、日本語の勉強を始めた。', 'その旅行にほかならなく、日本語の勉強を始めた。', 'その旅行の可能性に、日本語の勉強を始めた。'], 0, 'をきっかけに.', null, 1],
        ['«Esto no es otra cosa que un error»:', ['これは間違いにほかならない。', 'これは間違いばかりでない。', 'これは間違いのおそれがある。', 'これは間違い次第だ。'], 0, 'にほかならない.', null, 0]
      ]
    },
    {
      id: 'c7u3l2', t: 'Opinar y valorar: にいわせれば, というより, ほど〜はない', tem: ['c7.17', 'c7.18', 'c7.19', 'c7.11'],
      obj: ['Atribuir opiniones con にいわせれば y concluir con といえる.', 'Corregir con というより.', 'Usar におよぶ, ぬき, ‑きる y volitivo + potencial negativo.', 'Usar preguntas retóricas y ほど〜はない.'],
      pts: [
        {
          t: 'Usos de いう: にいわせれば, といえる, というより; におよぶ',
          exp: '- **N にいわせれば** = «si se le pregunta a N, en opinión de N»: 父に言わせれば.\n- **〜といえる / 〜といえよう** = «se puede decir que» (conclusión escrita).\n- **XというよりY** = «más que X, (es) Y»: 寒いというより痛い.\n- **N におよぶ / におよんで** = «llegar a (cifra, ámbito)»: 被害は十億円に及ぶ.',
          ex: [['専門家[せんもんか] {に言[い]わせれば} 、 この 計画[けいかく] は 無理[むり] が ある そう だ 。', 'Según los expertos, este plan es poco realista.'], ['これ は 日本[にほん] 独特[どくとく] の 文化[ぶんか] だ と 言[い]える 。', 'Se puede decir que esta es una cultura propia de Japón.'], ['今日[きょう] は 寒[さむ]い と いう より 、 痛[いた]い くらい だ 。', 'Hoy, más que frío, hace un frío que duele.'], ['会議[かいぎ] は 五時間[ごじかん] に {及[およ]んだ} 。', 'La reunión llegó a durar cinco horas.']],
          err: ['Confundir にいわせれば (opinión de otro) con によると (fuente de información).']
        },
        {
          t: 'Volitivo + potencial negativo; ぬき; ‑きる',
          exp: '- **Volitivo + にも + potencial negativo** = «aunque quiera…, no puedo»: 見ようにも見られない.\n- **N ぬきの / ぬきで / をぬきにして** = «sin N, dejando N aparte»: 朝食抜き, 冗談を抜きにして.\n- **Raíz + きる** = hacer completamente, hasta el final: 走りきる, 使いきる; **‑きれない** = no poder del todo: 食べきれない.',
          ex: [['電話[でんわ] を かけよう に も 、 番号[ばんごう] が わからない 。', 'Aunque quiera llamar, no sé el número.', '-'], ['冗談[じょうだん] は {抜[ぬ]き} に して 、 真剣[しんけん] に 話[はな]そう 。', 'Bromas aparte, hablemos en serio.'], ['マラソン を 最後[さいご] まで 走[はし]り{きった} 。', 'Corrí el maratón hasta el final.'], ['こんな に たくさん 、 一人[ひとり] で は 食[た]べきれない 。', 'Tanta cantidad no me la puedo acabar yo solo.', '-']],
          err: ['«見ようでも見られない» ✗ → 見ようにも見られない.']
        },
        {
          t: 'Preguntas retóricas y ほど〜はない',
          exp: '- **さて、〜ではどうでしょうか** = «Ahora bien, ¿qué ocurre en el caso de…?» (introducir un contraste en una exposición).\n- **XほどYはない** = «no hay nada tan Y como X» (superlativo enfático): 健康ほど大切なものはない.',
          ex: [['さて 、 日本[にほん] で は どう でしょう か 。', 'Ahora bien, ¿qué ocurre en Japón?', '?'], ['家族[かぞく] {ほど} 大切[たいせつ]な もの は ない 。', 'No hay nada tan importante como la familia.', '-'], ['自分[じぶん] の 家[いえ] ほど 落[お]ち着[つ]く 場所[ばしょ] は ない 。', 'No hay sitio más tranquilo que la propia casa.', '-']],
          err: ['«家族ほど大切なものがある» ✗: exige negativo.']
        }
      ],
      sum: ['にいわせれば; といえる; というより; におよぶ.', '〜ようにも〜ない; ぬき; ‑きる / ‑きれない.', 'さて、〜ではどうでしょうか; XほどYはない.'],
      quiz: [
        ['«Más que tímido, es callado»:', ['内気というより、無口だ。', '内気にいわせれば、無口だ。', '内気ほど、無口だ。', '内気といえる無口だ。'], 0, 'XというよりY.', null, 0],
        ['«No hay nada tan agradable como un onsen»:', ['温泉ほど気持ちいいものはない。', '温泉ほど気持ちいいものがある。', '温泉より気持ちいいものはある。', '温泉というより気持ちいい。'], 0, 'XほどYはない.', null, 2],
        ['«Es tanto que no puedo terminarlo»:', ['多すぎて食べきれない。', '多すぎて食べきる。', '多すぎて食べようにも食べる。', '多すぎて食べぬきだ。'], 0, 'Raíz + きれない.', null, 1]
      ]
    },
    {
      id: 'c7u3l3', t: 'Adverbios y enlaces del nivel B2.2', tem: ['c7.20', 'c7.21'],
      obj: ['Usar los adverbios del nivel.', 'Usar los enlaces para argumentar.'],
      pts: [
        {
          t: 'Adverbios',
          exp: '**けっして** + neg. (jamás), **いかに〜か** (cuán…), **常**[つね]**に** (siempre), **それにしても** (aun así, de todas formas), **とにかく** (en cualquier caso), **つまり** (es decir), **いつのまにか** (sin darse cuenta), **わりに** (relativamente), **あまりに(も)** (demasiado).',
          ex: [['この 経験[けいけん] を {けっして} 忘[わす]れない 。', 'Jamás olvidaré esta experiencia.', '-'], ['健康[けんこう] が いかに 大切[たいせつ] か 、 病気[びょうき] に なって わかった 。', 'Al enfermar comprendí lo importante que es la salud.'], ['いつのまにか 夜[よる] に なって いた 。', 'Sin darme cuenta, se había hecho de noche.'], ['それにしても 、 今日[きょう] は 暑[あつ]い です ね 。', 'De todas formas, qué calor hace hoy.'], ['この 店[みせ] は 値段[ねだん] の わりに おいしい 。', 'Este local está bastante bueno para lo que cuesta.']],
          err: ['«けっして忘れる» ✗: けっして exige negativo.']
        },
        {
          t: 'Enlaces',
          exp: '**そのうえ** (además), **一方 / 他方** (por un lado / por otro), **そうすれば** (si se hace así), **別に** + neg. (no especialmente), **〜はもちろん** (por supuesto…, y además), **〜に加えて** (además de), **それとも** (o bien, en preguntas), **いずれにしても** (en cualquier caso), **そこで** (por eso, entonces), **すると** (y entonces, acto seguido), **〜にちがいない** (seguro que), **〜に比べて** (en comparación con), **だけでなく** (no solo), **〜なりに** (a su manera).',
          ex: [['英語[えいご] は もちろん 、 中国語[ちゅうごくご] も 話[はな]せる 。', 'Habla inglés, por supuesto, y además chino.'], ['都会[とかい] に 比[くら]べて 、 田舎[いなか] は 物価[ぶっか] が 安[やす]い 。', 'En comparación con la ciudad, en el campo los precios son bajos.'], ['ドア を 開[あ]けた 。 {すると} 、 猫[ねこ] が 飛[と]び込[こ]んで きた 。', 'Abrí la puerta. Acto seguido, entró un gato de un salto.'], ['あれ だけ 練習[れんしゅう] した の だ から 、 優勝[ゆうしょう] する に {ちがいない} 。', 'Con todo lo que han entrenado, seguro que ganan.'], ['子供[こども] は 子供[こども] なり に 考[かんが]えて いる 。', 'Los niños piensan a su manera.'], ['いずれ に して も 、 明日[あした] まで に 決[き]めなければ ならない 。', 'En cualquier caso, hay que decidirlo antes de mañana.']],
          err: ['Usar すると con una acción voluntaria posterior: describe lo que ocurre a continuación, observado.']
        }
      ],
      sum: ['けっして+neg., いかに〜か, 常に, それにしても, とにかく, いつのまにか, わりに, あまりに.', 'はもちろん, に加えて, 一方, そこで, すると, にちがいない, に比べて, なりに, いずれにしても.'],
      quiz: [
        ['«Seguro que está cansado»:', ['疲れているにちがいない。', '疲れているにほかならない。', '疲れているおそれがある。', '疲れているなりに。'], 0, 'にちがいない = seguro que.', null, 1],
        ['«Sin darme cuenta me quedé dormido»:', ['いつのまにか寝てしまった。', 'けっして寝てしまった。', 'わりに寝てしまった。', 'それとも寝てしまった。'], 0, 'いつのまにか.', null, 0],
        ['«En comparación con el año pasado, hay más turistas»:', ['去年に比べて、観光客が多い。', '去年に加えて、観光客が多い。', '去年なりに、観光客が多い。', '去年はもちろん、観光客が多い。'], 0, 'に比べて = en comparación con.', null, 1]
      ]
    }
  ]
});
JP.reading('c7u3', {
  t: 'Ensayo breve: el teletrabajo', es: 'El teletrabajo, que se extendió a raíz de la pandemia, ha cambiado la forma de trabajar. No solo se ahorra tiempo de desplazamiento, sino que también aumenta el tiempo con la familia. Por otra parte, existe el riesgo de que se debilite la comunicación entre compañeros. En opinión de algunos expertos, el éxito del teletrabajo no es otra cosa que una cuestión de confianza. En cualquier caso, se puede decir que no hay forma de trabajar perfecta.',
  jp: ['感染症[かんせんしょう] の 流行[りゅうこう] を きっかけ に 広[ひろ]まった テレワーク は 、 働[はたら]き方[かた] を 大[おお]きく 変[か]えた 。', '通勤[つうきん] 時間[じかん] が 節約[せつやく] できる ばかり で なく 、 家族[かぞく] と 過[す]ごす 時間[じかん] も 増[ふ]える 。', '一方[いっぽう] 、 同僚[どうりょう] と の コミュニケーション が 弱[よわ]まる おそれ が ある 。', 'ある 専門家[せんもんか] に 言[い]わせれば 、 テレワーク の 成功[せいこう] は 信頼[しんらい] の 問題[もんだい] に ほか ならない 。', 'いずれ に して も 、 完璧[かんぺき]な 働[はたら]き方[かた] は ない と 言[い]える だろう 。'],
  q: [['¿Qué ventaja(s) cita el texto?', ['Ahorro de desplazamiento y más tiempo en familia', 'Más sueldo', 'Menos trabajo', 'Más reuniones'], 0, '通勤時間が節約できるばかりでなく、家族と過ごす時間も増える.'], ['¿Qué riesgo menciona?', ['Que se debilite la comunicación con los compañeros', 'Que baje el sueldo', 'Que aumente el tráfico', 'Que se pierda el empleo'], 0, 'コミュニケーションが弱まるおそれがある.'], ['Según el experto, el éxito depende de…', ['La confianza', 'La tecnología', 'El dinero', 'La casa'], 0, '信頼の問題にほかならない.']]
});

/* ============================ UNIDAD 4 ============================ */
JP.addUnit('c7', {
  id: 'c7u4', title: 'Estrategias: presentar, escribir y hablar en público',
  desc: 'Colaborar en la conversación, resumir y presentar datos, introducir un tema, escribir cartas formales y hablar en público.',
  lessons: [
    {
      id: 'c7u4l1', t: 'Colaborar, presentar datos e introducir un tema', tem: ['c7.22', 'c7.23', 'c7.24'],
      obj: ['Mostrar acuerdo y desacuerdo con matices.', 'Presentar gráficos y datos.', 'Abrir una entrevista o reunión con cortesía.'],
      pts: [
        {
          t: 'Colaborar en la conversación',
          exp: '- **ちょっと自慢話になりますが…** (perdón por presumir un poco, pero…).\n- **そのとおりです** (exactamente).\n- **それもそうですね** (eso también es verdad).\n- **〜に賛成です / 反対です** (estoy a favor / en contra de).',
          ex: [['ちょっと 自慢話[じまんばなし] に なります が 、 先月[せんげつ] 賞[しょう] を もらいました 。', 'Perdón por presumir un poco, pero el mes pasado me dieron un premio.'], ['おっしゃる {とおり} です 。', 'Es exactamente como usted dice.'], ['それ も そう です ね 。', 'Eso también es verdad.'], ['私[わたし] は その 意見[いけん] に 賛成[さんせい] です 。', 'Estoy de acuerdo con esa opinión.']],
          err: ['Mostrar desacuerdo frontal con «反対です» sin matizar ante un superior.']
        },
        {
          t: 'Resumir y presentar datos',
          exp: '- **いわゆる〜です** (lo que se llama…).\n- **これは〜を示すグラフです** (este gráfico muestra…).\n- **グラフに見られるように** (como se observa en el gráfico).\n- **〜に基**[もと]**づいて** (basándose en).',
          ex: [['これ は 日本[にほん] の 人口[じんこう] の 変化[へんか] を {示[しめ]す} グラフ です 。', 'Este es un gráfico que muestra la evolución de la población de Japón.'], ['グラフ に 見[み]られる よう に 、 若者[わかもの] の 数[かず] は 減[へ]って います 。', 'Como se observa en el gráfico, el número de jóvenes está disminuyendo.'], ['アンケート の 結果[けっか] に 基[もと]づいて 、 説明[せつめい] します 。', 'Lo explicaré basándome en los resultados de la encuesta.'], ['これ が いわゆる 「 少子化[しょうしか] 」 です 。', 'Esto es lo que se llama «baja natalidad».']],
          err: ['«グラフで見られるように» → lo habitual es グラフに見られるように.']
        },
        {
          t: 'Introducir un tema',
          exp: '- **お忙しいところ、お時間をいただき、ありがとうございます** (gracias por dedicarme su tiempo estando tan ocupado).\n- **まず伺いたいんですが…** (en primer lugar, querría preguntarle…).',
          ex: [['お忙[いそが]しい ところ 、 お時間[じかん] を {いただき} 、 ありがとう ございます 。', 'Muchas gracias por dedicarnos su tiempo estando tan ocupado.'], ['まず 伺[うかが]いたい ん です が 、 この 仕事[しごと] を 始[はじ]めた きっかけ は 何[なん] です か 。', 'En primer lugar, querría preguntarle: ¿qué le llevó a empezar en este trabajo?', '?']],
          err: ['Empezar una entrevista con la pregunta directamente, sin agradecer.']
        }
      ],
      sum: ['自慢話になりますが; そのとおりです; それもそうですね; 〜に賛成・反対.', 'いわゆる; 〜を示すグラフ; グラフに見られるように; 〜に基づいて.', 'お忙しいところ、お時間をいただき…; まず伺いたいんですが.'],
      quiz: [
        ['Para presentar un gráfico:', ['これは〜を示すグラフです。', 'これは〜にほかならないグラフです。', 'これは〜のおそれがあるグラフです。', 'これは〜なりのグラフです。'], 0, '〜を示すグラフ.', null, 1],
        ['Al empezar una entrevista con un experto:', ['お忙しいところ、お時間をいただき、ありがとうございます。', 'まあ、始めよう。', '自慢話になりますが…', 'それもそうですね。'], 0, 'Fórmula de apertura y agradecimiento.', null, 2],
        ['«Basándose en los datos»:', ['データに基づいて', 'データに見られて', 'データをこめて', 'データに先立って'], 0, '〜に基づいて.', null, 1]
      ]
    },
    {
      id: 'c7u4l2', t: 'Escribir cartas formales y hablar en público', tem: ['c7.25', 'c7.26'],
      obj: ['Conocer la estructura de una carta formal japonesa.', 'Organizar un discurso en público.'],
      pts: [
        {
          t: 'Estructura de una carta formal',
          exp: `1. **Destinatario** (en cartas tradicionales, a menudo al final; en correos, al principio: 〜様).
2. **拝啓**[はいけい] (apertura formal).
3. **Saludo de estación** (時候の挨拶): 春暖の候, 暑さ厳しい折, 秋も深まり… + 皆様いかがお過ごしでしょうか.
4. **Propósito** (さて、…).
5. **Contenido**.
6. **Despedida** (まずは〜まで / 今後ともよろしくお願い申し上げます).
7. **敬具**[けいぐ] (cierre que corresponde a 拝啓).
8. **Fecha**, **firma** y **datos de contacto**.`,
          ex: [['{拝啓[はいけい]} 秋[あき] も 深[ふか]まって まいりました が 、 皆様[みなさま] いかが お過[す]ごし でしょう か 。', 'Estimados señores: Ya avanza el otoño; ¿cómo se encuentran todos ustedes?'], ['さて 、 この たび は 先日[せんじつ] の お礼[れい] を 申[もう]し上[あ]げたく 、 お手紙[てがみ] を 差[さ]し上[あ]げました 。', 'Les escribo para agradecerles lo del otro día.'], ['今後[こんご] とも よろしく お願[ねが]い 申[もう]し上[あ]げます 。 敬具[けいぐ]', 'Quedo a su disposición para lo que necesiten. Atentamente.']],
          widget: 'genko',
          err: ['Poner 拝啓 y cerrar sin 敬具 (van en pareja).']
        },
        {
          t: 'Hablar en público',
          exp: `Estructura recomendada:
1. **Introducción del tema**: 今日は〜についてお話しします.
2. **Motivo de la elección**: この話題を選んだのは〜からです.
3. **Problemas** o datos: 現在、〜という問題があります.
4. **Relación con uno mismo**: 私自身も〜.
5. **Conclusión**: 以上のことから、〜と考えます.
6. **Despedida**: ご清聴ありがとうございました (gracias por su atención).`,
          ex: [['今日[きょう] は 日本[にほん] の 食文化[しょくぶんか] に ついて お話[はな]し {します} 。', 'Hoy les hablaré de la cultura gastronómica japonesa.'], ['この テーマ を 選[えら]んだ の は 、 私[わたし] 自身[じしん] が 料理[りょうり] が 好[す]きだ から です 。', 'He elegido este tema porque a mí mismo me gusta cocinar.'], ['以上[いじょう] の こと から 、 食[しょく] は 文化[ぶんか] そのもの だ と 考[かんが]えます 。', 'Por todo lo anterior, considero que la comida es la cultura misma.'], ['ご清聴[せいちょう] ありがとう ございました 。', 'Muchas gracias por su atención.']],
          err: ['Terminar sin conclusión ni agradecimiento.']
        }
      ],
      sum: ['Carta: destinatario · 拝啓 · saludo estacional · さて (propósito) · contenido · despedida · 敬具 · fecha y firma.', 'Discurso: tema → motivo → problema → relación personal → conclusión → ご清聴ありがとうございました.'],
      quiz: [
        ['Cierre que acompaña a 拝啓:', ['敬具', '草々', 'では', 'さようなら'], 0, '拝啓 … 敬具.', null, 0],
        ['¿Qué va justo después de 拝啓?', ['El saludo de estación', 'La firma', 'La fecha', 'El contenido principal'], 0, 'Tras 拝啓 se escribe el 時候の挨拶.', null, 0],
        ['Para terminar un discurso:', ['ご清聴ありがとうございました。', 'お疲れさまでした。', 'いただきます。', 'お大事に。'], 0, 'ご清聴ありがとうございました = gracias por su atención.', null, 1]
      ]
    }
  ]
});
JP.reading('c7u4', {
  t: 'Discurso: la comida japonesa', es: 'Hoy les hablaré de la cocina japonesa. He elegido este tema porque, desde que vine a Japón, me fascina la comida. Como se observa en el gráfico, el número de restaurantes japoneses en el extranjero no deja de aumentar. Sin embargo, en Japón, a medida que los jóvenes comen fuera, cocinar en casa está disminuyendo. Yo también suelo comer fuera. Por todo ello, creo que es importante transmitir la cocina casera. Muchas gracias por su atención.',
  jp: ['今日[きょう] は 和食[わしょく] に ついて お話[はな]し します 。', 'この テーマ を 選[えら]んだ の は 、 日本[にほん] に 来[き]て から と いう もの 、 日本[にほん] の 食[た]べ物[もの] に 夢中[むちゅう] だ から です 。', 'グラフ に 見[み]られる よう に 、 海外[かいがい] の 日本[にほん] 料理店[りょうりてん] は 増[ふ]える 一方[いっぽう] です 。', 'しかし 、 日本[にほん] で は 外食[がいしょく] が 増[ふ]える に つれて 、 家[いえ] で 料理[りょうり] を する 人[ひと] が 減[へ]って います 。 私[わたし] 自身[じしん] も 外食[がいしょく] が 多[おお]い です 。', '以上[いじょう] の こと から 、 家庭[かてい] の 味[あじ] を 伝[つた]える こと が 大切[たいせつ] だ と 考[かんが]えます 。 ご清聴[せいちょう] ありがとう ございました 。'],
  q: [['¿Por qué eligió el tema?', ['Porque le fascina la comida japonesa desde que llegó', 'Porque es cocinero', 'Porque se lo pidió el profesor', 'Porque es fácil'], 0, '日本に来てからというもの、日本の食べ物に夢中だから.'], ['¿Qué muestra el gráfico?', ['Que no paran de aumentar los restaurantes japoneses en el extranjero', 'Que bajan los turistas', 'Que sube el precio del arroz', 'Que los jóvenes cocinan más'], 0, '増える一方です.'], ['¿Cuál es la conclusión?', ['Es importante transmitir la cocina casera', 'Hay que comer fuera', 'La comida japonesa es cara', 'No hay conclusión'], 0, '家庭の味を伝えることが大切だと考えます.']]
});
