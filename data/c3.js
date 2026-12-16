/* Curso 3 — A2.2 (Word: «Nivel básico A2.2») */
JP.addCourse({
  id: 'c3', n: 3, short: 'Curso 3', level: 'A2.2', jp: '初級Ⅲ', title: 'Curso 3 · A2.2 — Nivel básico',
  sub: 'Word: Nivel básico A2.2',
  desc: 'Potencial y volitivo, todas las condicionales (‑ば, ‑なら, ‑たら, と), causa y razón, verbos transitivos e intransitivos, favores y ‑んです, con 174 kanji.'
});

/* ============================ UNIDAD 1 ============================ */
JP.addUnit('c3', {
  id: 'c3u1', title: 'Poder, querer y explicar',
  desc: 'Forma potencial, みえる/きこえる, volitivo, ‑ようと思う, つもり, ‑んです y fórmulas sociales.',
  lessons: [
    {
      id: 'c3u1l1', t: 'La forma potencial', tem: ['c3.4', 'c3.24', 'c3.15', 'c3.36', 'c3.34'],
      obj: ['Formar el potencial de cualquier verbo.', 'Usar が con el potencial.', 'Distinguir 見える/聞こえる de 見られる/聞ける.'],
      pts: [
        {
          t: 'Formación del potencial', str: 'Grupo I: ‑u → ‑eる (書く → 書ける)\nGrupo II: ‑る → ‑られる (食べられる)\nGrupo III: する → できる ／ 来る → 来[こ]られる',
          exp: 'El potencial («poder, saber hacer») es una alternativa más directa a ことができます. El verbo resultante **se conjuga como uno del grupo II**: 書ける → 書けます, 書けない, 書けた. En el habla coloquial se oye 食べれる / 見れる (ら抜き言葉), pero en el registro estándar se dice 食べられる.',
          ex: [['漢字[かんじ] が 二百[にひゃく] ぐらい {書[か]けます} 。', 'Sé escribir unos doscientos kanji.'], ['刺身[さしみ] が {食[た]べられます} か 。', '¿Puedes comer sashimi?', '?'], ['あした は 来[こ]られません 。', 'Mañana no puedo venir.', '-'], ['日本語[にほんご] で 電話[でんわ] が {できます} 。', 'Puedo hablar por teléfono en japonés.'], ['この 川[かわ] で は 泳[およ]げません 。', 'En este río no se puede nadar.', '-']],
          err: ['«書けれる» ✗ → 書ける.', '«来れる»: coloquial; en registro estándar 来られる.']
        },
        {
          t: 'が con el potencial',
          exp: 'Con el potencial, el objeto suele marcarse con **が** en lugar de を: 日本語**を**話します → 日本語**が**話せます. Las demás partículas no cambian (ここで泳げます).',
          ex: [['マリア さん は ピアノ {が} 弾[ひ]けます 。', 'María sabe tocar el piano.'], ['ひらがな は 読[よ]めます が 、 漢字[かんじ] は 読[よ]めません 。', 'Sé leer hiragana, pero no kanji.']],
          err: ['«ピアノを弾けます»: se oye, pero lo estándar en este nivel es が.']
        },
        {
          t: '見える・聞こえる frente a 見られる・聞ける',
          exp: '**見える / 聞こえる** = algo se ve / se oye **de forma espontánea** (sujeto con が). **見られる / 聞ける** = **tener la posibilidad** de ver u oír algo (porque hay ocasión, entrada, permiso…).',
          ex: [['ここ から 富士山[ふじさん] が {見[み]えます} 。', 'Desde aquí se ve el Fuji.'], ['となり の 部屋[へや] から ピアノ の 音[おと] が {聞[き]こえます} 。', 'Desde la habitación de al lado se oye el piano.'], ['インターネット で 日本[にほん] の ニュース が {見[み]られます} 。', 'Por internet se pueden ver las noticias japonesas.']],
          cmp: '**富士山が見えます** (está a la vista) / **映画が見られます** (tengo la posibilidad de verla).',
          err: ['«富士山が見られます» para decir que está a la vista ✗ → 見えます.']
        }
      ],
      sum: ['書く → 書ける; 食べる → 食べられる; する → できる; 来る → 来られる.', 'Objeto del potencial con が.', '見える・聞こえる (espontáneo) / 見られる・聞ける (posibilidad).'],
      quiz: [
        ['Potencial de 話す:', ['話せる', '話される', '話られる', '話しれる'], 0, 'Grupo I: す → せる.', null, 0],
        ['Potencial de 起きる:', ['起きられる', '起けれる', '起きれる', '起かれる'], 0, 'Grupo II: ‑る → ‑られる (起きれる es coloquial).', null, 0],
        ['«Desde mi ventana se ve el mar»:', ['窓から海が見えます。', '窓から海が見られます。', '窓から海を見えます。', '窓から海が見ます。'], 0, 'Algo a la vista: 見えます con が.', null, 2],
        ['«Sé conducir»:', ['運転ができます。', '運転をできます。', '運転にできます。', '運転ができられます。'], 0, 'N + ができます.', null, 1]
      ]
    },
    {
      id: 'c3u1l2', t: 'Volitivo, intención y つもり', tem: ['c3.4', 'c3.5', 'c3.26', 'c3.11', 'c3.34'],
      obj: ['Formar el volitivo (‑おう / ‑よう).', 'Expresar intención con ‑ようと思っています y つもりです.', 'Usar ‑たい・‑だろう con と思う.'],
      pts: [
        {
          t: 'El volitivo', str: 'Grupo I: ‑u → ‑oう (行く → 行こう)\nGrupo II: ‑る → ‑よう (食べよう)\nGrupo III: しよう ／ 来[こ]よう',
          exp: 'El volitivo es la forma breve de **‑ましょう**: «vamos a…, hagamos…». Entre amigos se usa para invitar o proponer. Con か: 手伝おうか («¿te ayudo?»).',
          ex: [['ちょっと {休[やす]もう} 。', 'Descansemos un poco. (informal)'], ['いっしょに 帰[かえ]ろう 。', 'Volvamos juntos. (informal)'], ['あした 、 映画[えいが] を {見[み]よう} か 。', '¿Vemos una peli mañana? (informal)', '?'], ['手伝[てつだ]おう か 。', '¿Te ayudo? (informal)', '?']],
          err: ['«行きよう» ✗ → 行こう.']
        },
        {
          t: '‑ようと思っています: intención', str: 'V(volitivo) と 思っています。',
          exp: '**Volitivo + と思います** = «pienso hacer…» (decisión del momento). **と思っています** indica una intención que se mantiene desde hace un tiempo, y es la forma que se usa para hablar de la intención de otros.',
          ex: [['夏休[なつやす]み に 北海道[ほっかいどう] へ {行[い]こう} と 思[おも]って います 。', 'Estoy pensando ir a Hokkaido en las vacaciones de verano.'], ['今晩[こんばん] は 早[はや]く 寝[ね]よう と 思[おも]います 。', 'Esta noche pienso acostarme pronto.'], ['兄[あに] は 車[くるま] を 買[か]おう と 思[おも]って います 。', 'Mi hermano mayor está pensando comprarse un coche.']],
          err: ['«行くと思っています» significa «creo que iré» (suposición), no intención.']
        },
        {
          t: 'つもりです / ‑たいと思います / ‑だろうと思います', str: 'V(dic.) つもりです\nV‑ない つもりです',
          exp: '**つもり** = «tener la intención / el plan» (más firme que ‑ようと思う). Negativo: **‑ないつもりです**. Además, と思います admite **‑たい** (deseo suavizado: 留学したいと思います) y **‑だろう** (suposición: 雨が降るだろうと思います).',
          ex: [['来年[らいねん] 日本[にほん] へ 留学[りゅうがく] する {つもり} です 。', 'Tengo pensado irme a estudiar a Japón el año que viene.'], ['もう たばこ は 吸[す]わない つもり です 。', 'Tengo la intención de no fumar más.', '-'], ['将来[しょうらい] 、 日本[にほん] で 働[はたら]きたい と 思[おも]います 。', 'Me gustaría trabajar en Japón en el futuro.'], ['あした は 雪[ゆき] が 降[ふ]る {だろう} と 思[おも]います 。', 'Creo que mañana nevará.']],
          err: ['«留学しますつもり» ✗ → 留学するつもり.']
        }
      ],
      sum: ['Volitivo: 行こう, 食べよう, しよう, 来よう (= ‑ましょう informal).', 'Volitivo + と思っています = intención.', 'V(dic.) / V‑ない + つもりです = plan.', '‑たい / ‑だろう + と思います.'],
      quiz: [
        ['Volitivo de 待つ:', ['待とう', '待よう', '待ちよう', '待つよう'], 0, 'Grupo I: つ → とう.', null, 0],
        ['«Tengo la intención de no volver a llegar tarde»:', ['もう遅れないつもりです。', 'もう遅れるつもりです。', 'もう遅れませんつもりです。', 'もう遅れないとつもりです。'], 0, 'V‑ない + つもりです.', null, 2],
        ['«Estoy pensando aprender a cocinar»:', ['料理を習おうと思っています。', '料理を習うと思っています。', '料理を習いましょうと思っています。', '料理を習おうつもりです。'], 0, 'Volitivo + と思っています = intención.', null, 1]
      ]
    },
    {
      id: 'c3u1l3', t: '‑んです y fórmulas sociales', tem: ['c3.31', 'c3.32', 'c3.33', 'c3.21'],
      obj: ['Explicar y pedir explicaciones con ‑んです.', 'Agradecer, felicitar y animar.', 'Usar どうしたんですか, どうしたらいいですか, つごうがいい.', 'Conocer los pronombres informales.'],
      pts: [
        {
          t: '‑んです: explicar y pedir explicación', str: '[forma breve] んです\n(Adj‑な / N: 〜なんです)',
          exp: '**‑んです** (escrito: ‑のです) añade un matiz de **explicación**: el hablante explica una situación o pide que se la expliquen. Muy frecuente en conversación. Con adjetivos ‑な y sustantivos: 好きなんです, 学生なんです. Combinado: **‑んですが、…** introduce una petición o consulta.',
          ex: [['どうした {んです} か 。 ── 頭[あたま] が 痛[いた]い んです 。', '¿Qué te pasa? — Es que me duele la cabeza.', '?'], ['どうして 遅[おく]れた んです か 。 ── 電車[でんしゃ] が 止[と]まった んです 。', '¿Por qué has llegado tarde? — Es que se paró el tren.', '?'], ['日本[にほん] の アニメ が 好[す]きな んです 。', 'Es que me encanta el anime japonés.'], ['日本語[にほんご] で 手紙[てがみ] を 書[か]きたい んです が 、 手伝[てつだ]って もらえません か 。', 'Quiero escribir una carta en japonés; ¿podrías ayudarme?']],
          err: ['Abusar de ‑んです con superiores puede sonar a excusa o reproche.', '«好きだんです» ✗ → 好きなんです.']
        },
        {
          t: 'Agradecer, felicitar y animar',
          exp: '- **お世話**[せわ]**になりました** (gracias por todo lo que ha hecho por mí; al despedirse).\n- **おめでとうございます** (¡felicidades!).\n- **がんばってください** (¡ánimo!), **気**[き]**をつけてください** (ten cuidado), **お大事**[だいじ]**に** (que te mejores).\n- **残念**[ざんねん]**です** (qué pena), **だめです** (no puede ser / no vale), **それはいけませんね** (vaya, lo siento), **えーと** (pues… — para ganar tiempo).',
          ex: [['先生[せんせい] 、 いろいろ お世話[せわ] に {なりました} 。', 'Profesor, gracias por todo.'], ['ご結婚[けっこん] {おめでとう} ございます 。', '¡Felicidades por la boda!'], ['試験[しけん] 、 がんばって ください 。', '¡Ánimo con el examen!'], ['旅行[りょこう] 、 気[き] を つけて ください ね 。', 'Ten cuidado en el viaje.']],
          err: ['Decir がんばってください a un superior: puede sonar a que le das instrucciones; mejor お体に気をつけてください.']
        },
        {
          t: 'Preguntas útiles y 都合',
          exp: '**どうしたんですか / どうしましたか** (¿qué ha pasado?), **どうしてですか** (¿por qué?), **どうしますか** (¿qué vas a hacer?), **どうやって** (¿cómo, de qué manera?), **どうしたらいいですか** (¿qué debo hacer?). **都合**[つごう]**がいい / 悪い** = venir bien / mal (agenda).',
          ex: [['駅[えき] まで {どうやって} 行[い]きます か 。', '¿Cómo se va a la estación?', '?'], ['どう したら いい です か 。', '¿Qué hago? (¿Qué debo hacer?)', '?'], ['あした の 午後[ごご] は 都合[つごう] が {悪[わる]い} んです 。', 'Mañana por la tarde no me viene bien.']],
          err: ['«時間がいいですか» para preguntar si a alguien le viene bien: se usa 都合がいいですか.']
        },
        {
          t: 'Pronombres según el hablante',
          exp: '| pronombre | uso |\n|---|---|\n| わたし | neutro, educado |\n| あたし | femenino, coloquial |\n| ぼく | masculino, suave (también niños) |\n| おれ | masculino, muy coloquial, entre amigos |\n| きみ | «tú», de hombre a iguales o inferiores |\n\nEn situaciones formales todo el mundo usa わたし (o わたくし).',
          ex: [['ぼく は 大学生[だいがくせい] です 。', 'Soy universitario. (masculino)'], ['きみ も 行[い]く ？', '¿Tú también vas? (masculino, informal)', '?']],
          err: ['Usar おれ en una entrevista de trabajo.']
        }
      ],
      sum: ['[forma breve] + んです = explicación; 〜んですが、… = consulta.', 'お世話になりました / おめでとうございます / がんばって / 気をつけて.', 'どうやって, どうしたらいいですか, 都合がいい・悪い.', 'わたし / あたし / ぼく / おれ / きみ.'],
      quiz: [
        ['Ves a un amigo con mala cara. Preguntas:', ['どうしたんですか。', 'どうしますか。', 'どうやってですか。', 'どうぞ。'], 0, 'どうしたんですか = ¿qué te pasa?', null, 0],
        ['«Es que soy estudiante»:', ['学生なんです。', '学生だんです。', '学生のんです。', '学生んです。'], 0, 'N + なんです.', null, 0],
        ['Al dejar tu empresa, dices a los compañeros:', ['お世話になりました。', 'おめでとうございます。', 'お大事に。', 'がんばってください。'], 0, 'お世話になりました: gracias por todo.', null, 1],
        ['«¿El viernes te viene bien?»', ['金曜日は都合がいいですか。', '金曜日は時間がいいですか。', '金曜日はいい都合ですか。', '金曜日はつもりがいいですか。'], 0, '都合がいい = venir bien.', null, 2]
      ]
    }
  ]
});
JP.reading('c3u1', {
  t: 'Mis planes', es: 'Ahora estudio japonés en la escuela de idiomas. Al principio no sabía leer kanji, pero ahora ya puedo leer unos trescientos. El año que viene tengo pensado ir a Japón a estudiar. Quiero aprender japonés en una universidad de Tokio. Después pienso trabajar en una empresa japonesa. Es que me gusta mucho la cultura japonesa.',
  jp: ['今[いま] 、 語学[ごがく] 学校[がっこう] で 日本語[にほんご] を 勉強[べんきょう] して います 。', '最初[さいしょ] は 漢字[かんじ] が 読[よ]めません でした が 、 今[いま] は 三百[さんびゃく] ぐらい 読[よ]めます 。', '来年[らいねん] 、 日本[にほん] へ 留学[りゅうがく] する つもり です 。 東京[とうきょう] の 大学[だいがく] で 日本語[にほんご] を 勉強[べんきょう] したい と 思[おも]います 。', 'それから 、 日本[にほん] の 会社[かいしゃ] で 働[はたら]こう と 思[おも]って います 。', '日本[にほん] の 文化[ぶんか] が とても 好[す]きな んです 。'],
  q: [['¿Cuántos kanji sabe leer ahora?', ['Unos 300', 'Ninguno', 'Unos 100', 'Todos'], 0, '三百ぐらい読めます.'], ['¿Qué tiene pensado hacer el año que viene?', ['Ir a estudiar a Japón', 'Trabajar en España', 'Dejar el japonés', 'Viajar por Asia'], 0, '来年、日本へ留学するつもりです.'], ['¿Por qué usa 好きなんです al final?', ['Para explicar el motivo de sus planes', 'Para hacer una pregunta', 'Porque es pasado', 'Para pedir permiso'], 0, '‑んです aporta la explicación.']]
});

