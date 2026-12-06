(() => {
  'use strict';
  const form = document.getElementById('score-form');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const languageMax = document.getElementById('field').value === 'office' ? 60 : 40;
    const multiplier = languageMax === 60 ? 2 : 3;
    const toeic = Number(document.getElementById('toeic').value);
    const raw = Number(document.getElementById('general').value) + Number(document.getElementById('rail').value);
    const language = Math.min(toeic / 850, 1) * languageMax;
    const certificate = raw * multiplier;
    document.getElementById('score').textContent = (language + certificate).toFixed(2) + '점 / 100점 (가산점 제외)';
    document.getElementById('breakdown').textContent = '어학 ' + language.toFixed(2) + '점 + 자격증 ' + certificate.toFixed(2) + '점 · 공식 소수점 처리 방식 확정 전 참고값';
  });
  form.addEventListener('input', () => {
    document.getElementById('score').textContent = '입력값이 변경되었습니다. 다시 계산해 주세요.';
    document.getElementById('breakdown').textContent = '인정 자격증 조합과 유효기간은 최종 공고에서 확인하세요.';
  });
})();
