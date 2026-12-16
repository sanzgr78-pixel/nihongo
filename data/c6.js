/* Curso 6 — B2.1 (Word: «Nivel intermedio B2.1») */
JP.addCourse({
  id: 'c6', n: 6, short: 'Curso 6', level: 'B2.1', jp: '中上級Ⅰ', title: 'Curso 6 · B2.1 — Nivel intermedio alto',
  sub: 'Word: Nivel intermedio B2.1',
  desc: 'Lenguaje escrito y niveles de registro, expresiones compuestas de tema, alcance y punto de vista (に関して, にわたって, にしては, かぎり…), matices de razonamiento y estrategias para colaborar en la conversación, con 172 kanji.'
});

/* ============================ UNIDAD 1 ============================ */
JP.addUnit('c6', {
  id: 'c6u1', title: 'Registro escrito y expresiones de tiempo',
  desc: 'Niveles de lenguaje; である; negativos arcaicos ‑ず, ‑ぬ, ‑まい; ‑まくる; ところ; ‑たとたん; ‑てはじめて; ‑かける; ‑てからでないと; たびに; repaso B1.2; しだい, 〜上, 向け, 際.',
  lessons: [
    {
      id: 'c6u1l1', t: 'Lenguaje escrito y negativos arcaicos', tem: ['c6.1', 'c6.23', 'c6.30'],
      obj: ['Adaptar el registro al interlocutor y al medio.', 'Reconocer ‑ず, ‑ぬ y ‑まい.', 'Entender ‑まくる.'],
      pts: [
        {
          t: 'Niveles de lenguaje',
          exp: `| nivel | rasgos | ejemplo |
|---|---|---|
| escrito formal | である, のである, であろう; ‑ず; enlaces escritos | 〜と考えられる |
| cortés (丁寧) | です/ます | 〜と思います |
| respetuoso / humilde | 尊敬語・謙譲語 | 〜と存じます |
| informal | forma breve, contracciones | 〜と思う／〜って感じ |

En textos escritos (informes, artículos) se elige **である** y se evitan contracciones, partículas omitidas y expresiones como けど, とか, すごく (→ が, など, 非常に).`,
          ex: [['この 問題[もんだい] は 早急[さっきゅう] に 解決[かいけつ] す{べき} で ある 。', 'Este problema debe resolverse con urgencia. (escrito)'], ['少子化[しょうしか] は 非常[ひじょう] に 深刻[しんこく]な 問題[もんだい] で ある と 考[かんが]えられる 。', 'Se considera que la baja natalidad es un problema muy grave. (escrito)']],
          err: ['Escribir «すごく深刻» en un informe → 非常に深刻.']
        },
        {
          t: '‑ず, ‑ぬ, ‑まい; ‑まくる',
          exp: '- **‑ず** = ‑ない en estilo escrito (知らず, せず). **‑ぬ** = ‑ない arcaico, aparece en expresiones fijas: 知らぬ間に (sin darse cuenta), 見知らぬ人 (un desconocido).\n- **‑まい** = negativo volitivo: «no volveré a…» (二度と行くまい) o «probablemente no» (雨は降るまい).\n- **Raíz + まくる** (coloquial) = hacer algo sin parar, a lo bestia: 食べまくる, 買いまくる.',
          ex: [['見知[みし]らぬ 人[ひと] に 声[こえ] を かけられた 。', 'Me habló un desconocido.'], ['知[し]らぬ 間[ま] に 寝[ね]て しまった 。', 'Me dormí sin darme cuenta.'], ['あんな 店[みせ] に は 二度[にど] と {行[い]くまい} 。', 'A esa tienda no vuelvo nunca más.', '-'], ['旅行[りょこう] 中[ちゅう] 、 おいしい もの を 食[た]べ{まくった} 。', 'Durante el viaje, me harté de comer cosas ricas. (coloquial)']],
          err: ['Usar ‑まい en una conversación cortés: suena literario.']
        }
      ],
      sum: ['Escrito: である, ‑ず, 非常に, など; sin contracciones.', '‑ぬ (知らぬ間に), ‑まい (no volveré a / probablemente no).', 'Raíz + まくる = sin parar (coloquial).'],
      quiz: [
        ['Equivalente escrito de 「すごく大切だけど、」:', ['非常に重要であるが、', 'すごく大切ですけど、', 'とても大切だけどさ、', 'すごく大事じゃん、'], 0, 'Escrito: 非常に, である, が.', null, 0],
        ['«No volveré a cometer ese error»:', ['同じ失敗は二度とするまい。', '同じ失敗は二度としまくる。', '同じ失敗は二度とせぬ間に。', '同じ失敗は二度とするべき。'], 0, '‑まい = no volveré a.', null, 1],
        ['¿Qué significa 知らぬ間に?', ['Sin darse cuenta', 'Sin saber leer', 'Antes de saberlo', 'Para saberlo'], 0, '‑ぬ = ‑ない: «en el intervalo en que no lo sabía».', null, 1]
      ]
    },
    {
      id: 'c6u1l2', t: 'Expresiones de tiempo: とたん, ‑てはじめて, ‑かける, ところだった', tem: ['c6.3', 'c6.20', 'c6.19', 'c6.22', 'c6.24'],
      obj: ['Expresar inmediatez con ‑たとたん.', 'Expresar «solo al…» con ‑てはじめて.', 'Expresar acciones a medias con ‑かける / ‑かけの.', 'Usar ‑たところ, ‑ところだった, ‑てからでないと y たびに.'],
      pts: [
        {
          t: '‑たとたん(に)', str: 'V‑た とたん(に)',
          exp: '«En el mismo instante en que…, (algo inesperado)». Lo segundo es un suceso **no controlado** por el hablante.',
          ex: [['家[いえ] を 出[で]た {とたん} 、 雨[あめ] が 降[ふ]って きた 。', 'Justo al salir de casa, empezó a llover.'], ['立[た]ち上[あ]がった とたん に 、 めまい が した 。', 'Nada más levantarme, me mareé.']],
          err: ['Usarlo con una acción voluntaria: «家に着いたとたん、電話しよう» ✗.']
        },
        {
          t: '‑てはじめて; ‑てからでないと',
          exp: '- **‑てはじめて** = «solo cuando / hasta que no…, no»: 子供を持ってはじめて親の苦労がわかった.\n- **‑てからでないと / ‑てからでなければ** = «si no es después de…, no»: 実物を見てからでないと決められない.',
          ex: [['病気[びょうき] に なって {はじめて} 健康[けんこう] の 大切[たいせつ]さ が わかった 。', 'Solo al enfermar comprendí lo importante que es la salud.'], ['社長[しゃちょう] に 相談[そうだん] して から で ない と 、 お返事[へんじ] できません 。', 'No puedo responderle hasta haberlo consultado con el presidente.', '-']],
          err: ['«病気になったはじめて» ✗ → 病気になってはじめて.']
        },
        {
          t: '‑かける / ‑かけの; ところ / ところだった; たびに',
          exp: '- **Raíz + かける** = empezar a / dejar a medias: 読みかけの本 (libro a medio leer), 食べかけのりんご.\n- **‑たところ** = al hacer… resultó (curso 5); **V(dic.) + ところだった** = «estuve a punto de (pero no)»: 遅れるところだった.\n- **V(dic.) / N の + たびに** = «cada vez que»: 会うたびに.',
          ex: [['机[つくえ] の 上[うえ] に 読[よ]み{かけ} の 本[ほん] が あった 。', 'Sobre la mesa había un libro a medio leer.'], ['もう 少[すこ]し で 電車[でんしゃ] に 乗[の]り遅[おく]れる {ところ} だった 。', 'Por poco pierdo el tren.'], ['この 歌[うた] を 聞[き]く {たびに} 、 学生[がくせい] 時代[じだい] を 思[おも]い出[だ]す 。', 'Cada vez que oigo esta canción, me acuerdo de mi época de estudiante.']],
          err: ['«遅れたところだった» ✗ → 遅れるところだった.']
        }
      ],
      sum: ['‑たとたん = justo al (suceso inesperado).', '‑てはじめて = solo al; ‑てからでないと = no sin antes.', 'Raíz + かけ(の); V + ところだった = por poco; たびに = cada vez que.'],
      quiz: [
        ['«Nada más abrir la puerta, saltó el gato»:', ['ドアを開けたとたん、猫が飛び出した。', 'ドアを開けるとたん、猫が飛び出した。', 'ドアを開けてとたん、猫が飛び出した。', 'ドアを開けたたびに、猫が飛び出した。'], 0, 'V‑た + とたん.', null, 0],
        ['«Por poco me olvido»:', ['忘れるところだった。', '忘れたところだった。', '忘れかけだった。', '忘れたとたんだった。'], 0, 'V(dic.) + ところだった.', null, 2],
        ['«Solo al vivir solo comprendí el trabajo de mi madre»:', ['一人暮らしをしてはじめて、母の苦労がわかった。', '一人暮らしをしたはじめて、母の苦労がわかった。', '一人暮らしをするたびに、母の苦労がわかった。', '一人暮らしをしかけて、母の苦労がわかった。'], 0, '‑てはじめて.', null, 1]
      ]
    },
    {
      id: 'c6u1l3', t: 'しだい, 〜上, 向け, 際 y repaso de B1.2', tem: ['c6.5', 'c6.2', 'c6.6'],
      obj: ['Usar しだい / しだいに, 〜上, 向け y 〜際に.', 'Repasar らしい, もの, っぱなし, おかげ / せい.'],
      pts: [
        {
          t: 'しだい / しだいに; 〜上; 向け; 際',
          exp: '- **Raíz + しだい** = «en cuanto»: 着きしだい連絡します. **N しだいだ** = «depende de»: 結果は努力しだいだ. **しだいに** = poco a poco (escrito).\n- **N + 上**[じょう] = «desde el punto de vista de / en cuanto a»: 生活上, 健康上, 法律上.\n- **N + 向け(の / に)** = «dirigido a, pensado para»: 子供向けの本.\n- **V / N の + 際(に)** = «en el momento de, al» (formal): ご利用の際は.',
          ex: [['駅[えき] に 着[つ]き{しだい} 、 ご連絡[れんらく] します 。', 'En cuanto llegue a la estación, le aviso.'], ['合格[ごうかく] できる か どう か は 、 あなた の 努力[どりょく] 次第[しだい] です 。', 'Que apruebes o no depende de tu esfuerzo.'], ['これ は 外国人[がいこくじん] 向[む]け の 雑誌[ざっし] です 。', 'Esta es una revista pensada para extranjeros.'], ['健康上[けんこうじょう] の 理由[りゆう] で 、 退職[たいしょく] した 。', 'Dejó el trabajo por motivos de salud.'], ['お降[お]り の 際[さい] は 、 お忘[わす]れ物[もの] の ない よう に ご注意[ちゅうい] ください 。', 'Al bajar, tengan cuidado de no olvidar nada.']],
          err: ['«着いたしだい» ✗ → 着きしだい (raíz).']
        },
        {
          t: 'Repaso B1.2: らしい, もの, っぱなし, おかげ / せい',
          exp: 'Repasa: **らしい** (por lo visto / típico de), **〜ものですから / もん** (excusa), **raíz + っぱなし** (dejar tal cual), **おかげ** (gracias a) / **せい** (por culpa de). Todos aparecen con frecuencia en textos de este nivel.',
          ex: [['彼[かれ] は 来月[らいげつ] 帰国[きこく] する {らしい} 。', 'Por lo visto vuelve a su país el mes que viene.'], ['窓[まど] を 開[あ]けっぱなし に した せい で 、 かぜ を ひいた 。', 'Por dejar la ventana abierta, me resfrié.']],
          err: ['Confundir らしい (información) con ようだ (deducción propia).']
        }
      ],
      sum: ['Raíz + しだい = en cuanto; N しだい = depende de; しだいに = poco a poco.', 'N上 = en cuanto a; N向け = para; 〜際に = al (formal).', 'Repaso: らしい, もの, っぱなし, おかげ / せい.'],
      quiz: [
        ['«En cuanto lo sepa, se lo comunico»:', ['わかりしだい、お知らせします。', 'わかったしだい、お知らせします。', 'わかるしだい、お知らせします。', 'わかりの際、お知らせします。'], 0, 'Raíz + しだい.', null, 0],
        ['«Un libro para principiantes»:', ['初心者向けの本', '初心者上の本', '初心者しだいの本', '初心者際の本'], 0, 'N向け = dirigido a.', null, 0],
        ['«Al solicitarlo, traiga el pasaporte» (formal):', ['申し込みの際は、パスポートをお持ちください。', '申し込みしだいは、パスポートをお持ちください。', '申し込み上は、パスポートをお持ちください。', '申し込み向けは、パスポートをお持ちください。'], 0, 'N の際 = al (formal).', null, 0]
      ]
    }
  ]
});
JP.reading('c6u1', {
  t: 'Aviso de una biblioteca', es: 'Aviso. Debido a obras, la biblioteca estará cerrada del 1 al 15 de marzo. Al devolver libros durante ese periodo, utilicen el buzón de la entrada. La reapertura dependerá del progreso de las obras; en cuanto se decida, lo anunciaremos en la web. Rogamos su comprensión.',
  jp: ['お知[し]らせ', '工事[こうじ] の ため 、 三月[さんがつ] 一日[ついたち] から 十五日[じゅうごにち] まで 休館[きゅうかん] いたします 。', 'この 期間[きかん] に 本[ほん] を 返[かえ]す 際[さい] は 、 入口[いりぐち] の 返却[へんきゃく] ポスト を ご利用[りよう] ください 。', '再開[さいかい] の 日[ひ] は 工事[こうじ] の 進[すす]み具合[ぐあい] 次第[しだい] です 。 決[き]まり次第[しだい] 、 ホームページ で お知[し]らせ します 。', 'ご理解[りかい] の ほど 、 よろしく お願[ねが]い いたします 。'],
  q: [['¿Qué hay que hacer para devolver libros durante el cierre?', ['Usar el buzón de la entrada', 'Esperar a la reapertura', 'Enviarlos por correo', 'Llevarlos a otra biblioteca'], 0, '返却ポストをご利用ください.'], ['¿De qué depende la reapertura?', ['Del progreso de las obras', 'Del número de usuarios', 'Del presupuesto', 'Del tiempo'], 0, '工事の進み具合次第です.'], ['¿Qué significa 決まり次第?', ['En cuanto se decida', 'Depende de la decisión', 'Antes de decidir', 'Cada vez que se decide'], 0, 'Raíz + しだい = en cuanto.']]
});

