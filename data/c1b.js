/* Curso 1 — unidades 4 a 7 */

/* ============================ UNIDAD 4 ============================ */
JP.addUnit('c1', {
  id: 'c1u4', title: 'Números, horas, fechas y precios',
  desc: 'Contar, preguntar precios, decir la hora y la fecha, edades y contadores.',
  lessons: [
    {
      id: 'c1u4l1', t: 'Los números y los precios', tem: ['c1.8', 'c1.41'],
      obj: ['Contar del 0 al 100.000.', 'Preguntar y decir precios.', 'Pedir algo en una tienda con 〜をください.'],
      pts: [
        {
          t: 'Números del 0 al 99',
          exp: `| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| いち | に | さん | よん／し | ご | ろく | なな／しち | はち | きゅう／く | じゅう |

Los números se forman como sumas y multiplicaciones: 11 = じゅういち (10+1), 20 = にじゅう (2×10), 35 = さんじゅうご. El 0 es ゼロ o れい. Para 4, 7 y 9 se prefieren よん, なな y きゅう al contar en general.`,
          ex: [['十五[じゅうご]', 'quince'], ['四十[よんじゅう]', 'cuarenta'], ['七十[ななじゅう]', 'setenta'], ['九十九[きゅうじゅうきゅう]', 'noventa y nueve']],
          err: ['Decir しじゅう para 40: lo habitual es よんじゅう.']
        },
        {
          t: 'Centenas, millares y 万',
          exp: `- 100 ひゃく, 300 **さんびゃく**, 600 **ろっぴゃく**, 800 **はっぴゃく** (cambios de sonido).
- 1.000 せん, 3.000 **さんぜん**, 8.000 **はっせん**.
- 10.000 = **いちまん** (一万). El japonés agrupa de cuatro en cuatro cifras: 100.000 = じゅうまん (10 × 10.000), 1.000.000 = ひゃくまん.`,
          ex: [['三百[さんびゃく]', 'trescientos'], ['六百[ろっぴゃく]', 'seiscientos'], ['八千[はっせん]', 'ocho mil'], ['一万[いちまん]', 'diez mil'], ['十万[じゅうまん]', 'cien mil']],
          err: ['Decir «じゅうせん» para 10.000: es いちまん.', 'Olvidar los cambios さんびゃく, ろっぴゃく, はっぴゃく.']
        },
        {
          t: 'Precios: いくらですか・〜をください', str: 'N は いくら ですか。\nN を ください。',
          exp: '**いくら** pregunta el precio. El yen es **円**[えん] (se pronuncia «en»). Para pedir algo: **〜をください** («deme…, por favor»).',
          ex: [['この かばん は {いくら} です か 。', '¿Cuánto cuesta este bolso?', '?'], ['三千[さんぜん] 円[えん] です 。', 'Son 3.000 yenes.'], ['これ を ください 。', 'Deme esto, por favor.'], ['その ワイン は 千五百[せんごひゃく] 円[えん] です 。', 'Ese vino cuesta 1.500 yenes.']],
          err: ['Pronunciar 円 «yen»: en japonés se dice «en».']
        }
      ],
      dlg: [['客', 'すみません 、 この 時計[とけい] は いくら です か 。', 'Disculpe, ¿cuánto cuesta este reloj?'], ['店員', '一万八千[いちまんはっせん] 円[えん] です 。', 'Dieciocho mil yenes.'], ['客', 'じゃ 、 これ を ください 。', 'Entonces, me lo llevo.']],
      sum: ['Números: sumas y multiplicaciones; 万 = 10.000.', 'さんびゃく・ろっぴゃく・はっぴゃく・さんぜん・はっせん.', 'いくらですか / 〜をください.'],
      quiz: [
        ['¿Cómo se lee 600?', ['ろっぴゃく', 'ろくひゃく', 'ろっひゃく', 'ろくびゃく'], 0, '6 + ひゃく cambia a ろっぴゃく.', null, 1],
        ['¿Cuánto es いちまん?', ['10.000', '1.000', '100.000', '1.000.000'], 0, '万 = diez mil.', null, 1],
        ['«¿Cuánto cuesta esto?»', ['これはいくらですか。', 'これはなんですか。', 'これはいくつですか。', 'これをください。'], 0, 'いくら pregunta por el precio; いくつ, por la cantidad o la edad.', null, 2]
      ]
    },
    {
      id: 'c1u4l2', t: 'La hora, los días de la semana y から〜まで', tem: ['c1.8', 'c1.15', 'c1.52'],
      obj: ['Preguntar y decir la hora.', 'Nombrar los días de la semana.', 'Expresar horarios con 〜から〜まで.'],
      pts: [
        {
          t: 'La hora: 〜時[じ]〜分[ふん]',
          exp: `- Horas: número + **時**[じ]. Irregulares: 4時 **よじ**, 7時 **しちじ**, 9時 **くじ**.
- Minutos: **分** se lee ふん o ぷん: いっぷん, にふん, さんぷん, よんぷん, ごふん, ろっぷん, ななふん, はっぷん, きゅうふん, じゅっぷん.
- **半**[はん] = y media; **午前**[ごぜん] = a. m.; **午後**[ごご] = p. m. (van delante de la hora).`,
          ex: [['今[いま] 何時[なんじ] です か 。', '¿Qué hora es?', '?'], ['九時[くじ] 半[はん] です 。', 'Son las nueve y media.'], ['午後[ごご] 四時[よじ] 十分[じゅっぷん] です 。', 'Son las cuatro y diez de la tarde.'], ['午前[ごぜん] 七時[しちじ] です 。', 'Son las siete de la mañana.']],
          err: ['Decir よんじ o きゅうじ: son よじ y くじ.']
        },
        {
          t: 'Días de la semana y 〜から〜まで', str: 'A から B まで',
          exp: `Días: 月曜日[げつようび] (lunes), 火曜日[かようび], 水曜日[すいようび], 木曜日[もくようび], 金曜日[きんようび], 土曜日[どようび], 日曜日[にちようび]. ¿Qué día? = 何曜日[なんようび].

**から** = desde; **まで** = hasta. Se usan con horas, días y lugares.`,
          ex: [['銀行[ぎんこう] は 九時[くじ] {から} 三時[さんじ] まで です 。', 'El banco abre de nueve a tres.'], ['休[やす]み は 土曜日[どようび] から 日曜日[にちようび] {まで} です 。', 'El descanso es de sábado a domingo.'], ['きょう は 何曜日[なんようび] です か 。', '¿Qué día de la semana es hoy?', '?'], ['テスト は 月曜日[げつようび] です 。', 'El examen es el lunes.']],
          err: ['Confundir 何時 (なんじ, qué hora) con 何時間 (なんじかん, cuántas horas).']
        }
      ],
      sum: ['〜時〜分; よじ・しちじ・くじ; いっぷん・さんぷん・じゅっぷん.', '午前 / 午後 delante de la hora; 半 = y media.', 'A から B まで = de A a B.'],
      quiz: [
        ['¿Cómo se lee 9時?', ['くじ', 'きゅうじ', 'くうじ', 'ここのじ'], 0, '9 時 es くじ.', null, 0],
        ['«De lunes a viernes»:', ['月曜日から金曜日まで', '月曜日まで金曜日から', '月曜日に金曜日に', '月曜日と金曜日'], 0, 'から = desde, まで = hasta.', null, 1],
        ['¿Cómo se lee 3分?', ['さんぷん', 'さんふん', 'みっぷん', 'さんぶん'], 0, 'Con 1, 3, 4, 6, 8 y 10, 分 se lee ぷん.', null, 0]
      ]
    },
    {
      id: 'c1u4l3', t: 'Fechas, edad y contadores', tem: ['c1.8', 'c1.60', 'c1.24', 'c1.16', 'c1.52'],
      obj: ['Decir fechas y cumpleaños.', 'Preguntar y decir la edad.', 'Contar objetos con los contadores básicos.', 'Expresar cantidades aproximadas (ぐらい) y totales (で).'],
      pts: [
        {
          t: 'Meses y días del mes',
          exp: `- Meses: número + **月**[がつ]. Irregulares: **しがつ** (abril), **しちがつ** (julio), **くがつ** (septiembre).
- Días: 1 **ついたち**, 2 ふつか, 3 みっか, 4 よっか, 5 いつか, 6 むいか, 7 なのか, 8 ようか, 9 ここのか, 10 とおか, 14 じゅうよっか, 20 **はつか**, 24 にじゅうよっか; el resto, número + にち.
- Orden: **año → mes → día**.`,
          ex: [['誕生日[たんじょうび] は いつ です か 。', '¿Cuándo es tu cumpleaños?', '?'], ['四月[しがつ] 一日[ついたち] です 。', 'Es el uno de abril.'], ['きょう は 九月[くがつ] 二十日[はつか] です 。', 'Hoy es 20 de septiembre.'], ['こどもの日[ひ] は 五月[ごがつ] 五日[いつか] です 。', 'El Día de los Niños es el 5 de mayo.']],
          err: ['Decir いちにち para «el día 1»: el día 1 del mes es ついたち (いちにち = «un día»).']
        },
        {
          t: 'La edad: 〜歳[さい]',
          exp: 'Número + **歳**[さい]. Cambios: 1 いっさい, 8 はっさい, 10 じゅっさい; 20 años = **はたち**. Para preguntar: **何歳**[なんさい]**ですか** o, con más cortesía, **おいくつですか**.',
          ex: [['何歳[なんさい] です か 。', '¿Cuántos años tienes?', '?'], ['二十歳[はたち] です 。', 'Tengo veinte años.'], ['私[わたし] は 三十一歳[さんじゅういっさい] です 。', 'Tengo treinta y un años.']],
          err: ['Decir にじゅっさい para 20: lo normal es はたち.']
        },
        {
          t: 'Contadores: つ, 人, 枚, 台, 冊, 本, 個, 回, 階, 杯, 匹', str: 'N を [número+contador] ください。\nN が [número+contador] あります／います。',
          exp: `En japonés los números van con un **contador** según el tipo de objeto, y normalmente **detrás de la partícula**: りんごを三つください.

| contador | para | ejemplos |
|---|---|---|
| 〜つ | cosas en general (1‑10) | ひとつ, ふたつ, みっつ, よっつ, いつつ… |
| 〜人[にん] | personas | ひとり, ふたり, さんにん, よにん |
| 〜枚[まい] | cosas planas | 切手, シャツ, 紙 |
| 〜台[だい] | máquinas, vehículos | 車, パソコン |
| 〜冊[さつ] | libros, cuadernos | |
| 〜本[ほん] | objetos largos | いっぽん, にほん, さんぼん |
| 〜個[こ] | objetos pequeños | いっこ |
| 〜回[かい] | veces | |
| 〜階[かい] | pisos | いっかい, さんがい |
| 〜杯[はい] | vasos, tazas | いっぱい, にはい, さんばい |
| 〜匹[ひき] | animales pequeños | いっぴき, さんびき |
| 〜歳[さい] | años de edad | |`,
          ex: [['りんご を {三[みっ]つ} ください 。', 'Deme tres manzanas.'], ['学生[がくせい] が {二人[ふたり]} います 。', 'Hay dos estudiantes.'], ['切手[きって] を {五枚[ごまい]} ください 。', 'Deme cinco sellos.'], ['ビール を {一杯[いっぱい]} おねがいします 。', 'Una cerveza, por favor.'], ['ねこ が {三匹[さんびき]} います 。', 'Hay tres gatos.'], ['本[ほん] が {四冊[よんさつ]} あります 。', 'Hay cuatro libros.']],
          err: ['Poner el número delante como en español: «三つりんごを» suena raro; lo normal es «りんごを三つ».', 'Decir いちにん / ににん: son ひとり / ふたり.']
        },
        {
          t: 'ぐらい (cantidad aproximada) y で (total)', str: '[cantidad] ぐらい\n[cantidad] で [precio]',
          exp: '**くらい／ぐらい** detrás de una cantidad = «unos, aproximadamente». **で** detrás de una cantidad indica el **conjunto**: 三冊で五百円 = «los tres, 500 yenes». ぜんぶで = en total.',
          ex: [['駅[えき] まで 十分[じゅっぷん] {ぐらい} です 。', 'Hasta la estación hay unos diez minutos.'], ['学生[がくせい] は 二十人[にじゅうにん] {ぐらい} います 。', 'Hay unos veinte estudiantes.'], ['三冊[さんさつ] {で} 五百[ごひゃく] 円[えん] です 。', 'Los tres (libros) cuestan 500 yenes.'], ['ぜんぶ {で} いくら です か 。', '¿Cuánto es en total?', '?']],
          note: 'Para un momento aproximado se usa **ごろ** (三時ごろ = hacia las tres), no ぐらい. Se amplía aquí porque se confunde a menudo.',
          err: ['Decir 三時ぐらいに para «hacia las tres»: lo correcto es 三時ごろ.']
        }
      ],
      sum: ['Meses: しがつ・しちがつ・くがつ; días: ついたち, ふつか… はつか.', 'Edad: 〜歳, はたち; おいくつですか.', 'Contador detrás de la partícula: りんごを三つ.', 'ぐらい = aprox.; で = en total.'],
      quiz: [
        ['¿Cómo se dice «el uno de abril»?', ['しがつ ついたち', 'よんがつ いちにち', 'しがつ いちにち', 'よんがつ ついたち'], 0, 'Abril = しがつ; día 1 = ついたち.', null, 0],
        ['«Hay dos estudiantes»:', ['学生が二人います。', '学生が二つあります。', '学生が二人あります。', '二学生がいます。'], 0, 'Personas: 〜人 (ふたり) e います.', null, 2],
        ['¿Qué contador usarías para contar coches?', ['台', '本', '枚', '匹'], 0, '台 se usa para máquinas y vehículos.', null, 2],
        ['«Los tres cuestan 500 yenes»:', ['三つで五百円です。', '三つに五百円です。', '三つが五百円です。', '三つぐらい五百円です。'], 0, 'で detrás de la cantidad indica el conjunto.', null, 3]
      ]
    }
  ]
});
JP.reading('c1u4', {
  t: 'La tienda de la estación', es: 'Cerca de la estación hay una tienda. La tienda abre de 7 de la mañana a 11 de la noche. Los domingos descansa. Las manzanas son baratas: tres por 200 yenes. Hoy he comprado seis manzanas.',
  jp: ['駅[えき] の 近[ちか]く に 店[みせ] が あります 。', '店[みせ] は 午前[ごぜん] 七時[しちじ] から 午後[ごご] 十一時[じゅういちじ] まで です 。', '日曜日[にちようび] は 休[やす]み です 。', 'りんご は 安[やす]い です 。 三[みっ]つ で 二百[にひゃく] 円[えん] です 。', 'きょう 、 りんご を 六[むっ]つ 買[か]いました 。'],
  q: [['¿Qué horario tiene la tienda?', ['De 7:00 a 23:00', 'De 7:00 a 11:00', 'De 11:00 a 19:00', 'Todo el día'], 0, '午前七時から午後十一時まで.'], ['¿Cuánto ha pagado por las manzanas?', ['400 yenes', '200 yenes', '600 yenes', '1.200 yenes'], 0, 'Tres por 200 yenes; ha comprado seis → 400 yenes.'], ['¿Qué día cierra?', ['El domingo', 'El sábado', 'El lunes', 'Nunca'], 0, '日曜日は休みです。']]
});

