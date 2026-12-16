/* Curso 2 — unidades 4 a 6 */

/* ============================ UNIDAD 4 ============================ */
JP.addUnit('c2', {
  id: 'c2u4', title: 'Comparar, cambiar y describir',
  desc: 'Comparativos y superlativos, なります, adverbios a partir de adjetivos, は y が, だけ / しか, oraciones de relativo.',
  lessons: [
    {
      id: 'c2u4l1', t: 'Comparativos y superlativos', tem: ['c2.1', 'c2.17', 'c2.19', 'c2.22'],
      obj: ['Comparar dos cosas con より y のほうが.', 'Preguntar «¿cuál de los dos?» con AとBとどちらが.', 'Expresar el superlativo con 〜で〜がいちばん.', 'Usar ほど en comparaciones negativas.'],
      pts: [
        {
          t: 'A は B より 〜', str: 'A は B より Adj です。',
          exp: '**より** = «que» en una comparación. Se marca el elemento con el que se compara. El adjetivo **no cambia** (no existe «más» como palabra obligatoria; se puede añadir もっと).',
          ex: [['東京[とうきょう] は 大阪[おおさか] {より} 大[おお]きい です 。', 'Tokio es más grande que Osaka.'], ['きょう は きのう より 寒[さむ]い です 。', 'Hoy hace más frío que ayer.'], ['電車[でんしゃ] は バス より 速[はや]い です 。', 'El tren es más rápido que el autobús.']],
          err: ['«東京は大阪よりもっと大きいです» no es incorrecto, pero もっと no es necesario.', 'Poner より detrás del primer término: 東京より大阪は大きい cambia el sentido.']
        },
        {
          t: 'AとBとどちらが〜 / Aのほうが〜', str: 'A と B と どちらが Adj ですか。\n── A の ほうが Adj です。',
          exp: 'Para preguntar **cuál de dos** se usa **どちら** (informal どっち). Se responde con **〜のほうが** («A es más…»). Si son iguales: **どちらも**.',
          ex: [['コーヒー と 紅茶[こうちゃ] と {どちら} が 好[す]き です か 。', '¿Qué te gusta más, el café o el té?', '?'], ['コーヒー の {ほう} が 好[す]き です 。', 'Me gusta más el café.'], ['夏[なつ] と 冬[ふゆ] と どちら が 好[す]き です か 。 ── どちら も 好[す]き です 。', '¿Prefieres verano o invierno? — Me gustan los dos.']],
          err: ['Usar どれ para dos opciones: どれ es para tres o más.']
        },
        {
          t: 'Superlativo: 〜で〜がいちばん', str: '[ámbito] で [elemento] が いちばん Adj です。',
          exp: '**いちばん** («el número uno», «lo más») forma el superlativo. El **ámbito** se marca con **で** y el elemento destacado con **が**. Pregunta: 〜で 何[なに]／どこ／だれ／いつ が いちばん〜ですか. En registro escrito se usa también **もっとも**.',
          ex: [['日本[にほん] {で} 富士山[ふじさん] が いちばん 高[たか]い です 。', 'El Fuji es la montaña más alta de Japón.'], ['家族[かぞく] で だれ が いちばん 背[せ] が 高[たか]い です か 。', '¿Quién es el más alto de tu familia?', '?'], ['スポーツ で サッカー が {いちばん} 好[す]き です 。', 'De los deportes, el que más me gusta es el fútbol.'], ['一年[いちねん] で 八月[はちがつ] が もっとも 暑[あつ]い 。', 'Agosto es el mes más caluroso del año. (escrito)']],
          err: ['«日本の中に富士山がいちばん高い» ✗: el ámbito va con で (o の中で).']
        },
        {
          t: 'ほど + negativo / より «a partir de»', str: 'A は B ほど Adj‑くないです。',
          exp: '**ほど** + negativo = «no tan… como»: 大阪は東京ほど大きくないです. Además, **より** en registro formal puede significar «desde / a partir de» (九時より開始します), y **ほど** detrás de una cantidad = «aproximadamente» (一時間ほど).',
          ex: [['大阪[おおさか] は 東京[とうきょう] {ほど} 大[おお]きくない です 。', 'Osaka no es tan grande como Tokio.', '-'], ['会議[かいぎ] は 九時[くじ] より 始[はじ]めます 。', 'La reunión empieza a partir de las nueve. (formal)', 'f'], ['駅[えき] まで 十分[じゅっぷん] {ほど} かかります 。', 'Hasta la estación se tarda unos diez minutos.']],
          err: ['«東京ほど大きいです» ✗: ほど comparativo va con negativo.']
        }
      ],
      sum: ['A は B より Adj.', 'A と B と どちらが…? → A のほうが….', '〜で 〜が いちばん Adj (superlativo).', 'A は B ほど Adj‑くない (no tan… como).'],
      quiz: [
        ['«El metro es más barato que el taxi»:', ['地下鉄はタクシーより安いです。', 'タクシーは地下鉄より安いです。', '地下鉄はタクシーほど安いです。', '地下鉄よりタクシーは安いです。'], 0, 'より marca con qué se compara.', null, 0],
        ['Para preguntar «¿cuál de los dos?»', ['どちら', 'どれ', 'どこ', 'どう'], 0, 'どちら = cuál de dos; どれ = cuál de varios.', null, 1],
        ['«¿Cuál es la estación del año que más te gusta?»: 一年＿＿いつがいちばん好きですか。', ['で', 'に', 'は', 'が'], 0, 'El ámbito del superlativo va con で.', null, 2],
        ['«Este año no hace tanto calor como el pasado»:', ['今年は去年ほど暑くないです。', '今年は去年ほど暑いです。', '今年は去年より暑くないです。', '今年は去年のほうが暑いです。'], 0, 'ほど + negativo = no tan… como.', null, 3]
      ]
    },
    {
      id: 'c2u4l2', t: 'Cambios de estado (なります) y adverbios', tem: ['c2.16', 'c2.32'],
      obj: ['Expresar cambios con 〜くなります / 〜になります.', 'Formar adverbios a partir de adjetivos.'],
      pts: [
        {
          t: 'なります: llegar a ser', str: 'Adj‑い → ‑く なります\nAdj‑な / N → に なります',
          exp: '**なります** expresa un **cambio**: «volverse, ponerse, llegar a ser». Adjetivos ‑い: 寒い → **寒くなります**; adjetivos ‑な y sustantivos: 元気 → **元気になります**, 医者 → **医者になります**. いい → **よくなります**.',
          ex: [['だんだん {寒[さむ]く} なりました 。', 'Ha empezado a hacer frío poco a poco.'], ['日本語[にほんご] が 上手[じょうず] に なりました ね 。', 'Tu japonés ha mejorado mucho.'], ['将来[しょうらい] 、 医者[いしゃ] に {なりたい} です 。', 'En el futuro quiero ser médico.'], ['もう すぐ 春[はる] に なります 。', 'Pronto llegará la primavera.'], ['かぜ は よく なりました か 。', '¿Se te ha pasado el resfriado?', '?']],
          err: ['«寒いになります» ✗ → 寒くなります.', '«いくなります» ✗ → よくなります.']
        },
        {
          t: 'Adjetivo → adverbio: ‑く / ‑に', str: 'Adj‑い → ‑く + verbo\nAdj‑な → ‑に + verbo',
          exp: 'Para modificar un verbo: **早い → 早く** 起きる, **静か → 静かに** 話す, **上手 → 上手に** 書く. Es la misma forma que delante de なります.',
          ex: [['あした は {早[はや]く} 起[お]きます 。', 'Mañana me levantaré temprano.'], ['図書館[としょかん] で は {静[しず]かに} して ください 。', 'En la biblioteca estad en silencio, por favor.'], ['漢字[かんじ] を {きれいに} 書[か]いて ください 。', 'Escribe los kanji con buena letra.'], ['部屋[へや] を 明[あか]るく しました 。', 'He hecho la habitación más luminosa.']],
          cmp: '**〜くなります** (se vuelve así, cambio natural) / **〜くします** (lo hago así, cambio provocado).',
          err: ['«静かで話してください» ✗ → 静かに.']
        }
      ],
      sum: ['Adj‑い → ‑くなります; Adj‑な / N → になります; いい → よくなります.', 'Adverbio: ‑く / ‑に.', 'なります (cambio natural) ↔ します (cambio provocado).'],
      quiz: [
        ['«Me he puesto bien (de salud)»:', ['元気になりました。', '元気くなりました。', '元気でなりました。', '元気なりました。'], 0, '元気 es adjetivo ‑な → 元気になります.', null, 0],
        ['«Habla más despacio, por favor»:', ['もっとゆっくり話してください。', 'もっとゆっくりな話してください。', 'もっとゆっくりで話してください。', 'もっとゆっくりく話してください。'], 0, 'ゆっくり ya es adverbio.', null, 1],
        ['«Se ha hecho de noche y está oscuro»: 暗＿＿なりました。', ['く', 'に', 'いに', 'で'], 0, '暗い → 暗くなります.', null, 0]
      ]
    },
    {
      id: 'c2u4l3', t: 'は y が en la misma oración; AもBも; だけ y しか', tem: ['c2.18', 'c2.21', 'c2.23'],
      obj: ['Construir oraciones del tipo «A は B が Adj».', 'Usar AもBも con afirmativo y negativo.', 'Distinguir だけ y しか + negativo.'],
      pts: [
        {
          t: 'A は B が Adj です', str: 'Tema は  sujeto が  Adj です。',
          exp: 'Muchas descripciones se construyen con un **tema** (は) y un **sujeto** concreto (が): 象[ぞう]は鼻が長いです («el elefante tiene la trompa larga», literalmente «en cuanto al elefante, la trompa es larga»). Es muy frecuente para hablar de partes del cuerpo, capacidades y gustos.',
          ex: [['日本[にほん] 料理[りょうり] は すし {が} おいしい です 。', 'De la comida japonesa, lo que está rico es el sushi.'], ['マリア さん は 目[め] が 大[おお]きい です 。', 'María tiene los ojos grandes.'], ['この 町[まち] は 公園[こうえん] が 多[おお]い です 。', 'En esta ciudad hay muchos parques.'], ['私[わたし] は 頭[あたま] が 痛[いた]い です 。', 'Me duele la cabeza.']],
          err: ['«マリアさんの目は大きいです» es correcto, pero describe solo los ojos; «マリアさんは目が大きい» describe a María.']
        },
        {
          t: 'AもBも', str: 'A も B も 〜 (afirmativo / negativo)',
          exp: '**AもBも** = «tanto A como B» (afirmativo) o «ni A ni B» (negativo). Sustituye a は, が y を; las demás partículas se mantienen delante: **AにもBにも**.',
          ex: [['肉[にく] {も} 魚[さかな] も 好[す]き です 。', 'Me gustan tanto la carne como el pescado.'], ['ビール も ワイン も 飲[の]みません 。', 'No bebo ni cerveza ni vino.', '-'], ['京都[きょうと] に も 奈良[なら] に も 行[い]きました 。', 'Fui tanto a Kioto como a Nara.']],
          err: ['«肉もを食べます» ✗: も sustituye a を.']
        },
        {
          t: 'だけ y しか + negativo', str: 'N だけ  (afirmativo)\nN しか 〜ない (negativo)',
          exp: '**だけ** = «solo» (neutro). **しか** + **negativo** = «solo, nada más que» con sensación de **escasez** o insuficiencia.',
          ex: [['お金[かね] が 千円[せんえん] {しか} ありません 。', 'Solo tengo mil yenes (y no es suficiente).', '-'], ['お金[かね] が 千円[せんえん] {だけ} あります 。', 'Tengo solo mil yenes.'], ['日本語[にほんご] は ひらがな しか 読[よ]めません 。', 'En japonés solo sé leer hiragana.', '-'], ['五分[ごふん] だけ 待[ま]って ください 。', 'Espera solo cinco minutos, por favor.']],
          err: ['«千円しかあります» ✗: しか exige verbo negativo.']
        }
      ],
      sum: ['A は B が Adj (象は鼻が長い).', 'AもBも = tanto… como / ni… ni.', 'だけ = solo; しか + negativo = solo (escasez).'],
      quiz: [
        ['«Solo hay una silla (y faltan)»:', ['いすが一つしかありません。', 'いすが一つしかあります。', 'いすが一つだけありません。', 'いすが一つもありません。'], 0, 'しか + negativo expresa escasez.', null, 2],
        ['«No sé ni inglés ni francés»:', ['英語もフランス語もできません。', '英語もフランス語もできます。', '英語とフランス語ができません。', '英語もをフランス語もできません。'], 0, 'AもBも + negativo = ni… ni.', null, 1],
        ['«Tanaka tiene el pelo largo»:', ['田中さんは髪が長いです。', '田中さんが髪は長いです。', '田中さんは髪を長いです。', '田中さんに髪が長いです。'], 0, 'Tema は + sujeto が + adjetivo.', null, 0]
      ]
    },
    {
      id: 'c2u4l4', t: 'Oraciones de relativo', tem: ['c2.9'],
      obj: ['Describir un sustantivo con una oración delante.', 'Usar が dentro de la oración de relativo.'],
      pts: [
        {
          t: 'Oración + sustantivo', str: '[oración en forma breve] + N',
          exp: 'En japonés no existe «que» relativo: la oración (en **forma breve**) se coloca **delante** del sustantivo. あそこに立っている人 = «la persona que está de pie allí». Dentro de la relativa, el sujeto se marca con **が** (o の), nunca con は.',
          ex: [['あそこ に {立[た]って} いる 人[ひと] は 田中[たなか] さん です 。', 'La persona que está de pie allí es el señor Tanaka.'], ['これ は 母[はは] が 作[つく]った ケーキ です 。', 'Este es el pastel que hizo mi madre.'], ['きのう {見[み]た} 映画[えいが] は おもしろかった です 。', 'La película que vi ayer fue interesante.'], ['日本語[にほんご] を 教[おし]えて いる 先生[せんせい] は 大阪[おおさか] の 人[ひと] です 。', 'El profesor que enseña japonés es de Osaka.'], ['私[わたし] が 住[す]んで いる 町[まち] は 静[しず]か です 。', 'La ciudad en la que vivo es tranquila.']],
          err: ['«母は作ったケーキ» ✗ → 母が作ったケーキ.', '«作りましたケーキ» ✗: la relativa va en forma breve.']
        },
        {
          t: 'Relativas para concretar tiempo y lugar',
          exp: 'Las relativas sirven también para hablar de **tiempo** y **lugar**: 日本へ来た日 (el día que vine a Japón), 晩ごはんを食べる時間 (la hora de cenar), 生まれた所 (el lugar donde nací).',
          ex: [['ここ は 私[わたし] が 生[う]まれた {所[ところ]} です 。', 'Este es el lugar donde nací.'], ['朝[あさ]ごはん を 食[た]べる 時間[じかん] が ありません 。', 'No tengo tiempo para desayunar.', '-']],
          err: ['Usar で o に dentro de la relativa cuando el sustantivo ya es el lugar: «私がそこで生まれた所» ✗.']
        }
      ],
      sum: ['[forma breve] + N = relativa (sin «que»).', 'Sujeto de la relativa con が.', 'Sirve para personas, cosas, tiempo y lugar.'],
      quiz: [
        ['«El libro que compré ayer»:', ['きのう買った本', 'きのう買いました本', '本はきのう買った', 'きのう本を買った'], 0, 'Relativa en forma breve delante del sustantivo.', null, 0],
        ['«La persona que hizo esta foto»: この写真＿＿撮った人', ['を', 'は', 'が', 'に'], 0, 'Objeto de 撮る: を (写真を撮る).', null, 0],
        ['«El restaurante que conoce mi amigo»:', ['友達が知っているレストラン', '友達は知っているレストラン', '友達を知っているレストラン', '友達が知っていますレストラン'], 0, 'Sujeto de la relativa con が y verbo en forma breve.', null, 0]
      ]
    }
  ]
});
JP.reading('c2u4', {
  t: 'Mi ciudad', es: 'Vivo en Nara. Nara es más pequeña que Kioto, pero es una ciudad muy tranquila. Tiene muchos templos y en el parque hay ciervos. Lo que más me gusta de Nara es el parque de Nara. En otoño las hojas se ponen rojas y está precioso. Nara no es tan famosa como Kioto, pero recomiendo visitarla.',
  jp: ['私[わたし] は 奈良[なら] に 住[す]んで います 。', '奈良[なら] は 京都[きょうと] より 小[ちい]さい です が 、 とても 静[しず]かな 町[まち] です 。', 'お寺[てら] が 多[おお]くて 、 公園[こうえん] に は しか が います 。', '奈良[なら] で 私[わたし] が いちばん 好[す]きな 所[ところ] は 奈良[なら] 公園[こうえん] です 。 秋[あき] に は 葉[は] が 赤[あか]く なって 、 とても きれい です 。', '奈良[なら] は 京都[きょうと] ほど 有名[ゆうめい] じゃ ありません が 、 ぜひ 来[き]て ください 。'],
  q: [['Según el texto, ¿cómo es Nara comparada con Kioto?', ['Más pequeña y menos famosa', 'Más grande', 'Más ruidosa', 'Igual de famosa'], 0, '京都より小さい… 京都ほど有名じゃありません.'], ['¿Qué ocurre en otoño en el parque?', ['Las hojas se ponen rojas', 'Llueve mucho', 'Se van los ciervos', 'Cierra'], 0, '葉が赤くなって….'], ['¿Qué es lo que más le gusta al autor?', ['El parque de Nara', 'Los templos de Kioto', 'La comida', 'El tren'], 0, 'いちばん好きな所は奈良公園です.']]
});

