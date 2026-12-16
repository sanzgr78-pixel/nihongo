/* Curso 5 — B1.2 (Word: «Nivel intermedio B1.2») */
JP.addCourse({
  id: 'c5', n: 5, short: 'Curso 5', level: 'B1.2', jp: '中級Ⅱ', title: 'Curso 5 · B1.2 — Nivel intermedio',
  sub: 'Word: Nivel intermedio B1.2',
  desc: 'Lenguaje humilde y escrito, causativa-pasiva, わけ / はず / べき / らしい, muchas partículas y expresiones nuevas y estrategias para disculparse, pedir, aceptar o rechazar, con 155 kanji.'
});

/* ============================ UNIDAD 1 ============================ */
JP.addUnit('c5', {
  id: 'c5u1', title: 'Keigo humilde, causativa-pasiva y lenguaje escrito',
  desc: '謙譲語 y verbos especiales; お〜です; お〜いただく; causativa-pasiva; estilo である; あの / その; énfasis.',
  lessons: [
    {
      id: 'c5u1l1', t: 'Lenguaje humilde (謙譲語) y fórmulas de servicio', tem: ['c5.1', 'c5.29', 'c5.41'],
      obj: ['Usar los verbos especiales humildes.', 'Entender お + raíz + です y お／ご + raíz + いただく.', 'Elegir entre lenguaje familiar y formas de respeto.'],
      pts: [
        {
          t: 'Verbos especiales humildes',
          exp: `| verbo | 謙譲語 (humilde) | 尊敬語 (repaso) |
|---|---|---|
| 行く・来る | **まいる** / **うかがう** (visitar) | いらっしゃる |
| いる | **おる** | いらっしゃる |
| 言う | **申**[もう]**す** / 申し上げる | おっしゃる |
| する | **いたす** | なさる |
| 食べる・飲む・もらう | **いただく** | 召し上がる |
| 見る | **拝見**[はいけん]**する** | ご覧になる |
| 聞く・尋ねる | **うかがう** | お聞きになる |
| 知っている | **存**[ぞん]**じておる** | ご存じだ |
| 会う | **お目**[め]**にかかる** | お会いになる |

El 謙譲語 rebaja **las acciones propias** (o de tu grupo: tu empresa, tu familia) ante el interlocutor.`,
          ex: [['ガルシア と {申[もう]します} 。', 'Me llamo García.'], ['明日[あした] 、 そちら に うかがいます 。', 'Mañana iré a visitarles.'], ['部長[ぶちょう] は ただいま 席[せき] を 外[はず]して おります 。', 'El director no está en su sitio en este momento.'], ['お手紙[てがみ] を 拝見[はいけん] しました 。', 'He leído su carta.'], ['では 、 いただきます 。', 'Entonces, lo tomo (gracias).']],
          err: ['Usar 尊敬語 para hablar de tu jefe ante un cliente: ante alguien de fuera, tu jefe es «tu grupo» → 部長は外出しております.']
        },
        {
          t: 'お + raíz + です / お〜いただく', str: 'お + V(raíz) + です (respeto)\nお／ご + V(raíz) + いただきます (humilde)',
          exp: '- **お + raíz + です** es una forma respetuosa equivalente a ‑ています / ‑ますか en la atención al cliente: **お決まりですか** (¿ya ha decidido?), **お待ちです** (le está esperando).\n- **お／ご + raíz + いただく** = «recibir la acción de usted» (muy usada en avisos): ご利用いただき、ありがとうございます.',
          ex: [['ご注文[ちゅうもん] は {お決[き]まり} です か 。', '¿Ya han decidido qué van a pedir?', '?'], ['お客様[きゃくさま] が 受付[うけつけ] で お待[ま]ち です 。', 'Un cliente le espera en recepción.'], ['ご利用[りよう] いただき 、 ありがとう ございます 。', 'Gracias por utilizar nuestros servicios.']],
          err: ['«お待ちします» (humilde: yo espero) ≠ «お待ちです» (respeto: usted / él espera).']
        },
        {
          t: 'Familiar frente a respeto',
          exp: 'El japonés ajusta el registro al **interlocutor** y a la **relación** (dentro / fuera del grupo, edad, jerarquía): 食べる？ (familia) → 食べますか (compañeros) → 召し上がりますか (clientes, superiores). Un mismo hablante puede pasar de uno a otro en minutos.',
          ex: [['お茶[ちゃ] 、 飲[の]む ？', '¿Tomas té? (familia)', '?'], ['お茶[ちゃ] を 召[め]し上[あ]がります か 。', '¿Desea tomar té? (cliente)', '?']],
          err: ['Mezclar registros en la misma frase: «召し上がる？» suena extraño.']
        }
      ],
      sum: ['まいる, おる, 申す, いたす, いただく, 拝見する, うかがう, お目にかかる.', 'お + raíz + です (respeto); お／ご + raíz + いただく.', 'Ante clientes, tu jefe es «tu grupo»: lenguaje humilde.'],
      quiz: [
        ['Forma humilde de 見る:', ['拝見する', 'ご覧になる', '見られる', 'お見する'], 0, '見る → 拝見する (humilde) / ご覧になる (respeto).', null, 0],
        ['Al teléfono, un cliente pregunta por tu jefe, que ha salido:', ['山田は外出しております。', '山田さんは外出していらっしゃいます。', '山田部長はお出かけになりました。', '山田様は外出中です。'], 0, 'Ante alguien de fuera, tu jefe es de tu grupo: humilde y sin さん.', null, 0],
        ['«¿Ya ha decidido?» (camarero):', ['お決まりですか。', 'お決めしますか。', '決まりましたか。', 'お決まりいたしますか。'], 0, 'お + raíz + です.', null, 1]
      ]
    },
    {
      id: 'c5u1l2', t: 'La causativa-pasiva (使役受身)', tem: ['c5.28', 'c5.1', 'c5.41'],
      obj: ['Formar la causativa-pasiva.', 'Expresar que te obligan a hacer algo.'],
      pts: [
        {
          t: 'Formación', str: 'Grupo I: ‑aせられる → ‑aされる (書かされる; ‑す: 話させられる)\nGrupo II: ‑させられる (食べさせられる)\nGrupo III: させられる ／ 来[こ]させられる',
          exp: 'Combina causativa + pasiva: **«me obligan a / tengo que (contra mi voluntad)»**. En el grupo I se usa la forma contracta **‑aされる** (行かされる, 待たされる), salvo los verbos en ‑す (話させられる). La persona que obliga va con **に**.',
          ex: [['子供[こども] の とき 、 母[はは] に 野菜[やさい] を {食[た]べさせられました} 。', 'De pequeño, mi madre me obligaba a comer verdura.'], ['駅[えき] で 一時間[いちじかん] も {待[ま]たされました} 。', 'Me hicieron esperar una hora entera en la estación.'], ['部長[ぶちょう] に お酒[さけ] を 飲[の]まされました 。', 'El director me hizo beber alcohol.'], ['先生[せんせい] に 作文[さくぶん] を 書[か]き直[なお]させられました 。', 'El profesor me hizo reescribir la redacción.']],
          err: ['«話されられる» ✗ → 話させられる.']
        },
        {
          t: 'Matices y usos',
          exp: 'Además de obligación, la causativa-pasiva expresa **emociones provocadas** («me hizo pensar / me emocionó»): **考えさせられる**, **感動させられる**. En lenguaje escrito y reseñas es muy frecuente.',
          ex: [['この 映画[えいが] に は いろいろ {考[かんが]えさせられました} 。', 'Esta película me hizo pensar mucho.'], ['彼[かれ] の 努力[どりょく] に は 感心[かんしん] させられる 。', 'Su esfuerzo es admirable (me hace admirarlo).']],
          err: ['Confundir 待たされた (me hicieron esperar) con 待たせた (hice esperar).']
        }
      ],
      sum: ['書かされる, 待たされる, 話させられる, 食べさせられる, させられる.', '«me obligan a…» (agente con に).', 'También emociones provocadas: 考えさせられる.'],
      quiz: [
        ['Causativa-pasiva de 歌う:', ['歌わされる', '歌わせる', '歌われる', '歌いさせられる'], 0, 'Grupo I: う → わされる.', null, 0],
        ['«Me hicieron esperar mucho en el hospital»:', ['病院で長い間待たされました。', '病院で長い間待たせました。', '病院で長い間待たれました。', '病院で長い間待ちさせました。'], 0, 'Causativa-pasiva: 待たされる.', null, 0],
        ['«El libro me hizo reflexionar»:', ['その本には考えさせられました。', 'その本には考えられました。', 'その本に考えさせました。', 'その本を考えさせられました。'], 0, 'Emoción provocada: 考えさせられる.', null, 1]
      ]
    },
    {
      id: 'c5u1l3', t: 'Lenguaje escrito, あの / その y énfasis', tem: ['c5.41', 'c5.8', 'c5.4', 'c5.1'],
      obj: ['Reconocer el estilo である.', 'Distinguir あの (compartido) y その (de uno / ya mencionado).', 'Entender el alargamiento enfático de adjetivos.'],
      pts: [
        {
          t: 'Estilo である', str: 'N / Adj‑な + である\nのである (= のです)',
          exp: 'En artículos, ensayos, tesis y periódicos se usa la forma breve con **である** en lugar de だ: 日本は島国である. **のである** equivale a んです (explicación) y **であろう** a でしょう. Pasado: **であった**.',
          ex: [['日本[にほん] は 島国[しまぐに] {である} 。', 'Japón es un país insular. (escrito)'], ['これ が 問題[もんだい] な の で ある 。', 'Este es precisamente el problema. (escrito)'], ['当時[とうじ] 、 東京[とうきょう] は まだ 小[ちい]さな 町[まち] で あった 。', 'En aquella época Tokio era todavía una ciudad pequeña. (escrito)']],
          err: ['Mezclar です/ます y である en el mismo texto.']
        },
        {
          t: 'あの / その en el discurso',
          exp: 'En la conversación, **あの / あれ / あそこ** se refieren a algo que **conocen los dos** interlocutores; **その / それ / そこ** a algo que conoce **solo uno** o que **acaba de mencionarse**.',
          ex: [['きのう 行[い]った {あの} 店[みせ] 、 おいしかった ね 。', 'Aquel restaurante al que fuimos ayer estaba rico, ¿eh?'], ['駅[えき] の 前[まえ] に 新[あたら]しい 店[みせ] が できた よ 。 ── {その} 店[みせ] 、 何[なん] の 店[みせ] ？', 'Han abierto una tienda nueva delante de la estación. — ¿Esa tienda? ¿De qué es?', '?']],
          err: ['Decir あの店 de una tienda que el otro no conoce.']
        },
        {
          t: 'Alargar el adjetivo para enfatizar',
          exp: 'En el habla coloquial y emotiva se alarga la vocal o se dobla una consonante del adjetivo: **すごーい**, **さむーい**, **おいしーい**, **やっぱり → やっぱ**, **とても → とっても**. Expresa una emoción intensa.',
          ex: [['わあ 、 {すごーい} ！', '¡Uaaa, qué pasada!'], ['この ケーキ 、 とっても おいしい ！', '¡Este pastel está buenísimo!']],
          err: ['Usar estas formas en registro formal.']
        }
      ],
      sum: ['Escrito: である, のである, であった, であろう.', 'あの (conocido por ambos) / その (por uno, o recién mencionado).', 'すごーい, とっても: énfasis coloquial.'],
      quiz: [
        ['Equivalente escrito de 問題です:', ['問題である', '問題だろう', '問題のです', '問題であろう'], 0, 'です → である.', null, 0],
        ['Hablas de una película que ambos visteis:', ['あの映画、よかったね。', 'その映画、よかったね。', 'この映画、よかったね。', 'どの映画、よかったね。'], 0, 'Conocido por ambos: あの.', null, 1],
        ['Tu amigo menciona un libro que no conoces. Preguntas:', ['その本、おもしろい？', 'あの本、おもしろい？', 'あれ、おもしろい？', 'あそこ、おもしろい？'], 0, 'Conocido solo por él: その.', null, 1]
      ]
    }
  ]
});
JP.reading('c5u1', {
  t: 'Llamada a una empresa', es: 'Recepcionista: Gracias por llamar, empresa Sakura. — García: Me llamo García, de la empresa Sol. ¿Está el señor Yamada, del departamento comercial? — Recepcionista: Lo siento mucho; Yamada ha salido en este momento. — García: Entonces, ¿podría decirle que me llame? — Recepcionista: De acuerdo. Se lo transmitiré sin falta.',
  jp: ['受付[うけつけ] ： お電話[でんわ] ありがとう ございます 。 さくら 商事[しょうじ] で ございます 。', 'ガルシア ： ソル 社[しゃ] の ガルシア と 申[もう]します 。 営業部[えいぎょうぶ] の 山田[やまだ] さん は いらっしゃいます か 。', '受付[うけつけ] ： 申[もう]し訳[わけ] ございません 。 山田[やまだ] は ただいま 外出[がいしゅつ] して おります 。', 'ガルシア ： では 、 お電話[でんわ] を いただける よう に お伝[つた]え いただけます か 。', '受付[うけつけ] ： かしこまりました 。 必[かなら]ず 申[もう]し伝[つた]えます 。'],
  q: [['¿Por qué la recepcionista dice 山田 sin さん?', ['Porque es de su propia empresa y habla con alguien de fuera', 'Porque es más joven', 'Porque se ha olvidado', 'Porque es informal'], 0, 'Ante el exterior, los miembros de tu grupo se nombran sin honoríficos.'], ['¿Qué forma humilde usa la recepcionista para «estar»?', ['おります', 'いらっしゃいます', 'います', 'ございます'], 0, '外出しております.'], ['¿Qué pide García?', ['Que Yamada le llame', 'Que le envíen un catálogo', 'Una cita', 'Hablar con el director'], 0, 'お電話をいただけるようにお伝えいただけますか.']]
});

