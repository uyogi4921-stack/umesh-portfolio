import portfolioData from '../data/portfolio.json';
import type { Portfolio } from '../types/portfolio';

const portfolio: Portfolio = portfolioData;

/**
 * Single typed access point for all portfolio content.
 * Edit src/data/portfolio.json to change what the site displays.
 */
export function usePortfolio(): Portfolio {
  return portfolio;
}
