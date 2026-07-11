export const createBatches = (rows, batchSize = 50) => {
  const batches = [];

  for (let i = 0; i < rows.length; i += batchSize) {
    batches.push(rows.slice(i, i + batchSize));
  }

  return batches;
};