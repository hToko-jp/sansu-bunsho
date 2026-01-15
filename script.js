// ==========================================
// 算数文章問題プリント生成ツール
// 小学校低学年向け（難易度高め版）
// ==========================================

// ==========================================
// データプール
// ==========================================

const characters = [
    'いつきさん', 'ひいろさん', 'たけるさん', 'えりこさん', 'ゆうたさん', 'さくらさん', 'しょうようさん',
    'りくとさん', 'しょうたさん', 'あやとさん', 'りょうまさん', 'しずくさん', 'すばるさん', 'ひなたさん'
];

const items = [
    { name: 'リンゴ', emoji: '🍎', counter: 'こ', edible: true },
    { name: 'ミカン', emoji: '🍊', counter: 'こ', edible: true },
    { name: 'イチゴ', emoji: '🍓', counter: 'こ', edible: true },
    { name: 'アメ', emoji: '🍬', counter: 'こ', edible: true },
    { name: 'クッキー', emoji: '🍪', counter: 'まい', edible: true },
    { name: 'おりがみ', emoji: '📄', counter: 'まい', edible: false },
    { name: 'えんぴつ', emoji: '✏️', counter: '本', edible: false },
    { name: 'クレヨン', emoji: '🖍️', counter: '本', edible: false },
    { name: 'ビー玉', emoji: '🔮', counter: 'こ', edible: false },
    { name: 'シール', emoji: '⭐', counter: 'まい', edible: false },
    { name: 'ボール', emoji: '⚽', counter: 'こ', edible: false },
    { name: 'ふうせん', emoji: '🎈', counter: 'こ', edible: false },
    { name: 'ドーナツ', emoji: '🍩', counter: 'こ', edible: true },
    { name: 'チョコレート', emoji: '🍫', counter: 'こ', edible: true },
    { name: 'おはじき', emoji: '🟡', counter: 'こ', edible: false }
];

// 食べ物アイテムのみをフィルタリング
const edibleItems = items.filter(item => item.edible);

const places = [
    'こうえん', 'きょうしつ', 'おうち', 'おみせ', 'としょかん',
    'たいいくかん', 'うんどうじょう', 'プール', 'えんそく'
];

// ==========================================
// 難易度の高い問題テンプレート
// 思考力を問う高品質な問題
// ==========================================

const additionTemplates = [
    // 3人の合計を求める（情報整理力 / パーティー設定）
    {
        type: 'three_people',
        template: (char, item, numA, numB, place) => {
            const char2 = randomChar(char);
            const char3 = randomChar(char2);
            const numC = randomInt(1, 5);
            const text = `${place}の パーティーで、${char}は ${item.name}を ${numA}${item.counter}、` +
                `${char2}は ${numB}${item.counter}、` +
                `${char3}は ${numC}${item.counter} もってきて くれました。` +
                `ぜんぶあわせると なん${item.counter}に なりますか？`;
            return { text, answer: numA + numB + numC };
        }
    },
    // じかんの へんか（あさ・ひる・ゆうがたの へんかを おう）
    {
        type: 'time_change',
        template: (char, item, numA, numB, place) => {
            const text = `${char}は あさ ${item.name}を ${numA}${item.counter} もっていました。` +
                `ひるに おかあさんから ${numB}${item.counter} もらいました。` +
                `そして ゆうがたに なりました。${item.name}は ぜんぶで なん${item.counter}に なっていますか？`;
            return { text, answer: numA + numB };
        }
    },
    // よぶんなじょうほう（いろなどかんけいのないじょうほうをふくむ）
    {
        type: 'extra_color',
        template: (char, item, numA, numB, place) => {
            const colors = ['赤い', '青い', 'きいろい', 'みどりの'];
            const color1 = randomChoice(colors);
            const color2 = randomChoice(colors.filter(c => c !== color1));
            const text = `${char}は ${color1} ${item.name}を ${numA}${item.counter}と、` +
                `${color2} ${item.name}を ${numB}${item.counter} もっています。` +
                `${item.name}は ぜんぶで なん${item.counter}ですか？`;
            return { text, answer: numA + numB };
        }
    },
    // ぎゃくしこう（けっかからもとをもとめる - むずかしい）
    {
        type: 'reverse_hard',
        template: (char, item, numA, numB, place) => {
            const total = numA + numB;
            const text = `${char}は ${item.name}を いくつか もっていました。` +
                `${randomChar(char)}から ${numB}${item.counter} もらったら、` +
                `ぜんぶで ${total}${item.counter}に なりました。` +
                `はじめに もっていたのは なん${item.counter}ですか？`;
            return { text, answer: numA };
        }
    },
    // 2かいぞうか（れんぞくしたへんか）
    {
        type: 'double_increase',
        template: (char, item, numA, numB, place) => {
            const numC = randomInt(1, 5);
            const text = `${char}は はじめ ${item.name}を ${numA}${item.counter} もっていました。` +
                `おかあさんから ${numB}${item.counter}、おとうさんから ${numC}${item.counter} もらいました。` +
                `いま なん${item.counter} もっていますか？`;
            return { text, answer: numA + numB + numC };
        }
    },
    // くらべたあとのごうけい（ふたりのかずをくらべてからごうけい）
    {
        type: 'compare_then_add',
        template: (char, item, numA, numB, place) => {
            const char2 = randomChar(char);
            const text = `${char}は ${item.name}を ${numA}${item.counter} もっています。` +
                `${char2}は ${char}より ${numB}${item.counter} おおく もっています。` +
                `ふたりあわせて なん${item.counter} ですか？`;
            return { text, answer: numA + (numA + numB) };
        }
    }
];

