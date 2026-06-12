const buildFilterQuery = (params) => {
  const query = {};

  if (params.budget) {
    query.price = { $lte: Number(params.budget) };
  }

  if (params.fuelTypes) {
    const fuels = Array.isArray(params.fuelTypes)
      ? params.fuelTypes
      : params.fuelTypes.split(',').filter(Boolean);
    if (fuels.length > 0) {
      query.fuelType = { $in: fuels };
    }
  }

  if (params.segments) {
    const segs = Array.isArray(params.segments)
      ? params.segments
      : params.segments.split(',').filter(Boolean);
    if (segs.length > 0) {
      query.segment = { $in: segs };
    }
  }

  if (params.seats) {
    query.seats = { $gte: Number(params.seats) };
  }

  if (params.transmission && params.transmission !== 'Any') {
    query.transmission = params.transmission;
  }

  return query;
};

module.exports = { buildFilterQuery };
