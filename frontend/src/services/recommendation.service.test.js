import mockProducts from '../mocks/mockProducts';
import recommendationService from './recommendation.service';

describe('recommendationService', () => {
  describe('getRecommendations - SingleProduct', () => {
    test('Retorna recomendação correta para SingleProduct com base nas preferências selecionadas', () => {
      const formData = {
        selectedPreferences: ['Integração com chatbots'],
        selectedFeatures: ['Chat ao vivo e mensagens automatizadas'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Retorna apenas um produto para SingleProduct com mais de um produto de match', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Automação de marketing',
        ],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
        ],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Station Marketing');
    });

    test('Retorna o último match em caso de empate para SingleProduct', () => {
      const formData = {
        selectedPreferences: [
          'Automação de marketing',
          'Integração com chatbots',
        ],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Retorna array vazio quando não há produtos correspondentes para SingleProduct', () => {
      const formData = {
        selectedPreferences: ['Preferência inexistente'],
        selectedFeatures: ['Feature inexistente'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(0);
    });

    test('Retorna array vazio quando não há preferências nem features selecionadas para SingleProduct', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(0);
    });
  });

  describe('getRecommendations - MultipleProducts', () => {
    test('Retorna recomendações corretas para MultipleProducts com base nas preferências selecionadas', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
          'Automação de marketing',
        ],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(2);
      expect(recommendations.map((product) => product.name)).toEqual([
        'RD Station CRM',
        'RD Station Marketing',
      ]);
    });

    test('Retorna todos os produtos que correspondem para MultipleProducts', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Automação de marketing',
          'Integração com chatbots',
        ],
        selectedFeatures: [
          'Rastreamento de interações com clientes',
          'Rastreamento de comportamento do usuário',
          'Chat ao vivo e mensagens automatizadas',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations.length).toBeGreaterThanOrEqual(2);
      expect(recommendations.map((product) => product.name)).toContain(
        'RD Station CRM'
      );
      expect(recommendations.map((product) => product.name)).toContain(
        'RD Station Marketing'
      );
      expect(recommendations.map((product) => product.name)).toContain(
        'RD Conversas'
      );
    });

    test('Retorna array vazio quando não há produtos correspondentes para MultipleProducts', () => {
      const formData = {
        selectedPreferences: ['Preferência inexistente'],
        selectedFeatures: ['Feature inexistente'],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(0);
    });
  });

  describe('getRecommendations - Casos de borda', () => {
    test('Retorna array vazio quando produtos está vazio', () => {
      const formData = {
        selectedPreferences: ['Automação de marketing'],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        []
      );

      expect(recommendations).toHaveLength(0);
    });

    test('Retorna array vazio quando formData está vazio', () => {
      const recommendations = recommendationService.getRecommendations(
        {},
        mockProducts
      );

      expect(recommendations).toHaveLength(0);
    });

    test('Retorna array vazio quando formData é undefined', () => {
      const recommendations = recommendationService.getRecommendations(
        undefined,
        mockProducts
      );

      expect(recommendations).toHaveLength(0);
    });

    test('Funciona apenas com preferências selecionadas (sem features)', () => {
      const formData = {
        selectedPreferences: ['Integração com chatbots'],
        selectedFeatures: [],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Funciona apenas com features selecionadas (sem preferências)', () => {
      const formData = {
        selectedPreferences: [],
        selectedFeatures: ['Chat ao vivo e mensagens automatizadas'],
        selectedRecommendationType: 'SingleProduct',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations).toHaveLength(1);
      expect(recommendations[0].name).toBe('RD Conversas');
    });

    test('Ordena produtos por score (maior score primeiro) para MultipleProducts', () => {
      const formData = {
        selectedPreferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
        ],
        selectedFeatures: [
          'Gestão de leads e oportunidades',
          'Rastreamento de interações com clientes',
        ],
        selectedRecommendationType: 'MultipleProducts',
      };

      const recommendations = recommendationService.getRecommendations(
        formData,
        mockProducts
      );

      expect(recommendations[0].name).toBe('RD Station CRM');
    });
  });
});
