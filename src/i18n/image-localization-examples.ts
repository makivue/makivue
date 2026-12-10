import type { Locale } from './config'

type Copy = { heading: string; notice: string; ja: string; ko: string; ar: string; reference: string }
export const imageLocalizationCopy: Record<Locale, Copy> = {
    en: {
        heading: 'Compare text placement across languages',
        notice: 'Prepared layout examples from the makivue image-tools content pack. The translations are machine drafts without native-language review. These are not results from an uploaded image or a connected translation service.',
        ja: 'Japanese: inspect punctuation and line breaks while keeping the product name and 30 mL quantity.',
        ko: 'Korean: check word spacing, speech level and whether a longer line crowds the product artwork.',
        ar: 'Arabic: inspect connected letters, right-to-left text and mixed-direction numbers. Keep the artwork orientation.',
        reference: 'Writing-system layout reference'
    },
    zh: {
        heading: '对照不同语言的文字排版',
        notice: '以下是 makivue 图片工具内容包中的预制排版示例。译文为机器初稿，尚未完成母语审校，也不是上传图片后的自动翻译结果。',
        ja: '日语：检查标点与换行，保留商品名称和 30 mL 的数量信息。',
        ko: '韩语：核对词间空格、语体和较长文字是否挤压商品画面。',
        ar: '阿拉伯语：检查字母连接、从右向左的文字及混排数字，保持图片本身的方向。',
        reference: '文字排版参考资料'
    },
    fr: {
        heading: 'Comparer la disposition selon la langue',
        notice: 'Exemples préparés dans le dossier de contenu makivue. Les traductions sont des brouillons machine sans révision native. Il ne s’agit pas du résultat d’un import ni d’un service de traduction connecté.',
        ja: 'Japonais : vérifiez ponctuation et retours à la ligne en conservant le nom et la quantité de 30 mL.',
        ko: 'Coréen : contrôlez espaces, registre et place disponible autour du produit.',
        ar: 'Arabe : vérifiez lettres liées, lecture de droite à gauche et chiffres mixtes, sans inverser l’image.',
        reference: 'Référence de mise en page'
    },
    ar: {
        heading: 'قارن توزيع النص بين اللغات',
        notice: 'أمثلة تخطيط معدة مسبقا من حزمة محتوى makivue. الترجمات مسودات آلية دون مراجعة ناطق أصلي وليست نتيجة رفع صورة أو خدمة ترجمة متصلة.',
        ja: 'اليابانية: راجع الترقيم وفواصل الأسطر مع الحفاظ على اسم المنتج والكمية 30 mL.',
        ko: 'الكورية: تحقق من المسافات ومستوى الخطاب ومساحة النص بجانب المنتج.',
        ar: 'العربية: راجع اتصال الحروف واتجاه النص والأرقام المختلطة دون قلب الصورة.',
        reference: 'مرجع تخطيط الكتابة'
    },
    id: {
        heading: 'Bandingkan penempatan teks antarbahasa',
        notice: 'Contoh tata letak dari paket konten makivue. Terjemahan merupakan draf mesin tanpa tinjauan penutur asli, bukan hasil unggahan gambar atau layanan terjemahan tersambung.',
        ja: 'Jepang: periksa tanda baca dan pergantian baris, pertahankan nama produk dan jumlah 30 mL.',
        ko: 'Korea: periksa spasi, tingkat tutur dan ruang teks di sekitar produk.',
        ar: 'Arab: periksa huruf bersambung, arah kanan ke kiri dan angka campuran tanpa membalik gambar.',
        reference: 'Referensi tata letak tulisan'
    },
    hi: {
        heading: 'भाषाओं के अनुसार पाठ की जगह देखें',
        notice: 'ये makivue सामग्री पैक के तैयार लेआउट उदाहरण हैं। अनुवाद मशीन के प्रारूप हैं और मूल भाषा के समीक्षक ने जाँचे नहीं हैं। ये अपलोड किए चित्र या जुड़ी हुई अनुवाद सेवा के परिणाम नहीं हैं।',
        ja: 'जापानी: विराम चिह्न और पंक्तियाँ जाँचें; उत्पाद का नाम और 30 mL मात्रा बनाए रखें।',
        ko: 'कोरियाई: शब्दों के अंतर, संबोधन और उत्पाद के आसपास पाठ की जगह जाँचें।',
        ar: 'अरबी: जुड़े अक्षर, दाएँ से बाएँ पाठ और मिश्रित अंक जाँचें; चित्र न पलटें।',
        reference: 'लिपि लेआउट का संदर्भ'
    },
    fil: {
        heading: 'Ihambing ang puwesto ng teksto sa mga wika',
        notice: 'Inihandang layout mula sa makivue content pack. Machine draft ang mga salin at hindi pa nasuri ng katutubong tagapagsalita. Hindi ito resulta ng upload o nakakonektang translation service.',
        ja: 'Japanese: suriin ang bantas at linya habang pinananatili ang pangalan at daming 30 mL.',
        ko: 'Korean: tingnan ang pagitan ng salita, antas ng pananalita at puwang sa tabi ng produkto.',
        ar: 'Arabic: suriin ang magkakaugnay na letra, direksiyong kanan pakaliwa at mga numero nang hindi binabaligtad ang larawan.',
        reference: 'Sanggunian sa layout ng pagsulat'
    },
    ja: {
        heading: '言語ごとの文字配置を比較する',
        notice: 'makivueコンテンツパックの既製レイアウト例です。訳文は機械翻訳の草稿で、母語話者による確認は未実施です。アップロード画像や接続済み翻訳サービスの出力ではありません。',
        ja: '日本語：商品名と30 mLの数量を保ち、句読点と改行を確認します。',
        ko: '韓国語：分かち書き、文体、商品周辺の文字スペースを確認します。',
        ar: 'アラビア語：文字の接続、右から左への方向、数字の混在を確認し、画像自体は反転しません。',
        reference: '文字組版の参考資料'
    },
    ko: {
        heading: '언어별 글자 배치 비교',
        notice: 'makivue 콘텐츠 팩의 미리 만든 레이아웃 예시입니다. 번역은 원어민 검토 전의 기계 초안이며 업로드 이미지나 연결된 번역 서비스의 결과가 아닙니다.',
        ja: '일본어: 상품명과 30 mL 수량을 유지하며 문장 부호와 줄바꿈을 확인하세요.',
        ko: '한국어: 띄어쓰기, 말투와 상품 주변 글자 공간을 확인하세요.',
        ar: '아랍어: 글자 연결, 오른쪽에서 왼쪽 방향과 숫자 혼합을 확인하고 이미지 자체는 뒤집지 마세요.',
        reference: '문자 배치 참고 자료'
    }
}

// Original SVGs are preserved from the supplied makivue-image-tools pack.
export const imageLocalizationExamples = [
    { code: 'ja', slug: 'japanese', englishName: 'Japanese', nativeName: '日本語', reference: 'https://www.w3.org/International/jlreq/' },
    { code: 'ko', slug: 'korean', englishName: 'Korean', nativeName: '한국어', reference: 'https://www.w3.org/International/klreq/' },
    { code: 'ar', slug: 'arabic', englishName: 'Arabic', nativeName: 'العربية', reference: 'https://www.w3.org/International/alreq/' }
] as const
