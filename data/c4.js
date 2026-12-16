/* Curso 4 — B1.1 (Word: «Nivel intermedio B1.1») */
JP.addCourse({
  id: 'c4', n: 4, short: 'Curso 4', level: 'B1.1', jp: '中級Ⅰ', title: 'Curso 4 · B1.1 — Nivel intermedio',
  sub: 'Word: Nivel intermedio B1.1',
  desc: 'Información oída y apariencia (そう, よう, みたい), pasiva, causativa e imperativo, el lenguaje honorífico (敬語), ように / ために y muchos matices del registro intermedio, con 186 kanji.'
});

/* ============================ UNIDAD 1 ============================ */
JP.addUnit('c4', {
  id: 'c4u1', title: 'Lo que se oye y lo que parece',
  desc: '〜そうです (oído), 〜によると, recados; raíz/adjetivo + そうだ; ようだ, みたい, 〜のような.',
  lessons: [
    {
      id: 'c4u1l1', t: 'Información oída: 〜そうです, 〜によると', tem: ['c4.4', 'c4.14', 'c4.36'],
      obj: ['Transmitir información oída con [forma breve] + そうです.', 'Citar la fuente con 〜によると.', 'Dejar recados con 〜ように伝えてください.', 'Expresar lo que quieres que otro haga con ‑てほしい.'],
      pts: [
        {
          t: '[forma breve] + そうです: «dicen que…»', str: '[forma breve] そうです\n(Adj‑な / N: 〜だそうです)',
          exp: '**そうです** detrás de la **forma breve completa** transmite información **oída o leída**: «dicen que, he oído que». No se conjuga (no existe そうでした en este sentido). La fuente se indica con **〜によると** o **〜では**.',
          ex: [['天気[てんき] 予報[よほう] に よる と 、 あした は 雪[ゆき] が {降[ふ]る} そう です 。', 'Según el pronóstico del tiempo, mañana nevará.'], ['田中[たなか] さん は 来月[らいげつ] 結婚[けっこん] する そう です 。', 'Dicen que el señor Tanaka se casa el mes que viene.'], ['あの 店[みせ] の ラーメン は とても おいしい そう です 。', 'Dicen que el ramen de esa tienda está muy rico.'], ['あの 先生[せんせい] は 昔[むかし] 歌手[かしゅ] {だった} そう です 。', 'Dicen que ese profesor era cantante antes.']],
          err: ['«雨そうです» ✗ → 雨だそうです.', 'Confundir con la そう de apariencia (raíz + そう): 降るそうです (dicen que llueve) ≠ 降りそうです (parece que va a llover).']
        },
        {
          t: 'Recados: 〜ように伝えてください', str: 'V(dic.) / V‑ない + ように 伝えてください／言ってください',
          exp: 'Para pedir que se transmita una **petición o instrucción** a un tercero: **ように** + 伝えてください / 言ってください. Para transmitir un **dato**: 〜と伝えてください.',
          ex: [['田中[たなか] さん に 電話[でんわ] を くれる {ように} 伝[つた]えて ください 。', 'Dígale al señor Tanaka que me llame, por favor.'], ['子供[こども] たち に 道[みち] で 遊[あそ]ばない ように 言[い]って ください 。', 'Diles a los niños que no jueguen en la calle.'], ['会議[かいぎ] は 三時[さんじ] から だ と 伝[つた]えて ください 。', 'Dígale que la reunión es a partir de las tres.']],
          err: ['«電話をくれてと伝えてください» ✗ → くれるように.']
        },
        {
          t: '‑てほしい: quiero que (otro) haga', str: '(人に) V‑て ほしい\nV‑ないで ほしい',
          exp: '**‑てほしい** = «quiero que (alguien) haga…». La persona va con **に**. Negativo: **‑ないでほしい**. Con superiores suena demasiado directo; se suaviza con ‑ていただきたい.',
          ex: [['母[はは] に もっと ゆっくり 休[やす]んで {ほしい} です 。', 'Quiero que mi madre descanse más.'], ['ここ で たばこ を 吸[す]わないで ほしい 。', 'No quiero que fumes aquí.', '-']],
          err: ['«母が休みたい» ✗ para expresar lo que quieres que haga otro → 母に休んでほしい.']
        }
      ],
      sum: ['[forma breve] + そうです = dicen que (〜だそうです con N/Adj‑な).', '〜によると = según.', '〜ように伝えてください = recado de petición.', '人に V‑てほしい = quiero que haga.'],
      quiz: [
        ['«Dicen que el examen fue difícil»:', ['試験は難しかったそうです。', '試験は難しそうでした。', '試験は難しいだそうです。', '試験は難しかったようにです。'], 0, 'Forma breve pasada + そうです.', null, 0],
        ['«Dígale que no llegue tarde»:', ['遅れないように伝えてください。', '遅れないと伝えてほしい。', '遅れないでように伝えてください。', '遅れなくて伝えてください。'], 0, 'V‑ない + ように + 伝えてください.', null, 1],
        ['«Quiero que mi hijo estudie más»:', ['息子にもっと勉強してほしいです。', '息子がもっと勉強したいです。', '息子をもっと勉強してほしいです。', '息子にもっと勉強したがります。'], 0, '人に V‑てほしい.', null, 2]
      ]
    },
    {
      id: 'c4u1l2', t: 'Apariencia: raíz / adjetivo + そうだ', tem: ['c4.6', 'c4.9', 'c4.31', 'c4.34', 'c4.38'],
      obj: ['Expresar lo que parece por su aspecto con 〜そうだ.', 'Predecir con raíz del verbo + そうだ.', 'Formar el negativo なさそう y そうもない.'],
      pts: [
        {
          t: 'Adjetivo + そうだ: «parece (por su aspecto)»', str: 'Adj‑い (sin い) そうだ\nAdj‑な そうだ\nいい → よさそう ／ ない → なさそう',
          exp: 'Juicio **visual e inmediato**: おいしそう (tiene buena pinta), 高そう (parece caro). Se conjuga como adjetivo ‑な: **おいしそうな ケーキ**, **おいしそうに 食べる**. Negativo: **‑くなさそう** (高くなさそう) o **‑そうじゃない**.',
          ex: [['この ケーキ 、 {おいしそう} です ね 。', 'Este pastel tiene una pinta deliciosa.'], ['今日[きょう] は {よさそうな} 天気[てんき] です ね 。', 'Hoy parece que va a hacer buen tiempo.'], ['子供[こども] が 楽[たの]しそう に 遊[あそ]んで います 。', 'Los niños juegan con cara de estar pasándolo bien.'], ['あの 人[ひと] は 忙[いそが]しくなさそう です 。', 'Esa persona no parece estar ocupada.', '-']],
          err: ['«いいそう» ✗ → よさそう.', 'Usarlo con algo evidente: «このりんごは赤そう» ✗ (se ve que es roja).']
        },
        {
          t: 'Raíz del verbo + そうだ: «está a punto de»', str: 'V(raíz ‑ます) そうだ\nNegativo: V(raíz) そうもない／そうにない',
          exp: 'Predicción basada en lo que se ve: **雨が降りそうです** (parece que va a llover), **ボタンが取れそうです** (el botón está a punto de caerse). Negativo enfático: **〜そうもない** (no hay pinta de que…).',
          ex: [['空[そら] が 暗[くら]い です 。 雨[あめ] が {降[ふ]りそう} です 。', 'El cielo está oscuro. Parece que va a llover.'], ['シャツ の ボタン が 取[と]れそう です よ 。', 'El botón de la camisa está a punto de caerse.'], ['仕事[しごと] が 多[おお]くて 、 今日[きょう] は 帰[かえ]れそう も ない 。', 'Tengo tanto trabajo que no hay pinta de que hoy pueda volver a casa.', '-']],
          err: ['«降るそうです» significa «dicen que lloverá», no «parece que va a llover».']
        }
      ],
      sum: ['Adj (sin い) + そう: おいしそう, よさそう, なさそう.', 'そうな + N / そうに + V.', 'Raíz + そう = a punto de / parece que va a; 〜そうもない.'],
      quiz: [
        ['«Parece que esta bolsa es pesada»:', ['このかばんは重そうです。', 'このかばんは重いそうです。', 'このかばんは重くそうです。', 'このかばんは重さそうです。'], 0, 'Apariencia: 重い → 重そう. (重いそうです = dicen que es pesada.)', null, 0],
        ['«Parece buena persona»:', ['よさそうな人です。', 'いいそうな人です。', 'よいそうな人です。', 'いそうな人です。'], 0, 'いい → よさそう.', null, 0],
        ['«Parece que se va a caer el árbol»:', ['木が倒れそうです。', '木が倒れるそうです。', '木が倒れたそうです。', '木が倒れそうにです。'], 0, 'Raíz + そう = a punto de.', null, 1]
      ]
    },
    {
      id: 'c4u1l3', t: 'ようだ, みたい y 〜のような', tem: ['c4.6', 'c4.13', 'c4.38'],
      obj: ['Hacer deducciones con ようだ / みたいだ.', 'Expresar semejanza con 〜のような / 〜みたいな.'],
      pts: [
        {
          t: 'ようだ / みたいだ: deducción', str: '[forma breve] ようだ (Adj‑な: 〜な ようだ; N: 〜の ようだ)\n[forma breve] みたいだ (Adj‑な / N: sin だ)',
          exp: '**ようだ** expresa una **deducción** a partir de indicios (sonidos, señales, información): «parece que…». **みたいだ** es su equivalente coloquial. Se diferencia de そうだ visual en que se basa en un razonamiento, no solo en el aspecto.',
          ex: [['部屋[へや] に だれ か いる {ようです} 。', 'Parece que hay alguien en la habitación.'], ['電気[でんき] が 消[き]えて います ね 。 留守[るす] の よう です 。', 'Las luces están apagadas. Parece que no hay nadie.'], ['田中[たなか] さん 、 かぜ を ひいた {みたい} 。', 'Parece que Tanaka se ha resfriado. (coloquial)'], ['この 店[みせ] は 有名[ゆうめい]な よう です 。', 'Parece que esta tienda es famosa.']],
          cmp: '**雨が降りそうです** (por cómo está el cielo, va a llover) / **雨が降ったようです** (el suelo está mojado: ha debido de llover) / **雨が降るそうです** (lo dice el pronóstico).',
          err: ['«留守ようです» ✗ → 留守のようです.']
        },
        {
          t: '〜のような / 〜のように: como, igual que', str: 'N の ような N2\nN の ように V／Adj\n(coloquial: N みたいな / N みたいに)',
          exp: 'Comparación o semejanza: **春のような日** (un día como de primavera), **子供のように** (como un niño), **夢みたい** (parece un sueño). También para dar ejemplos: 東京のような大都市 (grandes ciudades como Tokio).',
          ex: [['今日[きょう] は 春[はる] の {ような} 天気[てんき] です ね 。', 'Hoy hace un tiempo como de primavera.'], ['彼[かれ] は 子供[こども] の ように 喜[よろこ]びました 。', 'Se alegró como un niño.'], ['夢[ゆめ] {みたい} です 。', '¡Parece un sueño!'], ['東京[とうきょう] の ような 大[おお]きい 町[まち] に 住[す]みたい です 。', 'Quiero vivir en una ciudad grande como Tokio.']],
          err: ['«春ような» ✗ → 春のような.']
        }
      ],
      sum: ['ようだ / みたいだ = parece que (deducción).', '〜そう (aspecto) · 〜よう (deducción) · 〜そうです (oído).', 'N のような N2 / N のように V; みたいな / みたいに.'],
      quiz: [
        ['Ves el suelo mojado. Dices:', ['雨が降ったようです。', '雨が降りそうです。', '雨が降るそうです。', '雨のようなです。'], 0, 'Deducción por indicios: ようです.', null, 0],
        ['«Una casa como un castillo»:', ['お城のような家', 'お城ような家', 'お城そうな家', 'お城みたいの家'], 0, 'N のような + N.', null, 1],
        ['«Parece que el jefe está enfadado» (coloquial):', ['部長、怒ってるみたい。', '部長、怒ってるみたいだそう。', '部長、怒ってるようなの。', '部長、怒ってそうみたい。'], 0, 'みたい = ようだ coloquial.', null, 0]
      ]
    }
  ]
});
JP.reading('c4u1', {
  t: 'Noticias del barrio', es: 'Según mi vecina, el mes que viene van a abrir un supermercado grande delante de la estación. Dicen que estará abierto hasta medianoche. Hoy he pasado por delante y parece que las obras ya casi han terminado. Desde fuera parecía un edificio muy moderno. Mi vecina estaba contenta como una niña.',
  jp: ['となり の 人[ひと] に よる と 、 来月[らいげつ] 駅[えき] の 前[まえ] に 大[おお]きな スーパー が できる そう です 。', '夜[よる] 十二時[じゅうにじ] まで 開[あ]いて いる そう です 。', '今日[きょう] 前[まえ] を 通[とお]りました が 、 工事[こうじ] は もう ほとんど 終[お]わった よう です 。', '外[そと] から 見[み]る と 、 とても 新[あたら]しそうな 建物[たてもの] でした 。', 'となり の 人[ひと] は 子供[こども] の ように 喜[よろこ]んで いました 。'],
  q: [['¿Cómo sabe el autor lo del supermercado?', ['Se lo contó su vecina', 'Lo vio en la tele', 'Trabaja allí', 'Lo leyó en un cartel'], 0, 'となりの人によると…そうです.'], ['¿Qué deduce el autor al pasar por delante?', ['Que las obras casi han terminado', 'Que ya está abierto', 'Que lo van a cerrar', 'Que es pequeño'], 0, '工事はもうほとんど終わったようです.'], ['¿Qué expresa 新しそうな?', ['Una impresión visual', 'Algo que le han dicho', 'Una orden', 'Una comparación'], 0, 'Adjetivo + そう = apariencia.']]
});