/* ============================ UNIDAD 2 ============================ */
JP.addUnit('c3', {
  id: 'c3u2', title: 'Condiciones, concesiones y probabilidad',
  desc: '‑ば, ‑なら, ‑たら y と; ‑ば…ほど; ‑ても; かもしれません; だろう; consejos.',
  lessons: [
    {
      id: 'c3u2l1', t: 'Las cuatro condicionales: ‑ば, ‑なら, ‑たら, と', tem: ['c3.2', 'c3.35'],
      obj: ['Formar la condicional ‑ば.', 'Usar なら para reaccionar a lo que dice otro.', 'Elegir entre ‑ば, ‑たら, と y なら.'],
      pts: [
        {
          t: 'Formación de ‑ば', str: 'Verbo: ‑u → ‑eば (行けば, 食べれば, すれば, 来れば)\nAdj‑い: ‑ければ (高ければ, よければ)\nNegativo: ‑なければ\nAdj‑な / N: なら(ば)',
          exp: '**‑ば** expresa una **condición necesaria**: «si (se cumple esto), entonces…». Suele ir con un resultado deseable. Es la base de **‑ばいい** («basta con…, ¿qué hago?») que verás en el curso 4.',
          ex: [['安[やす]ければ 、 買[か]います 。', 'Si es barato, lo compro.'], ['この 薬[くすり] を {飲[の]めば} 、 よく なります よ 。', 'Si te tomas esta medicina, te pondrás bien.'], ['時間[じかん] が なければ 、 タクシー で 行[い]きましょう 。', 'Si no hay tiempo, vamos en taxi.'], ['天気[てんき] が {よければ} 、 山[やま] に 登[のぼ]ります 。', 'Si hace buen tiempo, subiremos a la montaña.']],
          err: ['«いければ» ✗ → よければ.', '«行くば» ✗ → 行けば.']
        },
        {
          t: 'なら: «si es así / en cuanto a…»', str: 'N / [forma breve] + なら',
          exp: '**なら** retoma algo que ha dicho el interlocutor (o la situación) y da un consejo u opinión sobre ello: «si es eso lo que…, entonces…».',
          ex: [['京都[きょうと] へ 行[い]きたい んです が 。 ── 京都[きょうと] {なら} 、 秋[あき] が いい です よ 。', 'Quiero ir a Kioto. — Si es a Kioto, el otoño es la mejor época.'], ['パソコン を 買[か]う なら 、 あの 店[みせ] が 安[やす]い です よ 。', 'Si vas a comprar un ordenador, aquella tienda es barata.']],
          err: ['Usar なら sin que haya una propuesta o tema previo.']
        },
        {
          t: 'Comparación de las condicionales',
          exp: `| forma | matiz | ¿admite petición/deseo detrás? |
|---|---|---|
| **と** | consecuencia automática, habitual | no |
| **‑ば** | condición necesaria, hipotética | sí, si el primer verbo no es de acción (安ければ買いたい) |
| **‑たら** | la más versátil; «cuando / si» | sí |
| **なら** | retoma un tema; consejo | sí |

Ante la duda, **‑たら** es la opción más segura en la conversación.`,
          ex: [['春[はる] に {なる} と 、 暖[あたた]かく なります 。', 'Cuando llega la primavera, hace calor.'], ['駅[えき] に {着[つ]いたら} 、 電話[でんわ] して ください 。', 'Cuando llegues a la estación, llámame.'], ['ここ を 押[お]せば 、 ドア が 開[あ]きます 。', 'Si aprietas aquí, se abre la puerta.']],
          err: ['«駅に着くと、電話してください» ✗ → 着いたら.']
        }
      ],
      sum: ['‑ば: 行けば, 食べれば, 高ければ, よければ, ‑なければ.', 'なら: retomar un tema y aconsejar.', 'と (automático) · ば (condición) · たら (versátil) · なら (tema).'],
      quiz: [
        ['Forma ‑ば de 来る:', ['来れば', '来ば', '来るば', '来たば'], 0, '来る → 来れば (くれば).', null, 0],
        ['Forma ‑ば de いい:', ['よければ', 'いければ', 'いいば', 'よいば'], 0, 'いい se conjuga desde よい: よければ.', null, 0],
        ['A dice «Quiero comprar una cámara». B responde «Si es una cámara, esa tienda es buena»:', ['カメラなら、あの店がいいですよ。', 'カメラと、あの店がいいですよ。', 'カメラば、あの店がいいですよ。', 'カメラたら、あの店がいいですよ。'], 0, 'なら retoma el tema del interlocutor.', null, 1],
        ['¿Cuál admite una petición detrás sin problema?', ['‑たら', 'と', 'Ninguna', 'Solo ば'], 0, '‑たら es la más versátil.', null, 2]
      ]
    },
    {
      id: 'c3u2l2', t: '‑ば…ほど y concesivas', tem: ['c3.13', 'c3.3', 'c3.19'],
      obj: ['Expresar «cuanto más…, más…» con ‑ば…ほど.', 'Expresar concesión con ‑ても / ‑でも.', 'Usar でも «incluso».'],
      pts: [
        {
          t: '‑ば…ほど: cuanto más…, más…', str: 'V‑ば V(dic.) ほど\nAdj‑ければ Adj‑い ほど',
          exp: 'Se repite el mismo verbo o adjetivo: primero en ‑ば y luego en forma básica + **ほど**. Recuerda también **ほど** + negativo («no tan… como»), visto en el curso 2.',
          ex: [['練習[れんしゅう] すれば する {ほど} 上手[じょうず] に なります 。', 'Cuanto más practicas, mejor lo haces.'], ['魚[さかな] は 新[あたら]しければ 新[あたら]しい ほど おいしい です 。', 'El pescado, cuanto más fresco, más rico.'], ['日本語[にほんご] は 勉強[べんきょう] すれば する ほど おもしろく なります 。', 'Cuanto más estudias japonés, más interesante se vuelve.'], ['今年[ことし] の 夏[なつ] は 去年[きょねん] {ほど} 暑[あつ]くない 。', 'Este verano no hace tanto calor como el pasado.', '-']],
          err: ['Usar dos verbos distintos: «すればなるほど» ✗.']
        },
        {
          t: '‑ても / ‑でも: aunque', str: 'V‑ても / Adj‑くても / N・Adj‑な でも',
          exp: 'Concesión: «aunque…, por mucho que…». Con interrogativos: **何回読んでも** (por muchas veces que lo lea), **いくら〜ても** (por mucho que).',
          ex: [['何回[なんかい] {読[よ]んでも} わかりません 。', 'Por muchas veces que lo leo, no lo entiendo.', '-'], ['雨[あめ] でも 、 試合[しあい] は あります 。', 'Aunque llueva, hay partido.'], ['いくら 高[たか]くても 、 この 時計[とけい] が ほしい です 。', 'Por muy caro que sea, quiero este reloj.']],
          err: ['«わかりませんでも» ✗: el ‑ても va en el primer verbo.']
        },
        {
          t: 'でも «incluso» y で de causa',
          exp: '**N + でも** = «incluso, hasta» (子供でもわかります). **N + で** puede expresar **causa** con sustantivos de sucesos: 病気で休みました, 事故で電車が遅れました.',
          ex: [['この 問題[もんだい] は 子供[こども] {でも} わかります 。', 'Este problema lo entiende hasta un niño.'], ['かぜ {で} 学校[がっこう] を 休[やす]みました 。', 'Falté a clase por un resfriado.'], ['事故[じこ] で 電車[でんしゃ] が 遅[おく]れました 。', 'El tren se retrasó por un accidente.']],
          err: ['«かぜから休みました» ✗ → かぜで休みました.']
        }
      ],
      sum: ['V‑ば V ほど = cuanto más…, más…', 'V‑ても / いくら〜ても / 何回〜ても.', 'N でも = incluso; N で = por (causa).'],
      quiz: [
        ['«Cuanto más lo pienso, menos lo entiendo»:', ['考えれば考えるほどわかりません。', '考えたら考えるほどわかりません。', '考えれば考えればわかりません。', '考えるほど考えればわかりません。'], 0, 'V‑ば + V(dic.) + ほど.', null, 0],
        ['«Faltó al trabajo por enfermedad»:', ['病気で会社を休みました。', '病気から会社を休みました。', '病気に会社を休みました。', '病気でも会社を休みました。'], 0, 'で de causa con sustantivos.', null, 2],
        ['«Aunque sea domingo, trabajo»:', ['日曜日でも働きます。', '日曜日ても働きます。', '日曜日だから働きます。', '日曜日なら働きません。'], 0, 'N + でも = aunque sea.', null, 1]
      ]
    },
    {
      id: 'c3u2l3', t: 'Probabilidad, predicción y consejo', tem: ['c3.6', 'c3.5', 'c3.28', 'c3.35'],
      obj: ['Expresar posibilidad con かもしれません.', 'Predecir con でしょう / だろう.', 'Aconsejar con ‑たほうがいいです.'],
      pts: [
        {
          t: 'かもしれません: quizá', str: '[forma breve] かもしれません\n(Adj‑な / N: sin だ)',
          exp: '**かもしれません** (informal かもしれない, coloquial かも) = «puede que, quizá» (≈ 50 %). Menos seguro que **でしょう** (≈ 70‑80 %).',
          ex: [['午後[ごご] から 雨[あめ] が 降[ふ]る {かもしれません} 。', 'Puede que llueva a partir de la tarde.'], ['あの 人[ひと] は 先生[せんせい] かもしれません 。', 'Quizá esa persona sea el profesor.'], ['道[みち] が こんで いる から 、 遅[おく]れる かもしれない 。', 'Como hay atasco, puede que lleguemos tarde. (informal)']],
          err: ['«先生だかもしれません» ✗ → 先生かもしれません.']
        },
        {
          t: 'でしょう / だろう: predicción',
          exp: '**でしょう** (cortés) / **だろう** (forma breve, escrito o masculino) expresan una predicción bastante segura. Se combinan a menudo con **たぶん** y **きっと**. **だろうと思います** suaviza la opinión.',
          ex: [['あした は {たぶん} 晴[は]れる でしょう 。', 'Mañana probablemente hará sol.'], ['彼[かれ] は きっと 来[く]る {だろう} 。', 'Seguro que él vendrá. (escrito)']],
          err: ['Usar でしょう para hablar de las acciones propias: «私は行くでしょう» suena raro.']
        },
        {
          t: '‑たほうがいいです / ‑ないほうがいいです',
          exp: 'Consejo directo: **V‑たほうがいいです** («deberías…») y **V‑ないほうがいいです** («mejor no…»). Para recomendar con más suavidad: **〜たらどうですか** («¿y si…?»).',
          ex: [['熱[ねつ] が ある なら 、 病院[びょういん] へ {行[い]った} ほう が いい です よ 。', 'Si tienes fiebre, deberías ir al médico.'], ['夜[よる] 遅[おそ]く 一人[ひとり] で 歩[ある]かない ほう が いい です 。', 'Mejor no andes solo de noche.', '-'], ['先生[せんせい] に 聞[き]いたら どう です か 。', '¿Y si se lo preguntas al profesor?', '?']],
          err: ['Usar ‑たほうがいい con un superior: suena a lección; mejor 〜たらいかがですか.']
        }
      ],
      sum: ['かもしれません = quizá (Adj‑な / N sin だ).', 'でしょう / だろう = predicción.', 'V‑たほうがいい / V‑ないほうがいい / 〜たらどうですか.'],
      quiz: [
        ['«Puede que mañana no venga»:', ['あしたは来ないかもしれません。', 'あしたは来ないだかもしれません。', 'あしたは来ませんかもしれません。', 'あしたは来ないでしょうかもしれません。'], 0, 'Forma breve + かもしれません.', null, 0],
        ['«Mejor no comas demasiado»:', ['食べすぎないほうがいいです。', '食べすぎたほうがいいです。', '食べすぎないでほうがいいです。', '食べすぎなかったほうがいいです。'], 0, 'V‑ないほうがいい.', null, 2],
        ['¿Cuál expresa más seguridad?', ['でしょう', 'かもしれません', 'かも', 'Las tres igual'], 0, 'でしょう > かもしれません.', null, 1]
      ]
    }
  ]
});
JP.reading('c3u2', {
  t: 'Consejos para estudiar kanji', es: 'Cuanto más estudias kanji, más interesantes se vuelven. Pero por mucho que los escribas, si no los repasas, los olvidas. Si quieres memorizarlos, es mejor leer mucho. Si es para principiantes, recomiendo los libros de cuentos para niños. Puede que al principio sean difíciles, pero si sigues, seguro que mejoras.',
  jp: ['漢字[かんじ] は 勉強[べんきょう] すれば する ほど おもしろく なります 。', 'でも 、 何回[なんかい] 書[か]いても 、 復習[ふくしゅう] しなければ 忘[わす]れて しまいます 。', '覚[おぼ]えたい なら 、 たくさん 読[よ]んだ ほう が いい です 。', '初級[しょきゅう] の 人[ひと] なら 、 子供[こども] の 本[ほん] が いい と 思[おも]います 。', '最初[さいしょ] は 難[むずか]しい かもしれません が 、 続[つづ]ければ きっと 上手[じょうず] に なる でしょう 。'],
  q: [['¿Qué pasa si no repasas, según el texto?', ['Olvidas los kanji', 'Aprendes más rápido', 'No pasa nada', 'Escribes mejor'], 0, '復習しなければ忘れてしまいます.'], ['¿Qué recomienda a los principiantes?', ['Libros infantiles', 'Periódicos', 'Novelas', 'Diccionarios'], 0, '子供の本がいい.'], ['¿Qué expresa かもしれません en la última frase?', ['Que quizá sea difícil al principio', 'Que es seguro que es fácil', 'Una orden', 'Un deseo'], 0, 'かもしれません = quizá.']]
});

