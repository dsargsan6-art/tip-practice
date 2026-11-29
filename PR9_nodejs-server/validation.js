// validation.js
function validateTaskDraft(draft) {
  const errors = [];
  if (typeof draft !== 'object' || draft === null) {
    errors.push('Тело запроса должно быть JSON-объектом');
    return errors;
  }
  if (typeof draft.title !== 'string') {
    errors.push('Поле title обязательно и должно быть строкой');
  } else if (draft.title.trim() === '') {
    errors.push('Поле title не должно быть пустым');
  }
  return errors;
}

module.exports = { validateTaskDraft };
