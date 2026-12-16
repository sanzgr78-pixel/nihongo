/* Curso 1 — A1 (Word: «Nivel básico A1» · EOI: A1.1 · Minna no Nihongo 1–12)
   Notación de los ejemplos: palabras separadas por espacios, 漢字[かな] = furigana,
   {…} = elemento que se practica en los ejercicios de completar.                 */
JP.addCourse({
  id: 'c1', n: 1, short: 'Curso 1', level: 'A1', jp: '初級Ⅰ', title: 'Curso 1 · A1 — Nivel básico',
  sub: 'Word: Nivel básico A1 · EOI: A1.1 · referencia: Minna no Nihongo 1–12',
  desc: 'Los dos silabarios, la pronunciación, la forma ‑ます, las partículas básicas, los adjetivos, los números y los primeros 109 kanji.',
  note: 'Según el temario, el comparativo y el superlativo se estudian en el **Curso 2** (el PDF de la EOI los adelanta a la lección 12).'
});

/* ============================ UNIDAD 1 ============================ */
JP.addUnit('c1', {
  id: 'c1u1', title: 'Escritura y sonidos del japonés', noKanji: true,
  desc: 'Hiragana, katakana, sonidos difíciles para hispanohablantes, ritmo, tono y papel 原稿用紙.',
  lessons: [
    {
      id: 'c1u1l1', t: 'Los sistemas de escritura y el hiragana básico', tem: ['c1.44'],
      kana: { script: 'hira', groups: ['basic'] }, link: ['#/kana/hira', 'Abrir la tabla interactiva de hiragana'],
      obj: ['Distinguir hiragana, katakana y kanji y saber para qué sirve cada uno.', 'Leer y escribir los 46 hiragana básicos (五十音).', 'Conocer las reglas generales del orden de trazos.'],
      intro: 'El japonés se escribe mezclando **tres sistemas**. No hay espacios entre palabras: las partículas y las terminaciones en hiragana ayudan a ver dónde empieza y acaba cada palabra.',
      pts: [
        {
          t: 'Tres sistemas de escritura',
          exp: `- **Hiragana** (ひらがな): silabario de 46 signos básicos. Se usa para las partículas (は、を、に…), las terminaciones de verbos y adjetivos y las palabras sin kanji.
- **Katakana** (カタカナ): silabario paralelo, de trazos rectos. Se usa para palabras extranjeras, nombres de otros países y onomatopeyas.
- **Kanji** (漢字[かんじ]): caracteres de origen chino que representan significados. Cada uno tiene una o varias lecturas.

En la frase 私[わたし]はマリアです («Soy María») aparecen los tres: 私 es kanji, マリア es katakana y はです es hiragana. El rōmaji (letras latinas) solo se usa como ayuda para estudiantes.`,
          ex: [['私[わたし] は マリア です 。', 'Soy María.'], ['スペイン の コーヒー', 'café de España'], ['日本[にほん] の すし', 'sushi de Japón']],
          err: ['Pensar que se puede escribir japonés solo con rōmaji: en Japón no se usa para escribir frases; acostúmbrate desde el principio a leer kana.']
        },
        {
          t: 'El hiragana básico (五十音)', widget: 'hiraTable',
          exp: `La tabla se organiza en **filas** (una consonante) y **columnas** (las cinco vocales a, i, u, e, o). Las vocales se pronuncian **como en español**, aunque la u se dice con los labios poco redondeados.

Casillas irregulares: し (shi), ち (chi), つ (tsu), ふ (fu). La fila Y solo tiene や, ゆ, よ y la W solo わ y を. ん (n) es la única consonante que va sola.`,
          ex: [['あさ', 'la mañana'], ['いえ', 'casa'], ['さかな', 'pescado'], ['ねこ', 'gato'], ['やま', 'montaña'], ['ひと', 'persona'], ['はな', 'flor; nariz'], ['うみ', 'mar']],
          pron: 'を se pronuncia igual que お («o»): solo se escribe como partícula. ん dura un tiempo completo, como una sílaba más: ほん = ho‑n (dos tiempos).',
          err: ['Confundir formas parecidas: あ/お, ぬ/め, ね/れ/わ, る/ろ, は/ほ, い/り, さ/ち, こ/に.', 'Pronunciar la r japonesa como «rr»: es siempre suave, como la r de «cara».']
        },
        {
          t: 'Orden de trazos y forma',
          exp: `Escribir con el orden correcto hace que la letra sea legible y que reconozcas los caracteres escritos a mano.
- De **arriba abajo** y de **izquierda a derecha**.
- En los trazos que se cruzan, normalmente el **horizontal va antes** que el vertical.
- Cada carácter ocupa una **casilla cuadrada** imaginaria del mismo tamaño.
- Fíjate en cómo termina cada trazo: parada (とめ), gancho (はね) o barrido (はらい).

En el módulo **Escritura** puedes ver la animación del orden de trazos de cada kana y practicar en la pizarra.`,
          ex: [],
          err: ['Escribir き con tres trazos horizontales seguidos: son dos horizontales, el vertical y la curva final (4 trazos; en imprenta, el último puede verse separado).']
        }
      ],
      sum: ['Hiragana: partículas, terminaciones y palabras japonesas; katakana: préstamos; kanji: significados.', 'Tabla de 5 vocales × filas de consonantes; casos especiales し・ち・つ・ふ・を・ん.', 'Trazos de arriba abajo y de izquierda a derecha.'],
      quiz: [
        ['¿Qué sistema de escritura se usa para palabras extranjeras como «televisión» (テレビ)?', ['katakana', 'hiragana', 'kanji', 'rōmaji'], 0, 'Los préstamos de otras lenguas se escriben en **katakana**.'],
        ['¿Cómo se lee ふ?', ['fu', 'hu', 'bu', 'pu'], 0, 'Se transcribe «fu»: la consonante se sopla suavemente con los labios, sin tocar los dientes.'],
        ['¿Cuál de estos caracteres es «ne»?', ['ね', 'れ', 'わ', 'ぬ'], 0, 'ね termina en un pequeño lazo; れ (re) termina en una curva abierta hacia fuera y わ (wa) en una curva cerrada sin lazo.'],
        ['En 私はマリアです, ¿qué parte está en hiragana?', ['はです', '私', 'マリア', 'todo'], 0, '私 es kanji, マリア katakana y は y です hiragana (partícula y verbo copulativo).']
      ]
    },
    {
      id: 'c1u1l2', t: 'Dakuten, handakuten y combinaciones (拗音)', tem: ['c1.44', 'c1.46'],
      kana: { script: 'hira', groups: ['daku', 'yoon'] }, link: ['#/kana/hira', 'Abrir la tabla interactiva de hiragana'],
      obj: ['Leer los kana con ゛ (dakuten) y ゜ (handakuten).', 'Leer y escribir las combinaciones con ゃ・ゅ・ょ pequeñas.', 'Distinguir びょういん (hospital) de びよういん (peluquería).'],
      pts: [
        {
          t: 'Dakuten ゛ y handakuten ゜',
          exp: `Dos rayitas (゛, **dakuten**) convierten una consonante sorda en sonora: か→が (ga), さ→ざ (za), た→だ (da), は→ば (ba). Un circulito (゜, **handakuten**) convierte la fila H en P: は→ぱ (pa).

La fila ざ suena **z sonora** (como el zumbido de una abeja), no como la z española. じ se pronuncia como la «j» del inglés *jeans*.`,
          ex: [['かぜ', 'viento; resfriado'], ['ごはん', 'arroz; comida'], ['てがみ', 'carta'], ['ひだり', 'izquierda'], ['えんぴつ', 'lápiz'], ['ぶた', 'cerdo']],
          pron: 'が, ぎ, ぐ… en la «g» de «gato», nunca como la jota: ぎ = gui, げ = gue.',
          err: ['Leer じ o ぎ como la jota española: じ = «yi» sonoro (ji inglés), ぎ = «gui».']
        },
        {
          t: 'Combinaciones (拗音): きゃ・しゅ・ちょ…',
          exp: `Las sílabas de la columna **i** (き, し, ち, に, ひ, み, り, ぎ, じ, び, ぴ) se combinan con **ゃ, ゅ, ょ pequeñas** para formar una sola sílaba: き + ゃ = きゃ (kya), し + ょ = しょ (sho), ち + ゅ = ちゅ (chu).

El tamaño importa: きや (ki‑ya, dos sílabas) no es lo mismo que きゃ (kya, una).`,
          ex: [['きょう', 'hoy'], ['しゃしん', 'fotografía'], ['でんしゃ', 'tren'], ['ひゃく', 'cien'], ['りょこう', 'viaje'], ['びょういん', 'hospital'], ['びよういん', 'peluquería']],
          err: ['Escribir la ゃ del mismo tamaño que la sílaba anterior: びよういん (peluquería) y びょういん (hospital) son palabras distintas.']
        },
        {
          t: 'じ/ぢ y ず/づ',
          exp: 'ぢ y づ suenan igual que じ y ず. Solo se usan en dos casos: cuando una palabra repite la sílaba (つづく «continuar», ちぢむ «encoger») y en palabras compuestas cuya segunda parte empezaba por ち o つ (はな + ち → はなぢ «hemorragia nasal»). En el resto de casos se escribe じ y ず.',
          ex: [['はなぢ', 'sangre de nariz'], ['つづく', 'continuar']],
          err: ['Escribir ぢ en palabras normales como じかん (tiempo): la forma habitual es じ.']
        }
      ],
      sum: ['゛ sonoriza (k→g, s→z, t→d, h→b); ゜ convierte h→p.', 'ゃ・ゅ・ょ pequeñas forman una sola sílaba con la anterior.', 'ぢ・づ solo en repeticiones y compuestos.'],
      quiz: [
        ['¿Cómo se lee しゃしん?', ['shashin', 'shiyashin', 'sashin', 'shashi'], 0, 'しゃ = sha (una sola sílaba) y しん = shin.'],
        ['¿Qué significa びょういん?', ['hospital', 'peluquería', 'estación', 'tienda'], 0, 'びょういん (byōin) = hospital; びよういん (biyōin), con よ grande, = peluquería.'],
        ['¿Qué signo convierte は en ぱ?', ['゜ (handakuten)', '゛ (dakuten)', 'ー (raya)', 'っ (tsu pequeña)'], 0, 'El circulito ゜ (handakuten) solo se usa con la fila H: ぱ ぴ ぷ ぺ ぽ.']
      ]
    },
    {
      id: 'c1u1l3', t: 'Katakana', tem: ['c1.44'],
      kana: { script: 'kata', groups: ['basic', 'daku', 'yoon', 'ext'] }, link: ['#/kana/kata', 'Abrir la tabla interactiva de katakana'],
      obj: ['Leer y escribir los katakana y sus combinaciones.', 'Entender cómo se adaptan las palabras extranjeras al japonés.', 'Distinguir シ/ツ y ソ/ン.'],
      pts: [
        {
          t: 'Para qué sirve el katakana',
          exp: 'Tiene los mismos sonidos que el hiragana, con trazos más rectos. Se usa para **préstamos** de otras lenguas (テレビ «televisión»), **nombres extranjeros** de personas y lugares (マリア, スペイン), **onomatopeyas** y, a veces, para dar énfasis (como la cursiva).',
          ex: [['テレビ', 'televisión'], ['コーヒー', 'café'], ['パン', 'pan'], ['スペイン', 'España'], ['カメラ', 'cámara'], ['ホテル', 'hotel']],
          err: ['Escribir tu nombre en hiragana: los nombres extranjeros se escriben en katakana (マリア, カルロス).']
        },
        {
          t: 'La raya ー y la adaptación de palabras extranjeras',
          exp: `En katakana las vocales largas se marcan con una raya **ー** (en vertical, si se escribe en vertical): コーヒー (kōhī).

Al adaptar palabras: el japonés no tiene consonantes sueltas (salvo ん), así que se añade una vocal, casi siempre **u** (o **o** tras t/d): *Madrid* → マドリード, *test* → テスト. La l se convierte en r y la v suele hacerse b.`,
          ex: [['ビール', 'cerveza'], ['ビル', 'edificio'], ['ケーキ', 'pastel'], ['スーパー', 'supermercado'], ['マドリード', 'Madrid'], ['テスト', 'examen']],
          err: ['Olvidar la raya: ビール (cerveza) y ビル (edificio) son palabras diferentes.']
        },
        {
          t: 'Combinaciones para préstamos: ファ, ティ, ウィ…',
          exp: 'Para sonidos que no existían en japonés se combinan katakana con vocales pequeñas: ファ (fa), フィ (fi), フェ (fe), フォ (fo), ティ (ti), ディ (di), ウィ (wi), ウェ (we), シェ (she), ジェ (je), チェ (che).',
          ex: [['パーティー', 'fiesta'], ['フォーク', 'tenedor'], ['ソファ', 'sofá'], ['ウェブサイト', 'página web']],
          err: ['Leer ティ como «chi»: ティ es «ti», como en español.']
        },
        {
          t: 'Katakana que se confunden: シ/ツ, ソ/ン',
          exp: `- **シ** (shi): los dos trazos cortos están a la **izquierda** y el largo sube **desde abajo**.
- **ツ** (tsu): los dos trazos cortos están **arriba** y el largo baja **desde arriba**.
- **ソ** (so) y **ン** (n) siguen la misma lógica: en ソ el trazo largo baja desde arriba; en ン sube desde abajo.`,
          ex: [['シャツ', 'camisa'], ['ソース', 'salsa'], ['ペン', 'bolígrafo']],
          err: ['Escribir シ y ツ con la misma inclinación: la diferencia está en la dirección del trazo largo.']
        }
      ],
      sum: ['Katakana = préstamos, nombres extranjeros, onomatopeyas.', 'ー alarga la vocal anterior.', 'ファ・ティ・ウィ… para sonidos extranjeros.'],
      quiz: [
        ['¿Qué significa ビール?', ['cerveza', 'edificio', 'billete', 'vídeo'], 0, 'ビール (bīru) = cerveza; sin la raya, ビル (biru) = edificio.'],
        ['¿Cuál es «tsu» en katakana?', ['ツ', 'シ', 'ソ', 'ン'], 0, 'En ツ los dos trazos cortos están arriba y el trazo largo baja desde arriba.'],
        ['¿Cómo se escribiría «Madrid» en japonés?', ['マドリード', 'マドリド', 'まどりーど', 'マドリッド'], 0, 'Los nombres de lugares extranjeros van en katakana; la forma establecida es マドリード.']
      ]
    },
    {
      id: 'c1u1l4', t: 'Pronunciación: sonidos difíciles, ritmo, tono y 原稿用紙', tem: ['c1.45', 'c1.46', 'c1.47', 'c1.48'],
      obj: ['Pronunciar つ, ず, ふ y し.', 'Respetar la duración de vocales largas (長音) y consonantes dobles (促音).', 'Reconocer las vocales sordas, la g nasal y el tono.', 'Escribir en papel 原稿用紙 en horizontal y en vertical.'],
      intro: 'El japonés tiene un **ritmo regular**: cada mora (unidad de tiempo) dura lo mismo. Una vocal larga, una っ o una ん cuentan como una mora completa. Escucha cada ejemplo y repítelo marcando el ritmo con los dedos.',
      pts: [
        {
          t: 'Sílabas que no existen en español: つ、ず、ふ、し',
          exp: `- **つ (tsu)**: como «ts» de *tsé‑tsé* + u. No es «tu» ni «su».
- **ず (zu)**: z sonora, vibrando las cuerdas vocales.
- **ふ (fu)**: el aire sale entre los labios casi juntos, sin tocar los dientes.
- **し (shi)**: como la «sh» del inglés *she*.`,
          ex: [['つくえ', 'mesa, escritorio'], ['ちず', 'mapa'], ['ふね', 'barco'], ['しお', 'sal'], ['すし', 'sushi'], ['ふつう', 'normal']],
          err: ['Decir «sunami» por «tsunami» (つなみ): la ts se pronuncia completa.']
        },
        {
          t: 'Vocales largas (長音) y consonantes dobles (促音)',
          exp: `- **長音**: una vocal larga dura **dos tiempos** y cambia el significado: おばさん (tía) / おばあさん (abuela). En hiragana se escribe añadiendo la vocal (ああ, いい, うう) y, para «e» y «o» largas, normalmente い y う: せんせい (sensē), こうこう (kōkō). En katakana se usa ー.
- **促音**: la っ pequeña no suena: es una **pausa de un tiempo** antes de la consonante siguiente: きて (kite, «ven») / きって (kitte, «sello»).`,
          ex: [['おばさん', 'tía'], ['おばあさん', 'abuela'], ['きて', '¡ven!'], ['きって', 'sello'], ['がっこう', 'escuela'], ['せんせい', 'profesor']],
          pron: 'Marca el ritmo con palmadas: が‑っ‑こ‑う son cuatro tiempos; ki‑t‑te son tres.',
          err: ['Acortar las vocales largas: とり (pájaro) no es とおり (calle).']
        },
        {
          t: 'Diptongos, vocales sordas (無声化) y g nasal',
          exp: `- **拗音**: きゃ, しゅ, ちょ… son una sola mora.
- **Vocales sordas**: la **i** y la **u** entre consonantes sordas (k, s, t, h, p) o al final de です/ます casi no suenan: です ≈ «des», します ≈ «shimas», すき ≈ «ski».
- **G nasal** (鼻濁音): en el japonés estándar tradicional, が en mitad de palabra o como partícula puede sonar nasal (ŋa). Hoy muchos hablantes no la usan; no es obligatoria, pero conviene reconocerla.`,
          ex: [['です', 'ser (cortés)'], ['すき です', 'me gusta'], ['した', 'abajo'], ['ちかてつ', 'metro']],
          err: ['Pronunciar con fuerza la u de です: suena «des».']
        },
        {
          t: 'Tono (アクセント) y entonación de afirmaciones y preguntas', widget: 'pitch',
          exp: `El japonés no tiene acento de intensidad como el español, sino **acento tonal**: cada mora es alta (H) o baja (L). Algunas palabras se distinguen solo por el tono: はし (palillos, HL) / はし (puente, LH).

En las frases, la **pregunta con か sube** al final (そうですか↗ «¿ah, sí?»), mientras que la **afirmación baja** (そうですか↘ «ah, ya veo»).`,
          ex: [['そう です か 。', 'Ah, ya veo. (entonación descendente)'], ['そう です か ？', '¿Ah, sí? (entonación ascendente)'], ['雨[あめ]', 'lluvia'], ['箸[はし]', 'palillos']],
          note: 'Para consultar el acento de cualquier palabra, el temario recomienda el diccionario **OJAD** (Online Japanese Accent Dictionary).',
          err: ['Subir la entonación al final de una afirmación: suena a pregunta o a duda.']
        },
        {
          t: 'Papel cuadriculado 原稿用紙[げんこうようし]', widget: 'genko',
          exp: `El 原稿用紙 tiene casillas cuadradas y se usa para redacciones escolares. Reglas básicas:
- **Un carácter por casilla**, incluidos los signos 。 y 、, que van en una esquina de la casilla.
- Los kana pequeños (ゃ, っ…) también ocupan su propia casilla, en la esquina.
- Cada **párrafo empieza dejando una casilla vacía**.
- En **vertical** (縦書き) se escribe de arriba abajo y las columnas avanzan de **derecha a izquierda**; la raya ー se escribe vertical.
- Un signo de puntuación no debe empezar línea: si toca, se escribe en la última casilla de la línea anterior.`,
          ex: [],
          err: ['Dejar el 。 al principio de una línea: se coloca en la misma casilla que el último carácter de la línea anterior.']
        }
      ],
      sum: ['つ = tsu, ふ = fu, し = shi, ず = z sonora.', 'Vocal larga y っ duran un tiempo completo y cambian el significado.', 'i/u entre consonantes sordas casi no suenan (です = «des»).', 'Pregunta con か: tono ascendente; afirmación: descendente.', '原稿用紙: un carácter por casilla; vertical de derecha a izquierda.'],
      quiz: [
        ['¿Cuántos tiempos (moras) tiene がっこう?', ['4', '3', '2', '5'], 0, 'が・っ・こ・う: la っ y la u de la vocal larga cuentan como un tiempo cada una.'],
        ['¿Qué significa きって?', ['sello', '¡ven!', 'corte', 'cielo'], 0, 'きって (kitte, con pausa) = sello; きて (kite) = ¡ven!'],
        ['En 原稿用紙 vertical, ¿hacia dónde avanzan las columnas?', ['de derecha a izquierda', 'de izquierda a derecha', 'de abajo arriba', 'es indiferente'], 0, 'En 縦書き se lee cada columna de arriba abajo y las columnas van de derecha a izquierda.'],
        ['¿Cómo suena normalmente です al final de la frase?', ['«des»', '«desu» con u fuerte', '«de»', '«dzu»'], 0, 'La u final de です y ます se ensordece y casi no se oye.']
      ]
    }
  ]
});