/* ============================ UNIDAD 2 ============================ */
JP.addUnit('c6', {
  id: 'c6u2', title: 'Tema, alcance y punto de vista',
  desc: 'に関して, について, をめぐって, にこたえて, にかかわる, に応じて; をはじめ, から〜にかけて, にわたって, を通じて, をかわきりに, にいたるまで; において, おりに, にあって, のみ; としては, としたら, にしては, にしても, からして, からみて; かぎり.',
  lessons: [
    {
      id: 'c6u2l1', t: 'El objeto o tema: に関して, をめぐって, に応じて…', tem: ['c6.10', 'c6.11'],
      obj: ['Introducir el tema con に関して / について.', 'Usar をめぐって, にこたえて, にかかわる y に応じて.', 'Usar XかYかはべつとして.'],
      pts: [
        {
          t: 'Expresiones de tema',
          exp: `| expresión | significado | ejemplo |
|---|---|---|
| **について / についての** | sobre (neutro) | 日本の文化についての本 |
| **に関して / に関する** | relativo a (más formal) | 環境に関する調査 |
| **をめぐって** | en torno a (polémica, debate) | 原発をめぐって議論が続く |
| **にこたえて** | respondiendo a (peticiones, expectativas) | ファンの声にこたえて |
| **にかかわる** | que afecta a (algo grave) | 命にかかわる病気 |
| **に応じて** | según, en función de | 収入に応じて税金を払う |

Delante de un sustantivo se usan las formas **‑の / ‑る**: についての, に関する, をめぐる, にこたえる, に応じた.`,
          ex: [['この 件[けん] {に関[かん]して} 、 何[なに] か ご質問[しつもん] は あります か 。', '¿Tienen alguna pregunta sobre este asunto?', '?'], ['新[あたら]しい 空港[くうこう] の 建設[けんせつ] を めぐって 、 意見[いけん] が 分[わ]かれて いる 。', 'Las opiniones están divididas en torno a la construcción del nuevo aeropuerto.'], ['客[きゃく] の 要望[ようぼう] に こたえて 、 営業[えいぎょう] 時間[じかん] を 延長[えんちょう] した 。', 'Respondiendo a la petición de los clientes, se amplió el horario.'], ['これ は 命[いのち] に かかわる 問題[もんだい] だ 。', 'Es un problema que afecta a la vida (muy grave).'], ['予算[よさん] {に応[おう]じて} 、 プラン を お選[えら]び ください 。', 'Elija el plan según su presupuesto.']],
          err: ['«環境に関しての調査» no es incorrecto, pero lo habitual es 環境に関する調査.']
        },
        {
          t: 'Punto de vista: としては, としたら; XかYかはべつとして',
          exp: '- **N としては** = «en cuanto a mí / por mi parte; como (rol)»: 私としては賛成です.\n- **〜としたら / 〜とすれば** = «suponiendo que»: 行くとしたら、いつがいい？\n- **XかYかはべつとして** = «dejando aparte si X o Y»: 好きか嫌いかは別として、大切なことだ.',
          ex: [['私[わたし] {として} は 、 その 案[あん] に 賛成[さんせい] です 。', 'Por mi parte, estoy a favor de esa propuesta.'], ['もし 留学[りゅうがく] する と したら 、 どこ が いい と 思[おも]います か 。', 'Suponiendo que fueras a estudiar fuera, ¿dónde crees que estaría bien?', '?'], ['できる か どう か は 別[べつ] と して 、 やって みる 価値[かち] は ある 。', 'Dejando aparte si se puede o no, vale la pena intentarlo.']],
          err: ['Confundir としては (punto de vista) con にしては (para ser…, sorpresa).']
        }
      ],
      sum: ['について, に関して, をめぐって, にこたえて, にかかわる, に応じて.', 'としては (por mi parte), としたら (suponiendo), かどうかは別として.'],
      quiz: [
        ['«Un estudio sobre el medio ambiente» (formal):', ['環境に関する調査', '環境にかかわって調査', '環境をめぐる調査について', '環境に応じる調査'], 0, 'に関する + N.', null, 0],
        ['«El precio varía según la temporada»:', ['季節に応じて値段が変わる。', '季節をめぐって値段が変わる。', '季節にこたえて値段が変わる。', '季節に関して値段が変わる。'], 0, 'に応じて = en función de.', null, 0],
        ['«Suponiendo que ganara la lotería…»:', ['宝くじが当たったとしたら…', '宝くじが当たったとしては…', '宝くじが当たったにしては…', '宝くじが当たったに応じて…'], 0, 'としたら = suponiendo que.', null, 1]
      ]
    },
    {
      id: 'c6u2l2', t: 'Inicio, límite y alcance; lugar y momento', tem: ['c6.14', 'c6.8'],
      obj: ['Expresar alcance temporal o espacial con から〜にかけて, にわたって, を通じて.', 'Usar をはじめ, をかわきりに, にいたるまで.', 'Usar において, おりに, にあって, のみ.'],
      pts: [
        {
          t: 'Alcance',
          exp: `| expresión | significado | ejemplo |
|---|---|---|
| **をはじめ(として)** | empezando por, entre otros | 東京をはじめ、全国で |
| **から〜にかけて** | desde… hasta (aprox.) | 九州から四国にかけて |
| **にわたって** | a lo largo de (todo un periodo / área) | 三日間にわたって |
| **を通じて / を通して** | a lo largo de; por medio de | 一年を通じて; 友人を通して |
| **をかわきりに** | empezando por (y luego más) | 東京公演を皮切りに |
| **にいたるまで** | hasta incluso | 子供から老人にいたるまで |`,
          ex: [['今夜[こんや] から 明日[あした] の 朝[あさ] {にかけて} 、 大雨[おおあめ] が 降[ふ]る でしょう 。', 'Desde esta noche hasta mañana por la mañana lloverá mucho.'], ['会議[かいぎ] は 三日間[みっかかん] {にわたって} 行[おこな]われた 。', 'La conferencia se celebró a lo largo de tres días.'], ['この 地方[ちほう] は 一年[いちねん] を 通[つう]じて 暖[あたた]かい 。', 'Esta región es cálida durante todo el año.'], ['京都[きょうと] を はじめ 、 日本[にほん] に は 古[ふる]い 町[まち] が 多[おお]い 。', 'Empezando por Kioto, en Japón hay muchas ciudades antiguas.'], ['子供[こども] から お年寄[としよ]り に いたる まで 、 みんな が 楽[たの]しめる 。', 'Lo pueden disfrutar todos, desde niños hasta ancianos.'], ['東京[とうきょう] 公演[こうえん] を 皮切[かわき]り に 、 全国[ぜんこく] を 回[まわ]る 。', 'Empezando por la actuación de Tokio, recorrerán todo el país.']],
          err: ['«三日間にかけて» ✗: un periodo cerrado y completo → にわたって.']
        },
        {
          t: 'において, おりに, にあって, のみ',
          exp: '- **において / における** = «en» (lugar, ámbito; formal ≈ で): 会議室において.\n- **おりに / 折に** = «en la ocasión de» (cortés): お会いした折に.\n- **にあって** = «en (una situación especial)»: 不況にあって.\n- **のみ** = «solamente» (escrito ≈ だけ).',
          ex: [['式[しき] は 大[だい]ホール {において} 行[おこな]われます 。', 'La ceremonia tendrá lugar en el salón principal. (formal)'], ['今度[こんど] お会[あ]い した 折[おり] に 、 詳[くわ]しく お話[はな]し します 。', 'La próxima vez que nos veamos se lo cuento con detalle.'], ['この 情報[じょうほう] は 会員[かいいん] {のみ} 見[み]られます 。', 'Esta información solo la pueden ver los socios. (escrito)']],
          err: ['Usar において en la conversación diaria: suena muy rígido.']
        }
      ],
      sum: ['をはじめ, から〜にかけて, にわたって, を通じて, を皮切りに, にいたるまで.', 'において (en, formal), 折に (en la ocasión), にあって, のみ (solo).'],
      quiz: [
        ['«La obra duró diez años»: 工事は十年＿＿続いた。', ['にわたって', 'にかけて', 'をはじめ', 'において'], 0, 'Periodo completo: にわたって.', null, 0],
        ['«Hará frío desde el norte hasta el este de Japón»:', ['北日本から東日本にかけて寒くなる。', '北日本から東日本にわたって寒くなる。', '北日本をはじめ東日本において寒くなる。', '北日本から東日本のみ寒くなる。'], 0, 'から〜にかけて = desde… hasta (aproximado).', null, 0],
        ['Equivalente formal de 会議室で:', ['会議室において', '会議室にあって', '会議室のみ', '会議室をはじめ'], 0, 'において = で (formal).', null, 1]
      ]
    },
    {
      id: 'c6u2l3', t: 'Juzgar desde un punto de vista: にしては, からして, かぎり', tem: ['c6.12', 'c6.4'],
      obj: ['Expresar sorpresa con にしては.', 'Conceder con にしても.', 'Juzgar con からして / からみて.', 'Conocer los usos de かぎり.'],
      pts: [
        {
          t: 'にしては, にしても, からして, からみて',
          exp: '- **〜にしては** = «para ser…, (sorprendentemente)»: 初めてにしては上手だ.\n- **〜にしても** = «aun suponiendo que / incluso si»: 冗談にしても言いすぎだ.\n- **〜からして** = «empezando por… (ya se ve)»: 名前からしておもしろそう. (El Word cita también **〜からにして**, variante escrita y poco frecuente.)\n- **〜からみて / からすると** = «a juzgar por»: あの様子からみて、疲れているようだ.',
          ex: [['初[はじ]めて {にしては} 、 上手[じょうず] に できました ね 。', 'Para ser la primera vez, te ha salido muy bien.'], ['冗談[じょうだん] に して も 、 それ は 言[い]い過[す]ぎ だ 。', 'Aunque sea en broma, eso es pasarse.'], ['タイトル から して 、 おもしろそう な 映画[えいが] だ 。', 'Ya solo por el título parece una película interesante.'], ['あの 顔[かお] {から} みて 、 何[なに] か いい こと が あった らしい 。', 'A juzgar por esa cara, algo bueno le ha pasado.']],
          err: ['«初めてとしては上手» ✗ para expresar sorpresa → にしては.']
        },
        {
          t: 'かぎり',
          exp: `| forma | significado | ejemplo |
|---|---|---|
| **できるかぎり** | en la medida de lo posible | できる限り協力します |
| **〜かぎりの** | todo lo que | 力の限り |
| **〜にかぎり** | solo (exclusivamente) | 本日に限り半額 |
| **〜にかぎって** | precisamente cuando / justo (con mala suerte) | 急いでいる時に限って |
| **〜にかぎらず** | no solo | 若者に限らず |
| **〜ないかぎり** | a menos que, mientras no | 雨が降らない限り |`,
          ex: [['できる {かぎり} 早[はや]く お返事[へんじ] します 。', 'Le responderé lo antes posible.'], ['本日[ほんじつ] に 限[かぎ]り 、 全品[ぜんぴん] 半額[はんがく] です 。', 'Solo hoy, todo a mitad de precio.'], ['急[いそ]いで いる とき に 限[かぎ]って 、 電車[でんしゃ] が 遅[おく]れる 。', 'Justo cuando tengo prisa, el tren se retrasa.'], ['この 番組[ばんぐみ] は 子供[こども] に 限[かぎ]らず 、 大人[おとな] に も 人気[にんき] が ある 。', 'Este programa es popular no solo entre los niños, también entre los adultos.'], ['雨[あめ] が 降[ふ]らない 限[かぎ]り 、 試合[しあい] は 行[おこな]います 。', 'A menos que llueva, el partido se jugará.']],
          err: ['Confundir にかぎり (solo) con にかぎらず (no solo).']
        }
      ],
      sum: ['にしては (para ser…), にしても (aunque sea), からして, からみて.', 'できるかぎり, にかぎり, にかぎって, にかぎらず, ないかぎり.'],
      quiz: [
        ['«Para ser marzo, hace frío»:', ['三月にしては寒い。', '三月としては寒い。', '三月にしても寒い。', '三月からして寒い。'], 0, 'にしては = para ser (contraste con lo esperado).', null, 0],
        ['«No solo en Japón, también en el extranjero»:', ['日本に限らず、海外でも', '日本に限り、海外でも', '日本に限って、海外でも', '日本ない限り、海外でも'], 0, 'にかぎらず = no solo.', null, 1],
        ['«A menos que estudies, no aprobarás»:', ['勉強しない限り、合格できない。', '勉強する限り、合格できない。', '勉強しないに限って、合格できない。', '勉強にしては、合格できない。'], 0, '〜ないかぎり = a menos que.', null, 1]
      ]
    }
  ]
});
JP.reading('c6u2', {
  t: 'Noticia: el festival de la ciudad', es: 'El festival anual de la ciudad se celebró durante tres días, del 10 al 12. Además de los vecinos, visitaron la ciudad muchos turistas, empezando por los de Tokio. Respondiendo a las peticiones de los visitantes, este año se amplió el horario hasta las diez. Para ser una ciudad pequeña, el número de visitantes fue enorme. Según los organizadores, se ajustará el número de puestos en función del presupuesto del año que viene.',
  jp: ['毎年[まいとし] 恒例[こうれい] の 市[し] の 祭[まつ]り が 、 十日[とおか] から 十二日[じゅうににち] まで の 三日間[みっかかん] に わたって 行[おこな]われた 。', '市民[しみん] に 限[かぎ]らず 、 東京[とうきょう] を はじめ 各地[かくち] から 多[おお]く の 観光客[かんこうきゃく] が 訪[おとず]れた 。', '今年[ことし] は 来場者[らいじょうしゃ] の 声[こえ] に こたえて 、 夜[よる] 十時[じゅうじ] まで 時間[じかん] を 延長[えんちょう] した 。', '小[ちい]さな 町[まち] に して は 、 来場者[らいじょうしゃ] の 数[かず] は 非常[ひじょう] に 多[おお]かった 。', '主催者[しゅさいしゃ] に よる と 、 来年[らいねん] は 予算[よさん] に 応[おう]じて 店[みせ] の 数[かず] を 決[き]める と いう 。'],
  q: [['¿Cuánto duró el festival?', ['Tres días', 'Un día', 'Una semana', 'Diez días'], 0, '三日間にわたって.'], ['¿Por qué se amplió el horario?', ['Por las peticiones de los visitantes', 'Por la lluvia', 'Por el presupuesto', 'Por orden del alcalde'], 0, '来場者の声にこたえて.'], ['¿Qué expresa 小さな町にしては?', ['Que, para ser pequeña, hubo sorprendentemente muchos visitantes', 'Que la ciudad es grande', 'Que pocos visitantes', 'Que es la capital'], 0, 'にしては = para ser…']]
});

