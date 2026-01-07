import http from 'k6/http';
import { check, sleep } from 'k6';

// Stress Test Configuration
export const options = {
  stages: [
    { duration: '5s', target: 10 },
    { duration: '5s', target: 100 },
    { duration: '5s', target: 1000 },
    { duration: '5s', target: 10000 },
    { duration: '5s', target: 1000 },
    { duration: '5s', target: 100 },
    { duration: '5s', target: 10 },
    { duration: '5s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],
  },
};

export default function () {
  const res = http.get('http://localhost:3000/zWaokc7');

  const status = 200;
  const key = `status was ${status}`;
  check(res, {
    [key]: (r) => r.status == status,
  });
  sleep(1);
}
