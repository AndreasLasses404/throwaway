function validate(list) {
  if (!Array.isArray(list)) {
    throw new TypeError('Expected an array');
  }
  if (list.length === 0) {
    throw new TypeError('Expected a non-empty array');
  }
}

export function max(list) {
  validate(list);
  let result = list[0];
  for (let i = 1; i < list.length; i++) {
    if (list[i] > result) result = list[i];
  }
  return result;
}

export function min(list) {
  validate(list);
  let result = list[0];
  for (let i = 1; i < list.length; i++) {
    if (list[i] < result) result = list[i];
  }
  return result;
}
