// ============================================================
//  진행상황 관리 — localStorage 기반
// ============================================================

const STORAGE_KEY = 'ratio_kingdom_v1';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return JSON.parse(raw);
  } catch {
    return defaultProgress();
  }
}

function defaultProgress() {
  return {
    xp: 0,
    stages: {}
  };
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function getStageProgress(stageId) {
  const p = loadProgress();
  return p.stages[stageId] || { completed: [], cleared: false };
}

function markQuestDone(stageId, questId, correct) {
  const p = loadProgress();
  if (!p.stages[stageId]) p.stages[stageId] = { completed: [], cleared: false };
  if (!p.stages[stageId].completed.includes(questId)) {
    p.stages[stageId].completed.push(questId);
  }
  saveProgress(p);
}

function markStageCleared(stageId, xpReward) {
  const p = loadProgress();
  if (!p.stages[stageId]) p.stages[stageId] = { completed: [], cleared: false };
  if (!p.stages[stageId].cleared) {
    p.stages[stageId].cleared = true;
    p.xp = (p.xp || 0) + xpReward;
    // 다음 스테이지 잠금 해제
    const stageIdx = STAGES.findIndex(s => s.id === stageId);
    if (stageIdx >= 0 && stageIdx + 1 < STAGES.length) {
      const nextId = STAGES[stageIdx + 1].id;
      if (!p.stages[nextId]) p.stages[nextId] = { completed: [], cleared: false };
      p.stages[nextId].unlocked = true;
    }
  }
  saveProgress(p);
  return p.xp;
}

function isStageUnlocked(stageId) {
  const stage = STAGES.find(s => s.id === stageId);
  if (!stage) return false;
  if (!stage.locked) return true; // stage1
  const p = loadProgress();
  return !!(p.stages[stageId] && p.stages[stageId].unlocked);
}

function getTotalXp() {
  return loadProgress().xp || 0;
}

function getCurrentTitle(xp) {
  let current = TITLES[0];
  for (const t of TITLES) {
    if (xp >= t.minXp) current = t;
  }
  return current.title;
}

function resetProgress() {
  if (confirm('모든 진행상황을 초기화할까요?')) {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  }
}

function getKingdomProgress() {
  const p = loadProgress();
  const cleared = STAGES.filter(s => p.stages[s.id] && p.stages[s.id].cleared).length;
  return Math.round((cleared / STAGES.length) * 100);
}
