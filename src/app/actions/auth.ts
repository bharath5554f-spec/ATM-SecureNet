'use server';

import { findAccount, updateAccount, sessions } from '@/lib/db';
import { generateSecureOtp } from '@/ai/flows/generate-secure-otp';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function loginAction(formData: FormData) {
  const cardNumber = formData.get('cardNumber') as string;
  const pin = formData.get('pin') as string;

  if (!cardNumber || !pin) {
    return { error: "Please fill in all fields." };
  }

  // Frontend-like validation reinforcement on backend
  if (!/^\d{16}$/.test(cardNumber)) {
    return { error: "Invalid card number format." };
  }
  if (!/^\d{4}$/.test(pin)) {
    return { error: "Invalid PIN format." };
  }

  const account = await findAccount(cardNumber);

  if (!account) {
    return { error: "Account not found." };
  }

  if (account.isLocked) {
    return { error: "This account is locked due to too many failed attempts." };
  }

  // PIN check (Simulated secure verification)
  if (account.pin !== pin) {
    const newAttempts = account.attempts + 1;
    const isLocked = newAttempts >= 3;
    await updateAccount(cardNumber, { attempts: newAttempts, isLocked });

    if (isLocked) {
      return { error: "Account locked after 3 failed attempts." };
    }
    return { error: `Invalid credentials. Attempt ${newAttempts}/3.` };
  }

  // Success: Reset attempts and generate OTP
  await updateAccount(cardNumber, { attempts: 0 });
  const { otp } = await generateSecureOtp({});
  await updateAccount(cardNumber, { activeOtp: otp });

  // Store temporary state for OTP verification in a cookie (not a real session yet)
  (await cookies()).set('pending_card', cardNumber, { maxAge: 300, httpOnly: true, secure: true });
  
  redirect('/otp');
}

export async function verifyOtpAction(formData: FormData) {
  const otp = formData.get('otp') as string;
  const cardNumber = (await cookies()).get('pending_card')?.value;

  if (!cardNumber) {
    redirect('/');
  }

  const account = await findAccount(cardNumber);

  if (!account || !account.activeOtp) {
    return { error: "Authentication session expired. Please login again." };
  }

  if (account.activeOtp === otp) {
    // Clear OTP and create real session
    await updateAccount(cardNumber, { activeOtp: undefined });
    const sessionId = Math.random().toString(36).substring(2);
    sessions.set(sessionId, { cardNumber, expires: Date.now() + 3600000 });
    
    (await cookies()).set('atm_session', sessionId, { maxAge: 3600, httpOnly: true, secure: true });
    (await cookies()).delete('pending_card');
    
    redirect('/dashboard');
  } else {
    return { error: "Invalid OTP. Please try again." };
  }
}

export async function logoutAction() {
  const sessionId = (await cookies()).get('atm_session')?.value;
  if (sessionId) {
    sessions.delete(sessionId);
  }
  (await cookies()).delete('atm_session');
  redirect('/');
}

export async function getSessionAccount() {
  const sessionId = (await cookies()).get('atm_session')?.value;
  if (!sessionId) return null;
  
  const session = sessions.get(sessionId);
  if (!session || session.expires < Date.now()) {
    sessions.delete(sessionId);
    return null;
  }

  return await findAccount(session.cardNumber);
}