/* ============================ UNIDAD 2 ============================ */
JP.addUnit('c5', {
  id: 'c5u2', title: 'Juzgar, deducir y justificar',
  desc: 'らしい, べき, はず (negativo y pasado), わけ, つもり, ため / 結果, おかげ / せい, もの / もん.',
  lessons: [
    {
      id: 'c5u2l1', t: 'らしい, べき y はず (II)', tem: ['c5.5', 'c5.6'],
      obj: ['Hacer conjeturas con らしい.', 'Expresar lo que se debe hacer con べき.', 'Usar はずがない y はずだった.'],
      pts: [
        {
          t: 'らしい: conjetura y «típico de»', str: '[forma breve] らしい (Adj‑な / N: sin だ)\nN らしい (típico de)',
          exp: '**らしい** expresa una conjetura basada en **información indirecta** (algo que se oye o se lee): más distante que ようだ. Detrás de un sustantivo puede significar también **«típico de, propio de»**: 男らしい, 春らしい, あなたらしい.',
          ex: [['田中[たなか] さん は 会社[かいしゃ] を 辞[や]めた {らしい} です 。', 'Parece (he oído) que el señor Tanaka ha dejado la empresa.'], ['あの 店[みせ] は 来月[らいげつ] 閉[し]まる らしい よ 。', 'Por lo visto esa tienda cierra el mes que viene.'], ['今日[きょう] は 春[はる] {らしい} 暖[あたた]かい 日[ひ] です 。', 'Hoy hace un día cálido, típico de primavera.']],
          cmp: '**ようだ**: deducción propia por indicios. **らしい**: información de otros, más distante. **そうだ**: transmisión directa de lo oído.',
          err: ['«先生だらしい» ✗ → 先生らしい.']
        },
        {
          t: 'べき: debería (moral)', str: 'V(dic.) べきだ (する → するべき / すべき)\nV(dic.) べきではない',
          exp: '**べき** expresa una **obligación moral** o una recomendación firme: «se debe, debería». Negativo: **べきではない**. Es más fuerte que ‑たほうがいい y no se usa para obligaciones legales (→ なければならない).',
          ex: [['約束[やくそく] は 守[まも]る {べき} です 。', 'Las promesas hay que cumplirlas.'], ['若[わか]い うちに いろいろ な 経験[けいけん] を する べき だ 。', 'Mientras eres joven, deberías vivir muchas experiencias.'], ['人[ひと] の 悪口[わるぐち] を 言[い]う べき で は ない 。', 'No se debe hablar mal de los demás.', '-']],
          err: ['Usar べき con superiores («部長は行くべきです»): suena a reproche.']
        },
        {
          t: 'はずがない / はずだった',
          exp: '**はずがない** = «es imposible que» (convicción negativa): 彼が知らないはずがない («es imposible que no lo sepa»). **はずだった** = «se suponía que…, pero»: 来るはずだったが、来なかった.',
          ex: [['あんなに 練習[れんしゅう] した ん だ から 、 負[ま]ける {はず} が ない 。', 'Con lo que hemos entrenado, es imposible que perdamos.', '-'], ['飛行機[ひこうき] は 十時[じゅうじ] に 着[つ]く はず だった が 、 遅[おく]れた 。', 'Se suponía que el avión llegaba a las diez, pero se retrasó.']],
          err: ['Confundir はずがない (imposible) con はずじゃない.']
        }
      ],
      sum: ['らしい = por lo visto / típico de.', 'V(dic.) べきだ / べきではない = debería (moral).', 'はずがない = imposible; はずだった = se suponía que.'],
      quiz: [
        ['«Por lo visto, mañana hay huelga de trenes»:', ['あしたは電車のストがあるらしいです。', 'あしたは電車のストがあるべきです。', 'あしたは電車のストがありそうらしいです。', 'あしたは電車のストだらしいです。'], 0, 'Información indirecta: らしい.', null, 0],
        ['«Los estudiantes deberían estudiar»:', ['学生は勉強するべきです。', '学生は勉強したべきです。', '学生は勉強しべきです。', '学生は勉強するべくです。'], 0, 'V(dic.) + べき.', null, 1],
        ['«Es imposible que no lo sepa»:', ['知らないはずがない。', '知るはずがない。', '知らないはずだった。', '知らないべきではない。'], 0, 'はずがない = imposible que.', null, 2]
      ]
    },
    {
      id: 'c5u2l2', t: 'わけ: lógica y explicaciones', tem: ['c5.7'],
      obj: ['Usar わけだ, わけではない, わけがない y わけにはいかない.'],
      pts: [
        {
          t: 'Las cuatro わけ',
          exp: `| forma | significado | ejemplo |
|---|---|---|
| **わけだ** | por eso / con razón (conclusión lógica) | 寒いわけだ。雪が降っている |
| **わけではない** | no es que… (negación parcial) | 嫌いなわけではない |
| **わけがない** | es imposible que (≈ はずがない, más coloquial) | 彼が来るわけがない |
| **わけにはいかない** | no puedo (por razones sociales o morales) | 休むわけにはいかない |

Se conectan como un sustantivo: 好きな**わけ**, 学生の／である**わけ** (N + という también).`,
          ex: [['窓[まど] が 開[あ]いて いる 。 寒[さむ]い {わけ} だ 。', 'La ventana está abierta. Con razón hace frío.'], ['肉[にく] が 嫌[きら]いな わけ で は ありません 。', 'No es que no me guste la carne.', '-'], ['こんな 難[むずか]しい 問題[もんだい] 、 子供[こども] に わかる わけ が ない 。', 'Es imposible que un niño entienda un problema tan difícil.', '-'], ['明日[あした] は 大切[たいせつ]な 会議[かいぎ] だ から 、 休[やす]む わけ に は いかない 。', 'Mañana hay una reunión importante, así que no puedo faltar.', '-']],
          err: ['Usar わけにはいかない para incapacidad física: «泳げないので泳ぐわけにはいかない» ✗ → 泳げない.']
        }
      ],
      sum: ['わけだ = con razón.', 'わけではない = no es que.', 'わけがない = imposible que.', 'わけにはいかない = no puedo (moralmente).'],
      quiz: [
        ['«No es que no quiera ir»:', ['行きたくないわけではありません。', '行きたくないわけがありません。', '行きたくないわけにはいきません。', '行きたくないわけです。'], 0, 'Negación parcial: わけではない.', null, 0],
        ['«Es la boda de mi amigo; no puedo no ir»:', ['友達の結婚式だから、行かないわけにはいかない。', '友達の結婚式だから、行かないわけではない。', '友達の結婚式だから、行かないわけがない。', '友達の結婚式だから、行かないわけだ。'], 0, 'Obligación social: 〜ないわけにはいかない.', null, 0],
        ['«Ha vivido diez años en Japón. Con razón habla tan bien»:', ['日本に十年住んでいた。上手なわけだ。', '日本に十年住んでいた。上手なわけがない。', '日本に十年住んでいた。上手なわけではない。', '日本に十年住んでいた。上手だわけだ。'], 0, 'Conclusión lógica: わけだ.', null, 0]
      ]
    },
    {
      id: 'c5u2l3', t: 'つもり, causa y resultado, おかげ / せい, もの', tem: ['c5.10', 'c5.11', 'c5.13', 'c5.12'],
      obj: ['Conocer los usos avanzados de つもり.', 'Expresar causa formal con ため y resultado con 結果.', 'Distinguir おかげ y せい.', 'Justificarse con 〜ものですから.'],
      pts: [
        {
          t: 'Usos avanzados de つもり',
          exp: '- **つもりはない**: no tengo ninguna intención de.\n- **つもりだった**: tenía la intención (pero…).\n- **‑ているつもり / ‑たつもり**: creer (uno mismo) que hace / hizo algo, aunque la realidad sea otra.',
          ex: [['会社[かいしゃ] を 辞[や]める {つもり} は ありません 。', 'No tengo ninguna intención de dejar la empresa.', '-'], ['電話[でんわ] する つもり だった ん です が 、 忘[わす]れて しまいました 。', 'Tenía intención de llamar, pero se me olvidó.'], ['かぎ を かけた つもり だった が 、 開[あ]いて いた 。', 'Creía haber cerrado con llave, pero estaba abierto.'], ['本人[ほんにん] は 若[わか]い つもり で いる 。', 'Él se cree joven.']],
          err: ['Confundir 行くつもりはない (ninguna intención) con 行かないつもり (intención de no ir).']
        },
        {
          t: 'ため (causa) y 結果 (resultado)', str: '[forma breve] / N の + ため(に) (causa, formal)\nV‑た / N の + 結果',
          exp: 'En registro formal o escrito, **ため(に)** expresa **causa**: 事故のため、電車が遅れています; **〜ためだ** al final explica la causa. **V‑た結果 / N の結果** = «como resultado de».',
          ex: [['事故[じこ] の {ため} 、 電車[でんしゃ] が 遅[おく]れて います 。', 'Debido a un accidente, los trenes van con retraso.'], ['大雪[おおゆき] の ため に 、 学校[がっこう] が 休[やす]み に なった 。', 'Debido a la gran nevada, se suspendieron las clases.'], ['話[はな]し合[あ]った {結果[けっか]} 、 計画[けいかく] を 変[か]える こと に した 。', 'Tras discutirlo, decidimos cambiar el plan.']],
          err: ['Confundir ため de causa con ため de finalidad: el contexto (verbo voluntario o no) lo aclara.']
        },
        {
          t: 'おかげ / せい; raíz + っぱなし',
          exp: '**おかげで** = «gracias a» (resultado positivo, agradecimiento). **せいで** = «por culpa de» (resultado negativo). **Raíz + っぱなし** = dejar algo sin terminar / en el mismo estado (de forma negativa): 電気をつけっぱなし, 一日中立ちっぱなし.',
          ex: [['先生[せんせい] の {おかげ} で 、 合格[ごうかく] できました 。', 'Gracias a usted, profesor, he podido aprobar.'], ['雨[あめ] の {せい} で 、 試合[しあい] が 中止[ちゅうし] に なった 。', 'Por culpa de la lluvia se suspendió el partido.'], ['水[みず] を 出[だ]しっぱなし に しないで ください 。', 'No dejes el grifo abierto.', '-'], ['一日中[いちにちじゅう] 立[た]ちっぱなし で 疲[つか]れた 。', 'Estoy cansado de estar todo el día de pie.']],
          err: ['«先生のせいで合格しました» ✗ (suena a reproche).']
        },
        {
          t: '〜もの / もん: justificación',
          exp: '**〜ものですから / 〜もので** da una **excusa o justificación** personal de forma suave: 子供がまだ小さいものですから. En el habla coloquial (sobre todo femenina o infantil) aparece **〜もん** al final: だって、眠いんだもん.',
          ex: [['子供[こども] が まだ 小[ちい]さい {もの} です から 、 夜[よる] は 出[で]かけられない んです 。', 'Es que mis hijos todavía son pequeños, así que por la noche no puedo salir.'], ['だって 、 知[し]らなかった ん だ もん 。', '¡Es que no lo sabía! (coloquial)']],
          err: ['Usar ものですから para dar razones objetivas en un informe.']
        }
      ],
      sum: ['つもりはない / つもりだった / ‑たつもり.', 'N の ため(に) = debido a; ‑た結果 = como resultado.', 'おかげ (gracias a) / せい (por culpa de); ‑っぱなし.', '〜ものですから = es que… (excusa).'],
      quiz: [
        ['«Gracias a mis amigos, lo pasé bien»:', ['友達のおかげで、楽しかったです。', '友達のせいで、楽しかったです。', '友達のために、楽しかったです。', '友達の結果、楽しかったです。'], 0, 'Positivo: おかげで.', null, 2],
        ['«Me dejé la luz encendida»:', ['電気をつけっぱなしにしてしまった。', '電気をつけるっぱなしにしてしまった。', '電気をつけてっぱなしにした。', '電気がつけっぱなしだつもり。'], 0, 'Raíz + っぱなし.', null, 2],
        ['«No tengo intención de casarme»:', ['結婚するつもりはありません。', '結婚しないつもりはありません。', '結婚するつもりだった。', '結婚したつもりです。'], 0, 'つもりはない = ninguna intención.', null, 0],
        ['Aviso formal: «Debido a obras, cerrado»:', ['工事のため、休業します。', '工事のおかげで、休業します。', '工事ものですから、休業します。', '工事したつもりで、休業します。'], 0, 'Causa formal: N のため.', null, 1]
      ]
    }
  ]
});
JP.reading('c5u2', {
  t: 'Excusas', es: 'Ayer tenía intención de ir a la reunión del club, pero no pude. No es que no quisiera ir. Por culpa de un trabajo urgente tuve que quedarme en la oficina hasta las nueve. Además, por lo visto mañana también hay mucho trabajo, así que no puedo tomarme el día libre. Gracias a que mis compañeros me ayudaron, lo terminé, pero estoy agotado.',
  jp: ['きのう は サークル の 集[あつ]まり に 行[い]く つもり だった が 、 行[い]けなかった 。', '行[い]きたくなかった わけ で は ない 。', '急[きゅう]な 仕事[しごと] の せい で 、 九時[くじ] まで 会社[かいしゃ] に いなければ ならなかった の で ある 。', 'その うえ 、 あした も 仕事[しごと] が 多[おお]い らしい から 、 休[やす]む わけ に は いかない 。', '同僚[どうりょう] が 手伝[てつだ]って くれた おかげ で 、 何[なん]とか 終[お]わった が 、 もう くたくた だ 。'],
  q: [['¿Por qué no fue a la reunión?', ['Por un trabajo urgente', 'Porque no quería', 'Porque estaba enfermo', 'Porque se olvidó'], 0, '急な仕事のせいで….'], ['¿Qué significa 行きたくなかったわけではない?', ['No es que no quisiera ir', 'No quería ir', 'Era imposible ir', 'Por eso no fue'], 0, 'わけではない = negación parcial.'], ['¿Cómo pudo terminar el trabajo?', ['Gracias a la ayuda de sus compañeros', 'Solo', 'No lo terminó', 'Gracias a su jefe'], 0, '同僚が手伝ってくれたおかげで….']]
});

