import { User, UserType } from '../types';

export const Users: Record<UserType, User> = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
    type: 'standard',
    description: 'Normal user - everything works correctly',
  },
  locked_out: {
    username: 'locked_out_user',
    password: 'secret_sauce',
    type: 'locked_out',
    description: 'Cannot login - returns error message',
  },
  problem: {
    username: 'problem_user',
    password: 'secret_sauce',
    type: 'problem',
    description: 'Intentional bugs: wrong images, broken filters, form glitches',
  },
  performance_glitch: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
    type: 'performance_glitch',
    description: 'Slow responses but functional',
  },
  error: {
    username: 'error_user',
    password: 'secret_sauce',
    type: 'error',
    description: 'Triggers error states',
  },
  visual: {
    username: 'visual_user',
    password: 'secret_sauce',
    type: 'visual',
    description: 'Visual/UI bugs',
  },
};

// Invalid credentials for negative testing
export const InvalidCredentials = {
  wrongUsername: {
    username: 'invalid_user',
    password: 'secret_sauce',
  },
  wrongPassword: {
    username: 'standard_user',
    password: 'wrong_password',
  },
  bothWrong: {
    username: 'invalid_user',
    password: 'wrong_password',
  },
  emptyUsername: {
    username: '',
    password: 'secret_sauce',
  },
  emptyPassword: {
    username: 'standard_user',
    password: '',
  },
  bothEmpty: {
    username: '',
    password: '',
  },
  specialCharacters: {
    username: '<script>alert("xss")</script>',
    password: "'; DROP TABLE users; --",
  },
  veryLongInput: {
    username: 'a'.repeat(1000),
    password: 'b'.repeat(1000),
  },
  whitespaceOnly: {
    username: '   ',
    password: '   ',
  },
  unicodeCharacters: {
    username: '用户名',
    password: '密码123',
  },
};

export const DEFAULT_PASSWORD = 'secret_sauce';

export default Users;
