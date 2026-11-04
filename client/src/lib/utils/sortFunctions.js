 function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } }// sort by date
export const sortByDate = (
  array,
) => {
  return array.sort(
    (a, b) =>
      new Date(_nullishCoalesce(b.data.date, () => ( 0))).valueOf() -
      new Date(_nullishCoalesce(a.data.date, () => ( 0))).valueOf(),
  );
};

// sort by weight
export const sortByWeight = (
  array,
) => {
  const withWeight = array.filter((item) => item.data.weight !== undefined);
  const withoutWeight = array.filter((item) => item.data.weight === undefined);
  const sortedWeightedArray = withWeight.sort(
    (a, b) => (_nullishCoalesce(a.data.weight, () => ( 0))) - (_nullishCoalesce(b.data.weight, () => ( 0))),
  );
  return [...new Set([...sortedWeightedArray, ...withoutWeight])];
};