/* ============================ UNIDAD 5 ============================ */
JP.addUnit('c1', {
  id: 'c1u5', title: 'Verbos: la forma ‑ます',
  desc: 'Presente, pasado y negación; ir y venir; を, で, へ, と; adverbios de frecuencia y tiempo; enlaces.',
  lessons: [
    {
      id: 'c1u5l1', t: 'La forma ‑ます: presente, pasado y negación', tem: ['c1.28', 'c1.1', 'c1.42', 'c1.22'],
      obj: ['Conjugar verbos en ‑ます, ‑ません, ‑ました y ‑ませんでした.', 'Hablar de rutinas y planes.', 'Usar に con horas y fechas concretas.'],
      pts: [
        {
          t: 'Verbos en ‑ます: presente y futuro',
          exp: 'La forma **‑ます** es la forma **cortés** del verbo. No distingue presente y futuro: 行きます = voy / iré. Expresa **hábitos** y **acciones futuras**. El verbo siempre va **al final** de la frase y no cambia según la persona (yo, tú, él…).',
          ex: [['毎朝[まいあさ] 六時[ろくじ] に {起[お]きます} 。', 'Me levanto todas las mañanas a las seis.', '+'], ['あした 、 {働[はたら]きます} 。', 'Mañana trabajo.', '+'], ['毎晩[まいばん] 十一時[じゅういちじ] に {寝[ね]ます} 。', 'Me acuesto cada noche a las once.', '+'], ['日曜日[にちようび] に {休[やす]みます} 。', 'Los domingos descanso.', '+']],
          err: ['Cambiar el verbo según la persona: no existe «yo voy / él va», siempre 行きます.']
        },
        {
          t: 'Negativo y pasado', str: '‑ます → ‑ません → ‑ました → ‑ませんでした',
          exp: `| | presente / futuro | pasado |
|---|---|---|
| afirmativo | 働きます | 働きました |
| negativo | 働きません | 働きませんでした |

Esta tabla vale para **todos** los verbos en forma ‑ます.`,
          ex: [['土曜日[どようび] は {働[はたら]きません} 。', 'Los sábados no trabajo.', '-'], ['きのう {勉強[べんきょう]しました} 。', 'Ayer estudié.', 'p'], ['ゆうべ 、 {勉強[べんきょう]しませんでした} 。', 'Anoche no estudié.', 'pn'], ['きのう 何時[なんじ] に 寝[ね]ました か 。', '¿A qué hora te acostaste ayer?', '?']],
          err: ['Decir «ませんでしたです»: ませんでした ya es la forma completa.']
        },
        {
          t: 'に con horas y fechas', str: '[hora／fecha concreta] に V',
          exp: '**に** marca el momento **concreto** en que ocurre algo: 七時に, 日曜日に, 八月に. **No** se usa con palabras relativas como きょう, あした, きのう, 毎日, 今週, 来年… Con los días de la semana es opcional.',
          ex: [['十時[じゅうじ] {に} 寝[ね]ます 。', 'Me acuesto a las diez.'], ['五時[ごじ] {に} 終[お]わります 。', 'Termino a las cinco.'], ['毎日[まいにち] 勉強[べんきょう] します 。', 'Estudio todos los días.'], ['あした 勉強[べんきょう] します 。', 'Mañana estudio.']],
          err: ['«あしたに勉強します» ✗: あした no lleva に.']
        }
      ],
      sum: ['‑ます (presente/futuro), ‑ません, ‑ました, ‑ませんでした.', 'El verbo va al final y no cambia con la persona.', 'に con horas y fechas concretas, no con あした・毎日….'],
      quiz: [
        ['«Ayer no trabajé»:', ['きのう働きませんでした。', 'きのう働きません。', 'きのう働きました。', 'きのうに働きませんでした。'], 0, 'Pasado negativo: ‑ませんでした; きのう no lleva に.', null, 1],
        ['¿Cuál es correcta?', ['毎日勉強します。', '毎日に勉強します。', '毎日を勉強します。', '毎日で勉強します。'], 0, '毎日 es una expresión relativa: no lleva に.', null, 2],
        ['起きます significa…', ['levantarse', 'acostarse', 'trabajar', 'descansar'], 0, '起きます = levantarse; 寝ます = acostarse.', null, 0]
      ]
    },
    {
      id: 'c1u5l2', t: 'Ir, venir y volver: へ, で (medio) y と (compañía)', tem: ['c1.20', 'c1.22', 'c1.29', 'c1.2', 'c1.16', 'c1.19', 'c1.53'],
      obj: ['Usar 行きます, 来ます y 帰ります con へ / に.', 'Decir en qué medio de transporte te mueves (で).', 'Decir con quién (と) y cuándo (いつ).'],
      pts: [
        {
          t: '行[い]きます・来[き]ます・帰[かえ]ります + へ', str: '[lugar] へ 行きます／来ます／帰ります',
          exp: '**へ** (se pronuncia «e») marca la **dirección** de un movimiento. Con estos verbos también se puede usar **に** (destino). **から** marca el origen. 帰ります = volver al lugar propio (casa, país).',
          ex: [['あした 京都[きょうと] {へ} 行[い]きます 。', 'Mañana voy a Kioto.'], ['田中[たなか] さん は 去年[きょねん] 日本[にほん] から 来[き]ました 。', 'El señor Tanaka vino de Japón el año pasado.'], ['何時[なんじ] に うち へ {帰[かえ]ります} か 。', '¿A qué hora vuelves a casa?', '?'], ['どこ へも 行[い]きません 。', 'No voy a ninguna parte.', '-']],
          pron: 'La partícula へ se pronuncia «e».',
          err: ['Usar を con el destino: «京都を行きます» ✗ → 京都へ／に.']
        },
        {
          t: 'で: medio de transporte', str: '[medio] で 行きます',
          exp: '**で** indica el **medio**: 電車で (en tren), バスで (en autobús). «Andando» es **歩**[ある]**いて**, sin で.',
          ex: [['電車[でんしゃ] {で} 会社[かいしゃ] へ 行[い]きます 。', 'Voy a la empresa en tren.'], ['バス {で} 来[き]ました 。', 'Vine en autobús.'], ['駅[えき] から 歩[ある]いて 帰[かえ]りました 。', 'Volví andando desde la estación.'], ['何[なん] {で} 来[き]ました か 。', '¿En qué viniste?', '?']],
          err: ['«歩いてで» ✗: 歩いて no lleva で.']
        },
        {
          t: 'と: con quién', str: '[persona] と (いっしょに) V',
          exp: '**と** detrás de una persona = «con». Puede reforzarse con **いっしょに** (juntos). Solo: **一人**[ひとり]**で**.',
          ex: [['友達[ともだち] {と} 映画館[えいがかん] へ 行[い]きました 。', 'Fui al cine con un amigo.'], ['家族[かぞく] と いっしょに 来[き]ました 。', 'Vine con mi familia.'], ['一人[ひとり] で 行[い]きます 。', 'Voy solo.'], ['だれ {と} 行[い]きました か 。', '¿Con quién fuiste?', '?']],
          err: ['«一人と» ✗ → 一人で.']
        },
        {
          t: 'いつ: ¿cuándo?',
          exp: '**いつ** pregunta por el momento; **no lleva に**. Se responde con la expresión de tiempo (con に si es concreta).',
          ex: [['いつ 日本[にほん] へ 来[き]ました か 。', '¿Cuándo viniste a Japón?', '?'], ['先月[せんげつ] 来[き]ました 。', 'Vine el mes pasado.'], ['来週[らいしゅう] の 月曜日[げつようび] に 帰[かえ]ります 。', 'Vuelvo el lunes de la semana que viene.']],
          err: ['«いつに» ✗ → いつ.']
        }
      ],
      dlgT: 'En la estación.',
      dlg: [['ケン', 'マリア さん 、 あした どこ へ 行[い]きます か 。', 'María, ¿adónde vas mañana?'], ['マリア', '奈良[なら] へ 行[い]きます 。', 'Voy a Nara.'], ['ケン', 'だれ と 行[い]きます か 。', '¿Con quién vas?'], ['マリア', '友達[ともだち] と 行[い]きます 。 電車[でんしゃ] で 行[い]きます 。', 'Voy con una amiga. Vamos en tren.']],
      sum: ['Lugar へ／に 行きます・来ます・帰ります; origen から.', 'Medio で (電車で); 歩いて sin で.', 'Persona と (いっしょに); solo = 一人で.', 'いつ sin に.'],
      quiz: [
        ['«Voy a la universidad en bicicleta»:', ['自転車で大学へ行きます。', '自転車に大学を行きます。', '自転車と大学へ行きます。', '大学で自転車へ行きます。'], 0, 'Medio → で; destino → へ.', null, 1],
        ['«Fui a Tokio con mi familia»:', ['家族と東京へ行きました。', '家族で東京を行きました。', '家族に東京へ行きました。', '家族と東京へ行きます。'], 0, 'Compañía → と; pasado → ました.', null, 2],
        ['¿Cómo se pronuncia へ como partícula?', ['e', 'he', 'he y e', 'ye'], 0, 'La partícula へ se pronuncia «e».', null, 0]
      ]
    },
    {
      id: 'c1u5l3', t: 'Verbos transitivos: を y で (lugar y herramienta)', tem: ['c1.21', 'c1.16', 'c1.29'],
      obj: ['Marcar el complemento directo con を.', 'Indicar dónde ocurre una acción con で.', 'Indicar el instrumento o la lengua con で.'],
      pts: [
        {
          t: 'を: complemento directo', str: 'N を V',
          exp: '**を** (se pronuncia «o») marca **lo que recibe la acción**: パンを食べます (como pan). Verbos frecuentes: 食[た]べます, 飲[の]みます, 買[か]います, 見[み]ます, 聞[き]きます, 読[よ]みます, 書[か]きます, します.',
          ex: [['パン {を} 食[た]べます 。', 'Como pan.'], ['毎朝[まいあさ] コーヒー {を} 飲[の]みます 。', 'Tomo café todas las mañanas.'], ['きのう 映画[えいが] {を} 見[み]ました 。', 'Ayer vi una película.'], ['日曜日[にちようび] 何[なに] {を} します か 。', '¿Qué haces el domingo?', '?'], ['音楽[おんがく] を 聞[き]きます 。', 'Escucho música.'], ['手紙[てがみ] を 書[か]きます 。', 'Escribo una carta.'], ['本[ほん] を 読[よ]みます 。', 'Leo un libro.']],
          pron: 'を se pronuncia «o».',
          err: ['Usar が con verbos de acción: «パンが食べます» ✗ → パンを.']
        },
        {
          t: 'で: lugar donde se realiza una acción', str: '[lugar] で V',
          exp: 'Con verbos de **acción** (estudiar, comer, comprar…), el lugar se marca con **で**.',
          ex: [['図書館[としょかん] {で} 勉強[べんきょう] します 。', 'Estudio en la biblioteca.'], ['デパート {で} くつ を 買[か]いました 。', 'Compré zapatos en los grandes almacenes.'], ['どこ {で} 昼[ひる]ごはん を 食[た]べます か 。', '¿Dónde comes al mediodía?', '?']],
          cmp: '**図書館に います** (estoy en la biblioteca: existencia) / **図書館で 勉強します** (estudio en la biblioteca: acción).',
          err: ['«図書館に勉強します» ✗ → で.']
        },
        {
          t: 'で: herramienta, medio o lengua', str: '[instrumento] で V',
          exp: '**で** indica también **con qué** se hace algo: はしで (con palillos), ペンで, 日本語で (en japonés).',
          ex: [['はし {で} ごはん を 食[た]べます 。', 'Como el arroz con palillos.'], ['日本語[にほんご] {で} レポート を 書[か]きます 。', 'Escribo el informe en japonés.'], ['「ありがとう」 は スペイン語[ご] {で} 何[なん] です か 。', '¿Cómo se dice «arigatō» en español?', '?']],
          err: ['Traducir «con» siempre por と: と es «con una persona»; で, «con un instrumento».']
        }
      ],
      sum: ['を (o) = complemento directo.', 'Lugar de la acción: で (existencia: に).', 'Instrumento o lengua: で.'],
      quiz: [
        ['¿Qué partícula falta? 毎朝ジュース＿＿飲みます。', ['を', 'が', 'で', 'に'], 0, 'ジュース es lo que se bebe: complemento directo → を.', null, 0],
        ['«Compro en el supermercado»: スーパー＿＿買います。', ['で', 'に', 'を', 'へ'], 0, 'Lugar donde ocurre una acción → で.', null, 1],
        ['«Escribo con bolígrafo»:', ['ペンで書きます。', 'ペンと書きます。', 'ペンを書きます。', 'ペンに書きます。'], 0, 'Instrumento → で; と sería «junto con».', null, 2]
      ]
    },
    {
      id: 'c1u5l4', t: 'Frecuencia, cantidad y tiempo: adverbios', tem: ['c1.33', 'c1.34'],
      obj: ['Decir con qué frecuencia haces algo.', 'Matizar cantidad y grado.', 'Usar adverbios de tiempo: もう, まだ, すぐ, これから…'],
      pts: [
        {
          t: 'Frecuencia: いつも、よく、ときどき、あまり、ぜんぜん',
          exp: 'De más a menos: **いつも** (siempre) > **よく** (a menudo) > **ときどき** (a veces) > **あまり** + negativo (no mucho) > **ぜんぜん** + negativo (nada, nunca). Se colocan normalmente antes del verbo o al inicio.',
          ex: [['{いつも} 七時[しちじ] に 起[お]きます 。', 'Siempre me levanto a las siete.'], ['{よく} 映画[えいが] を 見[み]ます 。', 'Veo películas a menudo.'], ['{ときどき} 料理[りょうり] を します 。', 'A veces cocino.'], ['お酒[さけ] は {あまり} 飲[の]みません 。', 'No bebo mucho alcohol.', '-'], ['テレビ は {ぜんぜん} 見[み]ません 。', 'No veo nada la televisión.', '-']],
          err: ['«あまり飲みます» ✗: あまり y ぜんぜん exigen verbo negativo.']
        },
        {
          t: 'Cantidad y grado: たくさん、すこし、ちょっと、だいたい、とても',
          exp: '**たくさん** (mucho, muchos), **すこし** / **ちょっと** (un poco; ちょっと es más coloquial), **だいたい** (más o menos, casi todo), **とても** (muy, con adjetivos).',
          ex: [['水[みず] を {たくさん} 飲[の]みます 。', 'Bebo mucha agua.'], ['日本語[にほんご] が {すこし} わかります 。', 'Entiendo un poco de japonés.'], ['宿題[しゅくだい] は {だいたい} 終[お]わりました 。', 'Ya he terminado casi todos los deberes.'], ['きょう は {とても} 暑[あつ]い です 。', 'Hoy hace mucho calor.']],
          err: ['Usar とても con verbos para decir «mucho»: «とても食べます» ✗ → たくさん食べます.']
        },
        {
          t: 'Tiempo: もう、まだ、いま、すぐ、これから、はじめて、また、そろそろ、はやく',
          exp: `- **もう** (ya) / **まだ** (todavía): もう食べましたか → いいえ、まだです.
- **いま** (ahora), **すぐ** (enseguida), **これから** (a partir de ahora, ahora mismo).
- **はじめて** (por primera vez), **また** (otra vez), **そろそろ** (ya va siendo hora), **はやく** (pronto, rápido).`,
          ex: [['{もう} 昼[ひる]ごはん を 食[た]べました か 。', '¿Ya has comido?', '?'], ['いいえ 、 {まだ} です 。', 'No, todavía no.', '-'], ['{すぐ} 行[い]きます 。', 'Voy enseguida.'], ['{これから} 勉強[べんきょう] します 。', 'Ahora me pongo a estudiar.'], ['{はじめて} 日本[にほん] へ 来[き]ました 。', 'He venido a Japón por primera vez.'], ['{そろそろ} 帰[かえ]ります 。', 'Ya me voy yendo.'], ['{また} 来[き]ます 。', 'Volveré.']],
          err: ['Responder «いいえ、食べませんでした» a もう〜ましたか: lo natural es «いいえ、まだです».']
        }
      ],
      sum: ['いつも > よく > ときどき > あまり〜ない > ぜんぜん〜ない.', 'たくさん (cantidad) / とても (grado con adjetivos).', 'もう〜ましたか → いいえ、まだです.'],
      quiz: [
        ['«No veo nada la televisión»:', ['テレビはぜんぜん見ません。', 'テレビはぜんぜん見ます。', 'テレビはとても見ません。', 'テレビはよく見ません。'], 0, 'ぜんぜん + negativo = nada en absoluto.', null, 0],
        ['A «もう宿題をしましたか» respondes que todavía no:', ['いいえ、まだです。', 'いいえ、もうです。', 'はい、まだです。', 'いいえ、しました。'], 0, 'まだです = todavía no.', null, 2],
        ['«Bebo mucha agua»:', ['水をたくさん飲みます。', '水をとても飲みます。', '水がたくさんです飲みます。', '水をあまり飲みます。'], 0, 'たくさん expresa cantidad con verbos.', null, 1]
      ]
    },
    {
      id: 'c1u5l5', t: 'Antes y después; enlazar frases', tem: ['c1.35', 'c1.32', 'c1.36', 'c1.15'],
      obj: ['Ordenar acciones con 〜のまえに / 〜のあとで.', 'Enlazar frases con そして, それから, でも y が.', 'Dar razones con から.'],
      pts: [
        {
          t: 'N の まえに ／ N の あとで; まえに y あとで', str: 'N の まえに V\nN の あとで V',
          exp: 'Con sustantivos de acción (食事, 授業, 仕事…): **Nのまえに** (antes de N) y **Nのあとで** (después de N). Solos, **まえに** = antes, anteriormente; **あとで** = luego, más tarde.',
          ex: [['ごはん の {まえに} 手[て] を 洗[あら]います 。', 'Antes de comer me lavo las manos.'], ['じゅぎょう の {あとで} 図書館[としょかん] へ 行[い]きます 。', 'Después de clase voy a la biblioteca.'], ['仕事[しごと] の あとで 、 ジム へ 行[い]きます 。', 'Después del trabajo voy al gimnasio.'], ['{あとで} 電話[でんわ] します 。', 'Te llamo luego.'], ['{まえに} 一度[いちど] 来[き]ました 。', 'Ya vine una vez antes.']],
          err: ['Olvidar の: «ごはんまえに» ✗ → ごはんのまえに.']
        },
        {
          t: 'そして y それから',
          exp: '**そして** = «y (además)», añade información. **それから** = «y después», indica el **hecho posterior** en una secuencia.',
          ex: [['朝[あさ]ごはん を 食[た]べました 。 {それから} 、 会社[かいしゃ] へ 行[い]きました 。', 'Desayuné. Después fui a la empresa.'], ['この へや は 広[ひろ]い です 。 {そして} 、 明[あか]るい です 。', 'Esta habitación es amplia. Y además es luminosa.']],
          err: ['Usar と para unir frases: と solo une sustantivos.']
        },
        {
          t: 'でも y が: oposición',
          exp: '**でも** va al **principio** de la segunda frase («Pero…»). **が** va al **final** de la primera, tras です/ます: «…, pero…». Ambos oponen dos ideas.',
          ex: [['日本語[にほんご] は むずかしい です 。 {でも} 、 おもしろい です 。', 'El japonés es difícil. Pero es interesante.'], ['日本語[にほんご] は むずかしい です {が} 、 おもしろい です 。', 'El japonés es difícil, pero interesante.']],
          err: ['Poner でも al final de la primera frase: でも empieza la segunda.']
        },
        {
          t: 'から: causa («porque»)', str: '[razón] から、[resultado]。',
          exp: '**から** va **detrás de la razón**: 時間がありませんから、… = «como no tengo tiempo, …». Para responder a **どうして** (¿por qué?), se termina con 〜から.',
          ex: [['時間[じかん] が ありません {から} 、 タクシー で 行[い]きます 。', 'Como no tengo tiempo, voy en taxi.'], ['どうして 休[やす]みました か 。 ── 病気[びょうき] でした {から} 。', '¿Por qué faltaste? — Porque estaba enfermo.']],
          err: ['Colocar から delante de la razón, como «porque» en español.']
        }
      ],
      sum: ['Nのまえに / Nのあとで; あとで = luego.', 'そして = y además; それから = y después.', 'でも (inicio) / が (final): pero.', 'Razón + から.'],
      quiz: [
        ['«Después de clase, voy a la cafetería»:', ['じゅぎょうのあとで、きっさてんへ行きます。', 'じゅぎょうあとで、きっさてんへ行きます。', 'じゅぎょうのまえに、きっさてんへ行きます。', 'あとでじゅぎょうの、きっさてんへ行きます。'], 0, 'N の あとで = después de N.', null, 0],
        ['¿Dónde va から? «Como hace calor, abro la ventana».', ['暑いですから、窓をあけます。', 'から暑いです、窓をあけます。', '窓をあけますから、暑いです。', '暑いですが、窓をあけます。'], 0, 'から va detrás de la razón.', null, 3],
        ['Completa: 高いです＿＿、おいしいです (es caro, pero rico).', ['が', 'から', 'そして', 'と'], 0, 'が al final de la primera frase = «pero».', null, 2]
      ]
    }
  ]
});
JP.reading('c1u5', {
  t: 'Mi domingo', es: 'El domingo me levanté a las nueve. Desayuné pan y café. Después fui a Shibuya en tren con una amiga. En unos grandes almacenes compré zapatos. Luego comimos ramen. Volví a casa a las seis. Por la noche estudié un poco de japonés.',
  jp: ['日曜日[にちようび] 、 九時[くじ] に 起[お]きました 。', '朝[あさ]ごはん に パン と コーヒー を 食[た]べました 。', 'それから 、 友達[ともだち] と 電車[でんしゃ] で 渋谷[しぶや] へ 行[い]きました 。', 'デパート で くつ を 買[か]いました 。 それから 、 ラーメン を 食[た]べました 。', '六時[ろくじ] に うち へ 帰[かえ]りました 。 夜[よる] 、 日本語[にほんご] を すこし 勉強[べんきょう] しました 。'],
  q: [['¿Cómo fue a Shibuya?', ['En tren, con una amiga', 'En autobús, solo', 'Andando, con su familia', 'En coche'], 0, '友達と電車で渋谷へ行きました。'], ['¿Qué compró?', ['Zapatos', 'Ramen', 'Un libro', 'Pan'], 0, 'デパートでくつを買いました。'], ['¿Qué hizo por la noche?', ['Estudió un poco de japonés', 'Vio la tele', 'Volvió a Shibuya', 'Se acostó a las seis'], 0, '夜、日本語をすこし勉強しました。']]
});