const subtractionTemplates = [
    // あげた数を推測（結果から逆算）
    {
        type: 'gave_unknown',
        template: (char, item, numA, numB, place) => {
            const remaining = numA - numB;
            const text = `${char}は ${item.name}を ${numA}${item.counter} もっていました。` +
                `いくつか ${randomChar(char)}に あげたら、${remaining}${item.counter}に なりました。` +
                `なん${item.counter} あげましたか？`;
            return { text, answer: numB };
        }
    },
    // ひつようのない じょうほうがある くらべっこ
    {
        type: 'compare_extra',
        requiresEdible: true,  // たべもののみ つかえる
        template: (char, item, numA, numB, place) => {
            const char2 = randomChar(char);
            const extraNum = randomInt(1, 8);
            const text = `${char}は ${item.name}を ${numA}${item.counter} もっています。` +
                `${char2}は ${numB}${item.counter} もっています。` +
                `きのう ${char}は ${extraNum}${item.counter} たべました。` +
                `いま、${char}は ${char2}より なん${item.counter} おおいですか？`;
            return { text, answer: numA - numB };
        }
    },
    // 連続操作（もらってから使う）
    {
        type: 'receive_then_use',
        template: (char, item, numA, numB, place) => {
            const receive = randomInt(2, 6);
            const text = `${char}は ${item.name}を ${numA}${item.counter} もっています。` +
                `${receive}${item.counter} もらって、そのあと ${numB}${item.counter} つかいました。` +
                `いま なん${item.counter} ありますか？`;
            return { text, answer: numA + receive - numB };
        }
    },
    // 何個足りない？（目標との差）
    {
        type: 'how_many_more',
        template: (char, item, numA, numB, place) => {
            const target = numA + numB;
            const text = `${char}は ${item.name}を ${target}${item.counter} あつめたいです。` +
                `いま ${numA}${item.counter} もっています。` +
                `あと なん${item.counter} あつめれば よいですか？`;
            return { text, answer: numB };
        }
    },
    // 分け合う問題
    {
        type: 'share',
        template: (char, item, numA, numB, place) => {
            const char2 = randomChar(char);
            const text = `${char}は ${item.name}を ${numA}${item.counter} もっています。` +
                `${char2}と おなじ かずに なるように ${numB}${item.counter} あげました。` +
                `${char}は いま なん${item.counter} もっていますか？`;
            return { text, answer: numA - numB };
        }
    },
    // じかんの へんか
    {
        type: 'time_decrease',
        requiresEdible: true,  // たべもののみ つかえる
        template: (char, item, numA, numB, place) => {
            const numC = randomInt(1, Math.max(1, numB - 1));
            const numD = numB - numC;
            const text = `${char}は あさ ${item.name}を ${numA}${item.counter} もっていました。` +
                `ひるに ${numC}${item.counter} たべて、そのあと ゆうがたにも ${numD}${item.counter} たべました。` +
                `いま、${item.name}は のこり なん${item.counter}ですか？`;
            return { text, answer: numA - numB };
        }
    }
];



// ==========================================
// ユーティリティ関数
// ==========================================

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function randomChar(exclude) {
    let char;
    do {
        char = randomChoice(characters);
    } while (char === exclude);
    return char;
}

function generateEmoji(emoji, count) {
    // 最大表示数を制限
    const displayCount = Math.min(count, 10);
    return emoji.repeat(displayCount) + (count > 10 ? '...' : '');
}

