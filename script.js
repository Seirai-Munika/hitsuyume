// ==========================
// 紙吹雪の生成（新春・桜と金箔）
// ==========================
function createConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#c53d43', '#d4af37', '#f7cac9', '#ffffff', '#e6b422'];
    const count = 25;

    for (let i = 0; i < count; i++) {
        const element = document.createElement('div');
        element.className = 'confetti';

        const size = Math.random() * 8 + 6;
        element.style.width = `${size}px`;
        element.style.height = `${size * (Math.random() > 0.5 ? 1 : 1.5)}px`;
        element.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        element.style.left = `${Math.random() * 100}vw`;
        element.style.borderRadius = Math.random() > 0.5 ? '50% 0 50% 50%' : '2px';
        element.style.opacity = Math.random() * 0.6 + 0.3;

        const duration = Math.random() * 6 + 6;
        const delay = Math.random() * 5;
        element.style.animationDuration = `${duration}s`;
        element.style.animationDelay = `${delay}s`;

        container.appendChild(element);
    }
}

// ==========================
// 質問データ（3ステップ）
// ==========================
const questions = [
    {
        stepText: '第一の夢',
        question: '羊さんが最初に見たのは、\nどんな空模様？',
        choices: [
            { text: '初日の出が輝く、黄金色の朝焼け', icon: '🌅', points: 3 },
            { text: 'ふわりと白い雲が流れる、穏やかな青空', icon: '🌤️', points: 2 },
            { text: '満天の星がきらめく、静かな夜空', icon: '🌌', points: 1 }
        ]
    },
    {
        stepText: '第二の夢',
        question: '空の下で、羊さんは\n何をして遊んでいる？',
        choices: [
            { text: 'もこもこの仲間たちと大笑いしている', icon: '🐑', points: 3 },
            { text: '見晴らしの良い丘で、のんびり昼寝', icon: '🌿', points: 2 },
            { text: 'キラキラ光る小川をぴょんと飛び越えている', icon: '✨', points: 1 }
        ]
    },
    {
        stepText: '第三の夢',
        question: '夢の終わりに、羊さんが\n見つけた宝物は？',
        choices: [
            { text: '願いが叶う、真っ赤なだるま', icon: '🏮', points: 3 },
            { text: '心があたたまる、淹れたてのお茶', icon: '🍵', points: 2 },
            { text: '遠くへ飛べる、小さな金の翼', icon: '🕊️', points: 1 }
        ]
    }
];

// ==========================
// 4種類の運勢結果データ
// ==========================
const results = {
    daikichi: {
        rank: '大吉',
        title: '黄金の陽だまり運',
        desc: '羊が見た夢は、最高にハッピーな吉夢！今年はあなたの笑顔が周りに幸運を呼び寄せます。新しい挑戦も、思い切って飛び込んでみると大きな実りがありそうです。',
        item: '金箔入りのお茶・赤い小物'
    },
    chukichi: {
        rank: '中吉',
        title: 'もこもこ穏やか運',
        desc: '羊の毛のように、温かく心地よい一年の予感。焦らずマイペースに進むことで、大切な人たちとの絆がさらに深まります。丁寧な暮らしが運気アップの鍵。',
        item: 'ふわふわのハンカチ・抹茶菓子'
    },
    kichi: {
        rank: '吉',
        title: 'ひらめきステップ運',
        desc: '軽やかに小川を越える羊のように、ちょっとした変化がチャンスにつながる年です。気になった場所や新しい趣味には、気軽に足を運んでみましょう。',
        item: 'お気に入りのノート・柑橘系の香り'
    },
    shokichi: {
        rank: '小吉',
        title: '静かな星見運',
        desc: '夜空の星のように、あなたの内面に眠る魅力が静かに輝く年。今は無理に走らず、心と体をしっかり休めてエネルギーを蓄えることで、春以降に大きな幸運が訪れます。',
        item: '温かいスープ・白いマグカップ'
    }
};

let currentStep = 0;
let totalScore = 0;
let currentResultData = null;
let toastTimer = null;

// DOM要素
const screenStart = document.getElementById('screen-start');
const screenQuestion = document.getElementById('screen-question');
const screenResult = document.getElementById('screen-result');
const toast = document.getElementById('toast');