/* ============================ UNIDAD 3 ============================ */
JP.addUnit('c5', {
  id: 'c5u3', title: 'Partículas y expresiones de matiz',
  desc: 'とか, よりも, くらい, を de emoción, で condición, まで, も con cifras, ばかり, ながら, ‑たり, だけ, として, にとって, によって, さえ, まま, ほど, んだって, preguntas retóricas.',
  lessons: [
    {
      id: 'c5u3l1', t: 'Enumerar, comparar y enfatizar', tem: ['c5.14', 'c5.15', 'c5.16', 'c5.20'],
      obj: ['Enumerar con とか.', 'Comparar con interrogativo + よりも y くらい.', 'Usar を con verbos de emoción, で de condición, まで «incluso» y も con cifras.'],
      pts: [
        {
          t: 'とか; interrogativo + よりも; くらい',
          exp: '- **とか** enumera ejemplos de forma coloquial y no exhaustiva (≈ や): 野菜とか果物とか.\n- **Interrogativo + よりも** = «más que cualquier…»: どこよりも, だれよりも, 何よりも.\n- **くらい / ぐらい** en comparación positiva: «tanto como, hasta el punto de»: 泣きたいくらい痛い.',
          ex: [['休[やす]み の 日[ひ] は 映画[えいが] を 見[み]る {とか} 、 本[ほん] を 読[よ]む とか して います 。', 'Los días libres veo películas, leo, cosas así.'], ['この 町[まち] は どこ {よりも} 静[しず]か です 。', 'Esta ciudad es más tranquila que ninguna.'], ['泣[な]きたい {くらい} 痛[いた]かった 。', 'Me dolió tanto que quería llorar.'], ['健康[けんこう] が 何[なに] より も 大切[たいせつ] です 。', 'La salud es lo más importante de todo.']],
          err: ['Usar とか en textos formales: mejor や / など.']
        },
        {
          t: 'を con verbos de emoción; で de condición; まで «incluso»; も con cifras',
          exp: '- **を** marca el motivo con verbos de emoción (喜ぶ, 悲しむ, 心配する): 合格を喜ぶ.\n- **で** indica estado o condición: 生で食べる (comer crudo), 一人で, 裸足で.\n- **まで** = «incluso, hasta» (sorpresa): 子供まで知っている.\n- **も** tras una cifra enfatiza que es **mucho**: 百人も来た, 三時間も待った.',
          ex: [['両親[りょうしん] は 私[わたし] の 合格[ごうかく] {を} 喜[よろこ]んで くれた 。', 'Mis padres se alegraron de mi aprobado.'], ['魚[さかな] を 生[なま] {で} 食[た]べます 。', 'El pescado lo comemos crudo.'], ['親友[しんゆう] に {まで} うそ を つかれた 。', 'Hasta mi mejor amigo me mintió.'], ['パーティー に 百人[ひゃくにん] {も} 来[き]ました 。', 'A la fiesta vinieron nada menos que cien personas.']],
          err: ['«百人も来ませんでした» cambia el sentido: «no llegaron a venir cien».']
        }
      ],
      sum: ['とか (enumeración coloquial); 何よりも; くらい (hasta el punto de).', 'を + emoción; で = estado (生で); まで = incluso; cifra + も = ¡tanto!'],
      quiz: [
        ['«Esperé nada menos que dos horas»:', ['二時間も待ちました。', '二時間まで待ちました。', '二時間とか待ちました。', '二時間くらいも待ちました。'], 0, 'Cifra + も = enfatiza la cantidad.', null, 1],
        ['«Me encanta más que nada»:', ['何よりも好きです。', '何も好きです。', '何かよりも好きです。', '何でもより好きです。'], 0, 'Interrogativo + よりも.', null, 0],
        ['«Se comen crudos»:', ['生で食べます。', '生を食べます。', '生に食べます。', '生まで食べます。'], 0, 'で de estado.', null, 1]
      ]
    },
    {
      id: 'c5u3l2', t: 'ばかり, ながら «aunque», ‑たり, だけ, として', tem: ['c5.17', 'c5.18', 'c5.19'],
      obj: ['Conocer los usos avanzados de ばかり.', 'Usar ながら concesivo.', 'Usar ‑たり con opuestos, だけ «todo lo que» y として.'],
      pts: [
        {
          t: 'Usos de ばかり',
          exp: '- **Exclusividad** (crítica): 安いばかりで品質が悪い (solo es barato…).\n- **〜ばかりに** = «solo por (algo pequeño), pasó algo malo»: 一言言ったばかりに、けんかになった.\n- **V(dic.) + ばかりだ** = «ya solo queda…»: 準備はできて、あとは出発するばかりだ.',
          ex: [['この 店[みせ] は 安[やす]い {ばかり} で 、 おいしくない 。', 'Este local es barato y nada más; no está rico.', '-'], ['お金[かね] が ない ばかり に 、 大学[だいがく] に 行[い]けなかった 。', 'Solo por no tener dinero, no pude ir a la universidad.', 'pn'], ['荷物[にもつ] も 全部[ぜんぶ] 送[おく]った 。 あと は 引[ひ]っ越[こ]す {ばかり} だ 。', 'Ya lo he enviado todo. Solo queda mudarme.']],
          err: ['Usar ばかりに con resultados positivos.']
        },
        {
          t: 'ながら «aunque»; ‑たり con opuestos',
          exp: '- **ながら** con verbos de estado o adjetivos = «aunque, a pesar de»: 知っていながら言わなかった, 残念ながら.\n- **‑たり‑たり** con opuestos expresa alternancia: 暑かったり寒かったり (unas veces calor, otras frío), 行ったり来たり.',
          ex: [['彼[かれ] は 事実[じじつ] を 知[し]って {いながら} 、 何[なに] も 言[い]わなかった 。', 'Aunque conocía la verdad, no dijo nada.', 'pn'], ['残念[ざんねん]ながら 、 今回[こんかい] は 参加[さんか] できません 。', 'Lamentablemente, esta vez no puedo participar.', '-'], ['最近[さいきん] は 暑[あつ]かったり 寒[さむ]かったり して います 。', 'Últimamente hace unos días calor y otros frío.']],
          err: ['Confundir ながら concesivo con ながら simultáneo: el contexto (verbo de estado) lo aclara.']
        },
        {
          t: 'だけ «todo lo que»; として «como»',
          exp: '- **V + だけ** (con potencial o たい) = «todo lo que (se pueda / se quiera)»: 飲みたいだけ飲む, できるだけ.\n- **N + として** = «en calidad de, como»: 留学生として, 趣味として.',
          ex: [['好[す]きな だけ 食[た]べて ください 。', 'Come todo lo que quieras.'], ['彼[かれ] は 通訳[つうやく] {として} 会議[かいぎ] に 参加[さんか] した 。', 'Participó en la reunión como intérprete.'], ['趣味[しゅみ] として 絵[え] を 描[か]いて います 。', 'Pinto como afición.']],
          err: ['«通訳でとして» ✗.']
        }
      ],
      sum: ['ばかり: solo / ばかりに (por culpa de algo pequeño) / V + ばかりだ (solo queda).', 'ながら = aunque (残念ながら); ‑たり‑たり con opuestos.', '〜だけ = todo lo que; N として = como.'],
      quiz: [
        ['«Lamentablemente…»:', ['残念ながら', '残念ばかり', '残念として', '残念だけ'], 0, 'ながら concesivo.', null, 1],
        ['«Trabajo en Japón como profesor»:', ['教師として日本で働いています。', '教師ばかり日本で働いています。', '教師ながら日本で働いています。', '教師だけ日本で働いています。'], 0, 'N として = en calidad de.', null, 2],
        ['«Ya solo queda presentar el informe»:', ['あとはレポートを出すばかりだ。', 'あとはレポートを出したばかりだ。', 'あとはレポートを出すばかりに。', 'あとはレポートを出すだけばかりだ。'], 0, 'V(dic.) + ばかりだ.', null, 0]
      ]
    },
    {
      id: 'c5u3l3', t: 'にとって, によって, さえ, まま y preguntas retóricas', tem: ['c5.21', 'c5.22'],
      obj: ['Usar にとって y によって.', 'Usar さえ / さえ〜ば.', 'Combinar の con otras partículas; usar まま y ほど.', 'Reconocer 〜んだって y las preguntas retóricas.'],
      pts: [
        {
          t: 'にとって / によって',
          exp: '- **N にとって** = «para (alguien), desde el punto de vista de»: 私にとって家族が一番大切です.\n- **N によって** = «según, dependiendo de» (人によって違う), «por medio de» y agente de la pasiva (curso 4).',
          ex: [['私[わたし] {にとって} 、 この 写真[しゃしん] は 宝物[たからもの] です 。', 'Para mí, esta foto es un tesoro.'], ['考[かんが]え方[かた] は 人[ひと] {によって} 違[ちが]います 。', 'La forma de pensar varía según la persona.'], ['地震[じしん] に よって 多[おお]く の 家[いえ] が 倒[たお]れた 。', 'A causa del terremoto se derrumbaron muchas casas.']],
          err: ['«私によって大切です» ✗ → 私にとって.']
        },
        {
          t: 'さえ / さえ〜ば',
          exp: '- **さえ** = «incluso, ni siquiera» (caso extremo): ひらがなさえ書けない.\n- **〜さえ〜ば** = «basta con que…, con tal de que…»: お金さえあれば, 薬を飲みさえすれば.',
          ex: [['忙[いそが]しくて 、 食事[しょくじ] を する 時間[じかん] {さえ} ない 。', 'Estoy tan ocupado que no tengo tiempo ni para comer.', '-'], ['時間[じかん] {さえ} あれば 、 もっと 旅行[りょこう] したい 。', 'Con tal de tener tiempo, me gustaría viajar más.'], ['この 薬[くすり] を 飲[の]み さえ すれば 、 治[なお]ります 。', 'Basta con tomar esta medicina para curarse.']],
          err: ['«時間がさえあれば» ✗: さえ sustituye a が.']
        },
        {
          t: 'の + partícula; まま; ほど',
          exp: '- Para que una partícula modifique a un sustantivo se añade **の**: 母**への**手紙 (carta a mi madre), 友達**との**約束, 東京**からの**電車.\n- **まま** = «tal cual, sin cambiar»: 靴を履いたまま, そのままで.\n- **ほど** = «tanto que, hasta el punto de» (≈ くらい): 死ぬほど疲れた.',
          ex: [['これ は 母[はは] {への} 手紙[てがみ] です 。', 'Esta es una carta para mi madre.'], ['靴[くつ] を 履[は]いた {まま} 入[はい]らないで ください 。', 'No entre con los zapatos puestos.', '-'], ['テレビ を つけた まま 寝[ね]て しまった 。', 'Me dormí con la tele encendida.'], ['死[し]ぬ ほど 疲[つか]れた 。', 'Estoy muerto de cansancio.']],
          err: ['«母へ手紙» ✗ → 母への手紙.']
        },
        {
          t: '〜んだって; preguntas retóricas',
          exp: '- **〜んだって / 〜だって** = «dicen que» (coloquial; ≈ そうです): 田中さん、結婚するんだって.\n- Preguntas retóricas que suavizan una opinión: **〜んじゃないか** («¿no será que…?»), **〜のでしょうか / 〜のだろうか** («¿será que…?»).',
          ex: [['田中[たなか] さん 、 来月[らいげつ] 結婚[けっこん] する {んだって} 。', 'Dicen que Tanaka se casa el mes que viene. (coloquial)'], ['それ は ちょっと 高[たか]すぎる ん じゃ ない か 。', '¿No será un poco demasiado caro?', '?'], ['この 方法[ほうほう] で 本当[ほんとう] に いい の だろう か 。', '¿Será de verdad bueno este método?', '?']],
          err: ['Interpretar んじゃないか como negación: es una opinión suavizada (afirmativa).']
        }
      ],
      sum: ['にとって (para alguien) / によって (según, por).', 'さえ = ni siquiera; 〜さえ〜ば = basta con.', 'への, との, からの; まま; ほど.', '〜んだって = dicen que; 〜んじゃないか / のだろうか.'],
      quiz: [
        ['«Para los estudiantes, las vacaciones son importantes»:', ['学生にとって、休みは大切です。', '学生によって、休みは大切です。', '学生として、休みは大切です。', '学生さえ、休みは大切です。'], 0, 'にとって = para (desde el punto de vista de).', null, 0],
        ['«Con tal de que haga buen tiempo, vamos»:', ['天気さえよければ、行きます。', '天気がさえよければ、行きます。', '天気さえよかったら、行きません。', '天気までよければ、行きます。'], 0, 'N さえ + condicional.', null, 1],
        ['«Un regalo para el profesor»:', ['先生へのプレゼント', '先生へプレゼント', '先生にプレゼントの', '先生のへプレゼント'], 0, 'Partícula + の + sustantivo.', null, 2]
      ]
    }
  ]
});
JP.reading('c5u3', {
  t: 'Una cultura diferente', es: 'Para los extranjeros, la cultura japonesa resulta a veces difícil. Por ejemplo, en Japón no se entra en casa con los zapatos puestos. Al principio yo ni siquiera sabía eso. Además, el pescado a menudo se come crudo. La forma de pensar varía según la persona, pero creo que, con tal de tener interés, cualquiera puede acostumbrarse.',
  jp: ['外国人[がいこくじん] に とって 、 日本[にほん] の 文化[ぶんか] は 難[むずか]しい こと も ある 。', 'たとえば 、 日本[にほん] で は 靴[くつ] を 履[は]いた まま 家[いえ] に 入[はい]らない 。', '最初[さいしょ] 、 私[わたし] は そんな こと さえ 知[し]らなかった 。', 'また 、 魚[さかな] を 生[なま] で 食[た]べる こと も 多[おお]い 。', '考[かんが]え方[かた] は 人[ひと] に よって 違[ちが]う が 、 興味[きょうみ] さえ あれば 、 だれ でも 慣[な]れる の で は ない だろう か 。'],
  q: [['¿Qué no sabía el autor al principio?', ['Que no se entra en casa con zapatos', 'Que se come pescado', 'Que Japón es caro', 'Hablar japonés'], 0, 'そんなことさえ知らなかった.'], ['¿Qué opina el autor al final?', ['Que con interés cualquiera se acostumbra', 'Que es imposible acostumbrarse', 'Que hay que vivir allí diez años', 'Que la cultura no cambia'], 0, '興味さえあれば、だれでも慣れるのではないだろうか.'], ['¿Qué expresa のではないだろうか?', ['Una opinión suavizada', 'Una negación tajante', 'Una orden', 'Una duda total'], 0, 'Pregunta retórica para opinar con suavidad.']]
});