/* ============================ UNIDAD 3 ============================ */
JP.addUnit('c6', {
  id: 'c6u3', title: 'Razonar, citar y matizar',
  desc: 'うえで, べく, んがため; からだ, 以上, とはいえ, からといって; のではないだろうか; という / といえば; とは; だけでなく; ほどのものじゃない; よくも〜ものだ; と思ったら; たとえ〜ても; ながら; よね, っけ, なんて; ‑たりしない; adverbios.',
  lessons: [
    {
      id: 'c6u3l1', t: 'Finalidad, razón y concesión formal', tem: ['c6.13', 'c6.15', 'c6.16', 'c6.22'],
      obj: ['Expresar finalidad formal con うえで, べく, んがため.', 'Razonar con からだ, 以上, とはいえ.', 'Matizar con からといって〜とはかぎらない y のではないだろうか.'],
      pts: [
        {
          t: 'Finalidad: うえで, べく, んがため',
          exp: '- **V(dic.) / N の + うえで** = «a la hora de, para (hacer algo)»: 仕事を探すうえで大切なこと. (**V‑たうえで** = después de y teniéndolo en cuenta.)\n- **V(dic.) + べく** = «con el fin de» (escrito; する → すべく): 合格すべく努力する.\n- **V‑ない(sin ない) + んがため(に)** = «con el único fin de» (muy literario; する → せんがため): 勝たんがために.',
          ex: [['外国語[がいこくご] を 学[まな]ぶ {うえで} 、 いちばん 大切[たいせつ]な の は 続[つづ]ける こと だ 。', 'A la hora de aprender un idioma, lo más importante es ser constante.'], ['よく 考[かんが]えた うえで 、 決[き]めて ください 。', 'Decida después de pensarlo bien.'], ['夢[ゆめ] を 実現[じつげん] す{べく} 、 毎日[まいにち] 努力[どりょく] して いる 。', 'Se esfuerza cada día con el fin de cumplir su sueño. (escrito)'], ['勝[か]たん が ため に 、 ルール を 破[やぶ]る の は よくない 。', 'No está bien saltarse las reglas con el único fin de ganar. (literario)', '-']],
          err: ['Usar べく o んがため en conversación: suenan muy literarios.']
        },
        {
          t: 'Razón y concesión: からだ, 以上, とはいえ',
          exp: '- **〜のは〜からだ** = «es porque»: 遅れたのは電車が止まったからだ.\n- **〜以上(は)** = «ya que, puesto que (hay que asumirlo)»: 約束した以上、守るべきだ.\n- **XとはいえY** = «aunque X, Y» (escrito): 春とはいえ、まだ寒い.\n- **って** = tema coloquial: 日本語って難しいね.',
          ex: [['試験[しけん] に 落[お]ちた の は 、 勉強[べんきょう] しなかった {から} だ 。', 'Suspendí porque no estudié.'], ['引[ひ]き受[う]けた 以上[いじょう] 、 最後[さいご] まで やる べき だ 。', 'Ya que lo aceptaste, debes hacerlo hasta el final.'], ['春[はる] {とはいえ} 、 朝晩[あさばん] は まだ 寒[さむ]い 。', 'Aunque ya es primavera, por la mañana y por la noche aún hace frío.'], ['日本語[にほんご] って 、 本当[ほんとう] に 難[むずか]しい ね 。', 'El japonés es difícil de verdad, ¿eh? (coloquial)']],
          err: ['«約束する以上は» y «約束した以上は» difieren: el segundo (ya prometido) es el más frecuente.']
        },
        {
          t: 'からといって〜とはかぎらない; のではないだろうか; のだろうか',
          exp: '- **XからといってYとはかぎらない** = «que X no significa necesariamente Y».\n- **〜のではないだろうか** = «¿no será que…?» (opinión suavizada, muy usada en ensayos).\n- **〜のだろうか** = «¿será que…?» (duda real).',
          ex: [['高[たか]い から と いって 、 品質[ひんしつ] が いい と は {かぎらない} 。', 'Que sea caro no significa que sea de buena calidad.', '-'], ['もっと 若者[わかもの] の 意見[いけん] を 聞[き]く べき な の で は ない だろう か 。', '¿No deberíamos escuchar más las opiniones de los jóvenes?', '?'], ['この まま で 本当[ほんとう] に いい の だろう か 。', '¿De verdad estará bien seguir así?', '?']],
          err: ['Leer のではないだろうか como negación: expresa una opinión (afirmativa) suavizada.']
        }
      ],
      sum: ['うえで (a la hora de / después de), べく (para, escrito), んがため (literario).', '〜のは〜からだ; 以上 (ya que); とはいえ (aunque); って (tema coloquial).', 'からといって〜とはかぎらない; のではないだろうか.'],
      quiz: [
        ['«Ya que eres estudiante, deberías estudiar»:', ['学生である以上、勉強するべきだ。', '学生であるうえで、勉強するべきだ。', '学生であるべく、勉強するべきだ。', '学生とはいえ、勉強するべきだ。'], 0, '以上 = ya que (hay que asumirlo).', null, 1],
        ['«Que sea famoso no significa que sea bueno»:', ['有名だからといって、いいとはかぎらない。', '有名だからこそ、いいとはかぎらない。', '有名である以上、いいとはかぎらない。', '有名なうえで、いいとはかぎらない。'], 0, 'からといって〜とはかぎらない.', null, 2],
        ['«Aunque es verano, hace fresco»:', ['夏とはいえ、涼しい。', '夏からといって、涼しい。', '夏以上、涼しい。', '夏のうえで、涼しい。'], 0, 'とはいえ = aunque.', null, 1]
      ]
    },
    {
      id: 'c6u3l2', t: 'Citar, definir y valorar: という, とは, と思ったら, たとえ〜ても', tem: ['c6.18', 'c6.9', 'c6.15', 'c6.21', 'c6.2', 'c6.17'],
      obj: ['Usar という, といえば, といって.', 'Definir con とは.', 'Usar だけでなく, ほどのものじゃない y よくも〜ものだ.', 'Usar と思うと / と思ったら / と思われる.', 'Expresar concesión extrema con たとえ〜ても y ながら.'],
      pts: [
        {
          t: 'Usos de いう y とは',
          exp: '- **〜という** (llamado / que dice) — repaso.\n- **〜といえば** = «hablando de, si hablamos de»: 日本といえば富士山.\n- **〜といって** = «diciendo que» / **これといって〜ない** = «nada en particular».\n- **XとはY** = definición o sorpresa: 「侘び寂び」とは… / 彼が犯人だったとは!',
          ex: [['京都[きょうと] {といえば} 、 やはり お寺[てら] です ね 。', 'Hablando de Kioto, sin duda lo típico son los templos.'], ['特[とく]に これ と いって 趣味[しゅみ] は ありません 。', 'No tengo ninguna afición en particular.', '-'], ['「 もったいない 」 {とは} 、 物[もの] を 無駄[むだ] に する の が 惜[お]しい と いう 意味[いみ] だ 。', '«Mottainai» significa lamentar que se desperdicien las cosas.'], ['まさか 彼[かれ] が 優勝[ゆうしょう] する とは 。', '¡Quién iba a pensar que él ganaría!']],
          err: ['Confundir といえば (hablando de) con といって.']
        },
        {
          t: 'だけでなく, ほどのものじゃない, よくも〜ものだ',
          exp: '- **〜だけでなく** = «no solo… sino también».\n- **〜ほどのものじゃない** = «no es para tanto»: 心配するほどのものじゃない.\n- **よくも〜ものだ** = «¡cómo se atreve a…!» (indignación) o «¡cómo ha podido…!» (admiración): よくもそんなことが言えるものだ.',
          ex: [['彼[かれ] は 英語[えいご] {だけでなく} 、 中国語[ちゅうごくご] も 話[はな]せる 。', 'No solo habla inglés, también chino.'], ['ちょっと した かぜ だ 。 心配[しんぱい] する ほど の もの じゃ ない よ 。', 'Es un simple resfriado. No es para preocuparse.', '-'], ['よく も そんな ひどい こと が 言[い]える もの だ 。', '¡Cómo te atreves a decir algo tan cruel!']],
          err: ['Usar よくも〜ものだ con un superior.']
        },
        {
          t: 'と思うと / と思ったら / と思われる; たとえ〜ても; ながら',
          exp: '- **V‑たかと思うと / と思ったら** = «en cuanto…, enseguida (algo inesperado)»: 晴れたと思ったら、また雨だ. También «pensaba que…, pero».\n- **〜と思われる** = «se considera que» (impersonal, escrito).\n- **たとえ〜ても** = «aunque, por mucho que» (hipótesis extrema): たとえ反対されても、行く.\n- **Raíz / N + ながら(も)** = «aunque» (repaso): 医者でありながら、たばこを吸う.',
          ex: [['やっと 晴[は]れた か と 思[おも]ったら 、 また 雨[あめ] が 降[ふ]り出[だ]した 。', 'En cuanto por fin salió el sol, volvió a llover.'], ['この 計画[けいかく] は 成功[せいこう] する と 思[おも]われる 。', 'Se considera que este plan tendrá éxito. (escrito)'], ['{たとえ} 親[おや] に 反対[はんたい] されて も 、 留学[りゅうがく] する つもり だ 。', 'Aunque mis padres se opongan, pienso ir a estudiar fuera.'], ['彼[かれ] は 医者[いしゃ] で あり ながら 、 たばこ を やめられない 。', 'Aunque es médico, no puede dejar de fumar.', '-']],
          err: ['«たとえ反対されたら» ✗ → たとえ反対されても.']
        }
      ],
      sum: ['といえば (hablando de); これといって〜ない; XとはY.', 'だけでなく; ほどのものじゃない; よくも〜ものだ.', 'と思ったら; と思われる; たとえ〜ても; ながら(も).'],
      quiz: [
        ['«Hablando de verano, lo típico es la sandía»:', ['夏といえば、すいかだ。', '夏とは、すいかだ。', '夏といって、すいかだ。', '夏だけでなく、すいかだ。'], 0, 'といえば = hablando de.', null, 0],
        ['«Aunque fracase, no me arrepentiré»:', ['たとえ失敗しても、後悔しない。', 'たとえ失敗したら、後悔しない。', 'たとえ失敗すれば、後悔しない。', 'たとえ失敗しながら、後悔しない。'], 0, 'たとえ〜ても.', null, 2],
        ['«No es para tanto»:', ['それほどのものじゃない。', 'それだけでなくない。', 'それとはものじゃない。', 'それといってものじゃない。'], 0, 'ほどのものじゃない.', null, 1]
      ]
    },
    {
      id: 'c6u3l3', t: 'Final de frase, ‑たりしない y adverbios B2.1', tem: ['c6.7', 'c6.17', 'c6.24'],
      obj: ['Usar よね, っけ y なんて.', 'Usar ‑たりしない para negar con matiz.', 'Usar los adverbios del nivel.'],
      pts: [
        {
          t: 'よね, っけ, なんて; ‑たりしない',
          exp: '- **よね** = confirmar algo que crees saber: 明日は休みだよね?\n- **〜っけ** = intentar recordar algo: 今日は何曜日だったっけ?\n- **なんて** = sorpresa o desprecio: 彼が嘘をつくなんて.\n- **‑たりしない** = «no haría algo como…» (negación suave con ejemplo): 人の悪口を言ったりしない.',
          ex: [['明日[あした] の 会議[かいぎ] は 十時[じゅうじ] から だ {よね} 。', 'La reunión de mañana es a las diez, ¿verdad?'], ['今日[きょう] は 何曜日[なんようび] だった {っけ} 。', '¿Qué día es hoy? (no me acuerdo)', '?'], ['あの 人[ひと] が 会社[かいしゃ] を 辞[や]める {なんて} 、 信[しん]じられない 。', '¡Que esa persona deje la empresa! No me lo creo.', '-'], ['彼女[かのじょ] は 人[ひと] の 悪口[わるぐち] を 言[い]ったり しない 。', 'Ella no es de las que hablan mal de los demás.', '-']],
          err: ['Usar っけ en registro formal.']
        },
        {
          t: 'Adverbios del nivel',
          exp: '**つまり〜ということだ** (es decir), **〜たびに** (cada vez), **ひょっとすると** (a lo mejor), **とりあえず** (de momento), **実際(には)** (en realidad), **結局** (al final), **やっと / ようやく** (por fin), **いったい** (¿pero qué…?), **逆に** (al revés), **さすが(に)** (como cabía esperar de), **せっかく**, **めったに** + neg. (casi nunca), **いかにも** (verdaderamente, típicamente), **かならずしも** + neg., **くよくよする** (darle vueltas, preocuparse), **すでに** (ya), **むしろ** (más bien), **まま** (tal cual).',
          ex: [['{とりあえず} ビール を お願[ねが]い します 。', 'De momento, una cerveza, por favor.'], ['いったい 何[なに] が あった ん です か 。', '¿Pero qué ha pasado?', '?'], ['さすが プロ だ 。 上手[じょうず] だ ね 。', 'Como era de esperar de un profesional: qué bien lo hace.'], ['彼[かれ] は めったに 怒[おこ]らない 。', 'Él casi nunca se enfada.', '-'], ['そんな に くよくよ しないで 。', 'No le des tantas vueltas.', '-'], ['結局[けっきょく] 、 旅行[りょこう] は 中止[ちゅうし] に なった 。', 'Al final, el viaje se canceló.'], ['休[やす]む より 、 むしろ 働[はたら]いて いる ほう が 楽[らく] だ 。', 'Más que descansar, me resulta más cómodo trabajar.']],
          err: ['«めったに行きます» ✗: めったに + negativo.']
        }
      ],
      sum: ['よね (confirmar), っけ (recordar), なんて (sorpresa).', '‑たりしない = no es de los que…', 'とりあえず, いったい, さすが, めったに+neg., 結局, むしろ, ひょっとすると…'],
      quiz: [
        ['Intentas recordar el nombre de alguien:', ['あの人、名前何だったっけ。', 'あの人、名前何だよね。', 'あの人、名前何なんて。', 'あの人、名前何だたりしない。'], 0, 'っけ = intentar recordar.', null, 0],
        ['«Casi nunca como fuera»:', ['めったに外食しない。', 'めったに外食する。', 'とりあえず外食しない。', 'むしろ外食しない。'], 0, 'めったに + negativo.', null, 1],
        ['«¡Como era de esperar de un japonés, escribe bien los kanji!»:', ['さすが日本人だ。漢字が上手だ。', 'むしろ日本人だ。漢字が上手だ。', 'いったい日本人だ。漢字が上手だ。', '結局日本人だ。漢字が上手だ。'], 0, 'さすが = como cabía esperar.', null, 1]
      ]
    }
  ]
});
JP.reading('c6u3', {
  t: 'Opinión: ¿trabajar en casa?', es: 'Últimamente cada vez más empresas permiten trabajar desde casa. No hay que ir a la oficina, así que se ahorra tiempo. Sin embargo, que se trabaje en casa no significa que se trabaje de forma eficiente. A la hora de trabajar en casa, lo más importante es separar trabajo y vida privada. ¿No sería mejor que cada uno eligiera según su situación?',
  jp: ['最近[さいきん] 、 在宅[ざいたく] 勤務[きんむ] を 認[みと]める 会社[かいしゃ] が 増[ふ]えて いる 。', '会社[かいしゃ] に 行[い]かなくて も いい ので 、 時間[じかん] の 節約[せつやく] に なる 。', 'しかし 、 家[いえ] で 働[はたら]く から と いって 、 効率[こうりつ] よく 働[はたら]ける と は かぎらない 。', '在宅[ざいたく] で 働[はたら]く うえで 最[もっと]も 大切[たいせつ]な の は 、 仕事[しごと] と 生活[せいかつ] を 分[わ]ける こと で ある 。', 'それぞれ の 状況[じょうきょう] に 応[おう]じて 、 選[えら]べる よう に する の が いい の で は ない だろう か 。'],
  q: [['¿Qué ventaja menciona el texto?', ['Se ahorra tiempo', 'Se gana más', 'Se trabaja menos', 'Se conoce a más gente'], 0, '時間の節約になる.'], ['¿Qué significa からといって〜とはかぎらない aquí?', ['Trabajar en casa no garantiza eficiencia', 'Trabajar en casa es siempre eficiente', 'Nadie trabaja en casa', 'Hay que trabajar en la oficina'], 0, 'No necesariamente.'], ['¿Cuál es la conclusión del autor?', ['Que cada uno elija según su situación', 'Que se prohíba', 'Que todos trabajen en casa', 'No da opinión'], 0, '状況に応じて選べるようにするのがいいのではないだろうか.']]
});

