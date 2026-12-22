import { afterEach, describe, expect, it } from 'vitest';
import { DROP_OLD_PERSONAL_PARAM } from './oldPersonalLinks';

const open = (address) => {
  window.history.replaceState(null, '', address);
  new Function(DROP_OLD_PERSONAL_PARAM)();
  return window.location.pathname + window.location.search + window.location.hash;
};

describe('old personal links', () => {
  afterEach(() => window.history.replaceState(null, '', '/'));

  it('takes the personal parameter out and keeps the rest', () => {
    expect(
      open('/uk/autumn-budget-2025?tab=personal&personal=eyJhIjoxfQ%3D%3D&year=2027#results'),
    ).toBe('/uk/autumn-budget-2025?tab=personal&year=2027#results');
  });

  it('leaves no question mark when nothing else is there', () => {
    expect(open('/uk/autumn-budget-2025?personal=abc')).toBe('/uk/autumn-budget-2025');
  });

  it('takes out every copy', () => {
    expect(open('/?personal=a&policies=x&personal=b')).toBe('/?policies=x');
  });

  it('leaves other addresses alone', () => {
    expect(open('/?tab=personal&policies=a%2Cb#top')).toBe('/?tab=personal&policies=a%2Cb#top');
  });
});