// ==========================================
// 問題生成
// ==========================================

function generateProblem(type, maxNum) {
    const char = randomChoice(characters);
    const place = randomChoice(places);

    let numA, numB, template, result, item;

    if (type === 'addition' || (type === 'mixed' && Math.random() > 0.5)) {
        // 足し算
        template = randomChoice(additionTemplates);
        numA = randomInt(2, Math.floor(maxNum * 0.5));
        numB = randomInt(2, Math.floor(maxNum * 0.5));
    } else {
        // 引き算
        template = randomChoice(subtractionTemplates);
        numA = randomInt(Math.floor(maxNum * 0.5), maxNum);
        numB = randomInt(2, Math.floor(numA * 0.6));
    }

    // テンプレートが食べ物を必要とする場合は、食べ物アイテムのみから選択
    if (template.requiresEdible) {
        item = randomChoice(edibleItems);
    } else {
        item = randomChoice(items);
    }

    // テンプレートから問題文と解答を取得
    result = template.template(char, item, numA, numB, place);

    return {
        text: result.text,
        answer: result.answer,
        counter: item.counter
    };
}

function generateProblems(count, type, maxNum) {
    const problems = [];
    for (let i = 0; i < count; i++) {
        problems.push(generateProblem(type, maxNum));
    }
    return problems;
}

// ==========================================
// 表示・レンダリング
// ==========================================

function renderProblems(problems) {
    const container = document.getElementById('problemsContainer');
    const answersContainer = document.getElementById('answersContainer');

    container.innerHTML = '';
    answersContainer.innerHTML = '';

    problems.forEach((problem, index) => {
        // 問題表示
        const problemDiv = document.createElement('div');
        problemDiv.className = 'problem';
        problemDiv.innerHTML = `
            <div class="problem-number">もんだい${toCircleNumber(index + 1)}</div>
            <div class="problem-text">${problem.text}</div>
            <div class="formula-box">
                <span class="label">しき：</span>
                <span class="formula-blank"></span>
            </div>
            <div class="answer-box">
                <span class="label">こたえ：</span>
                <span class="blank"></span>
                <span class="unit">${problem.counter}</span>
            </div>
        `;
        container.appendChild(problemDiv);

        // 解答表示
        const answerDiv = document.createElement('div');
        answerDiv.className = 'answer-item';
        answerDiv.innerHTML = `
            <span class="num">もんだい${toCircleNumber(index + 1)}</span>
            <span class="ans">${problem.answer}${problem.counter}</span>
        `;
        answersContainer.appendChild(answerDiv);
    });
}

function toCircleNumber(num) {
    const circles = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
    return circles[num - 1] || num;
}

// ==========================================
// イベントハンドラ & モーダル制御
// ==========================================

const modal = document.getElementById('settingsModal');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.querySelector('.close-btn');
const generateBtn = document.getElementById('generateBtn');

// モーダルを開く
openModalBtn.addEventListener('click', () => {
    modal.style.display = 'block';
});

// モーダルを閉じる（×ボタン）
closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// モーダルを閉じる（枠外クリック）
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// 問題生成実行
generateBtn.addEventListener('click', () => {
    const type = document.getElementById('problemType').value;
    const maxNum = parseInt(document.getElementById('numberRange').value);

    const problems = generateProblems(5, type, maxNum);
    renderProblems(problems);

    // 解答シートを表示
    document.getElementById('answerSheet').style.display = 'block';

    // モーダルを閉じる
    modal.style.display = 'none';

    // 生成後のスクロール調整（必要あれば）
    document.getElementById('printArea').scrollIntoView({ behavior: 'smooth' });
});

// PDF出力実行
// PDF出力実行
function exportToPDF() {
    // 問題部分のみを対象にする
    const element = document.getElementById('printArea');

    // 縮小用クラスを適用
    element.classList.add('pdf-mode');

    const opt = {
        margin: [0, 0, 0, 0], // pdf-mode側で調整するため0に
        filename: 'sansu_mondai.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
            scale: 2,
            useCORS: true,
            logging: false
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    html2pdf().set(opt).from(element).save().then(() => {
        // 生成後に元の状態に戻す
        element.classList.remove('pdf-mode');
    });
}

document.getElementById('pdfBtn').addEventListener('click', () => {
    exportToPDF();
});

document.getElementById('printBtn').addEventListener('click', () => {
    window.print();
});

// 初期状態の表示制御
document.getElementById('answerSheet').style.display = 'none';
