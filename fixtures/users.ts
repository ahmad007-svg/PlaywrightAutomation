/**
 * Test data for the SauceDemo demo shop.
 * These are public demo credentials published on saucedemo.com —
 * never put real credentials in a repository like this.
 */
export const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
} as const;

export const checkoutInfo = {
  firstName: 'Ahmad',
  lastName: 'Raza',
  postalCode: '08001',
} as const;