/* ============================ UNIDAD 4 ============================ */
JP.addUnit('c5', {
  id: 'c5u4', title: 'Verbos compuestos y estrategias del discurso',
  desc: 'ことにする / ことになる, がち, ‑ようとする, ‑たところ, ‑ても‑なくても, ‑ずに, ざるをえない, verbos compuestos, adverbios y enlaces; disculparse, pedir, indicar, aceptar o rechazar, aclarar.',
  lessons: [
    {
      id: 'c5u4l1', t: 'Usos de する: ことにする, ことになる, がち', tem: ['c5.26', 'c5.27'],
      obj: ['Expresar decisiones con ことにする / ことにしている.', 'Expresar decisiones ajenas o normas con ことになる / ことになっている.', 'Expresar tendencias con ‑がち y lo ocasional con ことがある.', 'Usar する con sensaciones (においがする).'],
      pts: [
        {
          t: 'ことにする / ことになる',
          exp: '- **V(dic. / ‑ない) ことにする**: decisión **propia**. **ことにしている**: norma personal que se mantiene.\n- **ことになる**: decisión **ajena** o resultado de las circunstancias. **ことになっている**: regla establecida.',
          ex: [['来年[らいねん] 、 日本[にほん] に 留学[りゅうがく] する {こと} に しました 。', 'He decidido ir a estudiar a Japón el año que viene.'], ['毎朝[まいあさ] 一時間[いちじかん] 歩[ある]く こと に して います 。', 'Tengo por norma andar una hora cada mañana.'], ['来月[らいげつ] から 大阪[おおさか] へ 転勤[てんきん] する こと に なりました 。', 'Me han trasladado a Osaka a partir del mes que viene.'], ['この 寮[りょう] で は 十時[じゅうじ] 以降[いこう] は 静[しず]か に する こと に なって いる 。', 'En esta residencia está establecido guardar silencio a partir de las diez.']],
          err: ['Decir 結婚することにしました y 結婚することになりました indistintamente: el segundo suena a decisión de las circunstancias, más humilde.']
        },
        {
          t: '‑がち; ことがある; する con sensaciones',
          exp: '- **Raíz / N + がち** = «tender a» (algo negativo): 忘れがち, 病気がち, 曇りがち.\n- **V(dic.) ことがある** = «a veces ocurre que».\n- **N がする** para percepciones: においがする (huele), 音がする (se oye un ruido), 味がする (sabe), 気がする (tengo la sensación).',
          ex: [['冬[ふゆ] は 運動[うんどう] 不足[ぶそく] に なり{がち} です 。', 'En invierno se tiende a hacer poco ejercicio.'], ['たまに 朝[あさ]ごはん を 食[た]べない こと が あります 。', 'A veces no desayuno.'], ['台所[だいどころ] から いい におい が {します} 。', 'De la cocina viene un olor buenísimo.'], ['どこ か で 会[あ]った よう な 気[き] が します 。', 'Tengo la sensación de haberte visto en algún sitio.']],
          err: ['Usar がち con cosas positivas: «勉強しがち» suena raro.']
        }
      ],
      sum: ['ことにする / ことにしている (decisión propia).', 'ことになる / ことになっている (decisión externa, norma).', '‑がち = tender a; V ことがある = a veces; においがする.'],
      quiz: [
        ['«He decidido dejar de fumar»:', ['たばこをやめることにしました。', 'たばこをやめることになりました。', 'たばこをやめがちです。', 'たばこをやめることがあります。'], 0, 'Decisión propia: ことにする.', null, 0],
        ['«Está establecido que hay que llevar uniforme»:', ['制服を着ることになっています。', '制服を着ることにしています。', '制服を着がちです。', '制服を着ることがあります。'], 0, 'Regla: ことになっている.', null, 0],
        ['«Huele a gas»:', ['ガスのにおいがします。', 'ガスのにおいをします。', 'ガスのにおいがあります。', 'ガスのにおいになります。'], 0, 'N がする.', null, 1]
      ]
    },
    {
      id: 'c5u4l2', t: '‑ようとする, ‑たところ, ‑ても‑なくても y más', tem: ['c5.25', 'c5.24', 'c5.2', 'c5.9', 'c5.3', 'c5.23'],
      obj: ['Expresar intento con ‑ようとする.', 'Narrar un hallazgo con ‑たところ.', 'Expresar indiferencia con ‑ても‑なくても.', 'Usar ‑くても como límite y ところ como lugar.', 'Expresar sentimientos de terceros.'],
      pts: [
        {
          t: '‑ようとする / ‑ようとしたとき', str: 'V(volitivo) と する',
          exp: '**Volitivo + とする** = «intentar, estar a punto de». **〜ようとしたとき** = «justo cuando iba a…».',
          ex: [['出[で]かけよう と した とき 、 電話[でんわ] が かかって きた 。', 'Justo cuando iba a salir, sonó el teléfono.'], ['赤[あか]ちゃん が 立[た]とう と して います 。', 'El bebé está intentando ponerse de pie.'], ['ドア を 開[あ]けよう と した が 、 開[あ]かなかった 。', 'Intenté abrir la puerta, pero no se abría.']],
          err: ['«出かけるとしたとき» ✗ → 出かけようとしたとき.']
        },
        {
          t: '‑たところ: resultado o hallazgo',
          exp: '**V‑たところ** (escrito / formal) = «al hacer X, resultó / descubrí que…»: もう一度調べたところ、データが間違っていた. Ojo: **V‑たところ** como **lugar** = «el sitio que hay pasando…»: あの橋を渡ったところに.',
          ex: [['もう 一度[いちど] 調[しら]べた {ところ} 、 データ が 間違[まちが]って いた 。', 'Al revisarlo otra vez, resultó que los datos estaban mal.'], ['あの 橋[はし] を 渡[わた]った ところ に 銀行[ぎんこう] が あります 。', 'Justo pasado aquel puente hay un banco.']],
          err: ['Confundir con ‑たところ «acabar de» (curso 4): el contexto lo aclara.']
        },
        {
          t: '‑ても‑なくても; ‑くても (límite); sentimientos de terceros',
          exp: '- **V‑ても V‑なくても** = «hagas o no hagas, da igual»: 行っても行かなくてもいい.\n- **Adj‑くても** como límite: 長くても二時間 (como mucho dos horas); **少なくとも** (como mínimo), **多くとも** (como máximo).\n- Sentimientos de terceros: **‑がる** (寂しがる, 欲しがる, 嫌がる), **悲しむ**, **喜ぶ**: 子供が寂しがっています.',
          ex: [['参加[さんか] して も しなくて も かまいません 。', 'Da igual que participes o no.'], ['講義[こうぎ] は 長[なが]くて {も} 二時間[にじかん] です 。', 'La clase dura como mucho dos horas.'], ['少[すく]なくとも 一週間[いっしゅうかん] は かかる でしょう 。', 'Tardará como mínimo una semana.'], ['子供[こども] が 学校[がっこう] へ 行[い]く の を 嫌[いや]がって います 。', 'Mi hijo no quiere ir a la escuela (muestra rechazo).']],
          err: ['«子供が寂しいです» para hablar de otro: mejor 寂しがっています.']
        }
      ],
      sum: ['Volitivo + とする = intentar; 〜ようとしたとき.', '‑たところ = al hacer…, resultó; también lugar.', '‑ても‑なくても; 長くても; 少なくとも; ‑がる.'],
      quiz: [
        ['«Justo cuando iba a dormir, llegó un mensaje»:', ['寝ようとしたとき、メールが来た。', '寝るとしたとき、メールが来た。', '寝たところとき、メールが来た。', '寝ようとするのに、メールが来た。'], 0, 'Volitivo + としたとき.', null, 0],
        ['«Como mucho tardaremos una hora»:', ['長くても一時間です。', '長いでも一時間です。', '長くなくても一時間です。', '長ければ一時間です。'], 0, 'Adj‑くても = como mucho.', null, 2],
        ['«Al preguntar, resultó que la tienda estaba cerrada» (formal):', ['問い合わせたところ、店は休みだった。', '問い合わせるところ、店は休みだった。', '問い合わせているところ、店は休みだった。', '問い合わせたばかり、店は休みだった。'], 0, '‑たところ = al hacer… resultó.', null, 1]
      ]
    },
    {
      id: 'c5u4l3', t: 'Negativos como enlace, ざるをえない y verbos compuestos', tem: ['c5.30', 'c5.31', 'c5.32'],
      obj: ['Usar ‑ず / ‑ずに como enlace.', 'Expresar obligación inevitable con ざるをえない.', 'Dar permiso formal con ‑てもかまいません.', 'Formar verbos compuestos con だす, はじめる, おわる, つづける, あう, かえる…'],
      pts: [
        {
          t: '‑ず / ‑ずに / ‑なくて / ‑ないで', str: 'V‑ない → ‑ず(に) (する → せず(に))',
          exp: '**‑ずに** es la versión escrita de **‑ないで** («sin hacer»): 何も言わずに帰った. **‑ず、** une oraciones en estilo escrito (≈ ‑なくて): 雨が降らず、水が足りない. **する → せず**: 勉強もせずに.',
          ex: [['彼[かれ] は 何[なに] も {言[い]わずに} 帰[かえ]った 。', 'Se fue sin decir nada.'], ['勉強[べんきょう] も せず に 遊[あそ]んで ばかり いる 。', 'No hace más que jugar, sin estudiar nada.'], ['雨[あめ] が 降[ふ]らず 、 野菜[やさい] が 育[そだ]たない 。', 'Como no llueve, las verduras no crecen. (escrito)']],
          err: ['«しずに» ✗ → せずに.']
        },
        {
          t: 'ざるをえない; ‑てもかまわない', str: 'V‑ない → ‑ざるを えない (する → せざるを えない)',
          exp: '- **〜ざるをえない** = «no tener más remedio que» (formal, ≈ しかない).\n- **‑てもかまいません** = «no importa que…, puede…» (permiso más formal que ‑てもいい); **‑なくてもかまわない** = «no hace falta».',
          ex: [['台風[たいふう] の ため 、 旅行[りょこう] を 中止[ちゅうし] せざる を {えない} 。', 'Por el tifón, no tenemos más remedio que cancelar el viaje.'], ['ここ で 写真[しゃしん] を 撮[と]って も {かまいません} 。', 'Aquí pueden hacer fotos sin problema.'], ['明日[あした] は 来[こ]なくて も かまいません 。', 'Mañana no hace falta que venga.']],
          err: ['«しざるをえない» ✗ → せざるをえない.']
        },
        {
          t: 'Verbos compuestos', str: 'V(raíz) + だす / はじめる / おわる / つづける / わすれる / あう / かえる',
          exp: '| auxiliar | significado | ejemplo |\n|---|---|---|\n| ‑だす | empezar de golpe | 泣き出す, 降り出す |\n| ‑はじめる | empezar | 習い始める |\n| ‑おわる | terminar | 読み終わる |\n| ‑つづける | seguir | 待ち続ける |\n| ‑わすれる | olvidarse de | 書き忘れる |\n| ‑あう | mutuamente | 話し合う, 助け合う |\n| ‑かえる | cambiar | 乗り換える, 着替える |',
          ex: [['急[きゅう]に 子供[こども] が {泣[な]き出[だ]しました} 。', 'De repente el niño se echó a llorar.'], ['去年[きょねん] から ピアノ を 習[なら]い始[はじ]めました 。', 'Empecé a aprender piano el año pasado.'], ['新宿[しんじゅく] で 電車[でんしゃ] を 乗[の]り換[か]えます 。', 'Hago transbordo en Shinjuku.'], ['みんな で よく 話[はな]し合[あ]って 決[き]めましょう 。', 'Decidámoslo hablándolo bien entre todos.']],
          err: ['«泣くだす» ✗: el compuesto se forma con la raíz (泣き).']
        }
      ],
      sum: ['‑ずに = ‑ないで (escrito); せずに.', 'ざるをえない = no queda más remedio (せざるをえない).', '‑てもかまわない / ‑なくてもかまわない.', 'Raíz + だす, はじめる, おわる, つづける, わすれる, あう, かえる.'],
      quiz: [
        ['«Se fue sin despedirse»:', ['あいさつせずに帰った。', 'あいさつしずに帰った。', 'あいさつしないずに帰った。', 'あいさつせずで帰った。'], 0, 'する → せずに.', null, 0],
        ['«De repente empezó a llover»:', ['急に雨が降り出した。', '急に雨が降る出した。', '急に雨が降って出した。', '急に雨が降り始めるだした。'], 0, 'Raíz + だす = empezar de golpe.', null, 2],
        ['«No queda más remedio que aceptarlo»:', ['受け入れざるをえない。', '受け入れずをえない。', '受け入れないざるをえない。', '受け入れるざるをえない。'], 0, 'V‑ない sin ない + ざるをえない.', null, 1]
      ]
    },
    {
      id: 'c5u4l4', t: 'Adverbios y enlaces del nivel B1.2', tem: ['c5.33', 'c5.34'],
      obj: ['Usar los adverbios del nivel.', 'Usar けれども, ところが, 一方, どうしても, かならずしも…'],
      pts: [
        {
          t: 'Adverbios',
          exp: '**Adverbio + 思う** (残念に思う, 不思議に思う). **やはり / やっぱり** (como era de esperar), **まるで** (como si: まるで夢のようだ), **じつは** (la verdad es que), **ただ** (solo, simplemente), **なんか / なんて** (cosas como…; quitando importancia), **次々に** (uno tras otro), **せっかく** (con lo que ha costado…), **たしか** (si no me equivoco), **そっくり** (idéntico), **てっきり** (estaba convencido de que… pero no), **うっかり** (sin querer), **ますます** (cada vez más), **けっして** + neg. (jamás), **ぐっすり** (profundamente, dormir).',
          ex: [['お会[あ]い できなくて 、 残念[ざんねん] に 思[おも]います 。', 'Lamento no haber podido verle.'], ['{まるで} 夢[ゆめ] の よう です 。', 'Es como un sueño.'], ['せっかく 作[つく]った のに 、 だれ も 食[た]べなかった 。', 'Con lo que me costó hacerlo, y nadie se lo comió.'], ['てっきり 休[やす]み だ と 思[おも]って いた 。', 'Estaba convencido de que era fiesta (y no lo era).'], ['うっかり 傘[かさ] を 忘[わす]れて しまった 。', 'Me olvidé el paraguas sin darme cuenta.'], ['けっして あきらめません 。', 'Jamás me rendiré.', '-'], ['ゆうべ は ぐっすり 寝[ね]ました 。', 'Anoche dormí profundamente.']],
          err: ['«けっして行きます» ✗: けっして + negativo.']
        },
        {
          t: 'Enlaces',
          exp: '**けれども / けど** (pero; también suaviza o deja la frase en suspenso), **あるいは** (o bien), **ふだん** (normalmente), **反対に** (al contrario), **ところが** (sin embargo, inesperadamente), **一方**[いっぽう] (por otra parte), **どちらかといえば** (más bien), **お互**[たが]**いに** (mutuamente), **どうしても** (sea como sea / por mucho que se intente), **かならずしも** + neg. (no necesariamente).',
          ex: [['天気[てんき] 予報[よほう] で は 晴[は]れ だった 。 {ところが} 、 午後[ごご] から 雨[あめ] に なった 。', 'El pronóstico decía sol. Sin embargo, por la tarde se puso a llover.'], ['高[たか]い もの が かならずしも いい と は かぎらない 。', 'Lo caro no es necesariamente bueno.', '-'], ['どちら か と いえば 、 夏[なつ] より 冬[ふゆ] の ほう が 好[す]き です 。', 'Más bien me gusta más el invierno que el verano.'], ['すみません 、 ちょっと お聞[き]き したい ん です けれども … 。', 'Perdone, querría preguntarle una cosa…']],
          err: ['Usar ところが para un contraste esperado: implica sorpresa.']
        }
      ],
      sum: ['残念に思う, まるで, せっかく, てっきり, うっかり, けっして+neg., ますます…', 'けれども, ところが, 一方, どちらかといえば, かならずしも+neg., どうしても.'],
      quiz: [
        ['«Con lo que había venido, estaba cerrado»:', ['せっかく来たのに、休みだった。', 'うっかり来たのに、休みだった。', 'てっきり来たのに、休みだった。', 'まるで来たのに、休みだった。'], 0, 'せっかく〜のに = con lo que…', null, 0],
        ['«Es como si fuera verano»:', ['まるで夏のようだ。', 'やはり夏のようだ。', 'けっして夏のようだ。', 'ますます夏のようだ。'], 0, 'まるで〜ようだ.', null, 0],
        ['«No necesariamente»:', ['かならずしも〜とはかぎらない', 'かならず〜です', 'けっして〜です', 'どうしても〜です'], 0, 'かならずしも + negativo.', null, 1]
      ]
    },
    {
      id: 'c5u4l5', t: 'Estrategias: disculparse, pedir, indicar, aceptar, rechazar y aclarar', tem: ['c5.35', 'c5.36', 'c5.37', 'c5.38', 'c5.39', 'c5.40'],
      obj: ['Disculparse con distintos grados de formalidad.', 'Pedir favores y permiso de forma indirecta.', 'Indicar un camino.', 'Aceptar o rechazar invitaciones con tacto.', 'Aclarar un malentendido.'],
      pts: [
        {
          t: 'Disculparse',
          exp: '- **申し訳ありません。わざわざ〜ていただいたのに…** (siento que, habiéndose usted molestado en…).\n- **本当に申し訳ありませんでした** (disculpa formal por algo pasado).\n- **ご迷惑をかけてすみませんでした** (siento las molestias).\n- **どうしても〜てしまうんです** (es que, por mucho que lo intento, acabo…): explicar sin excusarse del todo.',
          ex: [['わざわざ 来[き]て いただいた のに 、 {申[もう]し訳[わけ]} ありません 。', 'Siento muchísimo que se haya molestado en venir (para nada).'], ['ご迷惑[めいわく] を かけて 、 すみません でした 。', 'Siento haberle causado molestias.'], ['どうしても 朝[あさ] 起[お]きられなくて 、 遅[おく]れて しまう んです 。', 'Es que, por más que lo intento, no consigo levantarme y acabo llegando tarde.']],
          err: ['Disculparse con ごめん ante un cliente.']
        },
        {
          t: 'Pedir favores y permiso',
          exp: '- Introducir: **実は、お願いがあるんですが…**, **お忙しいところ、すみません**, **今、ちょっとよろしいでしょうか**, **実は〜のことなんですが**.\n- Pedir: **〜ていただけないでしょうか** (muy cortés), **何とかお願いできないでしょうか** (insistir con tacto).\n- Permiso: **〜させていただきたいんですが**.',
          ex: [['お忙[いそが]しい ところ 、 すみません 。 今[いま] 、 ちょっと {よろしい} でしょう か 。', 'Perdone que le moleste estando ocupado. ¿Tiene un momento?', '?'], ['実[じつ]は 、 お願[ねが]い が ある ん です が … 。', 'Verá, es que tengo un favor que pedirle…'], ['この 書類[しょるい] を 見[み]て いただけない でしょう か 。', '¿Podría usted echarle un vistazo a este documento?', '?'], ['来週[らいしゅう] 、 休[やす]み を 取[と]らせて いただきたい ん です が 。', 'Querría tomarme unos días libres la semana que viene.']],
          err: ['Ir directo a la petición sin preámbulo: suena brusco.']
        },
        {
          t: 'Indicar un camino',
          exp: 'Preguntar: **〜へ行きたいんですが、どう行ったらいいでしょうか**. Indicar: **交差点を曲がる** (girar en el cruce), **川に沿って行く** (ir siguiendo el río), **踏切を渡る** (cruzar el paso a nivel), **突き当たりに** (al fondo, al final de la calle), **〜を過ぎると** (pasado…).',
          ex: [['市役所[しやくしょ] へ 行[い]きたい ん です が 、 どう {行[い]ったら} いい でしょう か 。', 'Quiero ir al ayuntamiento; ¿cómo podría ir?', '?'], ['川[かわ] に 沿[そ]って まっすぐ 行[い]って 、 踏切[ふみきり] を 渡[わた]って ください 。', 'Siga recto a lo largo del río y cruce el paso a nivel.'], ['二[ふた]つ目[め] の 交差点[こうさてん] を 左[ひだり] に 曲[ま]がる と 、 突[つ]き当[あ]たり に あります 。', 'Si gira a la izquierda en el segundo cruce, está al fondo.']],
          err: ['«川を沿って» ✗ → 川に沿って.']
        },
        {
          t: 'Aceptar o rechazar; aclarar malentendidos',
          exp: '- Aceptar: **本当ですか。ぜひお願いします**.\n- Rechazar: **せっかく誘っていただいたのに、申し訳ありません** / **今回は遠慮させてください** (esta vez déjeme declinar).\n- Aclarar: **どういうことでしょうか** (¿qué quiere decir?), **そんなはずがありません**, **気を悪くしないでください** (no se ofenda), **わかってもらえればいいんです** (con que lo entienda, basta).',
          ex: [['せっかく 誘[さそ]って いただいた のに 、 申[もう]し訳[わけ] ありません 。 今回[こんかい] は {遠慮[えんりょ]} させて ください 。', 'Siento muchísimo no poder aceptar su amable invitación. Esta vez permítame declinar.'], ['本当[ほんとう] です か 。 ぜひ お願[ねが]い します 。', '¿De verdad? ¡Sí, por favor, encantado!'], ['それ は どういう こと でしょう か 。', '¿Qué quiere decir con eso?', '?'], ['気[き] を 悪[わる]く しないで ください ね 。', 'No se lo tome a mal, por favor.', '-']],
          err: ['Rechazar con un «いいえ、行きません» seco.']
        }
      ],
      dlgT: 'Rechazar una invitación del jefe.',
      dlg: [['部長', 'ガルシア さん 、 今晩[こんばん] 飲[の]み に 行[い]きません か 。', 'García, ¿vamos a tomar algo esta noche?'], ['ガルシア', 'あ 、 ありがとう ございます 。 せっかく 誘[さそ]って いただいた のに 、 今晩[こんばん] は ちょっと 用事[ようじ] が ありまして … 。', 'Ah, muchas gracias. Siento no poder aceptar su invitación, pero esta noche tengo un compromiso…'], ['部長', 'そう か 。 じゃ 、 また 今度[こんど] 。', 'Ya veo. Bueno, otra vez será.'], ['ガルシア', 'はい 、 ぜひ また 誘[さそ]って ください 。', 'Sí, por favor, invíteme otra vez.']],
      sum: ['Disculpa: 申し訳ありません, わざわざ〜のに, ご迷惑をかけて.', 'Petición: 実はお願いがあるんですが… 〜ていただけないでしょうか.', 'Camino: 交差点を曲がる, 川に沿って, 踏切を渡る, 突き当たり.', 'Rechazo: せっかく〜のに, 今回は遠慮させてください.'],
      quiz: [
        ['Para rechazar con cortesía una invitación:', ['せっかく誘っていただいたのに、申し訳ありません。', 'いいえ、行きません。', '行くわけがありません。', 'けっこうです、行きたくないです。'], 0, 'Agradecer + lamentar + excusa.', null, 3],
        ['«¿Tiene un momento?» (al jefe):', ['今、ちょっとよろしいでしょうか。', '今、ひま？', '今、時間ある？', '今、いいか。'], 0, 'よろしいでしょうか = forma cortés.', null, 1],
        ['«Siga a lo largo del río»:', ['川に沿って行ってください。', '川を沿って行ってください。', '川で沿って行ってください。', '川と沿って行ってください。'], 0, '〜に沿って.', null, 2],
        ['No entiendes lo que alguien te reprocha. Preguntas:', ['どういうことでしょうか。', 'そうですね。', 'わかりました。', 'おかげさまで。'], 0, 'どういうことでしょうか = ¿qué quiere decir?', null, 3]
      ]
    }
  ]
});
JP.reading('c5u4', {
  t: 'Carta de disculpa', es: 'Señor Kimura: Siento muchísimo no haber podido asistir a la reunión de ayer, cuando usted se había tomado la molestia de prepararla. Justo cuando iba a salir de casa, mi hijo empezó a tener fiebre de repente y no tuve más remedio que llevarlo al hospital. Debería haberle avisado, pero con las prisas se me olvidó sin querer. De ahora en adelante procuraré no causar molestias. Le ruego que me disculpe.',
  jp: ['木村[きむら] 様[さま]', 'きのう は 、 わざわざ 会議[かいぎ] を 準備[じゅんび] して いただいた のに 、 出席[しゅっせき] できず 、 本当[ほんとう] に 申[もう]し訳[わけ] ありません でした 。', '家[いえ] を 出[で]よう と した とき 、 息子[むすこ] が 急[きゅう]に 熱[ねつ] を 出[だ]し 、 病院[びょういん] に 連[つ]れて 行[い]かざる を えなかった の です 。', 'すぐ に ご連絡[れんらく] する べき でした が 、 あわてて いて 、 うっかり 忘[わす]れて しまいました 。', '今後[こんご] は ご迷惑[めいわく] を おかけ しない よう に いたします 。 どうぞ お許[ゆる]し ください 。'],
  q: [['¿Por qué no asistió a la reunión?', ['Tuvo que llevar a su hijo al hospital', 'Se olvidó', 'Estaba de viaje', 'Se quedó dormido'], 0, '病院に連れて行かざるをえなかった.'], ['¿Qué reconoce que debería haber hecho?', ['Avisar enseguida', 'Llegar antes', 'Preparar la reunión', 'Llamar al médico'], 0, 'すぐにご連絡するべきでした.'], ['¿Qué expresa ざるをえなかった?', ['Que no tuvo más remedio', 'Que no quiso', 'Que estuvo a punto', 'Que lo intentó'], 0, 'ざるをえない = no queda otra.']]
});
