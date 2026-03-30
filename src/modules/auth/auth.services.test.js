const { registerUser } = require('./auth.services');
const bcrypt = require('bcrypt');
const { findUserEmail, createUser } = require('../users/user.repository');

jest.mock('../users/user.repository');
jest.mock('bcrypt');

describe('auth service - registerUser', () => {
  test('deberia registrar un usuario correctamente', async () => {
    //mocks
    findUserEmail.mockResolvedValue(null);
    bcrypt.hash.mockResolvedValue('hashedPassword');
    createUser.mockResolvedValue({
      id: 1,
      email: 'test@email.com',
      name: 'test_name',
    });

    const result = await registerUser({
      email: 'test@email.com',
      name: 'test_name',
      password: '123',
    });

    expect(result.user).toMatchObject({ id: 1, name: 'test_name' });
    expect(result.user.name).toBe('test_name');
    expect(createUser).toHaveBeenCalledWith(
      expect.objectContaining({
        email: 'test@email.com',
        name: 'test_name',
        password: expect.any(String),
      }),
    );
  });
});