/* ============================ UNIDAD 2 ============================ */
JP.addUnit('c1', {
  id: 'c1u2', title: 'Primeros pasos: saludos y presentaciones',
  desc: 'Saludar, agradecer, presentarse y presentar a otros; は, です, か, も y の.',
  lessons: [
    {
      id: 'c1u2l1', t: 'Saludos y expresiones de cortesía', tem: ['c1.37', 'c1.38'],
      obj: ['Saludar según el momento del día.', 'Agradecer, disculparse y pedir algo con cortesía.', 'Empezar una conversación y mostrar que escuchas (相槌[あいづち]).'],
      pts: [
        {
          t: 'Saludar según el momento del día',
          exp: `- **おはようございます**: por la mañana (con amigos, おはよう).
- **こんにちは**: durante el día.
- **こんばんは**: por la noche, al encontrarse.
- **さようなら**: adiós (suena a despedida larga; entre amigos se dice じゃあ、また «hasta luego»).
- **おやすみなさい**: buenas noches, al ir a dormir.

La última sílaba de こんにちは y こんばんは se escribe **は** aunque se pronuncie «wa»: históricamente es la partícula は.`,
          ex: [['おはよう ございます 。', 'Buenos días.'], ['こんにちは 。', 'Hola. / Buenas tardes.'], ['こんばんは 。', 'Buenas noches (al llegar).'], ['さようなら 。', 'Adiós.'], ['おやすみなさい 。', 'Buenas noches (al acostarse).']],
          pron: 'ございます: la u final casi no suena («gozaimas»).',
          err: ['Escribir こんにちわ: lo correcto es こんにちは.', 'Usar こんばんは para despedirse por la noche: al despedirse se dice おやすみなさい o しつれいします.']
        },
        {
          t: 'Agradecer, disculparse y pedir',
          exp: `- **ありがとうございます**: gracias (cortés). **どうも**: gracias (breve).
- **すみません**: perdón; disculpe (para llamar la atención); también «gracias» cuando alguien se ha tomado una molestia.
- **どうぞ**: adelante, sírvase, tome.
- **おねがいします**: por favor (al pedir algo).
- **しつれいします**: con permiso (al entrar o salir de un despacho).
- **いただきます** antes de comer y **ごちそうさまでした** después.`,
          ex: [['ありがとう ございます 。', 'Muchas gracias.'], ['どうぞ 。', 'Adelante. / Tome.'], ['コーヒー 、 おねがいします 。', 'Un café, por favor.'], ['しつれいします 。', 'Con permiso.'], ['いただきます 。', '(Antes de comer) Gracias por la comida.'], ['ごちそうさま でした 。', '(Después de comer) Estaba todo muy bueno.']],
          err: ['Responder a どうぞ con どうぞ: se responde どうも o ありがとうございます.']
        },
        {
          t: 'Empezar a hablar y colaborar en la conversación',
          exp: `Para **empezar a hablar**: すみません (disculpe), あのう… (esto…, duda educada), もしもし (al teléfono).

Para **colaborar**, los japoneses usan mucho el 相槌 (señales de que se escucha): はい / ええ (sí, te sigo), そうですか (ah, ya veo), へえ (¡vaya!), わかりました (entendido). No usarlos puede parecer falta de interés.`,
          ex: [['あのう 、 すみません 。', 'Esto… disculpe.'], ['もしもし 、 田中[たなか] です 。', '¿Diga? Soy Tanaka.'], ['そう です か 。', 'Ah, ya veo.'], ['わかりました 。', 'Entendido.'], ['もう 一度[いちど] おねがいします 。', 'Otra vez, por favor.']],
          err: ['Quedarse en silencio mientras el otro habla: en japonés es normal intercalar はい o そうですか.']
        }
      ],
      dlgT: 'Por la mañana, en la oficina.',
      dlg: [['田中', 'おはよう ございます 。', 'Buenos días.'], ['マリア', 'あ 、 田中[たなか] さん 、 おはよう ございます 。', 'Ah, señor Tanaka, buenos días.'], ['田中', 'コーヒー 、 どうぞ 。', 'Tome un café.'], ['マリア', 'ありがとう ございます 。', 'Muchas gracias.']],
      sum: ['おはようございます / こんにちは / こんばんは según la hora.', 'すみません sirve para disculparse, llamar la atención y agradecer.', '相槌 (はい、そうですか) muestra que escuchas.'],
      quiz: [
        ['Son las 9 de la noche y te encuentras con un vecino. ¿Qué dices?', ['こんばんは。', 'おはようございます。', 'おやすみなさい。', 'いただきます。'], 0, 'こんばんは es el saludo al encontrarse por la noche; おやすみなさい es para despedirse antes de dormir.'],
        ['Quieres llamar la atención de un camarero. ¿Qué dices?', ['すみません。', 'どうぞ。', 'しつれいしました。', 'ごちそうさまでした。'], 0, 'すみません («disculpe») sirve para llamar la atención con educación.'],
        ['¿Cómo se escribe correctamente «konnichiwa»?', ['こんにちは', 'こんにちわ', 'こにちは', 'こんいちは'], 0, 'La última sílaba se escribe は (es la antigua partícula) y hay ん + に.']
      ]
    },
    {
      id: 'c1u2l2', t: 'Presentarse: A は B です', tem: ['c1.1', 'c1.6', 'c1.11', 'c1.39', 'c1.42', 'c1.50'],
      obj: ['Decir quién eres, tu nacionalidad y tu profesión.', 'Usar は (tema) y です en afirmativo, negativo y pasado.', 'Presentarte y presentar a otra persona.'],
      pts: [
        {
          t: 'A は B です (afirmativa)', str: 'A は B です。',
          exp: `**は** marca el **tema** de la frase («en cuanto a A…») y se pronuncia **wa**. **です** equivale a «ser/estar» en registro cortés y va **al final**: en japonés el verbo siempre cierra la frase.

No hay artículos, ni género, ni plural: 学生 puede ser «estudiante», «un estudiante» o «estudiantes». Para indicar la nacionalidad se añade **人[じん]** al país: スペイン人 (español/a).`,
          ex: [['私[わたし] {は} 学生[がくせい] です 。', 'Soy estudiante.', '+'], ['マリア さん {は} スペイン人[じん] です 。', 'María es española.', '+'], ['田中[たなか] さん {は} 医者[いしゃ] です 。', 'El señor Tanaka es médico.', '+'], ['私[わたし] {は} 会社員[かいしゃいん] です 。', 'Soy empleado de una empresa.', '+']],
          err: ['Escribir わ en lugar de は para la partícula.', 'Poner です en medio: «私です学生» ✗. El verbo va al final.'],
          pron: 'です suena «des».'
        },
        {
          t: 'Negativa: じゃありません / ではありません', str: 'A は B じゃありません。\nA は B ではありません。(más formal)',
          exp: 'La forma negativa de です es **じゃありません** (habitual en conversación) o **ではありません** (más formal, sobre todo por escrito). En ではありません, は se pronuncia «wa».',
          ex: [['私[わたし] は 先生[せんせい] {じゃ_ありません} 。', 'No soy profesor.', '-'], ['リー さん は 日本人[にほんじん] {じゃ_ありません} 。', 'Lee no es japonés.', '-'], ['キム さん は エンジニア では_ありません 。', 'Kim no es ingeniera.', '-']],
          err: ['Decir «です じゃありません»: la negación sustituye a です, no se añade.']
        },
        {
          t: 'Pasado: でした / じゃありませんでした', str: 'A は B でした。\nA は B じゃありませんでした。',
          exp: 'Para hablar del pasado: **でした** (era/fue) y **じゃありませんでした** (no era/no fue).',
          ex: [['きのう は 休[やす]み {でした} 。', 'Ayer fue mi día libre.', 'p'], ['先週[せんしゅう] は テスト でした 。', 'La semana pasada tuve examen.', 'p'], ['きのう は 雨[あめ] {じゃ_ありませんでした} 。', 'Ayer no llovió (no fue un día de lluvia).', 'pn']],
          err: ['Usar です para hechos pasados: «きのうは休みです» significa «ayer es fiesta».']
        },
        {
          t: 'Presentarse y presentar a otros',
          exp: `Una presentación típica:
1. **はじめまして** (encantado/a; literalmente «por primera vez»).
2. Nombre + **です**. Nunca pongas さん detrás de tu propio nombre.
3. País: **[país] から 来[き]ました** («vengo de…»).
4. Profesión o estudios.
5. **どうぞ よろしく おねがいします** (encantado de conocerle / cuento con usted).

Para presentar a otra persona: **こちらは** + nombre + **さんです** («este/a es…»).`,
          ex: [['はじめまして 。', 'Encantado/a.', 'c'], ['マリア です 。 スペイン から 来[き]ました 。', 'Soy María. Vengo de España.', 'c'], ['どうぞ よろしく おねがいします 。', 'Encantado/a de conocerle.', 'c'], ['こちら は 山田[やまだ] さん です 。', 'Este es el señor Yamada.', 'c']],
          err: ['«私はマリアさんです» ✗: さん solo se usa con los nombres de los demás.']
        }
      ],
      dlgT: 'Primer día de clase.',
      dlg: [['マリア', 'はじめまして 。 マリア・ロペス です 。', 'Encantada. Soy María López.'], ['マリア', 'スペイン から 来[き]ました 。 学生[がくせい] です 。', 'Vengo de España. Soy estudiante.'], ['マリア', 'どうぞ よろしく おねがいします 。', 'Encantada de conocerle.'], ['山田', '山田[やまだ] です 。 どうぞ よろしく 。', 'Soy Yamada. Encantado.']],
      sum: ['A は B です = A es B (は = «wa», tema).', 'Negativa: じゃありません; pasado: でした; pasado negativo: じゃありませんでした.', 'はじめまして… どうぞよろしくおねがいします.'],
      quiz: [
        ['¿Cómo se dice «No soy japonés»?', ['私は日本人じゃありません。', '私は日本人です。', '私は日本人じゃありませんでした。', '日本人は私ではです。'], 0, 'La negación de です es じゃありません. じゃありませんでした es pasado.', null, 1],
        ['¿Qué es incorrecto al presentarte?', ['私はマリアさんです。', 'マリアです。', 'はじめまして。', 'スペインから来ました。'], 0, 'さん es un tratamiento de respeto hacia los demás: nunca se pone detrás del nombre propio.', null, 3],
        ['¿Cómo se pronuncia la partícula は?', ['wa', 'ha', 'ba', 'e'], 0, 'Como partícula se pronuncia «wa», aunque se escriba は.', null, 0],
        ['«Ayer fue fiesta» se dice…', ['きのうは休みでした。', 'きのうは休みです。', 'きのうは休みじゃありません。', 'きのうでした休み。'], 0, 'でした es el pasado de です.', null, 2]
      ]
    },
    {
      id: 'c1u2l3', t: 'Preguntas: か, interrogativos y も', tem: ['c1.13', 'c1.12', 'c1.1', 'c1.27', 'c1.43'],
      obj: ['Hacer preguntas de sí/no con か y responder.', 'Usar なん, だれ, どこ, どちら y おいくつ.', 'Decir «también» y «tampoco» con も.', 'Preguntar por una alternativa.'],
      pts: [
        {
          t: 'Preguntas con か; respuestas はい / いいえ', str: 'A は B です か。',
          exp: 'Para preguntar basta con añadir **か** al final; el orden de la frase no cambia. Se escribe con 。 (el signo ？ es informal) y la entonación sube. Se responde con **はい** (sí) o **いいえ** (no), y a menudo **はい、そうです** (sí, así es).',
          ex: [['マリア さん は 学生[がくせい] です {か} 。', '¿María es estudiante?', '?'], ['はい 、 学生[がくせい] です 。', 'Sí, es estudiante.', '+'], ['いいえ 、 学生[がくせい] じゃ_ありません 。', 'No, no es estudiante.', '-'], ['はい 、 そう です 。', 'Sí, así es.', '+']],
          err: ['Cambiar el orden como en español: «です学生か» ✗.']
        },
        {
          t: 'Interrogativos: なん, だれ, どこ, どちら, おいくつ',
          exp: `El interrogativo ocupa el lugar de la información que se pregunta:
- **なん／なに** (qué): なん delante de d, t, n y de contadores (なんですか); なに en el resto (なにを).
- **だれ** (quién); más cortés: **どなた**.
- **どこ** (dónde); **どちら** es la forma cortés (y también «cuál de dos»).
- **いくつ / おいくつ** (cuántos años, cortés).`,
          ex: [['お名前[なまえ] は {なん} です か 。', '¿Cómo se llama?', '?'], ['先生[せんせい] は {だれ} です か 。', '¿Quién es el profesor?', '?'], ['トイレ は {どこ} です か 。', '¿Dónde está el baño?', '?'], ['お国[くに] は {どちら} です か 。', '¿De qué país es usted?', '?'], ['山田[やまだ] さん は {おいくつ} です か 。', '¿Cuántos años tiene el señor Yamada?', '?']],
          err: ['Responder con はい a una pregunta con interrogativo: «¿Dónde está?» no se contesta con «sí».']
        },
        {
          t: 'も: también / tampoco', str: 'A も B です。\nA も B じゃありません。',
          exp: '**も** significa «también»; con verbo negativo, «tampoco». **Sustituye** a は (y a が o を): no se dice «はも».',
          ex: [['私[わたし] も 学生[がくせい] です 。', 'Yo también soy estudiante.', '+'], ['ケン さん {も} アメリカ人[じん] です 。', 'Ken también es estadounidense.', '+'], ['ミラー さん {も} 先生[せんせい] じゃ_ありません 。', 'El señor Miller tampoco es profesor.', '-']],
          err: ['«私はも» ✗ → «私も».']
        },
        {
          t: 'Alternativa: 〜ですか、〜ですか',
          exp: 'Para preguntar «¿A o B?» se repite **〜ですか** detrás de cada opción. Se responde directamente con la opción, sin はい ni いいえ.',
          ex: [['テスト は きょう です か 、 あした です か 。', '¿El examen es hoy o mañana?', '?'], ['あした です 。', 'Es mañana.', '+'], ['学生[がくせい] です か 、 先生[せんせい] です か 。', '¿Es estudiante o profesor?', '?']],
          err: ['Contestar «はい» a una pregunta de alternativa.']
        }
      ],
      dlg: [['ケン', 'すみません 、 マリア さん です か 。', 'Perdone, ¿es usted María?'], ['マリア', 'はい 、 そう です 。', 'Sí, soy yo.'], ['ケン', 'お国[くに] は どちら です か 。', '¿De qué país es?'], ['マリア', 'スペイン です 。 ケン さん は ？', 'De España. ¿Y tú, Ken?'], ['ケン', 'アメリカ です 。', 'De Estados Unidos.']],
      sum: ['Pregunta = frase + か (sin cambiar el orden).', 'なん/なに, だれ/どなた, どこ/どちら, おいくつ.', 'も = también / tampoco; sustituye a は.', 'A ですか、B ですか = ¿A o B?'],
      quiz: [
        ['«Yo también soy estudiante» es…', ['私も学生です。', '私はも学生です。', '私は学生もです。', '私も学生か。'], 0, 'も sustituye a は: 私も.', null, 2],
        ['¿Qué interrogativo completa: トイレは＿＿ですか (¿dónde está el baño?)?', ['どこ', 'だれ', 'なん', 'いくつ'], 0, 'どこ = dónde.', null, 1],
        ['A «学生ですか、先生ですか» se responde…', ['先生です。', 'はい、先生です。', 'いいえ。', 'はい、そうです。'], 0, 'En las preguntas de alternativa se responde con la opción elegida, sin はい/いいえ.', null, 3]
      ]
    },
    {
      id: 'c1u2l4', t: 'の, pronombres personales y tratamiento', tem: ['c1.14', 'c1.7', 'c1.27'],
      obj: ['Unir dos sustantivos con の (posesión, pertenencia, descripción).', 'Usar los pronombres personales con naturalidad.', 'Dirigirse a otras personas con 〜さん y せんせい.'],
      pts: [
        {
          t: 'N1 の N2: posesión y pertenencia', str: 'N1 の N2',
          exp: '**の** une dos sustantivos. El **segundo** es el núcleo y el primero lo describe: 私の本 = «mi libro» (el libro de mí); 日本語の先生 = «profesor de japonés»; さくら大学の学生 = «estudiante de la Universidad Sakura». El orden es el **inverso** al español «de».',
          ex: [['私[わたし] {の} 本[ほん] です 。', 'Es mi libro.'], ['山田[やまだ] さん は 日本語[にほんご] {の} 先生[せんせい] です 。', 'El señor Yamada es profesor de japonés.'], ['マリア さん は さくら 大学[だいがく] {の} 学生[がくせい] です 。', 'María es estudiante de la Universidad Sakura.'], ['田中[たなか] さん は さくら 銀行[ぎんこう] {の} 人[ひと] です 。', 'El señor Tanaka es del Banco Sakura.']],
          err: ['Invertir el orden: «本の私» ✗ significaría «el yo del libro».']
        },
        {
          t: 'Yuxtaposición: ともだちの はらださん',
          exp: 'の también une dos sustantivos que se refieren a la **misma persona o cosa**: 友達の原田さん = «mi amigo Harada» (el amigo, que es Harada).',
          ex: [['友達[ともだち] {の} 原田[はらだ] さん です 。', 'Es mi amigo Harada.'], ['妹[いもうと] の ゆき です 。', 'Es mi hermana pequeña, Yuki.']],
          err: ['Traducir siempre の como «de»: aquí indica aposición.']
        },
        {
          t: 'Pronombres personales: わたし, あなた, かれ, かのじょ',
          exp: `- **わたし** (私): yo, neutro y cortés.
- **あなた**: tú/usted; se usa poco porque puede sonar distante o brusco. Lo natural es usar el **nombre + さん** de la otra persona o, a veces, omitir el sujeto.
- **かれ** (él) y **かのじょ** (ella): también significan «novio» y «novia».

En japonés se omite el sujeto cuando se entiende por el contexto: «学生です» basta para decir «soy estudiante».`,
          ex: [['{かれ} は 学生[がくせい] です 。', 'Él es estudiante.'], ['{かのじょ} は 医者[いしゃ] です 。', 'Ella es médica.'], ['マリア さん は 学生[がくせい] です か 。', '¿(Tú, María,) eres estudiante?', '?']],
          err: ['Decir あなた al profesor o a un superior: se usa su cargo o su nombre (先生、田中さん).']
        },
        {
          t: 'Tratamiento: 〜さん y せんせい',
          exp: '**〜さん** se añade al apellido (o al nombre) de otras personas, sea hombre o mujer: 田中さん = Sr./Sra. Tanaka. **せんせい** (先生) se usa para profesores, médicos y abogados, solo o detrás del apellido (山田先生), y nunca junto con さん.',
          ex: [['田中[たなか] さん 、 おはよう ございます 。', 'Buenos días, señor Tanaka.'], ['先生[せんせい] 、 すみません 。', 'Disculpe, profesor.'], ['山田[やまだ] 先生[せんせい] は 日本人[にほんじん] です 。', 'El profesor Yamada es japonés.']],
          err: ['«山田先生さん» ✗: せんせい ya es un tratamiento.']
        }
      ],
      sum: ['N1 の N2: N1 describe a N2 (私の本 = mi libro).', 'の también une aposiciones (友達の原田さん).', 'Evita あなた: usa nombre + さん.', 'さん para los demás; 先生 para profesores y médicos.'],
      quiz: [
        ['«Profesor de japonés» es…', ['日本語の先生', '先生の日本語', '日本語先生の', '日本の語先生'], 0, 'El núcleo (先生) va al final; lo que lo describe (日本語) va delante con の.', null, 0],
        ['¿Cómo te diriges a tu profesor Yamada?', ['山田先生', '山田先生さん', 'あなた', '山田くん'], 0, '先生 ya es tratamiento y no se combina con さん; あなた sonaría brusco.', null, 3],
        ['¿Qué significa 友達の原田さん?', ['mi amigo Harada', 'el amigo de Harada', 'Harada no es mi amigo', 'los amigos de Harada'], 0, 'の une aquí dos sustantivos que se refieren a la misma persona (aposición).', null, 1]
      ]
    }
  ]
});
JP.reading('c1u2', {
  t: 'Mi presentación', es: 'Encantada. Soy Ana García. Soy española. Soy estudiante de la Universidad de Madrid. Mi especialidad es la economía. Mi amiga Yuki es japonesa. Yuki también es estudiante. Encantada de conocerte.',
  jp: ['はじめまして 。 アナ・ガルシア です 。', 'スペイン人[じん] です 。 マドリード 大学[だいがく] の 学生[がくせい] です 。', 'せんもん は けいざい です 。', '友達[ともだち] の ゆき さん は 日本人[にほんじん] です 。 ゆき さん も 学生[がくせい] です 。', 'どうぞ よろしく おねがいします 。'],
  q: [['¿Qué estudia Ana?', ['Economía', 'Japonés', 'Medicina', 'No lo dice'], 0, 'せんもんは けいざいです = su especialidad es la economía.'], ['¿Quién es Yuki?', ['Una amiga japonesa de Ana, también estudiante', 'La profesora de Ana', 'Una estudiante española', 'La hermana de Ana'], 0, '友達のゆきさんは日本人です。ゆきさんも学生です。']]
});