/* ============================ UNIDAD 2 ============================ */
JP.addUnit('c4', {
  id: 'c4u2', title: 'Pasiva, causativa e imperativo',
  desc: 'Formación y usos de la pasiva; partículas de la pasiva; causativa y させていただく; imperativo.',
  lessons: [
    {
      id: 'c4u2l1', t: 'La voz pasiva', tem: ['c4.3', 'c4.27', 'c4.16', 'c4.42'],
      obj: ['Formar la pasiva.', 'Usar la pasiva directa, la de molestia y la impersonal.', 'Marcar el agente con に, から o によって.'],
      pts: [
        {
          t: 'Formación', str: 'Grupo I: ‑u → ‑aれる (書く → 書かれる; 言う → 言われる)\nGrupo II: ‑る → ‑られる (見られる)\nGrupo III: される ／ 来[こ]られる',
          exp: 'La pasiva se conjuga como un verbo del grupo II (書かれます, 書かれない, 書かれた). En el grupo II coincide con el potencial (見られる), el contexto lo aclara.',
          ex: [['私[わたし] は 先生[せんせい] に {ほめられました} 。', 'El profesor me elogió.'], ['弟[おとうと] は 母[はは] に しかられました 。', 'A mi hermano pequeño le regañó mi madre.'], ['電車[でんしゃ] の 中[なか] で 足[あし] を {踏[ふ]まれました} 。', 'En el tren me pisaron el pie.']],
          err: ['«言あれる» ✗ → 言われる.']
        },
        {
          t: 'Tres usos de la pasiva',
          exp: `1. **Directa**: el sujeto recibe la acción: 私は先生に呼ばれました.
2. **De molestia** (迷惑の受身): alguien sufre las consecuencias de una acción, incluso con verbos intransitivos: 雨に降られました (me pilló la lluvia), 子供に泣かれました.
3. **Impersonal / de objetos**: hechos sociales, sin agente concreto, muy usada en noticias y textos: 会議は東京で開かれます, この本は世界中で読まれています.`,
          ex: [['帰[かえ]り に 雨[あめ] に {降[ふ]られました} 。', 'A la vuelta me pilló la lluvia.'], ['夜中[よなか] に 赤[あか]ちゃん に 泣[な]かれて 、 寝[ね]られません でした 。', 'El bebé lloró por la noche y no pude dormir.', 'pn'], ['オリンピック は 四年[よねん] に 一度[いちど] {開[ひら]かれます} 。', 'Los Juegos Olímpicos se celebran cada cuatro años.'], ['この 歌[うた] は 世界中[せかいじゅう] で 歌[うた]われて います 。', 'Esta canción se canta en todo el mundo.']],
          err: ['Traducir siempre la pasiva por «ser + participio»: en español suele quedar mejor activa o impersonal («se celebra»).']
        },
        {
          t: 'Agente: に, から, によって',
          exp: '- **に**: agente habitual.\n- **から**: cuando algo «viene» de alguien (言われる, 頼まれる, 送られる).\n- **によって**: creaciones, descubrimientos e inventos (書く, 発明する, 建てる, 発見する), en registro formal.',
          ex: [['飛行機[ひこうき] は ライト 兄弟[きょうだい] {によって} 発明[はつめい] されました 。', 'El avión fue inventado por los hermanos Wright.'], ['先輩[せんぱい] から 仕事[しごと] を 頼[たの]まれました 。', 'Un compañero veterano me pidió un trabajo.'], ['『 源氏物語[げんじものがたり] 』 は 紫式部[むらさきしきぶ] に よって 書[か]かれました 。', 'La «Historia de Genji» la escribió Murasaki Shikibu.']],
          err: ['«ライト兄弟に発明されました»: se entiende, pero con inventos lo natural es によって.']
        }
      ],
      sum: ['Pasiva: 書かれる, 見られる, される, 来られる.', 'Directa / de molestia (雨に降られる) / impersonal (開かれる).', 'Agente: に / から / によって (creaciones).'],
      quiz: [
        ['Pasiva de 呼ぶ:', ['呼ばれる', '呼びれる', '呼ぼれる', '呼られる'], 0, 'Grupo I: ぶ → ばれる.', null, 0],
        ['«Me robaron la cartera»:', ['財布を盗まれました。', '財布が盗みました。', '財布に盗まれました。', '財布を盗ませました。'], 0, 'Pasiva con objeto: 〜を盗まれる.', null, 1],
        ['«Este templo fue construido en el siglo VIII» (impersonal):', ['このお寺は八世紀に建てられました。', 'このお寺は八世紀に建ちられました。', 'このお寺を八世紀に建てられました。', 'このお寺は八世紀に建てさせました。'], 0, 'Pasiva impersonal: 建てられる.', null, 1],
        ['Agente con un invento:', ['によって', 'から', 'で', 'を'], 0, 'Creaciones e inventos: によって.', null, 2]
      ]
    },
    {
      id: 'c4u2l2', t: 'La causativa', tem: ['c4.3', 'c4.33', 'c4.22', 'c4.42'],
      obj: ['Formar la causativa.', 'Distinguir obligar y permitir.', 'Pedir permiso con ‑させていただけませんか.'],
      pts: [
        {
          t: 'Formación y significado', str: 'Grupo I: ‑u → ‑aせる (行く → 行かせる; 言う → 言わせる)\nGrupo II: ‑る → ‑させる (食べさせる)\nGrupo III: させる ／ 来[こ]させる',
          exp: 'La causativa (使役) significa **hacer que alguien haga** (obligar) o **dejar que alguien haga** (permitir), según el contexto. Solo se usa de superior a inferior o entre iguales en confianza.',
          ex: [['母[はは] は 子供[こども] に 野菜[やさい] を {食[た]べさせました} 。', 'La madre hizo que su hijo comiera verdura.'], ['部長[ぶちょう] は 私[わたし] に 資料[しりょう] を コピー させました 。', 'El director me hizo fotocopiar los documentos.'], ['子供[こども] を 外[そと] で {遊[あそ]ばせます} 。', 'Dejo que los niños jueguen fuera.']],
          err: ['Usar la causativa sobre un superior: «先生に書かせました» ✗.']
        },
        {
          t: 'を y に con la causativa',
          exp: '- Verbo **intransitivo**: la persona va con **を** (子供**を**遊ばせる) o con に si se subraya su voluntad.\n- Verbo **transitivo** (ya tiene を): la persona va con **に** (子供**に**野菜を食べさせる), para no repetir を.',
          ex: [['先生[せんせい] は 学生[がくせい] を 立[た]たせました 。', 'El profesor hizo que los alumnos se pusieran de pie.'], ['先生[せんせい] は 学生[がくせい] {に} 作文[さくぶん] を 書[か]かせました 。', 'El profesor hizo escribir una redacción a los alumnos.']],
          err: ['«学生を作文を書かせました» ✗ (dos を) → 学生に.']
        },
        {
          t: '‑させてください / ‑させていただけませんか', str: 'V(causativa)‑て ください\nV(causativa)‑て いただけませんか',
          exp: 'Combinando la causativa con peticiones se **pide permiso** para hacer algo uno mismo: «déjeme…, permítame…». Muy usado en el trabajo.',
          ex: [['すみません 、 今日[きょう] は 早[はや]く {帰[かえ]らせて} いただけません か 。', 'Disculpe, ¿podría dejarme salir antes hoy?', '?'], ['その 仕事[しごと] 、 私[わたし] に やらせて ください 。', 'Déjeme a mí ese trabajo.'], ['ちょっと 考[かんが]えさせて ください 。', 'Déjeme pensarlo un poco.']],
          err: ['«帰っていただけませんか» pide que el OTRO se vaya; para ti mismo: 帰らせていただけませんか.']
        }
      ],
      sum: ['Causativa: 行かせる, 食べさせる, させる, 来させる.', 'Obligar o permitir; nunca sobre superiores.', 'Intrans.: persona を; trans.: persona に.', '‑させてください / ‑させていただけませんか = permítame.'],
      quiz: [
        ['Causativa de 待つ:', ['待たせる', '待させる', '待ちさせる', '待てさせる'], 0, 'Grupo I: つ → たせる.', null, 0],
        ['«Perdón por haberte hecho esperar»:', ['お待たせしてすみません。', 'お待ちしてすみません。', '待たれてすみません。', '待ってさせてすみません。'], 0, 'お待たせしました: fórmula con la causativa de 待つ.', null, 0],
        ['«El padre hizo que su hijo limpiara la habitación»:', ['父は息子に部屋を掃除させました。', '父は息子を部屋を掃除させました。', '父は息子に部屋を掃除されました。', '父は息子が部屋を掃除させました。'], 0, 'Con verbo transitivo, la persona va con に.', null, 1],
        ['«Permítame presentarme»:', ['自己紹介させてください。', '自己紹介してさせてください。', '自己紹介されてください。', '自己紹介させられてください。'], 0, '‑させてください = permítame.', null, 2]
      ]
    },
    {
      id: 'c4u2l3', t: 'El imperativo', tem: ['c4.5', 'c4.25'],
      obj: ['Reconocer el imperativo afirmativo y negativo.', 'Saber en qué contextos aparece.'],
      pts: [
        {
          t: 'Imperativo afirmativo y negativo', str: 'Afirmativo — Grupo I: ‑u → ‑e (行け); Grupo II: ‑ろ (食べろ); しろ ／ 来[こ]い\nNegativo — V(dic.) + な (行くな)',
          exp: 'Es una forma **brusca**: la usan sobre todo hombres entre amigos, entrenadores, órdenes de emergencia, carteles de tráfico y animadores en el deporte (がんばれ!). En la vida diaria es mejor ‑てください o ‑なさい (de padres a hijos, en exámenes).',
          ex: [['早[はや]く {逃[に]げろ} ！', '¡Huid rápido!'], ['止[と]まれ', 'Stop (señal de tráfico)'], ['ここ に 車[くるま] を {止[と]めるな} 。', 'No aparques aquí.', '-'], ['がんばれ ！', '¡Ánimo! / ¡Vamos!'], ['窓[まど] を 閉[し]めろ 。', 'Cierra la ventana. (brusco)']],
          err: ['Usar el imperativo con desconocidos: es ofensivo.', 'Confundir 行くな (no vayas) con 行くね (voy, ¿vale?).']
        },
        {
          t: '‑なさい y ‑な (suavizado)',
          exp: '**Raíz + なさい** es una orden más suave, de padres o profesores: 早く寝なさい, 次の質問に答えなさい. Entre amigos, una petición informal es simplemente **‑て** (ちょっと待って).',
          ex: [['早[はや]く {寝[ね]なさい} 。', 'Vete a dormir ya.'], ['次[つぎ] の 質問[しつもん] に 答[こた]え なさい 。', 'Responde a las siguientes preguntas.']],
          err: ['Decir 〜なさい a un adulto que no es tu hijo o alumno.']
        }
      ],
      sum: ['Imperativo: 行け, 食べろ, しろ, 来い; negativo V(dic.) + な.', 'Uso: emergencias, deporte, carteles, habla masculina brusca.', 'Raíz + なさい = orden suave de padres/profesores.'],
      quiz: [
        ['Imperativo de 走る:', ['走れ', '走ろ', '走りろ', '走るな'], 0, 'Grupo I: る → れ.', null, 0],
        ['«¡No toques!» (prohibición brusca):', ['さわるな。', 'さわれ。', 'さわりなさい。', 'さわってください。'], 0, 'V(dic.) + な = no hagas.', null, 0],
        ['Una madre dice a su hijo que estudie:', ['勉強しなさい。', '勉強しろください。', '勉強させなさい。', '勉強されなさい。'], 0, 'Raíz + なさい.', null, 1]
      ]
    }
  ]
});
JP.reading('c4u2', {
  t: 'Un mal día', es: 'Ayer fue un día horrible. Por la mañana me pilló la lluvia de camino a la estación. En el tren lleno me pisaron el pie. En la empresa, el director me hizo rehacer el informe dos veces. Encima, me regañaron por un error. Al final le pedí al jefe: «¿Podría dejarme salir antes hoy?», y me dejó.',
  jp: ['きのう は ひどい 一日[いちにち] でした 。', '朝[あさ] 、 駅[えき] へ 行[い]く 途中[とちゅう] で 雨[あめ] に 降[ふ]られました 。', 'こんだ 電車[でんしゃ] の 中[なか] で は 足[あし] を 踏[ふ]まれました 。', '会社[かいしゃ] で は 部長[ぶちょう] に 報告書[ほうこくしょ] を 二回[にかい] も 書[か]き直[なお]させられました 。 その うえ 、 ミス を して しかられました 。', '最後[さいご] に 、 部長[ぶちょう] に 「 今日[きょう] は 早[はや]く 帰[かえ]らせて いただけません か 」 と 頼[たの]んだら 、 帰[かえ]らせて くれました 。'],
  q: [['¿Qué le pasó en el tren?', ['Le pisaron el pie', 'Le robaron', 'Se durmió', 'Se mojó'], 0, '足を踏まれました.'], ['¿Qué tuvo que hacer en la empresa?', ['Rehacer el informe dos veces', 'Hacer fotocopias', 'Ir a una reunión', 'Nada'], 0, '報告書を二回も書き直させられました (causativa‑pasiva: le obligaron).'], ['¿Cómo pidió salir antes?', ['Con ‑させていただけませんか', 'Con el imperativo', 'Con ‑てほしい', 'No lo pidió'], 0, '帰らせていただけませんか.']]
});

