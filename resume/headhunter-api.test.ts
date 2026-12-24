import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { HeadHunterAPI } from './src/headhunter/headhunter';

// Fake values only: the adapter stub below keeps every request off the network.
const token = 'fake-token';
const resumeId = 'fake-resume-id';
const defaultUserAgent =
  'my-cloud-resume (https://github.com/spigell/my-cloud-resume)';

function stubAdapter(api: HeadHunterAPI, status: number) {
  const requests: InternalAxiosRequestConfig[] = [];
  const instance = (api as unknown as { axiosInstance: AxiosInstance })
    .axiosInstance;
  instance.defaults.adapter = async (config) => {
    requests.push(config);
    return { data: '', status, statusText: '', headers: {}, config };
  };
  return requests;
}

test('updateResume sends an authenticated PUT to the resume endpoint', async () => {
  const api = new HeadHunterAPI(token);
  const requests = stubAdapter(api, 204);
  const data = JSON.stringify({ title: 'Example title' });

  const status = await api.updateResume(resumeId, data);

  assert.equal(status, 204);
  assert.equal(requests.length, 1);
  const [request] = requests;
  assert.equal(request.method, 'put');
  assert.equal(request.baseURL, 'https://api.hh.ru');
  assert.equal(request.url, `/resumes/${resumeId}`);
  assert.equal(request.timeout, 5000);
  assert.equal(request.data, data);
  assert.equal(request.headers.get('Authorization'), `Bearer ${token}`);
  assert.equal(request.headers.get('HH-User-Agent'), defaultUserAgent);
  assert.equal(request.headers.get('Content-Type'), 'application/json');
});

test('updateResume uses a custom HH-User-Agent and returns its status', async () => {
  const userAgent = 'example-agent (person@example.com)';
  const api = new HeadHunterAPI(token, userAgent);
  const requests = stubAdapter(api, 200);

  const status = await api.updateResume(resumeId, '{}');

  assert.equal(status, 200);
  assert.equal(requests[0].headers.get('HH-User-Agent'), userAgent);
});