/* ============================ UNIDAD 6 ============================ */
JP.addUnit('c1', {
  id: 'c1u6', title: 'Adjetivos, gustos y deseos',
  desc: 'Adjetivos ‑い y ‑な en presente y pasado; が con すき, じょうず, わかる; ほしい y ‑たい; よ, ね, について y でも.',
  lessons: [
    {
      id: 'c1u6l1', t: 'Adjetivos ‑い y ‑な', tem: ['c1.9', 'c1.56', 'c1.55', 'c1.41'],
      obj: ['Distinguir los dos tipos de adjetivos.', 'Conjugarlos en afirmativo y negativo.', 'Colocarlos delante del sustantivo.', 'Preguntar «¿cómo es?» con どう / どんな.'],
      pts: [
        {
          t: 'Adjetivos ‑い', str: 'N は Adj‑い です。\nN は Adj‑くない です。',
          exp: 'Terminan en **‑い** y se conjugan cambiando esa い: **おもしろい** → negativo **おもしろくない**です. Excepción: **いい** (bueno) → **よくない**.',
          ex: [['この 本[ほん] は {おもしろい} です 。', 'Este libro es interesante.', '+'], ['日本[にほん] の 夏[なつ] は 暑[あつ]い です 。', 'El verano en Japón es caluroso.', '+'], ['この カレー は {辛[から]くない} です 。', 'Este curry no es picante.', '-'], ['ケーキ は 甘[あま]い です か 。', '¿El pastel es dulce?', '?']],
          err: ['«おもしろいじゃありません» ✗ → おもしろくないです.', '«いくない» ✗ → よくない.']
        },
        {
          t: 'Adjetivos ‑な', str: 'N は Adj です。\nN は Adj じゃありません。',
          exp: 'Se comportan como sustantivos: **静[しず]かです** / **静かじゃありません**. Ojo: **きれい** (bonito, limpio) y **きらい** (que no gusta) terminan en い pero son **adjetivos ‑な**.',
          ex: [['この 町[まち] は {静[しず]か} です 。', 'Este pueblo es tranquilo.', '+'], ['田中[たなか] さん は {親切[しんせつ]} です 。', 'El señor Tanaka es amable.', '+'], ['ここ は {きれい} じゃ_ありません 。', 'Aquí no está limpio.', '-'], ['東京[とうきょう] は にぎやか です か 。', '¿Tokio es animado?', '?']],
          err: ['«きれくない» ✗: きれい es ‑な → きれいじゃありません.']
        },
        {
          t: 'Delante del sustantivo', str: 'Adj‑い + N\nAdj‑な + N',
          exp: 'Los ‑い van tal cual (**大きい車**); los ‑な añaden **な** (**静かな町**). **どんな** + N pregunta «¿qué clase de N?».',
          ex: [['{大[おお]きい} 車[くるま] です 。', 'Es un coche grande.'], ['{静[しず]かな} 町[まち] です 。', 'Es un pueblo tranquilo.'], ['赤[あか]い かばん を 買[か]いました 。', 'Compré un bolso rojo.'], ['どんな 人[ひと] です か 。 ── {親切[しんせつ]な} 人[ひと] です 。', '¿Qué clase de persona es? — Es una persona amable.']],
          err: ['«大きいな車» ✗ / «静か町» ✗.']
        },
        {
          t: 'とても / あまり; どう',
          exp: '**とても** + adjetivo = muy; **あまり** + adjetivo negativo = no muy. **どう** pregunta la impresión: 〜はどうですか (¿qué tal…?).',
          ex: [['この 店[みせ] は {あまり} 高[たか]くない です 。', 'Esta tienda no es muy cara.', '-'], ['日本[にほん] の 生活[せいかつ] は {どう} です か 。', '¿Qué tal la vida en Japón?', '?'], ['とても 楽[たの]しい です 。', 'Es muy divertida.', '+']],
          err: ['«あまり高いです» ✗: あまり exige negativo.']
        }
      ],
      sum: ['‑い: 〜い → 〜くない (いい → よくない).', '‑な: 〜です → 〜じゃありません (きれい, きらい son ‑な).', 'Ante sustantivo: 大きい車 / 静かな町.', 'とても (muy) / あまり〜ない (no muy).'],
      quiz: [
        ['Negativo de おいしい:', ['おいしくないです', 'おいしいじゃありません', 'おいしいくないです', 'おいしくありませんです'], 0, 'Adjetivo ‑い: cambia い por くない.', null, 0],
        ['Negativo de きれい:', ['きれいじゃありません', 'きれくないです', 'きれいくないです', 'きれいないです'], 0, 'きれい es adjetivo ‑な.', null, 1],
        ['«Un pueblo tranquilo»:', ['静かな町', '静か町', '静かの町', '静かい町'], 0, 'Adjetivo ‑な + な + sustantivo.', null, 2]
      ]
    },
    {
      id: 'c1u6l2', t: 'Adjetivos en pasado', tem: ['c1.9', 'c1.41'],
      obj: ['Conjugar adjetivos ‑い y ‑な en pasado afirmativo y negativo.', 'Contar cómo fue un viaje o una fiesta.'],
      pts: [
        {
          t: '‑い en pasado: ‑かったです / ‑くなかったです',
          exp: `| | presente | pasado |
|---|---|---|
| afirm. | 寒いです | 寒**かった**です |
| neg. | 寒くないです | 寒**くなかった**です |

いい → **よかった**です / **よくなかった**です.`,
          ex: [['きのう は {寒[さむ]かった} です 。', 'Ayer hizo frío.', 'p'], ['旅行[りょこう] は {楽[たの]しかった} です 。', 'El viaje fue divertido.', 'p'], ['テスト は {むずかしくなかった} です 。', 'El examen no fue difícil.', 'pn'], ['天気[てんき] は {よかった} です 。', 'Hizo buen tiempo.', 'p']],
          err: ['«寒いでした» ✗ → 寒かったです.', '«いかった» ✗ → よかった.']
        },
        {
          t: '‑な y sustantivos en pasado: でした / じゃありませんでした',
          exp: 'Igual que los sustantivos: **静かでした** / **静かじゃありませんでした**.',
          ex: [['パーティー は {にぎやか} でした 。', 'La fiesta estuvo animada.', 'p'], ['町[まち] は 静[しず]か {じゃ_ありませんでした} 。', 'La ciudad no estaba tranquila.', 'pn'], ['きのう は いい 天気[てんき] でした 。', 'Ayer hizo un día bueno.', 'p'], ['京都[きょうと] は どう でした か 。', '¿Qué tal Kioto?', '?']],
          err: ['«静かかったです» ✗ → 静かでした.']
        }
      ],
      sum: ['‑い: 〜かったです / 〜くなかったです (よかった).', '‑な y sustantivos: でした / じゃありませんでした.'],
      quiz: [
        ['Pasado de 楽しいです:', ['楽しかったです', '楽しいでした', '楽しかったでした', '楽しくでした'], 0, '‑い → ‑かったです.', null, 0],
        ['Pasado negativo de 静かです:', ['静かじゃありませんでした', '静かくなかったです', '静かじゃなかったでした', '静かでしたじゃありません'], 0, '‑な: じゃありませんでした.', null, 1],
        ['«Hizo buen tiempo»:', ['天気はよかったです。', '天気はいかったです。', '天気はいいでした。', '天気はよいでしたです。'], 0, 'いい → よかった.', null, 0]
      ]
    },
    {
      id: 'c1u6l3', t: 'Gustos, habilidades y posesión: が', tem: ['c1.17', 'c1.5', 'c1.57'],
      obj: ['Usar が para marcar el sujeto y la información nueva.', 'Expresar gustos y habilidades con すき, きらい, じょうず, へた.', 'Usar わかります y あります con が.'],
      pts: [
        {
          t: 'が: sujeto e información nueva',
          exp: '**が** marca el **sujeto** cuando aporta **información nueva** o es la respuesta a una pregunta. Los interrogativos en posición de sujeto llevan siempre **が** (だれが, なにが), nunca は.',
          ex: [['だれ {が} 来[き]ました か 。', '¿Quién ha venido?', '?'], ['田中[たなか] さん {が} 来[き]ました 。', 'Ha venido el señor Tanaka.'], ['あ 、 バス {が} 来[き]ました 。', '¡Ah, viene el autobús!']],
          cmp: '**田中さんは来ました** (en cuanto a Tanaka, vino) / **田中さんが来ました** (el que vino fue Tanaka; información nueva).',
          err: ['«だれは来ましたか» ✗ → だれが.']
        },
        {
          t: 'すき・きらい・じょうず・へた + が', str: '[persona] は N が すき／きらい／じょうず／へた です。',
          exp: 'Lo que gusta o en lo que uno es hábil se marca con **が** (no con を). すき, きらい, じょうず y へた son adjetivos ‑な. じょうず no se usa para uno mismo (resultaría presuntuoso).',
          ex: [['私[わたし] は 音楽[おんがく] {が} 好[す]き です 。', 'Me gusta la música.'], ['マリア さん は 料理[りょうり] が {上手[じょうず]} です 。', 'María cocina muy bien.'], ['私[わたし] は スポーツ が {下手[へた]} です 。', 'Se me dan mal los deportes.'], ['野菜[やさい] が {きらい} です 。', 'No me gustan las verduras.'], ['どんな 映画[えいが] が 好[す]き です か 。', '¿Qué tipo de películas te gustan?', '?']],
          err: ['«音楽を好きです» ✗ → 音楽が.', 'Decir «私は日本語が上手です»: suena poco modesto.']
        },
        {
          t: 'わかります・あります con が',
          exp: '**わかります** (entender) y **あります** (tener) también marcan su objeto con **が**.',
          ex: [['日本語[にほんご] {が} わかります か 。', '¿Entiendes japonés?', '?'], ['ひらがな が すこし わかります 。', 'Entiendo un poco el hiragana.'], ['お金[かね] {が} ありません 。', 'No tengo dinero.', '-'], ['時間[じかん] が あります か 。', '¿Tienes tiempo?', '?']],
          err: ['«日本語をわかります» ✗ → 日本語が.']
        }
      ],
      sum: ['が marca el sujeto / información nueva; だれが, なにが.', 'N が すき・きらい・じょうず・へた.', 'N が わかります / あります.'],
      quiz: [
        ['«Me gusta el fútbol»:', ['サッカーが好きです。', 'サッカーを好きです。', 'サッカーに好きです。', 'サッカーは好きくないです。'], 0, 'すき marca su objeto con が.', null, 1],
        ['¿Qué partícula? だれ＿＿来ましたか。', ['が', 'は', 'を', 'も'], 0, 'Un interrogativo sujeto siempre lleva が.', null, 0],
        ['«¿Entiendes el katakana?»', ['カタカナがわかりますか。', 'カタカナをわかりますか。', 'カタカナにわかりますか。', 'カタカナでわかりますか。'], 0, 'わかります lleva が.', null, 2]
      ]
    },
    {
      id: 'c1u6l4', t: 'Deseos: ほしい y ‑たい', tem: ['c1.5'],
      obj: ['Decir qué cosa quieres (ほしい).', 'Decir qué quieres hacer (‑たい).', 'Saber cuándo no conviene usarlos.'],
      pts: [
        {
          t: 'N が ほしいです', str: '[yo] は N が ほしい です。',
          exp: '**ほしい** = querer tener **algo**. Es un adjetivo ‑い: ほしくないです, ほしかったです. El objeto va con **が**. Solo para el hablante (o para preguntar al oyente).',
          ex: [['新[あたら]しい パソコン {が} ほしい です 。', 'Quiero un ordenador nuevo.'], ['車[くるま] は {ほしくない} です 。', 'No quiero coche.', '-'], ['何[なに] が ほしい です か 。', '¿Qué quieres?', '?']],
          err: ['«パソコンをほしいです» ✗ → が.']
        },
        {
          t: 'Raíz + たい: querer hacer', str: 'V(ます) → V たい です',
          exp: 'Se quita **ます** y se añade **たい**: 行きます → **行きたい**です. Se conjuga como adjetivo ‑い: 行きたくないです, 行きたかったです. El objeto puede ir con を o con が.',
          ex: [['日本[にほん] へ {行[い]きたい} です 。', 'Quiero ir a Japón.'], ['すし を {食[た]べたい} です 。', 'Quiero comer sushi.'], ['きょう は 何[なに] も {したくない} です 。', 'Hoy no quiero hacer nada.', '-'], ['何[なに] を {飲[の]みたい} です か 。', '¿Qué quieres beber?', '?']],
          cmp: '**ほしい** = quiero una cosa (sustantivo). **‑たい** = quiero hacer algo (verbo).',
          err: ['Preguntar a un superior «コーヒーが飲みたいですか»: suena demasiado directo. Mejor «コーヒーはいかがですか».', 'Usar ‑たい para otra persona: «田中さんは行きたいです» ✗ (se verá ‑たがる en el curso 2).']
        }
      ],
      sum: ['N が ほしいです = quiero (cosa).', 'V‑たいです = quiero (hacer); se conjuga como ‑い.', 'Solo para uno mismo; con superiores, いかがですか.'],
      quiz: [
        ['«Quiero ver una película japonesa»:', ['日本の映画を見たいです。', '日本の映画がほしいです見ます。', '日本の映画を見ほしいです。', '日本の映画を見ますたいです。'], 0, 'Raíz de 見ます (見) + たい.', null, 1],
        ['«No quiero nada»:', ['何もほしくないです。', '何もほしいじゃありません。', '何がほしくないです。', '何もほしいません。'], 0, 'ほしい es ‑い: ほしくない; 何も + negativo.', null, 0],
        ['Para ofrecer café a tu jefe dices…', ['コーヒーはいかがですか。', 'コーヒーが飲みたいですか。', 'コーヒーがほしいですか。', 'コーヒーを飲みますか、飲みませんか。'], 0, 'Preguntar directamente por los deseos de un superior es descortés: se usa いかがですか.', null, 1]
      ]
    },
    {
      id: 'c1u6l5', t: 'よ・ね, について, でも y は de contraste', tem: ['c1.26', 'c1.25', 'c1.23', 'c1.11'],
      obj: ['Buscar acuerdo con ね y aportar información con よ.', 'Hablar sobre un tema con について.', 'Sugerir con でも («… o algo»).', 'Contrastar con は.'],
      pts: [
        {
          t: 'ね: buscar acuerdo',
          exp: '**ね** al final busca la **complicidad** del oyente: «¿verdad?», «¿eh?». También se usa para mostrar acuerdo: そうですね (pues sí).',
          ex: [['いい 天気[てんき] です {ね} 。', 'Hace buen día, ¿verdad?'], ['この ケーキ 、 おいしい です {ね} 。', 'Qué rico está este pastel, ¿eh?'], ['そう です ね 。', 'Pues sí, es verdad.']],
          err: ['Usar ね para informar de algo que el otro no sabe: ahí va よ.']
        },
        {
          t: 'よ: informar con convicción',
          exp: '**よ** al final transmite **información nueva** al oyente o una convicción: «¿sabes?», «te lo digo yo».',
          ex: [['あの 店[みせ] は 安[やす]い です {よ} 。', 'Esa tienda es barata, ¿sabes?'], ['この 電車[でんしゃ] は 京都[きょうと] へ 行[い]きません {よ} 。', 'Oye, este tren no va a Kioto.', '-']],
          cmp: '**ね** = algo que los dos sabemos o sentimos. **よ** = algo que yo sé y tú no.',
          err: ['Abusar de よ con superiores: puede sonar insistente.']
        },
        {
          t: 'について: sobre (tema)', str: 'N について V',
          exp: '**について** = «sobre, acerca de»: indica el tema de hablar, escribir, preguntar, investigar…',
          ex: [['日本[にほん] の 文化[ぶんか] {について} 話[はな]します 。', 'Hablo sobre la cultura japonesa.'], ['スペイン の 料理[りょうり] {について} レポート を 書[か]きました 。', 'Escribí un informe sobre la cocina española.']],
          err: ['Usar の: «日本の文化の話します» ✗.']
        },
        {
          t: 'でも: poner un ejemplo (sugerencia suave)', str: 'N でも V',
          exp: '**でも** detrás de un sustantivo presenta una opción como **ejemplo**, sin cerrarse a otras: お茶でも = «un té o algo». Suaviza invitaciones y propuestas.',
          ex: [['日曜日[にちようび] は 映画[えいが] {でも} 見[み]たい です 。', 'El domingo quiero ver una peli o algo así.'], ['コーヒー {でも} いかが です か 。', '¿Le apetece un café o algo?', '?']],
          err: ['Confundir este でも (detrás de un sustantivo) con でも «pero» (al principio de frase).']
        },
        {
          t: 'は de contraste',
          exp: 'Además de marcar el tema, **は** sirve para **contrastar** dos elementos: «A sí…, pero B no».',
          ex: [['肉[にく] は 食[た]べます が 、 魚[さかな] {は} 食[た]べません 。', 'Carne sí como, pero pescado no.', '-'], ['すし は 好[す]き です が 、 さしみ {は} あまり 好[す]き じゃ_ありません 。', 'El sushi me gusta, pero el sashimi no mucho.', '-']],
          err: ['Usar が en el segundo elemento: se pierde el contraste.']
        }
      ],
      sum: ['ね = ¿verdad? / よ = ¿sabes?', 'N について = sobre N.', 'N でも = N o algo así (sugerencia).', 'は contrasta: A は…が、B は….'],
      quiz: [
        ['Le dices a un amigo algo que no sabe: «Mañana hay examen, ¿eh?»', ['あしたはテストがありますよ。', 'あしたはテストがありますね。', 'あしたはテストがありますか。', 'あしたはテストでもあります。'], 0, 'Información nueva para el oyente → よ.', null, 1],
        ['«¿Tomamos un té o algo?»', ['お茶でも飲みませんか。', 'お茶も飲みませんか。', 'お茶が飲みませんか。', 'お茶でも飲みますよ。'], 0, 'でも presenta un ejemplo de forma suave.', null, 3],
        ['«Escribí sobre Japón»:', ['日本について書きました。', '日本にして書きました。', '日本のついて書きました。', '日本で書きました。'], 0, 'について = sobre.', null, 2]
      ]
    }
  ]
});
JP.reading('c1u6', {
  t: 'Un viaje a Kioto', es: 'La semana pasada fui a Kioto. Kioto es una ciudad muy bonita. Hay muchos templos antiguos. Hacía mucho frío, pero fue divertido. La comida de Kioto estaba muy rica. El tofu me gusta mucho. El año que viene quiero volver a ir.',
  jp: ['先週[せんしゅう] 、 京都[きょうと] へ 行[い]きました 。', '京都[きょうと] は とても きれいな 町[まち] です 。 古[ふる]い お寺[てら] が たくさん あります 。', 'とても 寒[さむ]かった です が 、 楽[たの]しかった です 。', '京都[きょうと] の 料理[りょうり] は とても おいしかった です 。 私[わたし] は とうふ が 大好[だいす]き です 。', '来年[らいねん] また 行[い]きたい です 。'],
  q: [['¿Qué tiempo hacía?', ['Mucho frío', 'Mucho calor', 'Buen tiempo', 'Llovía'], 0, 'とても寒かったです.'], ['¿Qué le gusta mucho?', ['El tofu', 'Los templos', 'El frío', 'El sushi'], 0, 'とうふが大好きです.'], ['¿Qué quiere hacer el año que viene?', ['Volver a Kioto', 'Ir a Tokio', 'Aprender a cocinar', 'Comprar tofu'], 0, '来年また行きたいです.']]
});

