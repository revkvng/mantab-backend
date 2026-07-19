import { calculateQuoteAmount } from './quote-pricing';

const base = {
  containerType: 'Standard 20ft' as const,
  weight: 0,
  insurance: false,
  customsClearance: false,
  doorToDoor: false,
};

describe('calculateQuoteAmount', () => {
  it('prices a bare 20ft container at the base rate', () => {
    expect(calculateQuoteAmount(base)).toBe(500);
  });

  it('charges more for 40ft containers', () => {
    expect(calculateQuoteAmount({ ...base, containerType: 'Standard 40ft' })).toBe(1000);
    expect(calculateQuoteAmount({ ...base, containerType: 'Refrigerated 40ft' })).toBe(1000);
  });

  it('adds each optional service', () => {
    expect(calculateQuoteAmount({ ...base, insurance: true })).toBe(600);
    expect(calculateQuoteAmount({ ...base, customsClearance: true })).toBe(700);
    expect(calculateQuoteAmount({ ...base, doorToDoor: true })).toBe(800);
  });

  it('charges 0.1 per kg', () => {
    expect(calculateQuoteAmount({ ...base, weight: 2500 })).toBe(750);
  });

  it('combines container, services and weight', () => {
    expect(
      calculateQuoteAmount({
        containerType: 'Standard 40ft',
        weight: 1200,
        insurance: true,
        customsClearance: true,
        doorToDoor: true,
      }),
    ).toBe(1000 + 100 + 200 + 300 + 120);
  });

  it('rounds to the cent rather than leaving float dust', () => {
    // 0.1 * 3 === 0.30000000000000004 in IEEE 754.
    expect(calculateQuoteAmount({ ...base, weight: 3 })).toBe(500.3);
  });
});