/* ============================ UNIDAD 3 ============================ */
JP.addUnit('c3', {
  id: 'c3u3', title: 'Causa, razón y tiempo',
  desc: '‑て de causa, ので, し; ‑ながら, うちに, あいだ(に); ばかり; ‑ないで; raíz + かた.',
  lessons: [
    {
      id: 'c3u3l1', t: 'Causa y razón: ‑て, ので, し', tem: ['c3.7', 'c3.20', 'c3.16', 'c3.30', 'c3.34'],
      obj: ['Expresar causa con la forma ‑て.', 'Dar razones educadas con ので.', 'Enumerar razones con し.'],
      pts: [
        {
          t: '‑て / ‑くて / ‑で de causa',
          exp: 'La forma ‑て puede indicar **causa** cuando la segunda parte es un **sentimiento o estado** no controlado (sorpresa, alegría, imposibilidad…). Detrás **no** puede ir una orden, una petición o una intención.',
          ex: [['ニュース を {聞[き]いて} 、 びっくり しました 。', 'Me sorprendí al oír la noticia.'], ['問題[もんだい] が 難[むずか]しくて 、 わかりません でした 。', 'El problema era tan difícil que no lo entendí.', 'pn'], ['家族[かぞく] に 会[あ]えなくて 、 さびしい です 。', 'Me siento solo porque no puedo ver a mi familia.']],
          err: ['«暑くて、窓を開けてください» ✗: detrás de la causa con ‑て no va una petición → 暑いので、窓を開けてください.']
        },
        {
          t: 'ので: razón objetiva y educada', str: '[forma breve] ので\n(Adj‑な / N: 〜なので)',
          exp: '**ので** («como, ya que») presenta la razón de forma **suave y objetiva**; es preferible a から para disculparse o pedir permiso. Con adjetivos ‑な y sustantivos: **静かなので, 雨なので**.',
          ex: [['用事[ようじ] が ある {ので} 、 お先[さき] に 失礼[しつれい] します 。', 'Como tengo un asunto, me voy antes, con permiso.'], ['雨[あめ] な ので 、 試合[しあい] は 中止[ちゅうし] です 。', 'Como llueve, el partido se suspende.'], ['頭[あたま] が 痛[いた]い ので 、 早[はや]く 帰[かえ]っても いい です か 。', 'Como me duele la cabeza, ¿puedo irme antes?', '?']],
          cmp: '**から**: razón subjetiva, más directa (opiniones, órdenes). **ので**: razón objetiva y más educada.',
          err: ['«雨だので» ✗ → 雨なので.']
        },
        {
          t: 'し: enumerar razones', str: '[forma breve] し、[forma breve] し、…',
          exp: '**し** enumera **varias razones** o características, dejando entender que hay más: «además… y encima…». Suele cerrar con **それに** o con la conclusión.',
          ex: [['この 店[みせ] は 安[やす]い {し} 、 おいしい し 、 よく 来[き]ます 。', 'Este local es barato, está rico… así que vengo a menudo.'], ['駅[えき] から 遠[とお]い し 、 部屋[へや] も 狭[せま]い し 、 この アパート は ちょっと … 。', 'Está lejos de la estación, la habitación es pequeña… este piso, no sé…'], ['きょう は 雨[あめ] だ し 、 寒[さむ]い し 、 出[で]かけたくない 。', 'Hoy llueve, hace frío… no me apetece salir.']],
          err: ['«安いでし» ✗ → 安いし.']
        }
      ],
      sum: ['‑て causal + sentimiento / estado (sin peticiones).', 'ので = razón educada (〜なので).', 'し…し = varias razones.'],
      quiz: [
        ['«Como tengo fiebre, ¿puedo faltar mañana?»', ['熱があるので、あした休んでもいいですか。', '熱があって、あした休んでもいいですか。', '熱があるし、あした休んでもいいですか。', '熱だので、あした休んでもいいですか。'], 0, 'Para pedir permiso, ので.', null, 1],
        ['«Me alegré al recibir tu carta»:', ['手紙をもらって、うれしかったです。', '手紙をもらったので、うれしいでした。', '手紙をもらうし、うれしかったです。', '手紙をもらって、うれしいください。'], 0, '‑て causal + sentimiento.', null, 0],
        ['«Como es tranquilo…»: 静か＿＿ので', ['な', 'だ', 'の', '—'], 0, 'Adj‑な + なので.', null, 1]
      ]
    },
    {
      id: 'c3u3l2', t: 'Expresiones de tiempo: ‑ながら, うちに, あいだ(に)', tem: ['c3.1', 'c3.9'],
      obj: ['Hacer dos acciones a la vez con ‑ながら.', 'Distinguir あいだ y あいだに.', 'Usar うちに («mientras todavía…»).'],
      pts: [
        {
          t: '‑ながら: mientras', str: 'V(raíz ‑ます) ながら V2',
          exp: 'Dos acciones **simultáneas** del mismo sujeto. La acción principal es la segunda. También expresa una situación prolongada: 働きながら大学に通っています (estudiar mientras trabajas).',
          ex: [['音楽[おんがく] を {聞[き]きながら} 勉強[べんきょう] します 。', 'Estudio mientras escucho música.'], ['歩[ある]きながら 電話[でんわ] を しないで ください 。', 'No hables por teléfono mientras andas.', '-'], ['アルバイト を し ながら 大学[だいがく] に 通[かよ]って います 。', 'Voy a la universidad mientras trabajo a tiempo parcial.']],
          err: ['Usar ながら con sujetos distintos: «母が料理しながら、私はテレビを見ました» ✗ → 間.']
        },
        {
          t: 'あいだ / あいだに', str: 'V‑ている / N の + あいだ(に)',
          exp: '**あいだ** = «durante todo el tiempo que» (la otra acción dura todo el periodo). **あいだに** = «en algún momento durante» (la otra acción es puntual).',
          ex: [['夏休[なつやす]み の {間[あいだ]} 、 ずっと 国[くに] に いました 。', 'Durante todas las vacaciones estuve en mi país.'], ['母[はは] が 寝[ね]て いる 間[あいだ] に 、 ケーキ を 作[つく]りました 。', 'Mientras mi madre dormía, hice un pastel.'], ['留守[るす] の 間[あいだ] に 、 友達[ともだち] が 来[き]ました 。', 'Mientras estaba fuera, vino un amigo.']],
          err: ['«夏休みの間に、ずっと…» ✗: ずっと exige 間 sin に.']
        },
        {
          t: 'うちに: mientras todavía…', str: 'V‑ている / V‑ない / Adj / N の + うちに',
          exp: '**うちに** = «aprovechando que todavía…, antes de que cambie»: 若いうちに (mientras eres joven), 暗くならないうちに (antes de que oscurezca).',
          ex: [['若[わか]い {うちに} 、 いろいろ な 国[くに] へ 行[い]きたい です 。', 'Mientras soy joven, quiero ir a muchos países.'], ['暗[くら]く ならない うちに 、 帰[かえ]りましょう 。', 'Volvamos antes de que oscurezca.'], ['熱[あつ]い うちに 、 どうぞ 。', 'Tómatelo mientras está caliente.']],
          err: ['Confundir うちに con あいだに: うちに implica que la situación va a cambiar.']
        },
        {
          t: 'Repaso: とき y ‑てから',
          exp: 'Recuerda: **[forma breve] + とき** (cuando…) y **V‑てから** (después de…). En el curso 3 se profundiza en el **tiempo verbal** dentro de とき: 行くとき (antes de ir / de camino) frente a 行ったとき (una vez allí).',
          ex: [['日本[にほん] へ {行[い]く} とき 、 空港[くうこう] で 本[ほん] を 買[か]いました 。', 'Al ir a Japón, compré un libro en el aeropuerto (antes de salir).'], ['日本[にほん] へ 行[い]った とき 、 友達[ともだち] に 会[あ]いました 。', 'Cuando fui a Japón, vi a un amigo (estando allí).']],
          err: ['Usar 行ったとき para algo ocurrido antes de salir.']
        }
      ],
      sum: ['V(raíz)ながら = mientras (mismo sujeto).', '間 (todo el periodo) / 間に (en un momento del periodo).', 'うちに = mientras todavía / antes de que.', '行くとき / 行ったとき.'],
      quiz: [
        ['«Comer mientras veo la tele»:', ['テレビを見ながら食べます。', 'テレビを見るながら食べます。', 'テレビを見てながら食べます。', 'テレビを見たながら食べます。'], 0, 'Raíz ‑ます + ながら.', null, 0],
        ['«Mientras estaba de viaje, me robaron»: 旅行の＿＿、どろぼうに入られました。', ['間に', '間', 'うちで', 'ながら'], 0, 'Acción puntual dentro del periodo: 間に.', null, 1],
        ['«Cómetelo antes de que se enfríe»:', ['冷めないうちに食べてください。', '冷めるうちに食べてください。', '冷めないながら食べてください。', '冷めない間食べてください。'], 0, 'V‑ないうちに = antes de que.', null, 2]
      ]
    },
    {
      id: 'c3u3l3', t: 'ばかり, しか, ‑ないで y raíz + かた', tem: ['c3.14', 'c3.27', 'c3.9'],
      obj: ['Decir que algo acaba de ocurrir con ‑たばかり.', 'Hacer algo sin hacer otra cosa con ‑ないで.', 'Formar «la manera de…» con raíz + かた.'],
      pts: [
        {
          t: '‑たばかり / N ばかり',
          exp: '**V‑たばかりです** = «acabar de…» (desde el punto de vista del hablante, aunque haya pasado algo de tiempo). **N ばかり** = «solo, no hacer más que» (crítica): 肉ばかり食べる. Recuerda **しか + negativo** (curso 2).',
          ex: [['日本[にほん] へ {来[き]た} ばかり です 。', 'Acabo de llegar a Japón.'], ['さっき 食[た]べた ばかり です 。', 'Acabo de comer hace un momento.'], ['弟[おとうと] は ゲーム {ばかり} して います 。', 'Mi hermano pequeño no hace más que jugar a videojuegos.'], ['財布[さいふ] に 五百円[ごひゃくえん] しか ありません 。', 'En la cartera solo tengo quinientos yenes.', '-']],
          err: ['«来るばかり» ✗ para «acabar de llegar» → 来たばかり.']
        },
        {
          t: '‑ないで + verbo: sin hacer', str: 'V‑ないで V2',
          exp: '**‑ないで** + verbo = «(hacer V2) sin (hacer V1)» o «en lugar de V1, V2».',
          ex: [['砂糖[さとう] を {入[い]れないで} コーヒー を 飲[の]みます 。', 'Tomo el café sin azúcar.'], ['きのう は 朝[あさ]ごはん を 食[た]べないで 学校[がっこう] へ 行[い]きました 。', 'Ayer fui a clase sin desayunar.'], ['日曜日[にちようび] は どこ も 行[い]かないで 、 うち で 休[やす]みました 。', 'El domingo, en vez de salir, descansé en casa.']],
          cmp: '**‑ないでください** (no haga…) / **‑ないで + verbo** (sin hacer…).',
          err: ['«砂糖を入れなくて飲みます» ✗ en este sentido → 入れないで.']
        },
        {
          t: 'Raíz + かた: la manera de…', str: 'V(raíz ‑ます) + 方[かた]',
          exp: '**Raíz + 方** = «manera de, cómo»: 読み方 (lectura), 作り方 (receta), 使い方 (modo de uso), 行き方 (cómo ir). Es un sustantivo: el objeto va con **の**: 漢字**の**読み方.',
          ex: [['この 漢字[かんじ] の {読[よ]み方[かた]} を 教[おし]えて ください 。', 'Dime cómo se lee este kanji, por favor.'], ['すし の 作[つく]り方[かた] が わかりません 。', 'No sé cómo se hace el sushi.', '-'], ['駅[えき] まで の 行[い]き方[かた] を 聞[き]きました 。', 'Pregunté cómo ir a la estación.']],
          err: ['«漢字を読み方» ✗ → 漢字の読み方.']
        }
      ],
      sum: ['V‑たばかり = acabar de; N ばかり = no hacer más que.', 'V‑ないで V2 = sin hacer.', 'Raíz + 方 = manera de (〜の読み方).'],
      quiz: [
        ['«Acabo de empezar a estudiar japonés»:', ['日本語の勉強を始めたばかりです。', '日本語の勉強を始めるばかりです。', '日本語の勉強を始めばかりです。', '日本語の勉強を始めてばかりです。'], 0, 'V‑た + ばかり.', null, 0],
        ['«Salí sin paraguas»:', ['傘を持たないで出かけました。', '傘を持たなくて出かけました。', '傘を持たないでください出かけました。', '傘を持ってないで出かけました。'], 0, '‑ないで + verbo = sin hacer.', null, 1],
        ['«¿Cómo se usa esta máquina?» → この機械の＿＿を教えてください。', ['使い方', '使う方', '使って方', '使った方'], 0, 'Raíz ‑ます + 方.', null, 2]
      ]
    }
  ]
});
JP.reading('c3u3', {
  t: 'Un día en la vida de Ana', es: 'Ana acaba de llegar a Japón. Trabaja en una cafetería mientras va a la escuela de japonés. Como la cafetería está cerca de la estación, hay muchos clientes y está muy ocupada. Pero los compañeros son amables, el sueldo es bueno… así que está contenta. Mientras es joven, quiere hacer muchas cosas.',
  jp: ['アナ さん は 日本[にほん] へ 来[き]た ばかり です 。', '日本語[にほんご] 学校[がっこう] に 通[かよ]い ながら 、 喫茶店[きっさてん] で アルバイト を して います 。', '喫茶店[きっさてん] は 駅[えき] の 近[ちか]く に ある ので 、 客[きゃく] が 多[おお]くて 、 とても 忙[いそが]しい です 。', 'でも 、 店[みせ] の 人[ひと] は 親切[しんせつ] だ し 、 給料[きゅうりょう] も いい し 、 アナ さん は 満足[まんぞく] して います 。', '若[わか]い うちに 、 いろいろ な こと を したい と 思[おも]って います 。'],
  q: [['¿Qué hace Ana además de trabajar?', ['Va a la escuela de japonés', 'Viaja', 'Trabaja en otra tienda', 'Nada'], 0, '日本語学校に通いながら…'], ['¿Por qué está ocupada la cafetería?', ['Porque está cerca de la estación', 'Porque es barata', 'Porque es nueva', 'Porque hay pocos empleados'], 0, '駅の近くにあるので、客が多くて…'], ['¿Qué expresa し…し en el texto?', ['Varias razones por las que está contenta', 'Una condición', 'Una orden', 'Un orden temporal'], 0, 'し enumera razones.']]
});

