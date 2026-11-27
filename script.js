'use strict';

const userNameInput = document.getElementById('user-name');
const assessmentButton = document.getElementById('assessment');
const resultDivided = document.getElementById('result-area');
const tweetDivided = document.getElementById('tweet-area');

// 診断結果のパターン（配列）
const results = [
  { fortune: '大大吉！最高の1日になります！', colorName: '情熱のレッド', colorCode: '#FF6B6B' },
  { fortune: '大吉！新しいことに挑戦すると吉！', colorName: '爽やかスカイブルー', colorCode: '#4ECDC4' },
  { fortune: '中吉！落ち着いて行動すればうまくいきます。', colorName: '癒やしのグリーン', colorCode: '#95E1D3' },
  { fortune: '吉！美味しいものを食べると運気アップ！', colorName: 'ハッピーイエロー', colorCode: '#FCE38A' },
  { fortune: '小吉！身近な人に感謝を伝えると良いことが！', colorName: '優しいラベンダー', colorCode: '#D4A5A5' }
];

assessmentButton.onclick = () => {
  const userName = userNameInput.value;
  // 空文字なら何もしない（falsy判定）
  if (userName.length === 0) {
    return;
  }

  // 文字コードの合計を計算
  let sumOfCharCode = 0;
  for (let i = 0; i < userName.length; i++) {
    sumOfCharCode += userName.charCodeAt(i);
  }

  // 配列の数で割った余りから結果を決定
  const index = sumOfCharCode % results.length;
  const result = results[index];

  // 背景色を変更
  document.body.style.backgroundColor = result.colorCode;

  // 結果エリアの表示をクリアして新しく作成
  resultDivided.innerHTML = `
    <div class="alert alert-light border">
      <h2 class="h5 fw-bold">${userName}さんの診断結果</h2>
      <p class="mb-2">${result.fortune}</p>
      <div class="color-box" style="background-color: ${result.colorCode};"></div>
      <p class="small text-muted mb-0">ラッキーカラー：${result.colorName}</p>
    </div>
  `;

  // X(Twitter)共有ボタンの作成
  const shareText = encodeURIComponent(`${userName}さんの今日の運勢は「${result.fortune}」ラッキーカラーは${result.colorName}でした！`);
  tweetDivided.innerHTML = `
    <a href="https://twitter.com{shareText}" target="_blank" class="btn btn-dark btn-sm">
      X (Twitter) で結果をシェアする
    </a>
  `;
};
