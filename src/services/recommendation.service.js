const calculateProductScore = (
  product,
  selectedPreferences,
  selectedFeatures
) => {
  let score = 0;

  selectedPreferences.forEach((preference) => {
    if (product.preferences.includes(preference)) {
      score += 1;
    }
  });

  selectedFeatures.forEach((feature) => {
    if (product.features.includes(feature)) {
      score += 1;
    }
  });

  return score;
};

const getMatchingProducts = (
  products,
  selectedPreferences,
  selectedFeatures
) => {
  return products
    .map((product) => ({
      product,
      score: calculateProductScore(
        product,
        selectedPreferences,
        selectedFeatures
      ),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return 0;
    });
};

const getRecommendations = (
  formData = {
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: '',
  },
  products = []
) => {
  const {
    selectedPreferences = [],
    selectedFeatures = [],
    selectedRecommendationType = '',
  } = formData;

  if (
    !products.length ||
    (!selectedPreferences.length && !selectedFeatures.length)
  ) {
    return [];
  }

  const matchingProducts = getMatchingProducts(
    products,
    selectedPreferences,
    selectedFeatures
  );

  if (!matchingProducts.length) {
    return [];
  }

  if (selectedRecommendationType === 'SingleProduct') {
    return [matchingProducts[0].product];
  }

  return matchingProducts.map(({ product }) => product);
};

const recommendationService = {
  getRecommendations,
};

export default recommendationService;
