// ============================================================
//  퀘스트 페이지 공통 엔진
//  각 stage.html 에서 STAGE_ID 변수를 먼저 선언하고 로드하세요
// ============================================================

let currentStage = null;
let quests = [];
let currentQuestIdx = 0;
let wrongCount = 0;
let correctCount = 0;

function initStagePage() {
  generateStars();
  currentStage = STAGES.find(s => s.id === STAGE_ID);
  if (!currentStage) { location.href = '../index.html'; return; }

  // 잠금 확인
  if (!isStageUnlocked(currentStage.id)) {
    alert('아직 잠겨 있어요! 이전 구역을 먼저 클리어하세요.');
    location.href = '../index.html'; return;
  }

  quests = currentStage.quests;
  currentQuestIdx = 0;
  wrongCount = 0;
  correctCount = 0;

  renderStageHero();
  renderCurrentQuest();
  updateXpDisplay();
}

function generateStars() {
  const c = document.getElementById('stars');
  for (let i = 0; i < 60; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;width:${Math.random()*2+0.5}px;height:${Math.random()*2+0.5}px;animation-delay:${Math.random()*4}s;animation-duration:${2+Math.random()*3}s`;
    c.appendChild(s);
  }
}

function updateXpDisplay() {
  const el = document.getElementById('stage-xp');
  if (el) el.textContent = getTotalXp();
}

function renderStageHero() {
  document.getElementById('stage-emoji').textContent = currentStage.emoji;
  document.getElementById('stage-badge').textContent = `구역 ${STAGES.indexOf(currentStage)+1} · ${currentStage.name}`;
  document.getElementById('stage-badge').style.color = currentStage.color;
  document.getElementById('stage-badge').style.borderColor = currentStage.color + '55';
  document.getElementById('stage-badge').style.background = currentStage.bgColor + '22';
  document.getElementById('stage-name').textContent = currentStage.name;
  document.getElementById('stage-subtitle').textContent = currentStage.subtitle;
  document.getElementById('stage-story').textContent = currentStage.story;
  const conceptsEl = document.getElementById('concepts-row');
  conceptsEl.innerHTML = currentStage.concepts.map(c => `<span class="concept-chip">${c}</span>`).join('');
}

function renderCurrentQuest() {
  const quest = quests[currentQuestIdx];
  if (!quest) return;

  // Progress dots
  const dotsEl = document.getElementById('qp-dots');
  dotsEl.innerHTML = quests.map((_, i) => {
    let cls = 'qp-dot';
    if (i < currentQuestIdx) cls += ' done';
    else if (i === currentQuestIdx) cls += ' active';
    return `<div class="${cls}"></div>`;
  }).join('');
  document.getElementById('qp-label').textContent = `${currentQuestIdx + 1} / ${quests.length}`;

  // Quest card
  document.getElementById('quest-num').textContent = `퀘스트 ${currentQuestIdx + 1}`;
  document.getElementById('quest-story-mini').textContent = quest.story;
  document.getElementById('quest-question').textContent = quest.question;

  // Options
  const optsEl = document.getElementById('options-grid');
  optsEl.innerHTML = quest.options.map((opt, i) => `
    <button class="opt-btn" onclick="selectAnswer(${i})">${opt}</button>
  `).join('');

  // Reset feedback
  document.getElementById('hint-text').classList.remove('show');
  document.getElementById('feedback-area').className = 'feedback-area';
  document.getElementById('feedback-area').innerHTML = '';
  document.getElementById('next-wrap').className = 'next-wrap';
  document.getElementById('quest-section').style.display = 'block';
  document.getElementById('completion').classList.remove('show');

  // Mark quest as seen
  wrongCount = 0;
}

function selectAnswer(idx) {
  const quest = quests[currentQuestIdx];
  const btns = document.querySelectorAll('.opt-btn');
  btns.forEach(b => b.disabled = true);

  const correct = idx === quest.answer;
  btns[idx].classList.add(correct ? 'correct' : 'wrong');
  if (!correct) {
    btns[quest.answer].classList.add('correct');
    wrongCount++;
  } else {
    correctCount++;
  }

  // Feedback
  const fb = document.getElementById('feedback-area');
  if (correct) {
    fb.innerHTML = `<strong>✅ 정답!</strong> ${quest.explain}`;
    fb.className = 'feedback-area show ok';
  } else {
    fb.innerHTML = `<strong>❌ 아쉽네요!</strong> ${quest.explain}`;
    fb.className = 'feedback-area show no';
  }

  // Record
  markQuestDone(currentStage.id, quest.id, correct);

  // Next button
  const nextWrap = document.getElementById('next-wrap');
  if (currentQuestIdx + 1 < quests.length) {
    document.getElementById('next-btn').textContent = '다음 퀘스트 →';
  } else {
    document.getElementById('next-btn').textContent = '결과 보기 🎉';
  }
  nextWrap.className = 'next-wrap show';
}

function showHint() {
  const quest = quests[currentQuestIdx];
  const hintEl = document.getElementById('hint-text');
  hintEl.textContent = '💡 힌트: ' + quest.hint;
  hintEl.classList.add('show');
}

function nextQuest() {
  currentQuestIdx++;
  if (currentQuestIdx >= quests.length) {
    showCompletion();
  } else {
    renderCurrentQuest();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function showCompletion() {
  // Clear stage
  const xp = markStageCleared(currentStage.id, currentStage.xpReward);
  document.getElementById('quest-section').style.display = 'none';

  // Fill completion screen
  document.getElementById('comp-emoji').textContent = '🏆';
  document.getElementById('comp-title').textContent = `${currentStage.name} 정복!`;
  document.getElementById('comp-sub').textContent = `${quests.length}개 퀘스트를 모두 완료했습니다!`;
  document.getElementById('comp-xp').textContent = `+${currentStage.xpReward} XP`;
  document.getElementById('comp-title-reward').textContent = currentStage.titleReward;
  document.getElementById('comp-item').textContent = currentStage.itemReward;
  document.getElementById('comp-total-xp').textContent = xp + ' XP';

  // Check next stage
  const stageIdx = STAGES.indexOf(currentStage);
  const nextStage = STAGES[stageIdx + 1];
  const nextBtn = document.getElementById('comp-next-btn');
  if (nextStage) {
    nextBtn.href = `stage${stageIdx + 2}.html`;
    nextBtn.textContent = `${nextStage.emoji} 다음 구역으로 →`;
    nextBtn.style.display = 'inline-block';
  } else {
    nextBtn.style.display = 'none';
  }

  document.getElementById('completion').classList.add('show');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  updateXpDisplay();
}

function retryStage() {
  // Reset quest progress for this stage (keep cleared if already done)
  currentQuestIdx = 0;
  correctCount = 0;
  wrongCount = 0;
  renderCurrentQuest();
  document.getElementById('completion').classList.remove('show');
  document.getElementById('quest-section').style.display = 'block';
}

document.addEventListener('DOMContentLoaded', initStagePage);