// ==========================
// クイズ開始
// ==========================
function startQuiz() {
    currentStep = 0;
    totalScore = 0;
    screenStart.classList.add('hidden');
    screenResult.classList.add('hidden');
    screenQuestion.classList.remove('hidden');
    screenQuestion.classList.add('fade-in');
    renderQuestion();
}

// ==========================
// 質問の描画
// ==========================
function renderQuestion() {
    const questionData = questions[currentStep];

    // 進捗ドットの更新
    for (let i = 1; i <= 3; i++) {
        const dot = document.getElementById(`step-dot-${i}`);
        dot.classList.toggle('active', i <= currentStep + 1);
    }

    document.getElementById('question-step-text').textContent = questionData.stepText;
    document.getElementById('question-text').textContent = questionData.question;

    const container = document.getElementById('choices-container');
    container.innerHTML = '';

    questionData.choices.forEach(choice => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'choice-btn';
        button.addEventListener('click', () => selectChoice(choice.points));

        const icon = document.createElement('span');
        icon.className = 'choice-icon';
        icon.textContent = choice.icon;

        const text = document.createElement('span');
        text.className = 'choice-text';
        text.textContent = choice.text;

        button.append(icon, text);
        container.appendChild(button);
    });
}

// ==========================
// 選択肢を選んだ時の処理
// ==========================
function selectChoice(points) {
    totalScore += points;
    currentStep++;

    if (currentStep < questions.length) {
        // アニメーションを再実行して次の質問へ
        screenQuestion.classList.remove('fade-in');
        void screenQuestion.offsetWidth;
        screenQuestion.classList.add('fade-in');
        renderQuestion();
    } else {
        showResult();
    }
}

// ==========================
// 結果の表示
// ==========================
function showResult() {
    screenQuestion.classList.add('hidden');
    screenResult.classList.remove('hidden');
    screenResult.classList.remove('fade-in');
    void screenResult.offsetWidth;
    screenResult.classList.add('fade-in');

    if (totalScore >= 8) {
        currentResultData = results.daikichi;
    } else if (totalScore >= 6) {
        currentResultData = results.chukichi;
    } else if (totalScore >= 5) {
        currentResultData = results.kichi;
    } else {
        currentResultData = results.shokichi;
    }

    document.getElementById('result-rank').textContent = currentResultData.rank;
    document.getElementById('result-title').textContent = currentResultData.title;
    document.getElementById('result-desc').textContent = currentResultData.desc;
    document.getElementById('result-item').textContent = currentResultData.item;
}

// ==========================
// もう一度占う
// ==========================
function restartQuiz() {
    screenResult.classList.add('hidden');
    screenStart.classList.remove('hidden');
    screenStart.classList.remove('fade-in');
    void screenStart.offsetWidth;
    screenStart.classList.add('fade-in');
}

// ==========================
// 結果をクリップボードにコピー
// ==========================
async function copyShareMessage() {
    if (!currentResultData) return;

    const shareText = `あけましておめでとうございます！\n私の今年の運勢は「${currentResultData.rank}（${currentResultData.title}）」でした！\n今年も素敵な一年になりますように✨\n\n【未の初夢占い】\nhttps://seirai-munika.github.io/hitsuyume`;

    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(shareText);
        } else {
            // Clipboard APIが利用できない環境向けの代替処理
            const textarea = document.createElement('textarea');
            textarea.value = shareText;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            const copied = document.execCommand('copy');
            document.body.removeChild(textarea);
            if (!copied) throw new Error('コピーに失敗しました');
        }
        showToast('結果をコピーしました！友人に送ってみよう');
    } catch (error) {
        showToast('コピーに失敗しました');
    }
}

// ==========================
// トースト通知表示
// ==========================
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('visible');

    if (toastTimer !== null) {
        clearTimeout(toastTimer);
    }

    toastTimer = setTimeout(() => {
        toast.classList.remove('visible');
        toastTimer = null;
    }, 2500);
}

// ==========================
// イベント登録・初期化
// ==========================
document.getElementById('start-button').addEventListener('click', startQuiz);
document.getElementById('copy-button').addEventListener('click', copyShareMessage);
document.getElementById('restart-button').addEventListener('click', restartQuiz);

createConfetti();