/* ============================ UNIDAD 5 ============================ */
JP.addUnit('c2', {
  id: 'c2u5', title: 'Propósito, deseos de otros y condiciones',
  desc: 'Raíz + に + verbo de movimiento; ‑たがる / ほしがる; ‑たら, と, もし, ‑ても; とき; までに; を con verbos de movimiento.',
  lessons: [
    {
      id: 'c2u5l1', t: 'Ir a hacer algo y deseos de otras personas', tem: ['c2.2', 'c2.11', 'c2.41'],
      obj: ['Expresar el propósito de un desplazamiento.', 'Hablar de los deseos de otras personas con ‑たがる / ほしがる.', 'Aconsejar con 〜がいい.'],
      pts: [
        {
          t: 'Raíz + に + 行きます／来ます／帰ります', str: 'V(raíz ‑ます) に 行きます\nN(acción) に 行きます',
          exp: 'Para indicar **para qué** se va a algún sitio: raíz del verbo + **に** + verbo de movimiento. Con sustantivos de acción (買い物, 食事, 散歩) basta N + に.',
          ex: [['デパート へ 靴[くつ] を {買[か]いに} 行[い]きます 。', 'Voy a los grandes almacenes a comprar zapatos.'], ['日本[にほん] へ 日本語[にほんご] を 習[なら]い に 来[き]ました 。', 'Vine a Japón a aprender japonés.'], ['いっしょに 昼[ひる]ごはん を 食[た]べ に 行[い]きません か 。', '¿Vamos a comer juntos?', '?'], ['京都[きょうと] へ 花見[はなみ] に 行[い]きます 。', 'Voy a Kioto a ver los cerezos.']],
          err: ['«買うに行きます» ✗: se usa la raíz ‑ます (買い).']
        },
        {
          t: '‑たがる / ほしがる: deseos de una tercera persona', str: 'V‑たがって います\nN を ほしがって います',
          exp: 'En japonés no se afirma directamente lo que **otro** desea (‑たい, ほしい son para uno mismo o para preguntar). Para otra persona: **‑たがっています** («muestra deseos de») y **ほしがっています** («quiere tener»). Con estas formas el objeto va con **を**.',
          ex: [['弟[おとうと] は 車[くるま] を {ほしがって} います 。', 'Mi hermano pequeño quiere un coche.'], ['子供[こども] は 外[そと] で 遊[あそ]び たがって います 。', 'Los niños quieren jugar fuera.'], ['マリア さん は 日本[にほん] へ 行[い]き たがって います 。', 'María tiene ganas de ir a Japón.']],
          cmp: '**私は水が飲みたい** (yo) / **田中さんは水を飲みたがっています** (otro).',
          err: ['«田中さんは車がほしいです» suena raro: no puedes afirmar los sentimientos de otro.']
        },
        {
          t: '〜がいいです / 〜たほうがいいです: aconsejar',
          exp: '**N がいいです** = «mejor N, me quedo con N» al elegir. **V‑たほうがいいです** = «es mejor que…» (consejo); negativo **V‑ないほうがいいです**.',
          ex: [['飲[の]み物[もの] は 何[なに] が いい です か 。 ── お茶[ちゃ] が いい です 。', '¿Qué quieres de beber? — Mejor té.'], ['かぜ です か 。 早[はや]く 寝[ね]た {ほう} が いい です よ 。', '¿Estás resfriado? Es mejor que te acuestes pronto.'], ['あまり 無理[むり] を しない ほう が いい です 。', 'Mejor no te esfuerces demasiado.', '-']],
          err: ['«寝るほうがいい» no es incorrecto, pero para consejos se prefiere 寝たほうがいい.']
        }
      ],
      sum: ['Raíz + に + 行く/来る/帰る = ir a hacer.', 'Otros: ‑たがっています / ほしがっています (con を).', 'N がいい / V‑たほうがいい.'],
      quiz: [
        ['«Voy a la biblioteca a devolver un libro»:', ['図書館へ本を返しに行きます。', '図書館へ本を返すに行きます。', '図書館へ本を返して行きます。', '図書館で本を返しに行きます。'], 0, 'Raíz ‑ます + に + 行きます.', null, 0],
        ['«Mi hija quiere un perro»:', ['娘は犬をほしがっています。', '娘は犬がほしいです。', '娘は犬をほしいです。', '娘は犬がほしがります。'], 0, 'Tercera persona: ほしがっています con を.', null, 1],
        ['«Es mejor que vayas al médico»:', ['病院へ行ったほうがいいです。', '病院へ行ったらいいほうです。', '病院へ行くがいいです。', '病院へ行きたいです。'], 0, 'Consejo: V‑たほうがいいです.', null, 2]
      ]
    },
    {
      id: 'c2u5l2', t: 'Condiciones y concesiones: ‑たら, と, もし, ‑ても', tem: ['c2.10'],
      obj: ['Expresar condiciones con ‑たら y もし.', 'Expresar consecuencias automáticas con と.', 'Expresar concesión con ‑ても.'],
      pts: [
        {
          t: '‑たら: «si…, cuando…»', str: 'V‑たら、…\nAdj‑かったら / Adj‑な・N だったら',
          exp: '**‑たら** se forma añadiendo ら a la forma ‑た (行ったら, 高かったら, 暇だったら). Es la condicional más versátil: hipótesis («si…») o «cuando / una vez que…» en algo que seguro ocurrirá. **もし** al principio refuerza el sentido hipotético.',
          ex: [['もし 雨[あめ] が {降[ふ]ったら} 、 行[い]きません 。', 'Si llueve, no voy.', '-'], ['お金[かね] が あったら 、 世界[せかい] 旅行[りょこう] を したい です 。', 'Si tuviera dinero, querría viajar por el mundo.'], ['駅[えき] に 着[つ]いたら 、 電話[でんわ] して ください 。', 'Cuando llegues a la estación, llámame.'], ['{安[やす]かったら} 買[か]います 。', 'Si es barato, lo compro.'], ['暇[ひま] だったら 、 いっしょに 行[い]きません か 。', 'Si estás libre, ¿vamos juntos?', '?']],
          err: ['«安いたら» ✗ → 安かったら.']
        },
        {
          t: 'と: consecuencia natural', str: 'V(dic.) と、…',
          exp: '**と** (detrás de la forma de diccionario) expresa una consecuencia **automática o habitual**: «cada vez que / si… entonces siempre». Muy usado para indicaciones, máquinas y fenómenos naturales. **No** admite detrás órdenes, deseos ni invitaciones.',
          ex: [['この ボタン を {押[お]す} と 、 お茶[ちゃ] が 出[で]ます 。', 'Si pulsas este botón, sale el té.'], ['まっすぐ 行[い]く と 、 右[みぎ] に 銀行[ぎんこう] が あります 。', 'Si sigue recto, a la derecha hay un banco.'], ['春[はる] に なる と 、 桜[さくら] が 咲[さ]きます 。', 'Cuando llega la primavera, florecen los cerezos.']],
          cmp: '**‑たら** admite peticiones (着いたら電話してください). **と** no: «着くと電話してください» ✗.',
          err: ['«駅に着くと、電話してください» ✗ → 着いたら.']
        },
        {
          t: '‑ても / ‑くても / でも: aunque', str: 'V‑ても\nAdj‑い → ‑くても\nAdj‑な・N → でも',
          exp: '**‑ても** = «aunque, por mucho que». Se forma desde la forma ‑て + も.',
          ex: [['雨[あめ] が {降[ふ]っても} 、 行[い]きます 。', 'Aunque llueva, voy.'], ['高[たか]くても 、 買[か]いたい です 。', 'Aunque sea caro, lo quiero comprar.'], ['いくら 勉強[べんきょう] して も 、 覚[おぼ]えられません 。', 'Por mucho que estudio, no consigo memorizarlo.', '-'], ['日曜日[にちようび] でも 、 働[はたら]きます 。', 'Trabajo incluso los domingos.']],
          err: ['«高いても» ✗ → 高くても.']
        }
      ],
      sum: ['‑たら = si / cuando (versátil); もし refuerza la hipótesis.', 'V(dic.) と = consecuencia automática (sin peticiones detrás).', '‑ても / ‑くても / でも = aunque.'],
      quiz: [
        ['«Si giras a la izquierda, está la estación» (indicación):', ['左へ曲がると、駅があります。', '左へ曲がっても、駅があります。', '左へ曲がるたら、駅があります。', '左へ曲がって、駅があります。'], 0, 'Indicaciones: と.', null, 1],
        ['«Cuando termines, avísame»:', ['終わったら、教えてください。', '終わると、教えてください。', '終わっても、教えてください。', '終わるたら、教えてください。'], 0, 'Petición detrás: ‑たら, no と.', null, 1],
        ['«Aunque esté cansado, estudio»:', ['疲れても、勉強します。', '疲れたら、勉強します。', '疲れると、勉強します。', '疲れて、勉強します。'], 0, 'Concesión: ‑ても.', null, 2],
        ['«Si hace buen tiempo…»: 天気が＿＿＿、', ['よかったら', 'いいたら', 'よくたら', 'いかったら'], 0, 'いい → よかった → よかったら.', null, 0]
      ]
    },
    {
      id: 'c2u5l3', t: 'とき, までに, frecuencia y partículas con verbos de movimiento', tem: ['c2.12', 'c2.20', 'c2.21'],
      obj: ['Expresar «cuando…» con とき.', 'Distinguir まで y までに.', 'Expresar frecuencia con に.', 'Usar を con verbos de movimiento y に con 乗る, 入る, 会う.'],
      pts: [
        {
          t: '〜とき: cuando', str: 'V(breve) / Adj‑い / Adj‑な / N の + とき',
          exp: '**とき** («momento») funciona como un sustantivo: lo precede una oración en forma breve (como una relativa). Adj‑な → 暇な とき; N → 子供の とき.',
          ex: [['子供[こども] の {とき} 、 よく 海[うみ] で 泳[およ]ぎました 。', 'De niño nadaba a menudo en el mar.'], ['暇[ひま]な とき 、 何[なに] を します か 。', '¿Qué haces cuando tienes tiempo libre?', '?'], ['寝[ね]る とき 、 「 おやすみなさい 」 と 言[い]います 。', 'Al irse a dormir se dice «buenas noches».'], ['頭[あたま] が 痛[いた]い とき 、 この 薬[くすり] を 飲[の]みます 。', 'Cuando me duele la cabeza, tomo esta medicina.']],
          cmp: '**日本へ行くとき**, かばんを買いました (antes de ir, de camino) / **日本へ行ったとき**, かばんを買いました (estando ya allí).',
          err: ['«子供とき» ✗ → 子供のとき.', '«暇だとき» ✗ → 暇なとき.']
        },
        {
          t: 'まで y までに',
          exp: '**まで** = «hasta» (la acción dura hasta ese punto). **までに** = «antes de / como muy tarde» (fecha límite de una acción puntual).',
          ex: [['五時[ごじ] まで 働[はたら]きます 。', 'Trabajo hasta las cinco.'], ['金曜日[きんようび] {までに} レポート を 出[だ]して ください 。', 'Entregad el informe antes del viernes.'], ['十時[じゅうじ] までに 帰[かえ]ります 。', 'Volveré antes de las diez.']],
          err: ['«金曜日までレポートを出してください» ✗: entregar es puntual → までに.']
        },
        {
          t: 'Frecuencia con に',
          exp: 'Periodo + **に** + número de veces: 一週間**に**二回 = «dos veces por semana».',
          ex: [['一週間[いっしゅうかん] {に} 二回[にかい] ジム へ 行[い]きます 。', 'Voy al gimnasio dos veces por semana.'], ['一日[いちにち] に 三回[さんかい] 薬[くすり] を 飲[の]みます 。', 'Tomo la medicina tres veces al día.']],
          err: ['«一週間で二回» suena raro en este sentido.']
        },
        {
          t: 'を y に con verbos de movimiento',
          exp: `- **を** marca el **lugar que se abandona** (家を出ます, 電車を降ります) o **por donde se pasa** (道を歩きます, 公園を散歩します, 橋を渡ります).
- **に** marca el **lugar al que se entra o se sube**: 電車**に**乗ります, 部屋**に**入ります; y la persona con la que uno se encuentra: 友達**に**会います.`,
          ex: [['八時[はちじ] に 家[いえ] {を} 出[で]ました 。', 'Salí de casa a las ocho.'], ['毎朝[まいあさ] 公園[こうえん] を 散歩[さんぽ] します 。', 'Cada mañana paseo por el parque.'], ['新宿[しんじゅく] で 電車[でんしゃ] {に} 乗[の]ります 。', 'Cojo el tren en Shinjuku.'], ['次[つぎ] の 駅[えき] で バス を 降[お]ります 。', 'Me bajo del autobús en la próxima parada.'], ['駅[えき] で 友達[ともだち] {に} 会[あ]いました 。', 'Me encontré con un amigo en la estación.']],
          err: ['«電車を乗ります» ✗ → 電車に乗ります.', '«友達を会います» ✗ → 友達に会います.']
        }
      ],
      sum: ['[forma breve] / Adj‑な / N の + とき.', 'まで (hasta, duración) / までに (antes de, límite).', 'periodo に N回 = frecuencia.', '家を出る・道を歩く / 電車に乗る・友達に会う.'],
      quiz: [
        ['«Cuando era estudiante, vivía en Kioto»:', ['学生のとき、京都に住んでいました。', '学生とき、京都に住んでいました。', '学生なとき、京都に住んでいました。', '学生だとき、京都に住んでいました。'], 0, 'N + の + とき.', null, 0],
        ['«Devuélvelo antes del lunes»: 月曜日＿＿返してください。', ['までに', 'まで', 'から', 'に'], 0, 'Fecha límite: までに.', null, 1],
        ['«Me subo al autobús»:', ['バスに乗ります。', 'バスを乗ります。', 'バスで乗ります。', 'バスへ乗ります。'], 0, '乗る lleva に.', null, 3],
        ['«Cruzo el puente»:', ['橋を渡ります。', '橋に渡ります。', '橋で渡ります。', '橋が渡ります。'], 0, 'Lugar por donde se pasa: を.', null, 3]
      ]
    }
  ]
});
JP.reading('c2u5', {
  t: 'Indicaciones para llegar', es: 'Mañana es la fiesta en mi casa. Si vienes en tren, bájate en la estación de Midori. Sal por la salida norte y sigue recto; si giras a la derecha en el segundo cruce, a la izquierda hay una oficina de correos. Mi piso es el edificio blanco que está detrás de correos. Si no lo encuentras, llámame. Ven antes de las seis.',
  jp: ['あした は うち で パーティー です 。', '電車[でんしゃ] で 来[く]る とき は 、 みどり 駅[えき] で 降[お]りて ください 。', '北口[きたぐち] を 出[で]て 、 まっすぐ 行[い]って 、 二[ふた]つ目[め] の 交差点[こうさてん] を 右[みぎ] へ 曲[ま]がる と 、 左[ひだり] に 郵便局[ゆうびんきょく] が あります 。', '私[わたし] の アパート は 郵便局[ゆうびんきょく] の 後[うし]ろ に ある 白[しろ]い 建物[たてもの] です 。', 'わからなかったら 、 電話[でんわ] して ください 。 六時[ろくじ] までに 来[き]て ください ね 。'],
  q: [['¿En qué estación hay que bajarse?', ['En Midori', 'En Shinjuku', 'En la salida norte', 'No se dice'], 0, 'みどり駅で降りてください.'], ['¿Qué hay a la izquierda después de girar?', ['Una oficina de correos', 'Un banco', 'Un parque', 'El piso del autor'], 0, '左に郵便局があります.'], ['¿Qué hay que hacer si no se encuentra el piso?', ['Llamar por teléfono', 'Volver a la estación', 'Preguntar en correos', 'Esperar'], 0, 'わからなかったら、電話してください.'], ['¿Hasta cuándo hay que llegar?', ['Antes de las seis', 'A las seis en punto', 'Después de las seis', 'Hasta medianoche'], 0, '六時までに来てください.']]
});

