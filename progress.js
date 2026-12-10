(function(root){
  function isAcademyComplete(completedIds, lessonIds) {
    if (!Array.isArray(lessonIds) || lessonIds.length === 0 || !Array.isArray(completedIds)) return false;
    const completed = new Set(completedIds);
    return lessonIds.every(id => completed.has(id));
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { isAcademyComplete };
  if (root) root.isAcademyComplete = isAcademyComplete;
})(typeof window !== 'undefined' ? window : globalThis);
