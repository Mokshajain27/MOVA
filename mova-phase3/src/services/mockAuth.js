// DEMO ONLY. This is not authentication and provides no security: the code is
// fixed and every check runs in the browser. Replace with server-side OTP.
import { users, DEMO_OTP } from '../data/mockData';

const wait = (ms = 600) => new Promise((r) => setTimeout(r, ms));
const find = (email) => users.find((u) => u.email === email.trim().toLowerCase());

export async function requestOtp(email) {
  await wait();
  if (!find(email)) throw new Error('No demo account for this email. Pick one of the demo accounts below.');
}

export async function verifyOtp(email, otp) {
  await wait();
  if (otp !== DEMO_OTP) throw new Error('Incorrect code. Please try again.');
  return find(email);
}