/* ============================ UNIDAD 3 ============================ */
JP.addUnit('c1', {
  id: 'c1u3', title: 'Cosas y lugares: demostrativos y existencia',
  desc: 'これ・この・ここ, あります・います, posiciones, enumeraciones y negación absoluta.',
  lessons: [
    {
      id: 'c1u3l1', t: 'これ・それ・あれ・どれ y この・その・あの・どの', tem: ['c1.10', 'c1.27', 'c1.1', 'c1.14'],
      obj: ['Señalar objetos según su distancia con こ・そ・あ・ど.', 'Distinguir これ (pronombre) de この + sustantivo.', 'Usar の como sustituto: わたしのです.'],
      intro: 'Los demostrativos japoneses forman series con cuatro prefijos: **こ** (cerca de quien habla), **そ** (cerca de quien escucha), **あ** (lejos de los dos) y **ど** (pregunta).',
      pts: [
        {
          t: 'これ／それ／あれ／どれ (pronombres)',
          exp: 'Funcionan solos, como sustantivos: **これ** (esto), **それ** (eso), **あれ** (aquello), **どれ** (¿cuál?, entre tres o más).',
          ex: [['{これ} は 本[ほん] です 。', 'Esto es un libro.', '+'], ['{それ} は 何[なん] です か 。', '¿Qué es eso?', '?'], ['{あれ} は 銀行[ぎんこう] です 。', 'Aquello es un banco.', '+'], ['田中[たなか] さん の かさ は {どれ} です か 。', '¿Cuál es el paraguas del señor Tanaka?', '?']],
          err: ['Usar それ para algo que está junto a ti: si lo tienes tú, es これ.']
        },
        {
          t: 'この／その／あの／どの + sustantivo', str: 'この／その／あの／どの + N',
          exp: 'Estas formas **no pueden ir solas**: siempre acompañan a un sustantivo. この本 (este libro), その人 (esa persona), あの店 (aquella tienda), どの人 (¿qué persona?).',
          ex: [['{この} 本[ほん] は 私[わたし] の です 。', 'Este libro es mío.'], ['{その} かばん は いくら です か 。', '¿Cuánto cuesta ese bolso?', '?'], ['{あの} 人[ひと] は だれ です か 。', '¿Quién es aquella persona?', '?'], ['{どの} 人[ひと] が 田中[たなか] さん です か 。', '¿Cuál de ellos es el señor Tanaka?', '?']],
          cmp: '**これは本です** (esto es un libro) frente a **この本は…** (este libro…): これ ocupa el lugar del sustantivo; この lo acompaña.',
          err: ['«これ本» ✗ → «この本».', '«このは本です» ✗ → «これは本です».']
        },
        {
          t: 'の como sustituto: わたしのです',
          exp: 'Cuando el sustantivo ya se conoce, se omite y queda **の**: 私のかさ → 私の (el mío). だれの = ¿de quién?',
          ex: [['この かさ は 私[わたし] {の} です 。', 'Este paraguas es mío.'], ['私[わたし] {の} は あれ です 。', 'El mío es aquel.'], ['それ は だれ {の} です か 。', '¿De quién es eso?', '?']],
          err: ['Decir «私のかさのです»: si se repite el sustantivo, no se pone の al final.']
        },
        {
          t: 'Confirmar: そうです／ちがいます',
          exp: 'A preguntas sobre la identidad de algo se responde **はい、そうです** (sí, así es) o **いいえ、ちがいます** (no, no es así). そう です は “así es”.',
          ex: [['これ は 日本[にほん] の お茶[ちゃ] です か 。', '¿Esto es té japonés?', '?'], ['いいえ 、 ちがいます 。', 'No, no lo es.', '-'], ['はい 、 そう です 。', 'Sí, así es.', '+']],
          err: ['Responder «いいえ、そうじゃありません» es posible, pero ちがいます es más natural.']
        }
      ],
      dlgT: 'En una tienda de recuerdos.',
      dlg: [['客', 'すみません 、 それ は 何[なん] です か 。', 'Perdone, ¿qué es eso?'], ['店員', 'これ です か 。 日本[にほん] の お茶[ちゃ] です 。', '¿Esto? Es té japonés.'], ['客', 'その お茶[ちゃ] は いくら です か 。', '¿Cuánto cuesta ese té?'], ['店員', '千[せん] 円[えん] です 。', 'Mil yenes.'], ['客', 'じゃ 、 これ を ください 。', 'Entonces, me llevo esto.']],
      sum: ['こ (cerca de mí) / そ (cerca de ti) / あ (lejos) / ど (¿?).', 'これ・それ・あれ・どれ van solos; この・その・あの・どの + sustantivo.', '私の = el mío; だれの = ¿de quién?'],
      quiz: [
        ['Completa: ＿＿本は私のです (Este libro es mío).', ['この', 'これ', 'ここ', 'こちら'], 0, 'Delante de un sustantivo se usa この.', null, 1],
        ['El objeto está junto a la persona con la que hablas. ¿Qué dices?', ['それは何ですか。', 'これは何ですか。', 'あれは何ですか。', 'どれは何ですか。'], 0, 'それ = lo que está cerca del oyente.', null, 0],
        ['«¿De quién es este paraguas?»', ['このかさはだれのですか。', 'このかさはだれですか。', 'これかさはだれのですか。', 'このかさのだれですか。'], 0, 'だれの = de quién; この + sustantivo.', null, 2]
      ]
    },
    {
      id: 'c1u3l2', t: 'ここ・そこ・あそこ・どこ: los lugares', tem: ['c1.32', 'c1.1', 'c1.43'],
      obj: ['Indicar y preguntar dónde está algo.', 'Usar la forma cortés こちら・そちら・あちら・どちら.', 'Preguntar de dónde es un producto.'],
      pts: [
        {
          t: 'ここ／そこ／あそこ／どこ',
          exp: '**ここ** (aquí), **そこ** (ahí), **あそこ** (allí), **どこ** (¿dónde?). Se usan como sustantivos de lugar: **Nはここです** (N está aquí), **Nはどこですか** (¿dónde está N?).',
          ex: [['{ここ} は 教室[きょうしつ] です 。', 'Esto (aquí) es el aula.', '+'], ['トイレ は {あそこ} です 。', 'El baño está allí.', '+'], ['エレベーター は {どこ} です か 。', '¿Dónde está el ascensor?', '?'], ['受付[うけつけ] は {そこ} です 。', 'La recepción está ahí.', '+']],
          err: ['Confundir どこ (¿dónde?) con どれ (¿cuál?).']
        },
        {
          t: 'こちら／そちら／あちら／どちら (forma cortés)', ext: true,
          exp: 'Son la versión **cortés** de ここ・そこ・あそこ・どこ y también significan «esta dirección». Se usan mucho en tiendas y oficinas. どちら sirve también para preguntar «¿de qué país / empresa…?» con cortesía.',
          ex: [['お手洗[てあら]い は {あちら} です 。', 'Los servicios están por allí.', '+'], ['{こちら} へ どうぞ 。', 'Por aquí, por favor.', '+'], ['会社[かいしゃ] は {どちら} です か 。', '¿En qué empresa trabaja?', '?']],
          note: 'El Word incluye ここ・そこ・あそこ・どこ; la serie こちら se añade porque es la que oirás en cualquier tienda o estación.',
          err: ['Responder a «会社はどちらですか» con una dirección: se pregunta por el nombre de la empresa.']
        },
        {
          t: 'Origen de un producto: どこの〜',
          exp: '**どこの + N** pregunta por el origen o el fabricante: どこのワイン (vino ¿de dónde?). Se responde con el lugar + の.',
          ex: [['これ は どこ {の} ワイン です か 。', '¿De dónde es este vino?', '?'], ['スペイン の ワイン です 。', 'Es vino de España.', '+'], ['これ は 日本[にほん] の 車[くるま] です 。', 'Este es un coche japonés.', '+']],
          err: ['Confundir どこのワイン (¿de dónde?) con どのワイン (¿qué vino de estos?).']
        }
      ],
      dlgT: 'En unos grandes almacenes.',
      dlg: [['マリア', 'すみません 、 ワイン 売[う]り場[ば] は どこ です か 。', 'Disculpe, ¿dónde está la sección de vinos?'], ['店員', '地下[ちか] 一階[いっかい] で ございます 。', 'Está en el primer sótano.'], ['マリア', 'エレベーター は ？', '¿Y el ascensor?'], ['店員', 'あちら です 。', 'Está por allí.']],
      sum: ['ここ / そこ / あそこ / どこ = aquí / ahí / allí / ¿dónde?', 'こちら… = versión cortés.', 'どこの N = ¿N de dónde?'],
      quiz: [
        ['«¿Dónde está la estación?»', ['駅はどこですか。', '駅はどれですか。', '駅はどこのですか。', 'どこは駅ですか。'], 0, 'どこ pregunta por el lugar; どれ, por «cuál».', null, 0],
        ['En una tienda el dependiente te dice «こちらへどうぞ». ¿Qué significa?', ['Por aquí, por favor.', 'Tome esto.', 'Esto es caro.', 'Vuelva otro día.'], 0, 'こちら = por aquí (cortés); どうぞ = adelante.', null, 1],
        ['«Es un reloj suizo» (de Suiza):', ['スイスの時計です。', '時計のスイスです。', 'スイス時計のです。', 'どこの時計です。'], 0, 'Lugar de origen + の + objeto.', null, 2]
      ]
    },
    {
      id: 'c1u3l3', t: 'あります・います: existencia y ubicación', tem: ['c1.2', 'c1.29', 'c1.22', 'c1.32', 'c1.41'],
      obj: ['Decir qué hay en un lugar con あります / います.', 'Situar objetos y personas (上、下、まえ、となり、そば…).', 'Expresar posesión: 〜があります / 〜がいます.'],
      pts: [
        {
          t: 'あります (cosas) e います (seres vivos)', str: '[lugar] に N が あります／います。',
          exp: '**あります** se usa para cosas, plantas y sucesos; **います** para personas y animales. El lugar se marca con **に** y lo que existe con **が**.',
          ex: [['あそこ に 銀行[ぎんこう] が {あります} 。', 'Allí hay un banco.', '+'], ['公園[こうえん] に 子[こ]ども が {います} 。', 'En el parque hay niños.', '+'], ['へや に ねこ が います 。', 'En la habitación hay un gato.', '+'], ['つくえ の 上[うえ] に 本[ほん] が {あります} 。', 'Encima de la mesa hay un libro.', '+'], ['にわ に 犬[いぬ] は {いません} 。', 'En el jardín no hay ningún perro.', '-']],
          err: ['Usar あります con personas: «先生があります» ✗ → います.']
        },
        {
          t: 'に: lugar de existencia',
          exp: 'Con あります / います, el lugar donde algo **está** se marca con **に** (no con で, que es para acciones).',
          ex: [['教室[きょうしつ] {に} 先生[せんせい] が います 。', 'En el aula está el profesor.'], ['ミラー さん は 会議室[かいぎしつ] {に} います 。', 'El señor Miller está en la sala de reuniones.'], ['かばん の 中[なか] {に} 何[なに] が あります か 。', '¿Qué hay dentro del bolso?', '?']],
          cmp: '**図書館に います** (estoy en la biblioteca) frente a **図書館で 勉強します** (estudio en la biblioteca): に = dónde se está; で = dónde se hace algo.',
          err: ['«教室で先生がいます» ✗ → 教室に.']
        },
        {
          t: 'Posiciones: N の 上／下／前／となり／そば…', str: 'N1 は N2 の [posición] に あります。',
          exp: `Las posiciones son sustantivos y se unen con の: **上**[うえ] (encima), **下**[した] (debajo), **中**[なか] (dentro), **外**[そと] (fuera), **前**[まえ] (delante), **うしろ** (detrás), **となり** (al lado, contiguo), **そば** / **近**[ちか]**く** (cerca), **あいだ** (entre), **右**[みぎ] / **左**[ひだり].

Para preguntar dónde está algo **ya conocido**: N **は** どこに ありますか.`,
          ex: [['駅[えき] は どこ に あります か 。', '¿Dónde está la estación?', '?'], ['郵便局[ゆうびんきょく] は 銀行[ぎんこう] の {となり} に あります 。', 'La oficina de correos está al lado del banco.'], ['コンビニ は 駅[えき] の {前[まえ]} に あります 。', 'La tienda 24 h está delante de la estación.'], ['犬[いぬ] は いす の {下[した]} に います 。', 'El perro está debajo de la silla.'], ['かぎ は テレビ の {そば} に あります 。', 'La llave está junto a la tele.']],
          cmp: '**つくえの上に本があります** (sobre la mesa hay un libro: informa de qué hay) / **本はつくえの上にあります** (el libro está sobre la mesa: informa de dónde está algo conocido).',
          err: ['Olvidar の: «銀行となり» ✗ → 銀行のとなり.']
        },
        {
          t: 'Tener: 〜が あります / 〜が います',
          exp: 'あります / います también expresan **posesión** o que se tiene algo programado: お金があります (tengo dinero), 兄がいます (tengo un hermano mayor), テストがあります (tengo examen).',
          ex: [['あした 、 テスト が あります 。', 'Mañana tengo examen.'], ['私[わたし] は 兄[あに] が 二人[ふたり] います 。', 'Tengo dos hermanos mayores.'], ['車[くるま] が あります か 。', '¿Tienes coche?', '?']],
          err: ['«私は兄があります» ✗: un hermano es una persona → います.']
        }
      ],
      sum: ['Lugar に N が あります (cosas) / います (seres vivos).', 'N は lugar に あります: dónde está algo conocido.', 'Posiciones: N の 上・下・中・前・となり・そば…', 'あります / います = tener.'],
      quiz: [
        ['«En la habitación hay un perro»:', ['へやに犬がいます。', 'へやに犬があります。', 'へやで犬がいます。', 'へやに犬をいます。'], 0, 'Animal → います; lugar de existencia → に; lo que existe → が.', null, 0],
        ['«El banco está al lado de la estación»:', ['銀行は駅のとなりにあります。', '銀行は駅となりにあります。', '駅は銀行のとなりにいます。', '銀行が駅のとなりでいます。'], 0, 'Posición: N の となり に; cosa → あります.', null, 2],
        ['¿Qué partícula falta? 図書館＿＿先生がいます。', ['に', 'で', 'を', 'へ'], 0, 'Con います/あります, el lugar se marca con に.', null, 1]
      ]
    },
    {
      id: 'c1u3l4', t: 'Enumerar (と, や〜など) y negación absoluta', tem: ['c1.19', 'c1.18', 'c1.30', 'c1.27'],
      obj: ['Enumerar de forma completa (と) e incompleta (や〜など).', 'Decir «no hay nadie / nada» con だれも・なにも + negativo.'],
      pts: [
        {
          t: 'と: enumeración completa', str: 'N1 と N2 (と N3)',
          exp: '**と** une sustantivos cuando se nombran **todos** los elementos: «A y B (y nada más)». Solo une sustantivos, no frases.',
          ex: [['つくえ の 上[うえ] に 本[ほん] {と} ノート が あります 。', 'Sobre la mesa hay un libro y un cuaderno.'], ['家族[かぞく] は 父[ちち] {と} 母[はは] と 私[わたし] です 。', 'Mi familia somos mi padre, mi madre y yo.']],
          err: ['Usar と para unir frases o adjetivos: «大きいと静かです» ✗.']
        },
        {
          t: 'や〜など: enumeración incompleta', str: 'N1 や N2 (など)',
          exp: '**や** enumera **algunos ejemplos** de una lista más larga; suele cerrarse con **など** («etcétera»).',
          ex: [['かばん の 中[なか] に 本[ほん] {や} ペン など が あります 。', 'En el bolso hay libros, bolígrafos, etc.'], ['駅[えき] の 近[ちか]く に 銀行[ぎんこう] {や} レストラン が あります 。', 'Cerca de la estación hay bancos, restaurantes y otras cosas.']],
          cmp: '本と ペン: exactamente esas dos cosas. 本や ペン: esas y alguna más.',
          err: ['Usar や cuando la lista es completa.']
        },
        {
          t: 'Negación absoluta: だれも／なにも + negativo', str: 'だれも いません\nなにも ありません',
          exp: 'Interrogativo + **も** + verbo **negativo** = negación total: **だれも** (nadie), **なにも** (nada), **どこにも** (en ningún sitio). Con afirmativo, だれも／どこも significan «todos / en todas partes».',
          ex: [['教室[きょうしつ] に {だれも} いません 。', 'En el aula no hay nadie.', '-'], ['はこ の 中[なか] に {なにも} ありません 。', 'Dentro de la caja no hay nada.', '-'], ['冷蔵庫[れいぞうこ] に 何[なに] が あります か 。 ── {なにも} ありません 。', '¿Qué hay en la nevera? — No hay nada.', '-']],
          err: ['«だれもいます» ✗ para decir «hay alguien»: eso es だれかいます (curso 2).']
        }
      ],
      sum: ['と = lista completa; や〜など = lista abierta.', 'だれも / なにも + negativo = nadie / nada.'],
      quiz: [
        ['«En la nevera hay cerveza, zumo, etc.»', ['冷蔵庫にビールやジュースなどがあります。', '冷蔵庫にビールとジュースなどがあります。', '冷蔵庫にビールやジュースがいます。', '冷蔵庫でビールやジュースなどがあります。'], 0, 'Lista incompleta: や〜など; cosas: あります; lugar: に.', null, 1],
        ['«No hay nadie»:', ['だれもいません。', 'だれもいます。', 'だれがいません。', 'なにもいません。'], 0, 'だれ + も + negativo; personas → いません.', null, 2]
      ]
    }
  ]
});
JP.reading('c1u3', {
  t: 'Mi habitación', es: 'Mi habitación está en el segundo piso. En la habitación hay una cama y una mesa. Encima de la mesa hay un ordenador, libros, etc. Debajo de la cama hay un gato. No hay televisión.',
  jp: ['私[わたし] の へや は 二階[にかい] に あります 。', 'へや に ベッド と つくえ が あります 。', 'つくえ の 上[うえ] に パソコン や 本[ほん] など が あります 。', 'ベッド の 下[した] に ねこ が います 。', 'テレビ は ありません 。'],
  q: [['¿Qué hay debajo de la cama?', ['Un gato', 'Un ordenador', 'Libros', 'Nada'], 0, 'ベッドの下にねこがいます。'], ['¿Qué NO hay en la habitación?', ['Televisión', 'Cama', 'Mesa', 'Ordenador'], 0, 'テレビはありません。'], ['¿Dónde está la habitación?', ['En el segundo piso', 'En el primer piso', 'Junto a la estación', 'No se dice'], 0, '二階 (nikai) = segundo piso.']]
});
