const normalize = (val, min, max) => {
  return max === min ? 1 : (val - min) / (max - min);
};

const computeScore = (car, params, minMileage, maxMileage) => {
  const budget = Number(params.budget);
  const budgetFit = budget ? (budget - car.price) / budget : 1;

  const safetyFit = car.safetyRating / 5;

  const mileageFit = normalize(car.mileage, minMileage, maxMileage);

  const ratingFit = car.avgRating / 5;

  let featureFit = 1;
  if (params.features) {
    const requestedFeatures = Array.isArray(params.features)
      ? params.features
      : params.features.split(',').filter(Boolean);

    if (requestedFeatures.length > 0) {
      let matched = 0;
      requestedFeatures.forEach((feat) => {
        const key = feat.toLowerCase();
        // Handle Mongoose Map vs standard object conversion
        const specsObj = car.specs instanceof Map ? Object.fromEntries(car.specs) : car.specs;
        const val = specsObj && specsObj[key];
        if (val && val.toLowerCase().includes('yes')) {
          matched++;
        }
      });
      featureFit = matched / requestedFeatures.length;
    }
  }

  const finalScore =
    (budgetFit * 0.35) +
    (safetyFit * 0.25) +
    (mileageFit * 0.20) +
    (ratingFit * 0.12) +
    (featureFit * 0.08);

  return Math.max(0, Math.min(1, parseFloat(finalScore.toFixed(2))));
};

module.exports = { computeScore };