/* ============================ UNIDAD 4 ============================ */
JP.addUnit('c3', {
  id: 'c3u4', title: 'Verbos en pareja, favores y matices',
  desc: 'Transitivos e intransitivos, ‑ています de estado, ‑てもらう / ‑ていただく, の y こと, adjetivo/adverbio, indefinidos, adverbios y enlaces.',
  lessons: [
    {
      id: 'c3u4l1', t: 'Verbos transitivos e intransitivos', tem: ['c3.22', 'c3.25', 'c3.36'],
      obj: ['Reconocer las parejas de verbos transitivos e intransitivos.', 'Describir estados resultantes con intransitivo + ‑ています.'],
      pts: [
        {
          t: 'Parejas de igual raíz',
          exp: `| intransitivo (が) | transitivo (を) | |
|---|---|---|
| ドアが**開く** | ドアを**開ける** | abrirse / abrir |
| ドアが**閉まる** | ドアを**閉める** | cerrarse / cerrar |
| 電気が**つく** | 電気を**つける** | encenderse / encender |
| 電気が**消える** | 電気を**消す** | apagarse / apagar |
| 授業が**始まる** | 授業を**始める** | empezar / empezar algo |
| 車が**止まる** | 車を**止める** | pararse / parar |
| 皿が**割れる** | 皿を**割る** | romperse / romper |
| 物が**落ちる** | 物を**落とす** | caerse / dejar caer |
| 人が**入る** | 物を**入れる** | entrar / meter |
| 人が**出る** | 物を**出す** | salir / sacar |

El **intransitivo** describe lo que ocurre (sujeto con が); el **transitivo**, lo que alguien hace a algo (objeto con を). Los verbos japoneses se agrupan además en verbos de **movimiento** (行く, 来る), **voluntad** (食べる), **percepción** (見える, 聞こえる) y **estado** (ある, いる, できる).`,
          ex: [['ドア が {開[あ]きました} 。', 'Se abrió la puerta.'], ['ドア を {開[あ]けました} 。', 'Abrí la puerta.'], ['九時[くじ] に 授業[じゅぎょう] が 始[はじ]まります 。', 'La clase empieza a las nueve.'], ['先生[せんせい] が 授業[じゅぎょう] を {始[はじ]めます} 。', 'El profesor empieza la clase.']],
          err: ['«ドアを開きました» como transitivo: en este nivel, 開ける.', '«授業を始まります» ✗ → 授業が始まります.']
        },
        {
          t: 'Intransitivo + ‑ています: estado resultante', str: 'N が V(intrans.)‑て います',
          exp: 'Con verbos intransitivos de cambio, **‑ています** describe el **estado resultante** que se observa: 窓が開いています = «la ventana está abierta».',
          ex: [['窓[まど] が {開[あ]いて} います 。', 'La ventana está abierta.'], ['コップ が 割[わ]れて います 。', 'El vaso está roto.'], ['電気[でんき] が {ついて} います よ 。', 'La luz está encendida.'], ['財布[さいふ] が 落[お]ちて います 。', 'Hay una cartera caída en el suelo.']],
          err: ['«窓を開いています» ✗ → 窓が開いています.']
        }
      ],
      sum: ['Intransitivo (が): 開く, 閉まる, 始まる, 割れる…', 'Transitivo (を): 開ける, 閉める, 始める, 割る…', 'Intransitivo + ‑ています = estado resultante.'],
      quiz: [
        ['«La luz está apagada»:', ['電気が消えています。', '電気を消しています。', '電気が消しています。', '電気を消えています。'], 0, 'Estado: intransitivo 消える + ‑ています.', null, 1],
        ['«Paré el coche»:', ['車を止めました。', '車が止まりました。', '車を止まりました。', '車が止めました。'], 0, 'Acción voluntaria: transitivo 止める con を.', null, 0],
        ['Pareja correcta (intransitivo / transitivo):', ['落ちる / 落とす', '落とす / 落ちる', '落ちる / 落ちす', '落とる / 落とす'], 0, '落ちる (caerse) / 落とす (dejar caer).', null, 0]
      ]
    },
    {
      id: 'c3u4l2', t: 'Favores (II): ‑てもらいます / ‑ていただきます', tem: ['c3.8', 'c3.23', 'c3.26'],
      obj: ['Recibir favores de superiores con ‑ていただきます.', 'Pedir favores con ‑てもらえませんか / ‑ていただけませんか.', 'Repasar ‑ています de hábito.'],
      pts: [
        {
          t: '‑ていただきます', str: '(私は) 先生に V‑て いただきました。',
          exp: '**‑ていただきます** es la versión **humilde** de ‑てもらいます: se usa cuando el favor lo hace un **superior** (profesor, jefe, cliente). Paralelamente, **‑てくださいます** es la versión respetuosa de ‑てくれます.',
          ex: [['先生[せんせい] に 作文[さくぶん] を {直[なお]して} いただきました 。', 'El profesor me corrigió la redacción.'], ['部長[ぶちょう] が 駅[えき] まで 送[おく]って くださいました 。', 'El director me acompañó hasta la estación.'], ['友達[ともだち] に 写真[しゃしん] を 撮[と]って もらいました 。', 'Un amigo me hizo una foto.']],
          err: ['«先生に直してもらいました» no es incorrecto, pero con un profesor es mejor ‑ていただきました.']
        },
        {
          t: 'Pedir favores con cortesía', str: 'V‑て もらえませんか → V‑て いただけませんか',
          exp: 'Escala de cortesía: ‑て → ‑てください → ‑てくれませんか → ‑てもらえませんか → **‑ていただけませんか** (la más educada de este nivel).',
          ex: [['この 字[じ] を 読[よ]んで {もらえません} か 。', '¿Podrías leerme esta letra?', '?'], ['すみません 、 もう 一度[いちど] 説明[せつめい] して いただけません か 。', 'Disculpe, ¿podría explicarlo otra vez?', '?']],
          err: ['Pedir con ‑てくれ a un desconocido: muy brusco.']
        },
        {
          t: 'Repaso: ‑ています de hábito',
          exp: 'Recuerda que **‑ています** expresa también acciones **repetidas o habituales** durante un periodo: 毎週テニスをしています, 毎朝牛乳を飲んでいます.',
          ex: [['毎週[まいしゅう] 日曜日[にちようび] に テニス を {して} います 。', 'Juego al tenis todos los domingos.'], ['毎朝[まいあさ] 新聞[しんぶん] を 読[よ]んで います 。', 'Leo el periódico todas las mañanas.']],
          err: ['Confundir hábito con acción en curso: el contexto (毎朝, 毎週) lo aclara.']
        }
      ],
      sum: ['‑ていただく (de superiores) / ‑てくださる (superior me hace).', '‑ていただけませんか = petición muy educada.', '‑ています = hábito.'],
      quiz: [
        ['«El profesor me prestó un libro» (respetuoso):', ['先生が本を貸してくださいました。', '先生が本を貸してあげました。', '先生に本を貸してくださいました。', '先生が本を貸していただきました。'], 0, 'Superior hace favor: ‑てくださる con が.', null, 0],
        ['La petición más educada:', ['書いていただけませんか。', '書いてくれませんか。', '書いてください。', '書いてもらえる？'], 0, '‑ていただけませんか.', null, 1],
        ['«Recibí ayuda del jefe»:', ['部長に手伝っていただきました。', '部長が手伝っていただきました。', '部長に手伝ってくださいました。', '部長を手伝っていただきました。'], 0, 'Quien hace el favor va con に en ‑ていただく.', null, 0]
      ]
    },
    {
      id: 'c3u4l3', t: 'Sustantivar con の y こと; adjetivo y adverbio', tem: ['c3.12', 'c3.16', 'c3.10', 'c3.19', 'c3.18'],
      obj: ['Sustantivar con の y con こと.', 'Elegir adjetivo o adverbio de la misma raíz.', 'Usar Nになる / Nにする.', 'Repasar indefinidos e interrogativo + も.'],
      pts: [
        {
          t: 'の y こと para sustantivar', str: 'V(breve) の が 好き / 上手 / 早い…\nV(breve) の を 見る / 聞く / 忘れる\nV(breve) こと です / こと が できる',
          exp: 'Tanto **の** como **こと** convierten una oración en sustantivo. **の** se prefiere con verbos de **percepción** (見る, 聞く) y con 好き, 上手, 早い, 忘れる; **こと** es obligatorio con **です** (趣味は〜ことです), **ことができる** y **ことがある**.',
          ex: [['漢字[かんじ] を 書[か]く {の} が 好[す]き です 。', 'Me gusta escribir kanji.'], ['子供[こども] たち が 遊[あそ]んで いる の を 見[み]ました 。', 'Vi a los niños jugando.'], ['宿題[しゅくだい] を 出[だ]す の を 忘[わす]れました 。', 'Me olvidé de entregar los deberes.'], ['私[わたし] の 夢[ゆめ] は 世界[せかい] を 旅行[りょこう] する {こと} です 。', 'Mi sueño es viajar por el mundo.']],
          err: ['«趣味は読むのです» ✗ → 読むことです.', '«走っている人のことを見ました» ✗ → 走っている人を見ました / 走っているのを見ました.']
        },
        {
          t: 'Adjetivo o adverbio de la misma raíz',
          exp: '**上手な** (adjetivo, delante de un sustantivo) / **上手に** (adverbio, delante de un verbo); **きれいな** / **きれいに**; **早い** / **早く**. Recuerda: **N に なる** (llegar a ser) y **N に する** (elegir, decidir: コーヒーにします «tomaré café»).',
          ex: [['マリア さん は {上手[じょうず]な} 歌手[かしゅ] です 。', 'María es una buena cantante.'], ['マリア さん は 歌[うた] を {上手[じょうず]に} 歌[うた]います 。', 'María canta bien.'], ['飲[の]み物[もの] は 何[なに] に します か 。 ── コーヒー {に} します 。', '¿Qué vas a tomar? — Tomaré café.']],
          err: ['«上手な歌います» ✗ → 上手に歌います.']
        },
        {
          t: 'Repaso: interrogativo + か / + も + negativo',
          exp: '**何か** (algo) / **何も〜ない** (nada); **だれか** / **だれも〜ない**; **どこか** / **どこも〜ない** (o どこへも). Con otras partículas: **だれにも**, **どこにも**.',
          ex: [['冷蔵庫[れいぞうこ] に 何[なに] {も} ありません 。', 'No hay nada en la nevera.', '-'], ['だれ か に 聞[き]いて みましょう 。', 'Preguntémosle a alguien.'], ['この こと は だれ に も 言[い]わないで ください 。', 'No se lo digas a nadie.', '-']],
          err: ['«何もあります» ✗: 何も exige negativo.']
        },
        {
          t: 'ね exclamativo y でも «incluso» (repaso)',
          exp: 'ね al final puede expresar **admiración o sentimiento compartido**: きれいですね (¡qué bonito!). Recuerda también **でも** = incluso: 子供でもできます.',
          ex: [['わあ 、 きれい です {ね} 。', '¡Uy, qué bonito!'], ['この 料理[りょうり] は 初心者[しょしんしゃ] でも 作[つく]れます 。', 'Este plato lo puede hacer incluso un principiante.']],
          err: ['Usar よ en lugar de ね para compartir una impresión: «きれいですよ» informa, no comparte.']
        }
      ],
      sum: ['の: percepción, 好き, 忘れる; こと: 〜ことです, ことができる.', '上手な + N / 上手に + V; N にする = elegir.', '何か / 何も + neg.; だれにも, どこにも.'],
      quiz: [
        ['«Oí a alguien cantar»:', ['だれかが歌っているのを聞きました。', 'だれかが歌っていることを聞きました。', 'だれも歌っているのを聞きました。', 'だれかが歌っていたを聞きました。'], 0, 'Percepción: の.', null, 0],
        ['«Mi afición es nadar»:', ['趣味は泳ぐことです。', '趣味は泳ぐのです。', '趣味は泳ぎです。', '趣味は泳ぐです。'], 0, '〜ことです.', null, 0],
        ['«Escribe con letra bonita»: 字を＿＿書いてください。', ['きれいに', 'きれいな', 'きれいく', 'きれいで'], 0, 'Adverbio delante del verbo.', null, 1],
        ['«Pediré el menú A»:', ['Aランチにします。', 'Aランチがします。', 'Aランチをなります。', 'Aランチになります。'], 0, 'N にする = elegir.', null, 1]
      ]
    },
    {
      id: 'c3u4l4', t: 'Adverbios, enlaces, のに de propósito y citas', tem: ['c3.29', 'c3.30', 'c3.20', 'c3.17', 'c3.34'],
      obj: ['Usar los adverbios del nivel.', 'Enlazar con それで, それに, ところで.', 'Expresar propósito con のに.', 'Citar con と.'],
      pts: [
        {
          t: 'Adverbios del nivel',
          exp: '**ずっと** (todo el tiempo), **きちんと** (como es debido), **はっきり** (claramente), **直接**[ちょくせつ] (directamente), **ぜったいに** (sin falta / jamás + neg.), **たしか** (si no recuerdo mal), **やっと** (por fin), **別々**[べつべつ]**に** (por separado), **きっと** (seguro). Cantidad: **たいてい** (normalmente), **ずいぶん** (bastante, mucho), **かなり** (bastante), **ほとんど** (casi todo / casi nada + neg.). Tiempo: **さっき** (hace un rato), **このごろ** (últimamente), **たまに** (de vez en cuando).',
          ex: [['{やっと} 宿題[しゅくだい] が 終[お]わりました 。', '¡Por fin he terminado los deberes!'], ['たしか 田中[たなか] さん は 大阪[おおさか] の 出身[しゅっしん] です 。', 'Si no recuerdo mal, el señor Tanaka es de Osaka.'], ['会計[かいけい] は {別々[べつべつ]} に お願[ねが]い します 。', 'Cuentas separadas, por favor.'], ['週末[しゅうまつ] は たいてい うち に います 。', 'Los fines de semana normalmente estoy en casa.'], ['お酒[さけ] は ほとんど 飲[の]みません 。', 'Casi no bebo alcohol.', '-'], ['たまに 映画[えいが] を 見[み]に 行[い]きます 。', 'De vez en cuando voy al cine.']],
          err: ['«ほとんど飲みます» ✗ para «casi no bebo»: ほとんど + negativo.']
        },
        {
          t: 'Enlaces: それで, それに, ところで, し',
          exp: '**それで** (por eso, y entonces), **それに** (además), **ところで** (por cierto — cambia de tema), **それから** (después; además), **し** (enumerar razones).',
          ex: [['電車[でんしゃ] が 止[と]まりました 。 {それで} 、 遅[おく]れました 。', 'El tren se paró. Por eso llegué tarde.'], ['この 部屋[へや] は 広[ひろ]い です 。 それに 、 駅[えき] から 近[ちか]い です 。', 'Esta habitación es amplia. Además, está cerca de la estación.'], ['ところで 、 来週[らいしゅう] の パーティー に 行[い]きます か 。', 'Por cierto, ¿vas a la fiesta de la semana que viene?', '?']],
          err: ['Usar ところで para continuar el mismo tema: sirve para cambiarlo.']
        },
        {
          t: 'のに de propósito / と de cita', str: 'V(dic.) のに 使う／いい／便利だ／かかる',
          exp: '**V(dic.) + のに** = «para (hacer)» con 使う, いい, 便利, 必要, かかる: はさみは紙を切るのに使います. (Ojo: のに de **contrariedad**, «a pesar de que», se verá en el curso 4.) Recuerda también **と** para citar: あした来ると言いました.',
          ex: [['この はさみ は 紙[かみ] を 切[き]る {のに} 使[つか]います 。', 'Estas tijeras se usan para cortar papel.'], ['この かばん は 旅行[りょこう] に 行[い]く のに 便利[べんり] です 。', 'Este bolso es práctico para ir de viaje.'], ['家[いえ] を 建[た]てる のに 三[さん]千万円[ぜんまんえん] かかりました 。', 'Construir la casa costó treinta millones de yenes.'], ['田中[たなか] さん は あした 来[く]る {と} 言[い]いました 。', 'El señor Tanaka dijo que vendría mañana.']],
          err: ['«紙を切るためのに» ✗.']
        }
      ],
      sum: ['やっと, たしか, 別々に, たいてい, ほとんど+neg., たまに…', 'それで / それに / ところで.', 'V(dic.) のに 使う・便利・かかる = para.', 'と + 言う = citar.'],
      quiz: [
        ['«Por fin ha llegado la primavera»:', ['やっと春になりました。', 'たしか春になりました。', 'たまに春になりました。', 'ほとんど春になりました。'], 0, 'やっと = por fin.', null, 0],
        ['Para cambiar de tema se usa…', ['ところで', 'それで', 'それに', 'だから'], 0, 'ところで = por cierto.', null, 1],
        ['«Este diccionario es útil para estudiar kanji»:', ['この辞書は漢字を勉強するのに便利です。', 'この辞書は漢字を勉強するのを便利です。', 'この辞書は漢字を勉強するので便利です。', 'この辞書は漢字を勉強しのに便利です。'], 0, 'V(dic.) + のに + 便利.', null, 2]
      ]
    }
  ]
});
JP.reading('c3u4', {
  t: 'Un mensaje al profesor', es: 'Profesor Yamada: Gracias por corregir mi redacción el otro día. Por cierto, ¿podría explicarme otra vez la diferencia entre 開く y 開ける? Al leer el libro de texto no la entendí del todo. Además, la clase de ayer era a las nueve, ¿verdad? Lo siento, pero se paró el tren y por eso llegué tarde. Un saludo, Ana.',
  jp: ['山田[やまだ] 先生[せんせい]', 'この 間[あいだ] は 作文[さくぶん] を 直[なお]して いただいて 、 ありがとう ございました 。', 'ところで 、 「 開[あ]く 」 と 「 開[あ]ける 」 の 違[ちが]い を もう 一度[いちど] 説明[せつめい] して いただけません か 。 教科書[きょうかしょ] を 読[よ]んだ の です が 、 よく わからなかった んです 。', 'それから 、 きのう の 授業[じゅぎょう] は たしか 九時[くじ] から でした ね 。 電車[でんしゃ] が 止[と]まって いて 、 それで 遅[おく]れて しまいました 。 すみません でした 。', 'アナ'],
  q: [['¿Por qué da las gracias Ana?', ['Porque el profesor le corrigió la redacción', 'Porque le prestó un libro', 'Porque la llevó a la estación', 'Porque aprobó'], 0, '作文を直していただいて….'], ['¿Qué le pide?', ['Que le explique otra vez la diferencia entre 開く y 開ける', 'Que cambie la hora de la clase', 'Que le preste un libro', 'Que la llame'], 0, '違いをもう一度説明していただけませんか.'], ['¿Por qué llegó tarde?', ['Porque se paró el tren', 'Porque se durmió', 'Porque estaba enferma', 'Porque se perdió'], 0, '電車が止まっていて、それで遅れて….']]
});