/* ============================ UNIDAD 7 ============================ */
JP.addUnit('c1', {
  id: 'c1u7', title: 'Invitar, dar y recibir, hablar de ti',
  desc: 'Invitar y rechazar con tacto, verbos de dar y recibir, prestar y devolver, familia, casa y trabajo.',
  lessons: [
    {
      id: 'c1u7l1', t: 'Invitar y aceptar: ‑ませんか, ‑ましょう', tem: ['c1.3', 'c1.28', 'c1.40'],
      obj: ['Invitar con ‑ませんか.', 'Proponer y aceptar con ‑ましょう / ‑ましょうか.', 'Rechazar una invitación sin decir «no».'],
      pts: [
        {
          t: '‑ませんか: invitar', str: 'V‑ませんか。',
          exp: 'La forma negativa interrogativa **‑ませんか** («¿no…?») es la manera **cortés** de invitar: deja al otro la libertad de decidir.',
          ex: [['いっしょに 映画[えいが] を {見[み]ません} か 。', '¿Vemos juntos una película?', '?'], ['お茶[ちゃ] でも {飲[の]みません} か 。', '¿Tomamos un té o algo?', '?'], ['土曜日[どようび] に テニス を しません か 。', '¿Jugamos al tenis el sábado?', '?']],
          err: ['Invitar con «‑ますか»: «映画を見ますか» pregunta si vas a ver una película, no invita.']
        },
        {
          t: '‑ましょう / ‑ましょうか: proponer y aceptar', str: 'V‑ましょう。\nV‑ましょうか。',
          exp: '**‑ましょう** = «hagamos…»: propone con entusiasmo o acepta una invitación (ええ、行きましょう). **‑ましょうか** = «¿hacemos…?, ¿quedamos…?»: propone consultando al otro.',
          ex: [['ええ 、 {行[い]きましょう} 。', 'Sí, vamos.'], ['ちょっと {休[やす]みましょう} 。', 'Descansemos un poco.'], ['どこ で {会[あ]いましょう} か 。', '¿Dónde quedamos?', '?'], ['駅[えき] の 前[まえ] で 会[あ]いましょう 。', 'Quedemos delante de la estación.']],
          cmp: '**‑ませんか**: invito respetando tu decisión. **‑ましょうか**: propongo y consulto. **‑ましょう**: decido o acepto con entusiasmo.',
          err: ['Responder a una invitación con «はい、見ます»: lo natural es «ええ、見ましょう» o «いいですね».']
        },
        {
          t: 'Rechazar sin decir «no»',
          exp: 'En japonés se evita el «no» directo. Fórmulas: **〜はちょっと…** (es que… dejando la frase sin terminar), **ざんねんですが** (lo siento, pero…), **また こんど** (otra vez será), **けっこうです** (no, gracias: al rechazar un ofrecimiento).',
          ex: [['土曜日[どようび] は {ちょっと} … 。', 'El sábado es que… (no puedo).'], ['ざんねん です が 、 用事[ようじ] が あります 。', 'Lo siento, pero tengo un compromiso.'], ['また こんど おねがいします 。', 'Otra vez será.'], ['いいえ 、 {けっこう} です 。', 'No, gracias.']],
          err: ['Rechazar con «いいえ、行きません»: suena tajante.']
        }
      ],
      dlg: [['ケン', 'マリア さん 、 日曜日[にちようび] に いっしょに 映画[えいが] を 見[み]ません か 。', 'María, ¿vemos una película juntos el domingo?'], ['マリア', '日曜日[にちようび] は ちょっと … 。', 'El domingo es que…'], ['ケン', 'じゃ 、 土曜日[どようび] は どう です か 。', 'Entonces, ¿qué tal el sábado?'], ['マリア', 'いい です ね 。 見[み]ましょう 。', '¡Buena idea! Vamos.'], ['ケン', 'どこ で 会[あ]いましょう か 。', '¿Dónde quedamos?']],
      sum: ['Invitar: ‑ませんか.', 'Aceptar o proponer: ‑ましょう; consultar: ‑ましょうか.', 'Rechazar: 〜はちょっと…, ざんねんですが…, けっこうです.'],
      quiz: [
        ['Invita a tu compañero a comer juntos:', ['いっしょに昼ごはんを食べませんか。', 'いっしょに昼ごはんを食べますか。', 'いっしょに昼ごはんを食べたいですか。', 'いっしょに昼ごはんを食べました。'], 0, '‑ませんか es la forma cortés de invitar.', null, 0],
        ['Rechaza con tacto una invitación para el viernes:', ['金曜日はちょっと…。', 'いいえ、行きません。', '金曜日はだめです。', '行きましょう。'], 0, 'Dejar la frase sin terminar con ちょっと es la forma educada de rechazar.', null, 2],
        ['«¿Dónde quedamos?»', ['どこで会いましょうか。', 'どこに会いませんか。', 'どこで会いますよ。', 'どこを会いましょう。'], 0, '‑ましょうか propone consultando.', null, 1]
      ]
    },
    {
      id: 'c1u7l2', t: 'Dar y recibir: あげます・もらいます・くれます', tem: ['c1.4', 'c1.22', 'c1.41'],
      obj: ['Decir qué das a alguien y qué recibes.', 'Marcar al receptor o la fuente con に / から.', 'Usar くれます cuando alguien te da algo a ti.'],
      intro: 'En japonés hay varios verbos para «dar» según la **dirección** del regalo respecto a quien habla. Es el sistema やりもらい, que en el curso 2 se usará también con favores.',
      pts: [
        {
          t: 'A は B に N を あげます', str: '[yo/otro] は [receptor] に N を あげます',
          exp: '**あげます** = dar, cuando el objeto **se aleja** de mí (o va de una persona a otra que no soy yo). El receptor se marca con **に**.',
          ex: [['私[わたし] は 木村[きむら] さん {に} 花[はな] を あげました 。', 'Le regalé flores a la señora Kimura.'], ['母[はは] の 日[ひ] に 母[はは] に カード を {あげます} 。', 'El Día de la Madre le doy una tarjeta a mi madre.'], ['だれ に チョコレート を あげました か 。', '¿A quién le diste el chocolate?', '?']],
          err: ['Usar あげます cuando alguien te da algo a ti: ahí va くれます.']
        },
        {
          t: 'A は B に／から N を もらいます', str: '[yo] は [persona] に／から N を もらいます',
          exp: '**もらいます** = recibir. Quien da se marca con **に** o **から** (con instituciones, solo から).',
          ex: [['私[わたし] は 父[ちち] {に} 時計[とけい] を もらいました 。', 'Mi padre me regaló un reloj (recibí un reloj de mi padre).'], ['友達[ともだち] から メール を {もらいました} 。', 'Recibí un correo de un amigo.'], ['誕生日[たんじょうび] に 何[なに] を もらいました か 。', '¿Qué te regalaron por tu cumpleaños?', '?']],
          err: ['«父を時計をもらいました» ✗: quien da va con に o から.']
        },
        {
          t: 'くれます: alguien me da a mí', str: '[otro] は 私に N を くれます',
          exp: '**くれます** = dar **a mí** (o a alguien de mi grupo: familia). El sujeto es quien da. 私に suele omitirse.',
          ex: [['田中[たなか] さん が 私[わたし] に 本[ほん] を {くれました} 。', 'El señor Tanaka me dio un libro.'], ['姉[あね] が この かばん を くれました 。', 'Mi hermana mayor me dio este bolso.']],
          cmp: '私→otro: **あげます**. otro→私: **くれます** (o 私は〜に**もらいます**, con el receptor como sujeto).',
          err: ['«田中さんは私に本をあげました» ✗ → くれました.']
        }
      ],
      sum: ['あげます: yo → otro (receptor con に).', 'もらいます: recibo de alguien (に／から).', 'くれます: otro → yo.'],
      quiz: [
        ['«Mi amiga me dio una flor»:', ['友達が花をくれました。', '友達が花をあげました。', '友達に花をあげました。', '友達が花をもらいました。'], 0, 'Alguien me da a mí → くれます.', null, 2],
        ['«Recibí una carta de mi madre»:', ['母に手紙をもらいました。', '母を手紙をもらいました。', '母が手紙をもらいました。', '母に手紙をくれました。'], 0, 'もらいます: quien da va con に (o から).', null, 1],
        ['«Le di un libro a Ken»:', ['ケンさんに本をあげました。', 'ケンさんに本をくれました。', 'ケンさんを本にあげました。', 'ケンさんから本をあげました。'], 0, 'Yo → otro: あげます, receptor con に.', null, 0]
      ]
    },
    {
      id: 'c1u7l3', t: 'Prestar, pedir prestado y devolver; enseñar y aprender', tem: ['c1.31', 'c1.4', 'c1.22'],
      obj: ['Usar el trío かします・かります・かえします.', 'Usar おしえます y ならいます.', 'Indicar a quién envías o llamas con に.'],
      pts: [
        {
          t: 'かします／かります／かえします', str: 'A に N を 貸します (prestar)\nA に／から N を 借ります (tomar prestado)\nA に N を 返します (devolver)',
          exp: 'Tres verbos de acciones complementarias, como あげます / もらいます: **貸**[か]**します** (prestar: el objeto sale de mí), **借**[か]**ります** (pedir prestado: el objeto viene a mí) y **返**[かえ]**します** (devolver).',
          ex: [['私[わたし] は 友達[ともだち] に かさ を {貸[か]しました} 。', 'Le presté el paraguas a un amigo.'], ['図書館[としょかん] で 本[ほん] を {借[か]りました} 。', 'Saqué un libro de la biblioteca.'], ['あした 本[ほん] を {返[かえ]します} 。', 'Mañana devuelvo el libro.'], ['田中[たなか] さん に 辞書[じしょ] を 借[か]りました 。', 'Le pedí prestado el diccionario al señor Tanaka.']],
          cmp: '**返**[かえ]**します** (devolver algo) ≠ **帰**[かえ]**ります** (volver uno mismo a casa). En el Word aparecía «かえります» por error en este trío: lo correcto es かえします.',
          err: ['Confundir 貸します (prestar) y 借ります (tomar prestado).']
        },
        {
          t: 'おしえます／ならいます',
          exp: '**教**[おし]**えます** = enseñar (a alguien に); **習**[なら]**います** = aprender **de alguien** (に／から). También 教えます = decir, informar (電話番号を教えてください).',
          ex: [['山田[やまだ] 先生[せんせい] は 日本語[にほんご] を {教[おし]えます} 。', 'El profesor Yamada enseña japonés.'], ['私[わたし] は 先生[せんせい] に 日本語[にほんご] を {習[なら]いました} 。', 'Aprendí japonés con el profesor.'], ['だれ に ギター を 習[なら]いました か 。', '¿Con quién aprendiste a tocar la guitarra?', '?']],
          err: ['Usar 習います para «estudiar» en general: estudiar por uno mismo es 勉強します.']
        },
        {
          t: 'Enviar y llamar: おくります・でんわを かけます',
          exp: 'El destinatario de un envío o una llamada se marca con **に**.',
          ex: [['母[はは] に 手紙[てがみ] を {送[おく]りました} 。', 'Le envié una carta a mi madre.'], ['友達[ともだち] に 電話[でんわ] を {かけます} 。', 'Llamo por teléfono a un amigo.']],
          err: ['«友達を電話をかけます» ✗ → 友達に.']
        }
      ],
      sum: ['貸します (prestar) / 借ります (tomar prestado) / 返します (devolver).', '教えます (enseñar) / 習います (aprender de alguien).', 'Destinatario con に.'],
      quiz: [
        ['«Saqué (tomé prestado) un libro de la biblioteca»:', ['図書館で本を借りました。', '図書館で本を貸しました。', '図書館に本を返しました。', '図書館で本を帰りました。'], 0, '借ります = tomar prestado.', null, 0],
        ['«Mañana devuelvo el diccionario»:', ['あした辞書を返します。', 'あした辞書を帰ります。', 'あした辞書を借ります。', 'あした辞書を貸します。'], 0, 'Devolver = 返します (no 帰ります, «volver uno mismo»).', null, 0],
        ['«Aprendo japonés con la señora Sato»:', ['佐藤さんに日本語を習います。', '佐藤さんに日本語を教えます。', '佐藤さんを日本語に習います。', '佐藤さんで日本語を習います。'], 0, '習います: la persona de quien se aprende va con に.', null, 1]
      ]
    },
    {
      id: 'c1u7l4', t: 'Hablar de la familia, la casa y el trabajo', tem: ['c1.39', 'c1.54', 'c1.43', 'c1.58', 'c1.59'],
      obj: ['Hablar de tu familia y preguntar por la de otros.', 'Describir tu casa y tu trabajo.', 'Usar expresiones de clase y de teléfono.'],
      pts: [
        {
          t: 'La familia propia y la ajena',
          exp: `En japonés hay **dos series** de palabras de familia: una humilde para la **propia** y otra respetuosa para la de **otros**.

| | mi familia | la familia de otro |
|---|---|---|
| padre | 父[ちち] | お父[とう]さん |
| madre | 母[はは] | お母[かあ]さん |
| hermano mayor | 兄[あに] | お兄[にい]さん |
| hermana mayor | 姉[あね] | お姉[ねえ]さん |
| hermano menor | 弟[おとうと] | 弟さん |
| hermana menor | 妹[いもうと] | 妹さん |
| familia | 家族[かぞく] | ご家族[かぞく] |

Dentro de casa, para llamar a los padres o hermanos mayores se usan las formas respetuosas (お母さん!).`,
          ex: [['父[ちち] は 会社員[かいしゃいん] です 。', 'Mi padre es empleado de una empresa.'], ['お父[とう]さん は お元気[げんき] です か 。', '¿Su padre está bien?', '?'], ['私[わたし] は 姉[あね] が 一人[ひとり] います 。', 'Tengo una hermana mayor.'], ['何人[なんにん] 家族[かぞく] です か 。', '¿Cuántos sois en tu familia?', '?'], ['四人[よにん] 家族[かぞく] です 。', 'Somos cuatro.']],
          err: ['Hablar de tu madre ante otros como «お母さん»: con desconocidos se dice 母.']
        },
        {
          t: 'Casa y trabajo',
          exp: 'Para describir tu casa combina **あります** con posiciones y adjetivos. Para el trabajo: **お仕事**[しごと]**は 何ですか** (¿a qué se dedica?) y responde con la profesión + です.',
          ex: [['私[わたし] の うち は 駅[えき] の 近[ちか]く に あります 。', 'Mi casa está cerca de la estación.'], ['お仕事[しごと] は 何[なん] です か 。', '¿A qué se dedica?', '?'], ['銀行[ぎんこう] の 会社員[かいしゃいん] です 。', 'Soy empleado de un banco.'], ['私[わたし] の へや は 広[ひろ]くない です が 、 明[あか]るい です 。', 'Mi habitación no es amplia, pero es luminosa.']],
          err: ['Responder a お仕事は何ですか con el nombre de la empresa solo: se dice la profesión o la empresa + の + cargo.']
        },
        {
          t: 'En clase y al teléfono',
          exp: `Expresiones útiles en clase: **もう一度おねがいします** (otra vez, por favor), **ゆっくりおねがいします** (más despacio), **〜は日本語で何ですか** (¿cómo se dice…?), **わかりません** (no lo entiendo), **質問**[しつもん]**があります** (tengo una pregunta).

Al teléfono: **もしもし** (¿diga?/oiga).`,
          ex: [['ゆっくり おねがいします 。', 'Más despacio, por favor.'], ['「libro」 は 日本語[にほんご] で 何[なん] です か 。', '¿Cómo se dice «libro» en japonés?', '?'], ['わかりません 。', 'No lo entiendo.', '-'], ['質問[しつもん] が あります 。', 'Tengo una pregunta.'], ['もしもし 、 田中[たなか] さん です か 。', '¿Diga? ¿Es usted el señor Tanaka?', '?'], ['すみません 、 また 電話[でんわ] します 。', 'Perdone, volveré a llamar.']],
          err: ['Usar もしもし fuera del teléfono para llamar a alguien: se dice すみません.']
        }
      ],
      dlgT: 'Una compañera pregunta por la familia de María.',
      dlg: [['ゆき', 'マリア さん は 何人[なんにん] 家族[かぞく] です か 。', 'María, ¿cuántos sois en tu familia?'], ['マリア', '四人[よにん] 家族[かぞく] です 。 父[ちち] と 母[はは] と 弟[おとうと] と 私[わたし] です 。', 'Somos cuatro: mi padre, mi madre, mi hermano pequeño y yo.'], ['ゆき', 'お父[とう]さん の お仕事[しごと] は 何[なん] です か 。', '¿A qué se dedica tu padre?'], ['マリア', '父[ちち] は 医者[いしゃ] です 。', 'Mi padre es médico.']],
      sum: ['Familia propia: 父・母・兄・姉; ajena: お父さん・お母さん….', 'お仕事は何ですか.', 'もう一度 / ゆっくり おねがいします; 〜は日本語で何ですか.'],
      quiz: [
        ['Hablando con tu profesor sobre TU madre, dices…', ['母は先生です。', 'お母さんは先生です。', 'お母さまは先生です。', '母さんは先生です。'], 0, 'Para la propia familia ante otros se usa la forma humilde: 母.', null, 0],
        ['«¿Su hermana mayor es estudiante?» (la de otra persona)', ['お姉さんは学生ですか。', '姉は学生ですか。', 'お姉は学生ですか。', 'あねさまは学生ですか。'], 0, 'Para la familia ajena: お姉さん.', null, 0],
        ['No has entendido y quieres que lo repitan:', ['もう一度おねがいします。', 'わかりました。', 'どうぞ。', 'しつれいします。'], 0, 'もう一度おねがいします = otra vez, por favor.', null, 2]
      ]
    }
  ]
});
JP.reading('c1u7', {
  t: 'Un regalo', es: 'Ayer fue el cumpleaños de mi amiga Yuki. Le di un pañuelo rojo. Yuki se puso muy contenta. Por la noche, comimos tarta en un restaurante con Yuki y su hermana. Su hermana me dio galletas a mí también.',
  jp: ['きのう は 友達[ともだち] の ゆき さん の 誕生日[たんじょうび] でした 。', '私[わたし] は ゆき さん に 赤[あか]い ハンカチ を あげました 。', 'ゆき さん は とても よろこびました 。', '夜[よる] 、 ゆき さん と お姉[ねえ]さん と いっしょに レストラン で ケーキ を 食[た]べました 。', 'お姉[ねえ]さん は 私[わたし] に も クッキー を くれました 。'],
  q: [['¿Qué le regaló a Yuki?', ['Un pañuelo rojo', 'Una tarta', 'Galletas', 'Flores'], 0, 'ゆきさんに赤いハンカチをあげました.'], ['¿Quién le dio galletas al narrador?', ['La hermana mayor de Yuki', 'Yuki', 'Su madre', 'El camarero'], 0, 'お姉さんは私にもクッキーをくれました: くれる = me dio a mí.'], ['¿Dónde comieron tarta?', ['En un restaurante', 'En casa de Yuki', 'En la universidad', 'No se dice'], 0, 'レストランでケーキを食べました.']]
});
