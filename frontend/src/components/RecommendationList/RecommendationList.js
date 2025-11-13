import React from 'react';

function RecommendationList({ recommendations }) {
  if (recommendations.length === 0) {
    return (
      <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow-md">
        <h2 className="text-lg font-bold mb-4">Lista de Recomendações:</h2>
        <p className="text-gray-500 text-center py-8">
          Nenhuma recomendação encontrada. Selecione suas preferências e
          funcionalidades para receber recomendações personalizadas.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-lg font-bold mb-4">Lista de Recomendações:</h2>
      <div className="space-y-4">
        {recommendations.map((recommendation, index) => (
          <div
            key={recommendation.id || index}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <h3 className="text-xl font-semibold text-blue-600 mb-2">
              {recommendation.name}
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              <span className="font-medium">Categoria:</span>{' '}
              {recommendation.category}
            </p>

            {recommendation.preferences &&
              recommendation.preferences.length > 0 && (
                <div className="mb-3">
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    Preferências:
                  </p>
                  <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                    {recommendation.preferences.map((preference, prefIndex) => (
                      <li key={prefIndex}>{preference}</li>
                    ))}
                  </ul>
                </div>
              )}

            {recommendation.features && recommendation.features.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">
                  Funcionalidades:
                </p>
                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                  {recommendation.features.map((feature, featIndex) => (
                    <li key={featIndex}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecommendationList;