/* ============================ UNIDAD 6 ============================ */
JP.addUnit('c2', {
  id: 'c2u6', title: 'Favores, tratamiento y comunicación',
  desc: '‑てあげる / ‑てもらう / ‑てくれる; tratamiento y ご〜; indefinidos e interrogativo + でも; adverbios y enlaces; empatía, relato y redacción.',
  lessons: [
    {
      id: 'c2u6l1', t: 'Hacer favores: ‑てあげます, ‑てもらいます, ‑てくれます', tem: ['c2.31'],
      obj: ['Expresar quién hace un favor a quién.', 'Agradecer acciones de otros con ‑てくれます.'],
      pts: [
        {
          t: 'Los tres verbos de favor',
          str: 'A は B に V‑て あげます (A hace a B)\nA は B に V‑て もらいます (A recibe de B)\nB は (私に) V‑て くれます (B me hace)',
          exp: `Igual que あげる/もらう/くれる con cosas (curso 1), con la forma ‑て expresan **favores**:
- **‑てあげます**: yo (o alguien) hago algo por otra persona. Con superiores suena condescendiente: mejor evitarlo.
- **‑てもらいます**: recibo el favor; quien lo hace va con **に**.
- **‑てくれます**: alguien me hace algo **a mí** (o a mi grupo). Expresa gratitud.`,
          ex: [['私[わたし] は 妹[いもうと] に 本[ほん] を {読[よ]んで} あげました 。', 'Le leí un libro a mi hermana pequeña.'], ['私[わたし] は 田中[たなか] さん に 駅[えき] まで 送[おく]って {もらいました} 。', 'El señor Tanaka me llevó (amablemente) a la estación.'], ['田中[たなか] さん が 傘[かさ] を 貸[か]して {くれました} 。', 'El señor Tanaka me prestó un paraguas.'], ['友達[ともだち] が 引[ひ]っ越[こ]し を 手伝[てつだ]って くれました 。', 'Un amigo me ayudó con la mudanza.']],
          err: ['«田中さんは私に傘を貸してあげました» ✗ → 貸してくれました.', 'Decir a tu profesor «持ってあげます»: suena paternalista; se usa お持ちします (curso 5).']
        },
        {
          t: 'Pedir favores: ‑てくれませんか / ‑てもらえませんか',
          exp: 'Para pedir algo con más cortesía que ‑てください: **‑てくれませんか** y, aún más suave, **‑てもらえませんか** / **‑ていただけませんか**.',
          ex: [['すみません 、 写真[しゃしん] を 撮[と]って {もらえません} か 。', 'Perdone, ¿podría hacernos una foto?', '?'], ['ちょっと 手伝[てつだ]って くれません か 。', '¿Me echas una mano?', '?']],
          err: ['Usar ‑てください con desconocidos para favores grandes: puede sonar exigente.']
        }
      ],
      sum: ['‑てあげる (hago por otro), ‑てもらう (recibo; el otro con に), ‑てくれる (me hacen).', 'Peticiones suaves: ‑てくれませんか / ‑てもらえませんか.'],
      quiz: [
        ['«Mi madre me hizo un jersey»:', ['母がセーターを作ってくれました。', '母がセーターを作ってあげました。', '母にセーターを作ってくれました。', '母はセーターを作ってもらいました。'], 0, 'Favor hacia mí: ‑てくれました.', null, 0],
        ['«Le pedí a Ken que me enseñara (y lo hizo)»:', ['ケンさんに教えてもらいました。', 'ケンさんが教えてもらいました。', 'ケンさんに教えてくれました。', 'ケンさんを教えてもらいました。'], 0, '‑てもらう: quien hace el favor va con に.', null, 0],
        ['La petición más cortés:', ['教えてもらえませんか。', '教えてください。', '教えて。', '教えてくれる？'], 0, '‑てもらえませんか es más suave que ‑てください.', null, 1]
      ]
    },
    {
      id: 'c2u6l2', t: 'Tratamiento, respeto e indefinidos', tem: ['c2.25', 'c2.24', 'c2.22', 'c2.37'],
      obj: ['Usar correctamente さん, さま, くん, ちゃん, 先生, みなさん.', 'Reconocer el prefijo de respeto ご〜 / お〜.', 'Usar indefinidos (どこか, なにか) e interrogativo + でも.', 'Preguntar duración y tipo con どのぐらい y どんな.'],
      pts: [
        {
          t: 'Tratamiento',
          exp: `| forma | uso |
|---|---|
| 〜さん | general, neutro (nunca para uno mismo) |
| 〜さま | muy respetuoso: clientes, cartas (お客様) |
| 〜くん | chicos, subordinados, compañeros más jóvenes |
| 〜ちゃん | niños, amigas íntimas, familia (cariñoso) |
| 先生[せんせい] | profesores, médicos, abogados; se usa en lugar del nombre |
| みなさん / みんな | todos (cortés / informal) |

Los japoneses suelen evitar あなた: se usa el **nombre + さん** o el cargo.`,
          ex: [['先生[せんせい] 、 質問[しつもん] が あります 。', 'Profesor, tengo una pregunta.'], ['みなさん 、 おはよう ございます 。', 'Buenos días a todos.'], ['お客様[きゃくさま] 、 こちら へ どうぞ 。', 'Señor cliente, por aquí, por favor.'], ['ゆき ちゃん 、 遊[あそ]ぼう 。', '¡Yuki, vamos a jugar!']],
          err: ['Decir tu propio nombre con さん: «マリアさんです» ✗.', 'Llamar a un desconocido あなた: suena distante o brusco.']
        },
        {
          t: 'Prefijos de respeto ご〜 / お〜',
          exp: 'Los prefijos **お〜** (palabras japonesas) y **ご〜** (palabras chino-japonesas) dan respeto o finura: お名前, お仕事, ご家族, ご住所, ご両親. No se usan para hablar de lo propio cuando se busca respeto (私の名前, 私の家族).',
          ex: [['お名前[なまえ] は ？', '¿Su nombre?', '?'], ['ご家族[かぞく] は お元気[げんき] です か 。', '¿Su familia está bien?', '?'], ['ここ に ご住所[じゅうしょ] を 書[か]いて ください 。', 'Escriba aquí su dirección, por favor.']],
          err: ['«私のご家族» ✗ → 私の家族.']
        },
        {
          t: 'Indefinidos: どこか, なにか, だれか / interrogativo + でも', str: 'interrogativo + か = algún\ninterrogativo + も + negativo = ningún\ninterrogativo + でも = cualquier',
          exp: `- **どこか** (algún sitio), **なにか** (algo), **だれか** (alguien), **いつか** (algún día).
- **どこも / なにも / だれも** + negativo = ningún sitio, nada, nadie (curso 1).
- **どこでも / なんでも / だれでも / いつでも** = cualquier sitio, cualquier cosa, cualquiera, cuando sea.`,
          ex: [['夏休[なつやす]み に どこ {か} へ 行[い]きました か 。', '¿Fuiste a algún sitio en vacaciones?', '?'], ['何[なに] か 飲[の]みたい です 。', 'Quiero beber algo.'], ['わからない こと は {何[なん]でも} 聞[き]いて ください 。', 'Preguntad cualquier cosa que no entendáis.'], ['いつ でも 遊[あそ]び に 来[き]て ください 。', 'Ven a visitarnos cuando quieras.']],
          err: ['Confundir なにか (algo) con なにも + negativo (nada).']
        },
        {
          t: 'どのぐらい y どんな',
          exp: '**どのぐらい** (o どのくらい) pregunta por **duración, distancia o cantidad**. **どんな** + N pregunta por el **tipo** o las características.',
          ex: [['家[いえ] から 会社[かいしゃ] まで {どのぐらい} かかります か 。', '¿Cuánto se tarda de casa a la empresa?', '?'], ['どんな 音楽[おんがく] が 好[す]き です か 。', '¿Qué tipo de música te gusta?', '?']],
          err: ['«どのぐらい音楽» ✗: para el tipo, どんな.']
        }
      ],
      sum: ['さん / さま / くん / ちゃん / 先生 / みなさん.', 'お〜 / ご〜 para lo del otro.', 'interrog. + か (algún) / + も neg. (ningún) / + でも (cualquier).', 'どのぐらい (cuánto tiempo/cantidad) / どんな (qué tipo).'],
      quiz: [
        ['«¿Hay alguien?»:', ['だれかいますか。', 'だれもいますか。', 'だれでもいますか。', 'だれがいませんか。'], 0, 'だれか = alguien.', null, 2],
        ['«Puedes llamar cuando quieras»:', ['いつでも電話してください。', 'いつか電話してください。', 'いつも電話してください。', 'いつも電話しないでください。'], 0, 'interrogativo + でも = cualquier.', null, 2],
        ['Para hablar con respeto de la familia del interlocutor:', ['ご家族', 'お家族', '家族さん', '家族様'], 0, '家族 es palabra chino-japonesa: ご家族.', null, 1],
        ['¿Cómo se llama a una niña pequeña llamada Hana con cariño?', ['はなちゃん', 'はなさま', 'はなくん', 'はな先生'], 0, 'ちゃん: niños y trato cariñoso.', null, 0]
      ]
    },
    {
      id: 'c2u6l3', t: 'Adverbios y enlaces del nivel', tem: ['c2.33', 'c2.34', 'c2.35', 'c2.36'],
      obj: ['Usar los adverbios comunes, de cantidad y de tiempo del curso.', 'Enlazar ideas con conectores.'],
      pts: [
        {
          t: 'Adverbios comunes',
          exp: '**たぶん** (probablemente, con でしょう), **きっと** (seguro que), **ぜひ** (sin falta), **いちども** + negativo (ni una vez), **とくに** (especialmente), **じつは** (la verdad es que…), **まっすぐ** (recto), **ゆっくり** (despacio, con calma), **みんなで** (todos juntos), **もちろん** (por supuesto), **ほんとうに** (de verdad).',
          ex: [['あした は {たぶん} 雨[あめ] でしょう 。', 'Mañana probablemente llueva.'], ['{きっと} 合格[ごうかく] します よ 。', 'Seguro que apruebas.'], ['すし を いちど も 食[た]べた こと が ありません 。', 'No he comido sushi ni una sola vez.', '-'], ['{じつは} 、 来月[らいげつ] 結婚[けっこん] します 。', 'La verdad es que me caso el mes que viene.'], ['みんな で 写真[しゃしん] を 撮[と]りましょう 。', 'Hagámonos una foto todos juntos.']],
          err: ['«いちども食べました» ✗: いちども exige negativo.']
        },
        {
          t: 'Adverbios de cantidad y de tiempo',
          exp: `- Cantidad: **ぜんぶ** (todo), **もう少し** (un poco más), **もう + contador** (otro/más: もう一つ, もう一度), **なかなか** + negativo (no… fácilmente).
- Tiempo: **もう** (ya), **もうすぐ** (pronto), **また** (otra vez), **ずっと** (todo el tiempo; con comparativos «mucho más»), **よく** (a menudo), **まず** (primero), **つぎに** (a continuación), **さいきん** (últimamente), **まだまだ** (aún queda mucho).`,
          ex: [['もう 一度[いちど] 言[い]って ください 。', 'Repítalo otra vez, por favor.'], ['バス が {なかなか} 来[き]ません 。', 'El autobús no acaba de llegar.', '-'], ['{もうすぐ} 夏休[なつやす]み です 。', 'Pronto son las vacaciones de verano.'], ['最近[さいきん] 、 よく 雨[あめ] が 降[ふ]ります ね 。', 'Últimamente llueve mucho, ¿verdad?'], ['日本語[にほんご] は まだまだ です 。', 'Mi japonés aún tiene mucho que mejorar.'], ['東京[とうきょう] は 大阪[おおさか] より ずっと 大[おお]きい です 。', 'Tokio es mucho más grande que Osaka.']],
          err: ['«なかなか来ます» ✗ en este sentido: なかなか + negativo = no acaba de.']
        },
        {
          t: 'Enlaces',
          exp: '**それから** (y después), **そして** (y además), **でも / しかし** (pero), **だから / それで** (por eso), **まず… つぎに… さいごに** (primero… a continuación… por último), **たとえば** (por ejemplo).',
          ex: [['まず 野菜[やさい] を 切[き]ります 。 {つぎに} 肉[にく] を 焼[や]きます 。', 'Primero se corta la verdura. A continuación se asa la carne.'], ['雨[あめ] が 降[ふ]って いました 。 {だから} 、 行[い]きません でした 。', 'Estaba lloviendo. Por eso no fui.', 'pn']],
          err: ['Empezar una frase escrita formal con でも: en textos formales, しかし.']
        }
      ],
      sum: ['たぶん, きっと, ぜひ, いちども+neg., じつは, もちろん…', 'もう一度, なかなか+neg., もうすぐ, ずっと, まだまだ…', 'まず → つぎに → さいごに; だから / それで.'],
      quiz: [
        ['«El autobús no acaba de llegar»: バスが＿＿来ません。', ['なかなか', 'もうすぐ', 'ずっと', 'ぜひ'], 0, 'なかなか + negativo.', null, 1],
        ['«Otra vez, por favor» (una vez más):', ['もう一度お願いします。', 'また一度お願いします。', 'まだ一度お願いします。', 'もう一回もお願いします。'], 0, 'もう + contador = una más.', null, 1],
        ['«Seguro que le gusta» (convicción):', ['きっと', 'たぶん', 'じつは', 'なかなか'], 0, 'きっと expresa convicción; たぶん, probabilidad.', null, 0]
      ]
    },
    {
      id: 'c2u6l4', t: 'Comunicar: empatía, ofrecer ayuda, relatar y redactar', tem: ['c2.39', 'c2.42', 'c2.43', 'c2.44', 'c2.38', 'c2.40'],
      obj: ['Reaccionar con sorpresa y empatía.', 'Ofrecer ayuda con ‑ましょうか.', 'Relatar experiencias y costumbres en orden.', 'Escribir un texto breve organizado.', 'Repasar los puntos fonéticos difíciles.'],
      pts: [
        {
          t: 'Sorpresa y empatía',
          exp: '**すごいですね** (¡qué bien! / ¡impresionante!), **よかったですね** (¡me alegro!), **ほんとうですか** (¿de verdad?), **それはいけませんね** (vaya, lo siento), **おだいじに** (que te mejores), **たいへんですね** (¡qué duro!).',
          ex: [['試験[しけん] に 合格[ごうかく] しました 。 ── {よかった} です ね 。', 'He aprobado el examen. — ¡Me alegro!'], ['かぜ を ひきました 。 ── それ は いけません ね 。 お大事[だいじ]に 。', 'Me he resfriado. — Vaya, lo siento. Que te mejores.'], ['え 、 ほんとう です か 。', '¿Eh? ¿De verdad?', '?']],
          err: ['Responder よかったですね a una mala noticia.']
        },
        {
          t: 'Ofrecer ayuda: ‑ましょうか', str: 'V‑ましょうか。',
          exp: '**‑ましょうか** ofrece ayuda: «¿quieres que…?». Respuestas: **ええ、お願いします** / **いいえ、けっこうです** (no, gracias).',
          ex: [['荷物[にもつ] を {持[も]ちましょう} か 。', '¿Le llevo el equipaje?', '?'], ['ええ 、 お願[ねが]い します 。', 'Sí, por favor.'], ['窓[まど] を 閉[し]めましょう か 。 ── いいえ 、 けっこう です 。', '¿Cierro la ventana? — No, gracias.']],
          cmp: '**‑ましょう** (hagámoslo, invitación) / **‑ましょうか** (¿lo hago yo?, ofrecimiento; o ¿lo hacemos?).',
          err: ['Confundir けっこうです (no, gracias) con un «sí».']
        },
        {
          t: 'Relatar y redactar',
          exp: `Para contar una experiencia o costumbre de forma ordenada:
1. **Situar**: いつ, どこで, だれと (先週の日曜日、家族と京都へ行きました).
2. **Ordenar** con まず / それから / つぎに / さいごに, ‑て, ‑てから, ‑たあとで.
3. **Valorar**: 楽しかったです, また行きたいと思います.

En la redacción se elige un estilo y se mantiene: **です/ます** (cartas, redacciones de clase) o **forma breve con だ/である** (diarios, ensayos). En 原稿用紙 se deja una casilla en blanco al empezar cada párrafo.`,
          ex: [['先週[せんしゅう] の 日曜日[にちようび] 、 家族[かぞく] と 京都[きょうと] へ 行[い]きました 。', 'El domingo pasado fui a Kioto con mi familia.', 'p'], ['{まず} 金閣寺[きんかくじ] を 見[み]て 、 それから 昼[ひる]ごはん を 食[た]べました 。', 'Primero vimos el Kinkakuji y después comimos.', 'p'], ['とても 楽[たの]しかった です 。 また 行[い]きたい と 思[おも]います 。', 'Fue muy divertido. Me gustaría volver.']],
          widget: 'genko',
          err: ['Mezclar です/ます y forma breve en el mismo texto.']
        },
        {
          t: 'Repaso de fonética',
          exp: 'Repasa los puntos difíciles del curso 1: **vocales largas** (おばさん / おばあさん, え / ええ), **consonantes dobles** (きて / きって), **ん** ante vocal (きんえん «kin‑en» ≠ きねん), **つ** (no «tsu» español), **ふ** (sin dientes), **ら** (r simple, nunca vibrante) y la diferencia entre **じゅう** y **じゆう**. Practica con la sección *Pronunciación → pares mínimos*.',
          ex: [['おばさん と おばあさん', 'tía / abuela', 'c'], ['来[き]て ください と 切[き]って ください', 'venga / corte', 'c'], ['十[じゅう] と 自由[じゆう]', 'diez / libertad', 'c']],
          err: ['Acortar las vocales largas: cambia el significado.']
        }
      ],
      dlgT: 'En el trabajo, el lunes por la mañana.',
      dlg: [['ケン', '週末[しゅうまつ] 、 何[なに] を しました か 。', '¿Qué hiciste el fin de semana?'], ['マリア', '富士山[ふじさん] に 登[のぼ]りました 。', 'Subí al monte Fuji.'], ['ケン', 'え 、 ほんとう です か 。 すごい です ね 。', '¿Eh, de verdad? ¡Qué pasada!'], ['マリア', 'でも 、 足[あし] が 痛[いた]く なりました 。', 'Pero me han empezado a doler las piernas.'], ['ケン', 'それ は たいへん です ね 。 かばん を 持[も]ちましょう か 。', '¡Vaya! ¿Te llevo la bolsa?'], ['マリア', 'ありがとう ございます 。 お願[ねが]い します 。', 'Muchas gracias. Sí, por favor.']],
      sum: ['すごいですね / よかったですね / お大事に / ほんとうですか.', 'V‑ましょうか = ¿quieres que lo haga?', 'Relato: situar → ordenar → valorar; un solo estilo.', 'Cuida vocales largas, consonantes dobles y ん.'],
      quiz: [
        ['Un amigo te dice que está enfermo. Respondes:', ['それはいけませんね。お大事に。', 'よかったですね。', 'すごいですね。', 'おめでとうございます。'], 0, 'Empatía ante una mala noticia.', null, 0],
        ['«¿Quieres que abra la ventana?»', ['窓を開けましょうか。', '窓を開けましょう。', '窓を開けてもいいです。', '窓を開けませんか。'], 0, '‑ましょうか = ofrecer ayuda.', null, 1],
        ['¿Qué respuesta rechaza amablemente un ofrecimiento?', ['いいえ、けっこうです。', 'ええ、お願いします。', 'はい、そうです。', 'どういたしまして。'], 0, 'けっこうです = no, gracias.', null, 1],
        ['En una redacción de clase en estilo です／ます…', ['Se mantiene です／ます en todo el texto', 'Se alterna con la forma breve', 'Se usa solo forma breve en los diálogos', 'Se evitan los enlaces'], 0, 'El estilo elegido se mantiene de principio a fin.', null, 2]
      ]
    }
  ]
});
JP.reading('c2u6', {
  t: 'Mi primer mes en Japón', es: 'Hace un mes que vine a Japón. Al principio no entendía nada y estaba muy preocupado. Pero mis vecinos son muy amables. La señora del piso de al lado me enseñó cómo separar la basura y el señor del piso de arriba me llevó al ayuntamiento. Un compañero del trabajo me presta libros de japonés. Ahora ya puedo ir de compras solo. Mi japonés aún tiene mucho que mejorar, pero lo voy a seguir intentando.',
  jp: ['日本[にほん] へ 来[き]て から 、 一[いっ]か月[げつ] に なりました 。', '最初[さいしょ] は 何[なに] も わからなくて 、 とても 心配[しんぱい] でした 。', 'でも 、 近所[きんじょ] の 人[ひと] が とても 親切[しんせつ] です 。 となり の おばさん が ごみ の 出[だ]し方[かた] を 教[おし]えて くれました 。 上[うえ] の 部屋[へや] の おじさん に 市役所[しやくしょ] へ 連[つ]れて 行[い]って もらいました 。', '会社[かいしゃ] の 友達[ともだち] は 日本語[にほんご] の 本[ほん] を 貸[か]して くれます 。', '今[いま] は 一人[ひとり] で 買[か]い物[もの] に 行[い]く こと が できます 。 日本語[にほんご] は まだまだ です が 、 これから も がんばります 。'],
  q: [['¿Quién le enseñó a separar la basura?', ['La vecina de al lado', 'El vecino de arriba', 'Un compañero de trabajo', 'Nadie'], 0, 'となりのおばさんがごみの出し方を教えてくれました.'], ['¿Qué hizo el vecino de arriba?', ['Lo llevó al ayuntamiento', 'Le prestó libros', 'Le enseñó japonés', 'Le hizo la compra'], 0, 'おじさんに市役所へ連れて行ってもらいました.'], ['¿Qué puede hacer ahora?', ['Ir de compras solo', 'Hablar japonés perfectamente', 'Trabajar en el ayuntamiento', 'Leer cualquier libro'], 0, '一人で買い物に行くことができます.'], ['¿Por qué usa ‑てくれました y ‑てもらいました?', ['Porque son favores que recibió y agradece', 'Porque son órdenes', 'Porque habla de sí mismo haciendo favores', 'Porque es lenguaje informal'], 0, 'Ambas formas expresan favores recibidos.']]
});
