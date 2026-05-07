// ============================================================
//  메인 페이지 — 스테이지 카드 렌더링
// ============================================================

function init() {
  generateStars();
  renderHeader();
  renderStages();
}

function generateStars() {
  const container = document.getElementById('stars');
  for (let i = 0; i < 80; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    s.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      width: ${Math.random() * 2.5 + 0.5}px;
      height: ${Math.random() * 2.5 + 0.5}px;
      animation-delay: ${Math.random() * 4}s;
      animation-duration: ${2 + Math.random() * 3}s;
    `;
    container.appendChild(s);
  }
}

function renderHeader() {
  const xp = getTotalXp();
  const title = getCurrentTitle(xp);
  document.getElementById('total-xp').textContent = xp;
  document.getElementById('player-title').textContent = title;

  const pct = getKingdomProgress();
  document.getElementById('kingdom-progress').style.width = pct + '%';
  document.getElementById('kingdom-pct').textContent = pct + '%';
}

function renderStages() {
  const container = document.getElementById('stages-container');
  const p = loadProgress();

  STAGES.forEach((stage, idx) => {
    const unlocked = isStageUnlocked(stage.id);
    const sp = p.stages[stage.id] || {};
    const cleared = sp.cleared || false;
    const completedCount = (sp.completed || []).length;
    const totalQuests = stage.quests.length;

    const card = document.createElement('div');
    card.className = `stage-card ${cleared ? 'cleared' : ''} ${!unlocked ? 'locked' : ''}`;
    card.style.setProperty('--stage-color', stage.color);
    card.style.setProperty('--stage-bg', stage.bgColor);

    const progressPct = unlocked ? Math.round((completedCount / totalQuests) * 100) : 0;

    card.innerHTML = `
      <div class="card-glow"></div>
      <div class="card-top">
        <div class="card-emoji">${stage.emoji}</div>
        <div class="card-status">
          ${cleared
            ? '<span class="badge badge-done">✅ 완료</span>'
            : unlocked
              ? '<span class="badge badge-active">진행 중</span>'
              : '<span class="badge badge-lock">🔒 잠김</span>'
          }
        </div>
      </div>
      <div class="card-body">
        <div class="card-num">구역 ${idx + 1}</div>
        <div class="card-name">${stage.name}</div>
        <div class="card-sub">${stage.subtitle}</div>
        <div class="card-concepts">
          ${stage.concepts.map(c => `<span class="concept-tag">${c}</span>`).join('')}
        </div>
        ${unlocked ? `
          <div class="card-progress">
            <div class="cp-bar"><div class="cp-fill" style="width:${progressPct}%;background:${stage.color}"></div></div>
            <div class="cp-label">${completedCount} / ${totalQuests} 퀘스트</div>
          </div>
        ` : ''}
      </div>
      <div class="card-footer">
        ${unlocked
          ? `<a href="stages/stage${idx + 1}.html" class="enter-btn" style="background:${stage.color}">
              ${cleared ? '다시 도전 →' : '퀘스트 시작 →'}
            </a>`
          : `<div class="locked-msg">이전 구역을 클리어하면 열립니다</div>`
        }
        <div class="xp-label">+${stage.xpReward} XP</div>
      </div>
    `;

    if (unlocked) {
      card.style.cursor = 'pointer';
      card.querySelector('.enter-btn').addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }

    container.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', init);