/* ============================ UNIDAD 3 ============================ */
JP.addUnit('c4', {
  id: 'c4u3', title: 'El lenguaje honorífico (敬語)',
  desc: '尊敬語: お〜になる, お〜ください, verbos especiales; 謙譲語: お〜する; favores corteses; fórmulas de cortesía; contracciones coloquiales.',
  lessons: [
    {
      id: 'c4u3l1', t: 'Lenguaje de respeto (尊敬語)', tem: ['c4.28', 'c4.42'],
      obj: ['Elevar las acciones de otros con お〜になる.', 'Conocer los verbos especiales de respeto.', 'Pedir con お〜ください.'],
      pts: [
        {
          t: 'Verbos especiales de respeto',
          exp: `| verbo | 尊敬語 |
|---|---|
| 行く・来る・いる | **いらっしゃる** (いらっしゃいます) |
| 言う | **おっしゃる** |
| 食べる・飲む | **召**[め]**し上がる** |
| 見る | **ご覧**[らん]**になる** |
| する | **なさる** |
| 知っている | **ご存**[ぞん]**じだ** |
| くれる | **くださる** |

いらっしゃる, おっしゃる, なさる, くださる hacen la forma ‑ます en **‑います**: いらっしゃいます.`,
          ex: [['社長[しゃちょう] は 今[いま] どちら に {いらっしゃいます} か 。', '¿Dónde está ahora el presidente?', '?'], ['先生[せんせい] が そう {おっしゃいました} 。', 'Así lo dijo el profesor.'], ['どうぞ 、 召[め]し上[あ]がって ください 。', 'Sírvase, por favor.'], ['この 件[けん] を ご存[ぞん]じ です か 。', '¿Está usted al tanto de este asunto?', '?']],
          err: ['«いらっしゃります» ✗ → いらっしゃいます.']
        },
        {
          t: 'お／ご + raíz + になる', str: 'お + V(raíz ‑ます) + に なります\nご + N(する) + に なります',
          exp: 'Para el resto de verbos: **お** + raíz + **になる** (お帰りになる, お待ちになる); con verbos 〜する chino-japoneses: **ご** + N + になる (ご利用になる). Alternativa más sencilla: la forma **pasiva** como respeto (書かれる, 来られる), muy usada en la empresa.',
          ex: [['部長[ぶちょう] は もう {お帰[かえ]り} に なりました 。', 'El director ya se ha marchado.'], ['この 本[ほん] を お読[よ]み に なりました か 。', '¿Ha leído este libro?', '?'], ['社長[しゃちょう] は 何時[なんじ] に 来[こ]られます か 。', '¿A qué hora vendrá el presidente?', '?']],
          err: ['Usar 尊敬語 para tus propias acciones: «私がお帰りになります» ✗.']
        },
        {
          t: 'お／ご〜ください: peticiones respetuosas', str: 'お + V(raíz) + ください\nご + N + ください',
          exp: 'Forma muy cortés de pedir: **お待ちください** (espere, por favor), **お入りください**, **ご利用ください**, **ご協力ください** (rogamos su colaboración). Típica de avisos y atención al cliente.',
          ex: [['少々[しょうしょう] {お待[ま]ち} ください 。', 'Espere un momento, por favor.'], ['こちら に お名前[なまえ] を お書[か]き ください 。', 'Escriba aquí su nombre, por favor.'], ['ご協力[きょうりょく] ください 。', 'Rogamos su colaboración.']],
          err: ['«お待ってください» ✗ → お待ちください.']
        }
      ],
      sum: ['いらっしゃる, おっしゃる, 召し上がる, ご覧になる, なさる, ご存じだ, くださる.', 'お + raíz + になる; ご + N + になる; pasiva de respeto.', 'お + raíz + ください / ご + N + ください.'],
      quiz: [
        ['Respeto de 言う:', ['おっしゃる', '申す', 'いらっしゃる', 'お言いになる'], 0, '言う → おっしゃる (尊敬語).', null, 0],
        ['«¿Ha visto usted esta película?»', ['この映画をご覧になりましたか。', 'この映画を拝見しましたか。', 'この映画をお見しましたか。', 'この映画を見られさせましたか。'], 0, '見る → ご覧になる.', null, 0],
        ['«Siéntese, por favor» (muy cortés):', ['おかけください。', 'おかけてください。', 'かけになってください。', 'おかけします。'], 0, 'お + raíz (かけ) + ください.', null, 2]
      ]
    },
    {
      id: 'c4u3l2', t: 'Lenguaje humilde y favores corteses', tem: ['c4.28'],
      obj: ['Rebajar las acciones propias con お〜する.', 'Usar las formas corteses y humildes de あげる・もらう・くれる.'],
      pts: [
        {
          t: 'お／ご + raíz + する: humildad', str: 'お + V(raíz) + します\nご + N + します',
          exp: 'Para acciones **propias que afectan al otro** (le ayudo, le llevo, le explico): **お持ちします**, **お手伝いします**, **ご説明します**, **ご案内します**. Hay también verbos especiales humildes (まいる, 申す, いただく, 拝見する…), que se estudian a fondo en el curso 5.',
          ex: [['荷物[にもつ] を {お持[も]ち} します 。', 'Le llevo el equipaje.'], ['会議室[かいぎしつ] まで ご案内[あんない] します 。', 'Le acompaño a la sala de reuniones.'], ['後[あと] で お電話[でんわ] します 。', 'Luego le llamo.']],
          err: ['«先生がお持ちします» ✗: お〜する es para lo propio.']
        },
        {
          t: 'Favores corteses y humildes',
          exp: `| neutro | hacia arriba / respeto | humilde |
|---|---|---|
| あげる | **さしあげる** (dar a un superior) | |
| もらう | | **いただく** (recibir de un superior) |
| くれる | **くださる** (un superior me da) | |

Con ‑て: ‑てさしあげる (evitar con superiores, suena condescendiente), **‑ていただく**, **‑てくださる**.`,
          ex: [['先生[せんせい] に 本[ほん] を {いただきました} 。', 'El profesor me regaló un libro.'], ['社長[しゃちょう] が お土産[みやげ] を くださいました 。', 'El presidente me dio un recuerdo.'], ['お客様[きゃくさま] に カタログ を さしあげました 。', 'Le di un catálogo al cliente.']],
          err: ['«先生にあげました» con superiores: mejor さしあげました.']
        }
      ],
      sum: ['お + raíz + します / ご + N + します (humilde).', 'さしあげる / いただく / くださる.'],
      quiz: [
        ['«Le explico (yo) el plan»:', ['計画をご説明します。', '計画をご説明になります。', '計画を説明なさいます。', '計画をご説明ください。'], 0, 'Humilde: ご + N + します.', null, 0],
        ['«El profesor me corrigió el texto» (respeto):', ['先生が作文を直してくださいました。', '先生が作文を直してさしあげました。', '先生が作文を直していただきました。', '先生が作文をお直しします。'], 0, 'Superior hace algo por mí: ‑てくださる.', null, 1],
        ['«Recibí una carta del director»:', ['部長から手紙をいただきました。', '部長から手紙をくださいました。', '部長から手紙をさしあげました。', '部長から手紙をおもらいしました。'], 0, 'Recibir de un superior: いただく.', null, 1]
      ]
    },
    {
      id: 'c4u3l3', t: 'Fórmulas de cortesía y habla coloquial', tem: ['c4.39', 'c4.40', 'c4.41'],
      obj: ['Usar fórmulas sociales de agradecimiento, disculpa y despedida.', 'Reconocer las contracciones coloquiales.'],
      pts: [
        {
          t: 'Fórmulas de cortesía',
          exp: '- **おかげさまで** (gracias a usted / por suerte; respuesta a お元気ですか).\n- **申**[もう]**し訳**[わけ]**ありません** (disculpa formal).\n- **ご迷惑**[めいわく]**をおかけしました** (siento las molestias).\n- **お会いできる日を楽しみにしています** (espero con ilusión el día en que nos veamos).\n- **よろしくお伝えください** (dele recuerdos).\n- **ご協力ください** (rogamos su colaboración).\n- **お大事に** (que se mejore).',
          ex: [['お元気[げんき] です か 。 ── {おかげさまで} 、 元気[げんき] です 。', '¿Cómo está? — Bien, gracias.'], ['遅[おく]れて しまって 、 申[もう]し訳[わけ] ありません 。', 'Siento muchísimo haber llegado tarde.'], ['ご家族[かぞく] に よろしく お伝[つた]え ください 。', 'Dé recuerdos a su familia.'], ['お会[あ]い できる 日[ひ] を 楽[たの]しみ に して います 。', 'Espero con ilusión el día en que nos veamos.']],
          err: ['Usar すみません en una disculpa formal grave: mejor 申し訳ありません.']
        },
        {
          t: 'Contracciones del habla coloquial',
          exp: `| forma completa | coloquial |
|---|---|
| ‑ている / ‑ています | **‑てる / ‑てます** (知ってますか) |
| ‑ておく | **‑とく** (買っとく) |
| ‑てしまう | **‑ちゃう / ‑じゃう** (忘れちゃった) |
| ‑ては / ‑では | **‑ちゃ / ‑じゃ** (だめ) |
| ‑なければ | **‑なきゃ** |
| 〜の / 〜のです | **〜ん / 〜んです** |
| と言う | **って** (田中さんって人) |

Se entienden en cualquier contexto, pero se evitan en textos formales.`,
          ex: [['これ 、 {知[し]ってます} か 。', '¿Conoces esto? (coloquial)', '?'], ['宿題[しゅくだい] 、 忘[わす]れちゃった 。', 'Me olvidé los deberes. (coloquial)', 'p'], ['もう 行[い]かなきゃ 。', 'Ya me tengo que ir. (coloquial)'], ['ここ で 写真[しゃしん] を 撮[と]っちゃ だめ だ よ 。', 'Aquí no se pueden hacer fotos. (coloquial)', '-']],
          err: ['Escribir contracciones en un correo formal.']
        }
      ],
      sum: ['おかげさまで, 申し訳ありません, ご迷惑をおかけしました, よろしくお伝えください.', 'Contracciones: ‑てる, ‑とく, ‑ちゃう, ‑ちゃ, ‑なきゃ, って.'],
      quiz: [
        ['Te preguntan お元気ですか. Respondes:', ['おかげさまで、元気です。', 'お大事に。', '申し訳ありません。', 'よろしくお伝えください。'], 0, 'おかげさまで = bien, gracias.', null, 0],
        ['Forma completa de 忘れちゃった:', ['忘れてしまった', '忘れておいた', '忘れていた', '忘れては'], 0, '‑ちゃう = ‑てしまう.', null, 1],
        ['«Dele recuerdos a su madre»:', ['お母様によろしくお伝えください。', 'お母様におかげさまで。', 'お母様にお大事に。', 'お母様にご迷惑をおかけしました。'], 0, 'よろしくお伝えください.', null, 0]
      ]
    }
  ]
});
JP.reading('c4u3', {
  t: 'Correo a un cliente', es: 'Señor Suzuki: Gracias por su ayuda constante. Siento muchísimo el retraso en el envío de la semana pasada; le hemos causado muchas molestias. Le enviaremos hoy el nuevo catálogo. Si lo ve y tiene alguna pregunta, no dude en consultarnos. Espero con ilusión verle en la próxima reunión. Dé recuerdos al director, por favor. Ana García.',
  jp: ['鈴木[すずき] 様[さま]', 'いつも お世話[せわ] に なって おります 。', '先週[せんしゅう] は 発送[はっそう] が 遅[おく]れて しまい 、 ご迷惑[めいわく] を おかけ しました 。 本当[ほんとう] に 申[もう]し訳[わけ] ありません でした 。', '本日[ほんじつ] 、 新[あたら]しい カタログ を お送[おく]り します 。 ご覧[らん] に なって 、 何[なに] か ご質問[しつもん] が あれば 、 いつでも お聞[き]き ください 。', '次[つぎ] の 会議[かいぎ] で お会[あ]い できる の を 楽[たの]しみ に して おります 。 部長[ぶちょう] に も よろしく お伝[つた]え ください 。 アナ ・ ガルシア'],
  q: [['¿Por qué se disculpa Ana?', ['Por el retraso del envío', 'Por un error en la factura', 'Por no ir a la reunión', 'Por llegar tarde'], 0, '発送が遅れてしまい….'], ['¿Qué forma usa para «ver» referido al cliente?', ['ご覧になる', '拝見する', '見られる', 'お見する'], 0, 'ご覧になって (尊敬語).'], ['¿Qué forma humilde usa para «enviar»?', ['お送りします', 'お送りになります', '送られます', 'お送りください'], 0, 'お + raíz + します.']]
});

