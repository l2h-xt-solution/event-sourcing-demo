import request from 'supertest';

describe('APIs Sign-In /auth/signin', () => {
  const baseUrl = process.env.BASE_URL || '';
  const endpoint = `v1/auth/signin`;

  it('Should response bad-request error object with status 400 if not send username', async () => {
    const response = await request(baseUrl)
      .post(endpoint)
      .send({ password: '8cwXc@}8Hg!A' })
      .expect(400);

    const { status, message, path, traceId, timestamp } = response.body;

    expect(status).toEqual('BADREQUEST');
    expect(message).toEqual('username is required');
    expect(path).toEqual('/api/v1/auth/logout');
    expect(traceId).toBeDefined();
    expect(timestamp).toBeDefined();
  });

  it('Should response bad-request error object with status 400 if not send password', async () => {
    const response = await request(baseUrl)
      .post(endpoint)
      .send({ username: 'hoang1' })
      .expect(400);

    const { status, message, path, traceId, timestamp } = response.body;

    expect(status).toEqual('BADREQUEST');
    expect(message).toEqual('password is required');
    expect(path).toEqual('/api/v1/auth/logout');
    expect(traceId).toBeDefined();
    expect(timestamp).toBeDefined();
  });

  it('Should response bad-request error object with status 400 if not send username and password', async () => {
    const response = await request(baseUrl).post(endpoint).send({}).expect(400);

    const { status, message, path, traceId, timestamp } = response.body;

    expect(status).toEqual('BADREQUEST');
    expect(message).toEqual('username is required');
    expect(path).toEqual('/api/v1/auth/logout');
    expect(traceId).toBeDefined();
    expect(timestamp).toBeDefined();
  });

  it('Should response unauthorized error object with status 400 if username is not exists', async () => {
    const response = await request(baseUrl)
      .post(endpoint)
      .send({ username: 'hoang1', password: '8cwXc@}8Hg!A' })
      .expect(400);

    const { status, message, path, traceId, timestamp } = response.body;

    expect(status).toEqual('UNAUTHORIZED');
    expect(message).toEqual('User does not exists');
    expect(path).toEqual('/api/v1/auth/logout');
    expect(traceId).toBeDefined();
    expect(timestamp).toBeDefined();
  });

  it('Should response unauthorized error object with status 400 if password is incorrect', async () => {
    const response = await request(baseUrl)
      .post(endpoint)
      .send({ username: 'hoang1', password: '8cwXc@}8Hg!A' })
      .expect(400);

    const { status, message, path, traceId, timestamp } = response.body;

    expect(status).toEqual('UNAUTHORIZED');
    expect(message).toEqual('Password is incorrect');
    expect(path).toEqual('/api/v1/auth/logout');
    expect(traceId).toBeDefined();
    expect(timestamp).toBeDefined();
  });

  it('Should response successfully object with status 200 if username and password is correct', async () => {
    const response = await request(baseUrl)
      .post(endpoint)
      .send({ username: 'hoang1', password: '8cwXc@}8Hg!A' })
      .expect(200);

    const { status, message, path, traceId, timestamp } = response.body;

    expect(status).toEqual('UNAUTHORIZED');
    expect(message).toEqual('Password is incorrect');
    expect(path).toEqual('/api/v1/auth/logout');
    expect(traceId).toBeDefined();
    expect(timestamp).toBeDefined();
  });
});
