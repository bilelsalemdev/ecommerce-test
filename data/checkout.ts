import { CheckoutInfo } from '../types';

// Valid checkout information
export const ValidCheckoutInfo: CheckoutInfo[] = [
  {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345',
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    postalCode: '90210',
  },
  {
    firstName: 'Test',
    lastName: 'User',
    postalCode: '00000',
  },
];

// Invalid checkout information for negative testing
export const InvalidCheckoutInfo = {
  emptyFirstName: {
    firstName: '',
    lastName: 'Doe',
    postalCode: '12345',
  },
  emptyLastName: {
    firstName: 'John',
    lastName: '',
    postalCode: '12345',
  },
  emptyPostalCode: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '',
  },
  allEmpty: {
    firstName: '',
    lastName: '',
    postalCode: '',
  },
  whitespaceFirstName: {
    firstName: '   ',
    lastName: 'Doe',
    postalCode: '12345',
  },
  whitespaceLastName: {
    firstName: 'John',
    lastName: '   ',
    postalCode: '12345',
  },
  whitespacePostalCode: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '   ',
  },
};

// Edge case checkout information
export const EdgeCaseCheckoutInfo = {
  veryLongFirstName: {
    firstName: 'A'.repeat(100),
    lastName: 'Doe',
    postalCode: '12345',
  },
  veryLongLastName: {
    firstName: 'John',
    lastName: 'B'.repeat(100),
    postalCode: '12345',
  },
  veryLongPostalCode: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '1'.repeat(50),
  },
  specialCharactersInName: {
    firstName: "O'Brien",
    lastName: 'Smith-Jones',
    postalCode: '12345',
  },
  numbersInName: {
    firstName: 'John123',
    lastName: 'Doe456',
    postalCode: '12345',
  },
  unicodeCharacters: {
    firstName: 'José',
    lastName: 'Müller',
    postalCode: '12345',
  },
  alphanumericPostalCode: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: 'AB12 3CD',
  },
  singleCharacter: {
    firstName: 'J',
    lastName: 'D',
    postalCode: '1',
  },
  xssAttempt: {
    firstName: '<script>alert("xss")</script>',
    lastName: '<img src=x onerror=alert("xss")>',
    postalCode: '12345',
  },
  sqlInjection: {
    firstName: "'; DROP TABLE users; --",
    lastName: '1=1; --',
    postalCode: '12345',
  },
};

// Default checkout info for quick tests
export const DefaultCheckoutInfo: CheckoutInfo = ValidCheckoutInfo[0];

export default {
  ValidCheckoutInfo,
  InvalidCheckoutInfo,
  EdgeCaseCheckoutInfo,
  DefaultCheckoutInfo,
};