/* ============================ UNIDAD 4 ============================ */
JP.addUnit('c4', {
  id: 'c4u4', title: 'Cambios, propósitos y matices',
  desc: 'ようになる / ようにする / ように / ために; ‑ていく / ‑てくる / ‑てみる; ‑すぎる, ‑やすい / ‑にくい; はず, 場合, ところ, かどうか, ‑ばいい; sustantivación; partículas del nivel; adverbios y enlaces.',
  lessons: [
    {
      id: 'c4u4l1', t: 'ようになる, ようにする, ように y ために', tem: ['c4.29', 'c4.31', 'c4.32', 'c4.35'],
      obj: ['Expresar cambios de capacidad o hábito con ようになる.', 'Expresar esfuerzo constante con ようにする.', 'Distinguir ように y ために (finalidad).', 'Expresar que ya no se puede con ‑なくなる.'],
      pts: [
        {
          t: 'ようになる / なくなる', str: 'V(dic./potencial) ように なる\nV‑ない (potencial) なく なる',
          exp: '**ようになる** = «llegar a (poder / hacer)»: un cambio gradual de capacidad o costumbre. Lo contrario: **‑なくなる** («dejar de poder / dejar de hacer»): 行けなくなりました.',
          ex: [['日本語[にほんご] の 新聞[しんぶん] が 読[よ]める {ように} なりました 。', 'He llegado a poder leer el periódico en japonés.'], ['子供[こども] が 野菜[やさい] を 食[た]べる よう に なりました 。', 'Mi hijo ha empezado a comer verdura.'], ['急[きゅう]な 仕事[しごと] で 、 旅行[りょこう] に {行[い]けなく} なりました 。', 'Por un trabajo urgente ya no puedo ir de viaje.']],
          err: ['«読めるになりました» ✗ → 読めるようになりました.']
        },
        {
          t: 'ようにする: procurar', str: 'V(dic.) / V‑ない ように して います',
          exp: '**ようにする** = «procurar, intentar (habitualmente)»: 毎日野菜を食べるようにしています. Con ‑てください: **遅れないようにしてください** («procure no llegar tarde»).',
          ex: [['毎日[まいにち] 三十分[さんじゅっぷん] 歩[ある]く {ように} して います 。', 'Procuro andar treinta minutos al día.'], ['夜[よる] は 甘[あま]い もの を 食[た]べない ように して います 。', 'Por la noche procuro no comer dulces.'], ['明日[あした] は 遅[おく]れない ように して ください 。', 'Mañana procure no llegar tarde.']],
          err: ['Confundir ようにする (procurar) con ようになる (llegar a).']
        },
        {
          t: 'ように / ために: finalidad', str: 'V(potencial / no voluntario / ‑ない) ように\nV(voluntario, mismo sujeto) / N の ために',
          exp: '**ために** = «para» con verbos **voluntarios** y mismo sujeto (家を買うために貯金する), o con sustantivos (健康のために, «por la salud / en beneficio de»). **ように** = «para que» con verbos **no voluntarios**, potenciales o negativos (聞こえるように, 忘れないように), o cuando los sujetos son distintos.',
          ex: [['家[いえ] を 買[か]う {ために} 、 お金[かね] を ためて います 。', 'Ahorro para comprarme una casa.'], ['健康[けんこう] の ために 、 毎朝[まいあさ] 走[はし]って います 。', 'Corro cada mañana por la salud.'], ['後[うし]ろ の 人[ひと] に も 聞[き]こえる {ように} 、 大[おお]きい 声[こえ] で 話[はな]して ください 。', 'Hable alto para que los de atrás también le oigan.'], ['忘[わす]れない ように 、 メモ を します 。', 'Tomo nota para no olvidarlo.']],
          err: ['«聞こえるために» ✗ → 聞こえるように (verbo no voluntario).']
        }
      ],
      sum: ['ようになる = llegar a; ‑なくなる = dejar de (poder).', 'ようにする = procurar.', 'ために (voluntario / N の) · ように (potencial, negativo, no voluntario).'],
      quiz: [
        ['«He llegado a poder nadar»:', ['泳げるようになりました。', '泳げるようにしました。', '泳ぐためになりました。', '泳げるになりました。'], 0, 'Cambio de capacidad: ようになる.', null, 0],
        ['«Procuro dormir siete horas»:', ['七時間寝るようにしています。', '七時間寝るようになっています。', '七時間寝るためにしています。', '七時間寝られるようにです。'], 0, 'Esfuerzo habitual: ようにする.', null, 1],
        ['«Ahorro para ir a Japón»: 日本へ行く＿＿貯金しています。', ['ために', 'ように', 'のに', 'から'], 0, 'Verbo voluntario y mismo sujeto → ために.', null, 2],
        ['«Escribo en grande para que se vea»: 見える＿＿大きく書きます。', ['ように', 'ために', 'ので', 'のに'], 0, '見える es no voluntario → ように.', null, 2]
      ]
    },
    {
      id: 'c4u4l2', t: '‑ていく / ‑てくる / ‑てみる; ‑すぎる; ‑やすい / ‑にくい', tem: ['c4.26', 'c4.30', 'c4.8'],
      obj: ['Expresar dirección y cambio con ‑ていく / ‑てくる.', 'Probar algo con ‑てみる.', 'Expresar exceso con ‑すぎる.', 'Expresar facilidad o dificultad con ‑やすい / ‑にくい.'],
      pts: [
        {
          t: '‑ていく / ‑てくる',
          exp: '- **Movimiento**: 持っていく (llevar), 持ってくる (traer), 買ってくる (ir a comprar y volver).\n- **Cambio en el tiempo**: ‑てくる = cambio **hasta ahora** (寒くなってきました); ‑ていく = cambio **a partir de ahora** (これから増えていくでしょう).',
          ex: [['パーティー に ワイン を {持[も]って} 行[い]きます 。', 'Llevo vino a la fiesta.'], ['ちょっと 飲[の]み物[もの] を 買[か]って きます 。', 'Voy a comprar algo de beber (y vuelvo).'], ['だんだん 寒[さむ]く なって {きました} 。', 'Ha ido haciendo cada vez más frío.'], ['これから 外国人[がいこくじん] は もっと 増[ふ]えて いく でしょう 。', 'A partir de ahora los extranjeros irán aumentando.']],
          err: ['«ワインを持って来ます» cuando vas a casa de otro: desde tu punto de vista, 持って行きます.']
        },
        {
          t: '‑てみる: probar a hacer', str: 'V‑て みる',
          exp: '**‑てみる** = «probar a hacer, hacer para ver qué tal».',
          ex: [['この 服[ふく] 、 着[き]て {みて} も いい です か 。', '¿Me puedo probar esta ropa?', '?'], ['一度[いちど] 納豆[なっとう] を 食[た]べて みたい です 。', 'Me gustaría probar el natto una vez.']],
          err: ['Confundir 食べてみる (probar) con 食べてみた (lo probé).']
        },
        {
          t: '‑すぎる / ‑やすい / ‑にくい', str: 'V(raíz) / Adj (sin い, sin な) + すぎる\nV(raíz) + やすい / にくい',
          exp: '**‑すぎる** = «demasiado» (食べすぎる, 高すぎる, 静かすぎる; いい → よすぎる). **‑やすい** = «fácil de», **‑にくい** = «difícil de»; ambos se conjugan como adjetivos ‑い. Recuerda **raíz + たがる** para deseos de terceros (curso 2).',
          ex: [['きのう 飲[の]み{すぎて} 、 頭[あたま] が 痛[いた]い です 。', 'Ayer bebí demasiado y me duele la cabeza.'], ['この ホテル は 高[たか]すぎます 。', 'Este hotel es demasiado caro.'], ['この ペン は 書[か]き{やすい} です 。', 'Este bolígrafo escribe muy bien (es fácil escribir con él).'], ['この 字[じ] は わかり{にくい} です 。', 'Esta letra es difícil de entender.']],
          err: ['«高いすぎる» ✗ → 高すぎる.']
        }
      ],
      sum: ['持っていく / 持ってくる; ‑てくる (hasta ahora), ‑ていく (desde ahora).', '‑てみる = probar.', '‑すぎる = demasiado; ‑やすい / ‑にくい = fácil / difícil de.'],
      quiz: [
        ['«He comido demasiado»:', ['食べすぎました。', '食べるすぎました。', '食べてすぎました。', '食べたすぎました。'], 0, 'Raíz + すぎる.', null, 2],
        ['«Es un lugar fácil de entender (encontrar)»:', ['わかりやすい場所です。', 'わかるやすい場所です。', 'わかりにくい場所です。', 'わかってやすい場所です。'], 0, 'Raíz + やすい.', null, 2],
        ['«Ha ido haciendo calor (hasta ahora)»:', ['暑くなってきました。', '暑くなっていきました。', '暑くなってみました。', '暑くなりすぎました。'], 0, 'Cambio hasta el presente: ‑てくる.', null, 0],
        ['«Voy a probar a preguntar»:', ['聞いてみます。', '聞きてみます。', '聞いていきます。', '聞きすぎます。'], 0, '‑てみる.', null, 1]
      ]
    },
    {
      id: 'c4u4l3', t: 'はず, 場合, ところ, かどうか y ‑ばいい', tem: ['c4.7', 'c4.15', 'c4.37'],
      obj: ['Expresar convicción con はず.', 'Hablar de supuestos con 場合.', 'Situar una acción con ところ.', 'Expresar incertidumbre con か / かどうか.', 'Explicar cómo hacer algo con ‑ばいい.'],
      pts: [
        {
          t: 'はず: debería (convicción)', str: '[forma breve] はずです (Adj‑な: 〜な; N: 〜の)\nNeg.: はずがない',
          exp: '**はず** = «debería (según lo que sé)»: una convicción basada en datos. **はずがない** = «es imposible que».',
          ex: [['田中[たなか] さん は もう 来[く]る {はず} です 。 三時[さんじ] の 約束[やくそく] です から 。', 'El señor Tanaka ya debería llegar: quedamos a las tres.'], ['あの 店[みせ] は 月曜日[げつようび] が 休[やす]み の はず です 。', 'Esa tienda debería cerrar los lunes.'], ['彼[かれ] が そんな こと を 言[い]う はず が ありません 。', 'Es imposible que él dijera algo así.', '-']],
          cmp: '**はず** (lógica, datos) / **べき** (obligación moral, curso 5).',
          err: ['Usar はず para obligaciones: «勉強するはずです» ≠ «debes estudiar».']
        },
        {
          t: '場合: en caso de', str: '[forma breve] / N の + 場合(は)',
          exp: '**場合**[ばあい] = «en caso de que», propio de instrucciones y avisos.',
          ex: [['火事[かじ] の {場合[ばあい]} は 、 エレベーター を 使[つか]わないで ください 。', 'En caso de incendio, no use el ascensor.', '-'], ['遅[おく]れる 場合[ばあい] は 、 連絡[れんらく] して ください 。', 'En caso de que llegue tarde, avise.']],
          err: ['Usar 場合 para hechos seguros: mejor とき.']
        },
        {
          t: 'ところ: el momento de la acción', str: 'V(dic.) ところ (a punto de)\nV‑ている ところ (en pleno)\nV‑た ところ (acabar de)',
          exp: '**ところ** sitúa el momento exacto: **出かけるところ** (a punto de salir), **食べているところ** (en plena comida), **終わったところ** (justo acaba de terminar). Recuerda **‑たばかり** (curso 3), más subjetivo.',
          ex: [['今[いま] から 出[で]かける {ところ} です 。', 'Estoy a punto de salir.'], ['今[いま] 、 晩[ばん]ごはん を 食[た]べて いる ところ です 。', 'Ahora mismo estoy cenando.'], ['ちょうど 会議[かいぎ] が 終[お]わった ところ です 。', 'La reunión acaba justo de terminar.']],
          err: ['«今食べるところです» si ya estás comiendo → 食べているところ.']
        },
        {
          t: 'か / かどうか: incertidumbre', str: 'interrogativo … か + 知る／わかる…\n[forma breve] かどうか',
          exp: 'Una pregunta dentro de la frase: con interrogativo, **〜か** (何時に始まるか知っていますか); sin interrogativo, **〜かどうか** («si… o no»). Con Adj‑な y N se omite だ.',
          ex: [['会議[かいぎ] が 何時[なんじ] に 始[はじ]まる か 知[し]って います か 。', '¿Sabes a qué hora empieza la reunión?', '?'], ['彼[かれ] が 来[く]る {かどうか} わかりません 。', 'No sé si vendrá o no.', '-'], ['この 答[こた]え が 正[ただ]しい か どう か 確[たし]かめて ください 。', 'Comprueba si esta respuesta es correcta.']],
          err: ['«来るかわかりません» sin interrogativo: mejor 来るかどうか.']
        },
        {
          t: '‑ばいい: cómo hacer algo', str: '〜ば いいですか / 〜ば いいです',
          exp: '**‑ばいいですか** pide indicaciones («¿qué tengo que hacer?, ¿cómo…?»); **‑ばいいです** responde («basta con…»).',
          ex: [['切符[きっぷ] は どこ で 買[か]え{ば} いい です か 。', '¿Dónde tengo que comprar el billete?', '?'], ['この ボタン を 押[お]せば いい です よ 。', 'Basta con pulsar este botón.']],
          err: ['«どこで買ったらいいですか» también es correcto; ‑ばいい es más neutro.']
        }
      ],
      sum: ['はず = debería (convicción); はずがない = imposible.', '〜場合は = en caso de.', 'ところ: 出かけるところ / 食べているところ / 終わったところ.', '〜か / 〜かどうか.', '‑ばいいですか = ¿qué hago para…?'],
      quiz: [
        ['«El paquete ya debería haber llegado»:', ['荷物はもう着いたはずです。', '荷物はもう着いたところです。', '荷物はもう着くばかりです。', '荷物はもう着いたかどうかです。'], 0, 'Convicción: はず.', null, 0],
        ['«Estoy a punto de salir de casa»:', ['今、家を出るところです。', '今、家を出たところです。', '今、家を出ているところです。', '今、家を出るはずです。'], 0, 'V(dic.) + ところ = a punto de.', null, 2],
        ['«No sé si es verdad»:', ['本当かどうかわかりません。', '本当だかどうかわかりません。', '本当のかどうかわかりません。', '本当かどうかがわかります。'], 0, 'N + かどうか (sin だ).', null, 3],
        ['«¿Qué tengo que hacer?»:', ['どうすればいいですか。', 'どうしたばいいですか。', 'どうするばいいですか。', 'どうしてばいいですか。'], 0, 'する → すれば + いい.', null, 4]
      ]
    },
    {
      id: 'c4u4l4', t: 'Formar sustantivos y expresiones con という', tem: ['c4.10', 'c4.11', 'c4.12', 'c4.24', 'c4.23', 'c4.21'],
      obj: ['Formar sustantivos con ‑さ y con la raíz del verbo.', 'Usar ‑く / ‑に します.', 'Definir y citar con という.', 'Usar interrogativo + ‑ても, contador + とも, ‑しかない.'],
      pts: [
        {
          t: 'Adjetivo → sustantivo (‑さ); raíz como sustantivo',
          exp: '- **‑さ** convierte un adjetivo en medida o cualidad: 高い → **高さ** (altura), 広い → **広さ**, 便利 → **便利さ**.\n- La **raíz** de muchos verbos es un sustantivo: 申し込む → **申し込み** (solicitud), 終わる → **終わり** (final), 帰る → **帰り** (vuelta); y forma compuestos: 山登り (montañismo), 早起き (madrugar).\n- **‑く / ‑に します** = hacer que algo sea así: 安くします (lo rebajo), 静かにします.',
          ex: [['富士山[ふじさん] の {高[たか]さ} は 三千七百七十六[さんぜんななひゃくななじゅうろく] メートル です 。', 'La altura del Fuji es de 3.776 metros.'], ['申[もう]し込[こ]み は 金曜日[きんようび] まで です 。', 'Las solicitudes son hasta el viernes.'], ['週末[しゅうまつ] は 山登[やまのぼ]り に 行[い]きます 。', 'El fin de semana voy a hacer montañismo.'], ['もう 少[すこ]し {安[やす]く} して もらえません か 。', '¿No me lo podría dejar un poco más barato?', '?']],
          err: ['«高いさ» ✗ → 高さ.']
        },
        {
          t: 'という: llamado, que se dice', str: 'N1 という N2\n〜というのは 〜のことです\n〜という うわさ／話',
          exp: '**N1という N2** = «un N2 llamado N1» (田中という人). **〜というのは〜のことです** define una palabra. **〜といううわさ** = «el rumor de que».',
          ex: [['山田[やまだ] {という} 人[ひと] から 電話[でんわ] が ありました 。', 'Ha llamado una persona llamada Yamada.'], ['「 ＪＲ 」 と いう の は 日本[にほん] の 鉄道[てつどう] 会社[がいしゃ] の こと です 。', '«JR» es (el nombre de) la compañía de ferrocarriles de Japón.'], ['あの 店[みせ] が 閉[し]まる と いう うわさ を 聞[き]きました 。', 'He oído el rumor de que esa tienda va a cerrar.']],
          err: ['«山田の人» ✗ para «una persona llamada Yamada».']
        },
        {
          t: 'Interrogativo + ‑ても; contador + とも; ‑しかない',
          exp: '- **Interrogativo + ‑ても** = «da igual qué / dónde…»: どこへ行っても人が多い.\n- **Contador + とも** = «todos/ambos»: 二人とも (los dos), 三つとも.\n- **V(dic.) + しかない** = «no queda más remedio que».',
          ex: [['どこ へ {行[い]っても} 人[ひと] が 多[おお]い です 。', 'Vayas donde vayas, hay mucha gente.'], ['兄弟[きょうだい] は 二人[ふたり] {とも} 医者[いしゃ] です 。', 'Mis dos hermanos son médicos.'], ['終電[しゅうでん] が 出[で]た から 、 歩[ある]いて 帰[かえ]る {しかない} 。', 'Como ya salió el último tren, no queda otra que volver andando.']],
          err: ['«二人も医者です» ≠ «los dos son médicos» → 二人とも.']
        }
      ],
      sum: ['Adj → ‑さ; raíz verbal → sustantivo; ‑く/‑にします.', 'N1という N2; 〜というのは〜のことです.', 'interrog. + ‑ても; contador + とも; V + しかない.'],
      quiz: [
        ['«La anchura de esta habitación»:', ['この部屋の広さ', 'この部屋の広い', 'この部屋の広く', 'この部屋の広さく'], 0, '広い → 広さ.', null, 0],
        ['«Una película llamada "Totoro"»:', ['「トトロ」という映画', '「トトロ」の映画という', '「トトロ」といった映画', '「トトロ」っての映画'], 0, 'N1 という N2.', null, 1],
        ['«Coma lo que coma, engordo»:', ['何を食べても太ります。', '何を食べたら太ります。', '何か食べても太ります。', '何も食べても太ります。'], 0, 'Interrogativo + ‑ても.', null, 2],
        ['«No queda más remedio que esperar»:', ['待つしかない。', '待ちしかない。', '待つしかある。', '待ってしかない。'], 0, 'V(dic.) + しかない.', null, 2]
      ]
    },
    {
      id: 'c4u4l5', t: 'Partículas, oraciones complejas, adverbios y enlaces', tem: ['c4.17', 'c4.18', 'c4.19', 'c4.20', 'c4.1', 'c4.2', 'c4.34', 'c4.35'],
      obj: ['Usar に con 興味がある, 勤める, 出る.', 'Usar の en relativas y が en subordinadas.', 'Distinguir ‑ています y ‑てあります.', 'Conocer から (fuente), で (plazo) y los enlaces del nivel.'],
      pts: [
        {
          t: 'Partículas con verbos concretos',
          exp: '- **に**: 日本の文化**に**興味があります, 銀行**に**勤めています, 会議**に**出ます, 友達**に**会います.\n- **から** como fuente o material: 米**から**酒を作ります, 先生**から**聞きました.\n- **で** como plazo o límite: コースは今週**で**終わります, 三日**で**できます.',
          ex: [['日本[にほん] の 歴史[れきし] {に} 興味[きょうみ] が あります 。', 'Me interesa la historia de Japón.'], ['姉[あね] は 銀行[ぎんこう] に 勤[つと]めて います 。', 'Mi hermana mayor trabaja en un banco.'], ['日本酒[にほんしゅ] は 米[こめ] {から} 作[つく]ります 。', 'El sake se hace a partir del arroz.'], ['この コース は 今週[こんしゅう] {で} 終[お]わります 。', 'Este curso termina esta semana.']],
          err: ['«銀行で勤めています» ✗ → 銀行に勤めています (pero 銀行で働いています).']
        },
        {
          t: 'Subordinadas: が y の; ‑ています y ‑てあります',
          exp: '- En las subordinadas el sujeto va con **が** (nunca は), y en las relativas puede ir con **の**: 彼女**の**教えている学校.\n- **Intransitivo + ‑ています**: estado sin pensar en nadie (窓が開いています).\n- **Transitivo + ‑てあります**: estado resultante de una acción **intencionada** de alguien (窓が開けてあります «la ventana se ha dejado abierta»); el objeto pasa a **が**.',
          ex: [['彼女[かのじょ] の 教[おし]えて いる 学校[がっこう] は 駅[えき] の 近[ちか]く です 。', 'La escuela donde ella enseña está cerca de la estación.'], ['料理[りょうり] が もう 作[つく]って {あります} 。', 'La comida ya está preparada (alguien la ha preparado).'], ['テーブル の 上[うえ] に 花[はな] が 飾[かざ]って あります 。', 'Sobre la mesa hay flores colocadas como adorno.']],
          err: ['«料理を作ってあります» se oye, pero la forma básica es 料理が作ってあります.']
        },
        {
          t: 'Modalidades y oraciones complejas',
          exp: 'La oración puede ser **interrogativa** (〜か, 〜の？), **exhortativa** (〜ましょう, 〜よう) o **admirativa** (なんて〜んだろう «¡qué…!»). Las subordinadas pueden ser **adjetivas** (relativas), **nominales** (con の / こと) y **adverbiales** (con とき, から, ので, ために…).',
          ex: [['なんて きれいな 景色[けしき] {なんだろう} 。', '¡Qué paisaje tan bonito!'], ['駅[えき] で 会[あ]った 人[ひと] が 落[お]とした 財布[さいふ] を 届[とど]けた 。', 'Entregué la cartera que se le cayó a la persona que encontré en la estación.']],
          err: ['Encadenar demasiadas relativas: el japonés prefiere dividir la oración.']
        },
        {
          t: 'Adverbios y enlaces del nivel',
          exp: '**Adverbios**: いっしょうけんめい (con todas sus fuerzas), かならず (sin falta), ちょうど (justo), ぴったり (perfectamente), ちゃんと (como es debido), 急に (de repente), たった今 (ahora mismo), しばらく (un rato), 先に (antes), できるだけ (en lo posible), ちっとも + neg. (en absoluto). **Enlaces**: **のに** (a pesar de que), **そのうえ** (además), **その結果** (como resultado), **では / それでは** (bueno, entonces), **raíz del verbo** como enlace escrito (緑が減り、海が汚れ…).',
          ex: [['たくさん 勉強[べんきょう] した {のに} 、 試験[しけん] に 落[お]ちました 。', 'A pesar de haber estudiado mucho, suspendí el examen.'], ['この 部屋[へや] は 広[ひろ]い 。 そのうえ 、 家賃[やちん] も 安[やす]い 。', 'Esta habitación es amplia. Además, el alquiler es barato.'], ['森[もり] が 減[へ]り 、 川[かわ] が 汚[よご]れた 。', 'Los bosques disminuyeron y los ríos se contaminaron. (escrito)'], ['できる だけ 早[はや]く 来[き]て ください 。', 'Venga lo antes posible.'], ['急[きゅう]に 雨[あめ] が 降[ふ]り出[だ]しました 。', 'De repente empezó a llover.']],
          err: ['Confundir のに (contrariedad) con ので (razón).', '«ちっともわかります» ✗: ちっとも + negativo.']
        }
      ],
      sum: ['興味がある・勤める・出る + に; から fuente; で plazo.', 'Subordinadas con が / の; ‑ています (intrans.) vs ‑てあります (trans., intencionado).', 'のに, そのうえ, その結果; かならず, できるだけ, ちっとも+neg.'],
      quiz: [
        ['«Me interesa el manga»:', ['マンガに興味があります。', 'マンガを興味があります。', 'マンガが興味があります。', 'マンガで興味があります。'], 0, '興味がある lleva に.', null, 0],
        ['«Las bebidas ya están preparadas (las he puesto a enfriar)»:', ['飲み物が冷やしてあります。', '飲み物を冷えてあります。', '飲み物が冷えてあります。', '飲み物を冷やしています。'], 0, 'Transitivo + ‑てあります; objeto con が.', null, 1],
        ['«Aunque llamé, no contestó»:', ['電話したのに、出ませんでした。', '電話したので、出ませんでした。', '電話したために、出ませんでした。', '電話しように、出ませんでした。'], 0, 'のに = a pesar de que.', null, 3],
        ['«El curso termina este mes»: コースは今月＿＿終わります。', ['で', 'に', 'から', 'を'], 0, 'で de plazo.', null, 0]
      ]
    }
  ]
});
JP.reading('c4u4', {
  t: 'Mi experiencia en Japón', es: 'Cuando vine a Japón, apenas entendía japonés. Pero procuraba hablar con japoneses todos los días y poco a poco llegué a entender. Me interesa la cultura japonesa, así que también probé la ceremonia del té. A pesar de haber practicado mucho, aún me cuesta sentarme en seiza. Una amiga japonesa me dijo que basta con practicar un poco cada día. A partir de ahora quiero seguir aprendiendo.',
  jp: ['日本[にほん] へ 来[き]た とき 、 日本語[にほんご] が ほとんど わかりません でした 。', 'でも 、 毎日[まいにち] 日本人[にほんじん] と 話[はな]す ように して いた ので 、 だんだん わかる ように なりました 。', '日本[にほん] の 文化[ぶんか] に 興味[きょうみ] が ある ので 、 茶道[さどう] も やって みました 。', 'たくさん 練習[れんしゅう] した のに 、 正座[せいざ] は まだ し にくい です 。 日本人[にほんじん] の 友達[ともだち] に よる と 、 毎日[まいにち] 少[すこ]し ずつ 練習[れんしゅう] すれば いい そう です 。', 'これから も 勉強[べんきょう] を 続[つづ]けて いきたい と 思[おも]います 。'],
  q: [['¿Cómo llegó a entender japonés?', ['Procurando hablar con japoneses cada día', 'Yendo a clase', 'Viendo la tele', 'Leyendo libros'], 0, '毎日日本人と話すようにしていた….'], ['¿Qué le sigue costando?', ['Sentarse en seiza', 'Hablar japonés', 'Preparar el té', 'Leer kanji'], 0, '正座はまだしにくいです.'], ['¿Qué le dijo su amiga?', ['Que basta con practicar un poco cada día', 'Que lo deje', 'Que vaya a una escuela', 'Que compre una silla'], 0, '毎日少しずつ練習すればいいそうです.']]
});