/* ============================ UNIDAD 4 ============================ */
JP.addUnit('c6', {
  id: 'c6u4', title: 'Estrategias conversacionales (B2.1)',
  desc: 'Colaborar, resumir y explicar, opinar o dudar, enfadarse y disculparse, invitar.',
  lessons: [
    {
      id: 'c6u4l1', t: 'Colaborar en la conversación, resumir y explicar', tem: ['c6.25', 'c6.26'],
      obj: ['Mantener viva la conversación con aportaciones y reacciones.', 'Resumir y explicar con つまり, 要するに.'],
      pts: [
        {
          t: 'Colaborar',
          exp: '- **〜で思い出したんだけど** (hablando de…, me acabo de acordar de que…).\n- **確かに〜ことってよくあるね** (es verdad, eso pasa mucho).\n- **そんなたいしたものじゃない** (no es para tanto; respuesta modesta a un elogio).\n- **〜と思えばいいじゃないですか** (míralo como si…; animar o relativizar).',
          ex: [['旅行[りょこう] の 話[はなし] で 思[おも]い出[だ]した ん だ けど 、 来月[らいげつ] 沖縄[おきなわ] に 行[い]く んだ 。', 'Hablando de viajes, me acabo de acordar: el mes que viene voy a Okinawa.'], ['確[たし]か に 、 そういう こと って よく ある よ ね 。', 'Es verdad, eso pasa muchísimo.'], ['すごい ね 。 ── いや 、 そんな たいした もの じゃ ない よ 。', '¡Qué pasada! — Bah, no es para tanto.', '-'], ['いい 経験[けいけん] だった と 思[おも]えば いい じゃ ない です か 。', 'Tómatelo como una buena experiencia, ¿no?']],
          err: ['Aceptar un elogio con «はい、すごいです»: suena arrogante.']
        },
        {
          t: 'Resumir y explicar',
          exp: '- **つまり〜ってことです / ということです** (es decir…).\n- **要**[よう]**するに** (en resumen, en definitiva).\n- **知ってる？** (¿sabías que…? — para introducir un dato).',
          ex: [['{つまり} 、 今回[こんかい] は 参加[さんか] できない って こと です 。', 'Es decir, que esta vez no puede participar.', '-'], ['要[よう]する に 、 お金[かね] が 足[た]りない ん です ね 。', 'En resumen, que falta dinero, ¿no?'], ['ねえ 、 知[し]ってる ？ あの 店[みせ] 、 閉[し]まる ん だって 。', 'Oye, ¿sabías que? Dicen que esa tienda cierra.']],
          err: ['Usar 要するに con un superior para resumir lo que él dijo: puede sonar a que habla demasiado.']
        }
      ],
      sum: ['〜で思い出したんだけど; 確かに〜ことってよくある; たいしたものじゃない.', 'つまり〜ってことです; 要するに; 知ってる？'],
      quiz: [
        ['Te elogian un plato que has cocinado. Respondes con modestia:', ['そんなたいしたものじゃないですよ。', 'はい、とてもおいしいです。', '要するにおいしいです。', 'つまりおいしいってことです。'], 0, 'Modestia: たいしたものじゃない.', null, 0],
        ['Para resumir lo dicho:', ['要するに', '確かに', 'さすがに', 'とりあえず'], 0, '要するに = en resumen.', null, 1]
      ]
    },
    {
      id: 'c6u4l2', t: 'Opinar, dudar, enfadarse, disculparse e invitar', tem: ['c6.27', 'c6.28', 'c6.29'],
      obj: ['Expresar opinión o duda con matices.', 'Quejarse y reconciliarse.', 'Invitar de forma abierta.'],
      pts: [
        {
          t: 'Opinar o dudar',
          exp: '- **〜とは思えないんですけどね** (no me parece que…; desacuerdo suave).\n- **〜かもしれないって思いますが** (pienso que quizá…).\n- **〜に決まってるよ** (seguro que…, está claro que; coloquial y tajante).',
          ex: [['その 計画[けいかく] が うまく いく と は 思[おも]えない ん です けど ね 。', 'No me parece que ese plan vaya a salir bien, la verdad.', '-'], ['もしかしたら 、 間違[まちが]って いる かもしれない って 思[おも]います が 。', 'Pienso que quizá esté equivocado…'], ['そんな の 、 無理[むり] に {決[き]まってる} よ 。', '¡Eso es imposible, está clarísimo!']],
          err: ['Usar に決まってる con un superior: suena prepotente.']
        },
        {
          t: 'Enfadarse y disculparse',
          exp: '- Quejarse: **おまけに〜** (y encima…), **ちょっと言いすぎみたいですね** (creo que te has pasado).\n- Relativizar: **お互いさまじゃないんですか** (estamos igual, ¿no?).\n- Disculparse recíprocamente: **私こそ、〜て、ごめんなさい** (soy yo quien debe disculparse por…).',
          ex: [['遅[おく]れて 来[き]た し 、 おまけ に 宿題[しゅくだい] も 忘[わす]れた 。', 'Llegó tarde y, encima, se olvidó los deberes.'], ['それ は ちょっと 言[い]い過[す]ぎ みたい です ね 。', 'Creo que eso ha sido pasarse un poco.'], ['迷惑[めいわく] を かける の は お互[たが]い さま じゃ ない ん です か 。', 'Molestarnos unos a otros nos pasa a todos, ¿no?'], ['いえ 、 私[わたし] {こそ} 、 きつい こと を 言[い]って 、 ごめんなさい 。', 'No, soy yo quien te pide perdón por haber dicho cosas tan duras.']],
          err: ['Responder a una disculpa con «はい» a secas: mejor 私こそ… o いえいえ.']
        },
        {
          t: 'Invitar',
          exp: '- **興味があれば〜** (si te interesa…).\n- **よろしかったら〜てみませんか** (si le parece bien, ¿por qué no prueba…?).\nSon invitaciones **abiertas**, que dejan al otro libertad para rechazar.',
          ex: [['興味[きょうみ] が あれば 、 今度[こんど] の 勉強会[べんきょうかい] に 来[き]ません か 。', 'Si te interesa, ¿por qué no vienes al próximo grupo de estudio?', '?'], ['よろしかったら 、 一度[いちど] 試[ため]して {みません} か 。', 'Si le parece bien, ¿por qué no lo prueba una vez?', '?']],
          err: ['Invitar con 来てください a alguien que apenas conoces: suena a obligación.']
        }
      ],
      dlgT: 'Una pequeña discusión entre compañeros de piso.',
      dlg: [['ユキ', 'また 皿[さら] を 洗[あら]って ない 。 おまけ に ごみ も 出[だ]して ない し 。', 'Otra vez no has fregado los platos. Y encima tampoco has sacado la basura.'], ['アナ', 'ごめん 。 でも 、 昨日[きのう] は ユキ も 忘[わす]れた でしょう 。 お互[たが]い さま じゃ ない ？', 'Perdona. Pero ayer tú también te olvidaste, ¿no? Estamos igual.'], ['ユキ', 'う ー ん 、 確[たし]か に 。 ちょっと 言[い]い過[す]ぎた 。 ごめん ね 。', 'Mmm, es verdad. Me he pasado un poco. Perdona.'], ['アナ', 'ううん 、 私[わたし] こそ 、 ごめん 。 今日[きょう] は 私[わたし] が 全部[ぜんぶ] やる よ 。', 'No, soy yo la que lo siente. Hoy lo hago yo todo.']],
      sum: ['〜とは思えない; 〜かもしれないって思います; 〜に決まってる.', 'おまけに; 言いすぎ; お互いさま; 私こそ.', '興味があれば〜; よろしかったら〜てみませんか.'],
      quiz: [
        ['Desacuerdo suave:', ['そうとは思えないんですけどね。', 'そうに決まってるよ。', '要するにそうです。', 'さすがそうです。'], 0, '〜とは思えないんですけどね = desacuerdo matizado.', null, 0],
        ['Alguien se disculpa contigo y tú también tuviste culpa:', ['私こそ、ごめんなさい。', 'おまけに、ごめんなさい。', 'お互いさまに決まってる。', 'はい、そうです。'], 0, '私こそ = soy yo quien…', null, 1],
        ['Invitación abierta y cortés:', ['よろしかったら、一緒に行ってみませんか。', '一緒に行け。', '一緒に行くに決まってる。', '一緒に行かなければなりません。'], 0, 'よろしかったら〜てみませんか.', null, 2]
      ]
    }
  ]
});
JP.reading('c6u4', {
  t: 'Conversación en la oficina', es: 'A: Hablando de la cena de empresa, me acabo de acordar: ¿al final será el viernes? — B: Sí. Si te interesa, ¿por qué no vienes? — A: Gracias. Pero ¿no te parece demasiado caro, 8.000 yenes? — B: Es verdad que es un poco caro. Pero tómatelo como un premio para ti mismo, ¿no? — A: Ya veo. En resumen, que me apunto, ¿no? (risas)',
  jp: ['Ａ ： 飲[の]み会[かい] の 話[はなし] で 思[おも]い出[だ]した ん です けど 、 結局[けっきょく] 金曜日[きんようび] に なった ん です か 。', 'Ｂ ： ええ 。 興味[きょうみ] が あれば 、 来[き]ません か 。', 'Ａ ： ありがとう ございます 。 でも 、 八千円[はっせんえん] は 高[たか]すぎる ん じゃ ない か と 思[おも]います が 。', 'Ｂ ： 確[たし]か に ちょっと 高[たか]い です ね 。 でも 、 自分[じぶん] へ の ごほうび だ と 思[おも]えば いい じゃ ない です か 。', 'Ａ ： なるほど 。 要[よう]する に 、 参加[さんか] する って こと です ね 。 （ 笑[わら]い ）'],
  q: [['¿Qué día será la cena?', ['El viernes', 'El jueves', 'El sábado', 'No se dice'], 0, '結局金曜日になった.'], ['¿Qué le parece el precio a A?', ['Demasiado caro', 'Barato', 'Normal', 'Gratis'], 0, '高すぎるんじゃないか.'], ['¿Qué estrategia usa B para convencer a A?', ['Relativizar: «tómatelo como un premio»', 'Ordenarle que vaya', 'Enfadarse', 'Disculparse'], 0, '〜と思えばいいじゃないですか.']]
});
