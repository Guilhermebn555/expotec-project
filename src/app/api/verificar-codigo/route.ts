'use server'

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const CODIGO_SECRETO = process.env.CODIGO_ACESSO_FIXO
const tokenAcesso = process.env.TOKEN_ACESSO;

export async function POST(request: Request) {
  const { enteredPin } = await request.json();

  if (enteredPin === CODIGO_SECRETO) {

    if (typeof tokenAcesso === 'string') {
      cookies().set('auth_token', tokenAcesso, {
        httpOnly: true,
        secure: true,
        maxAge: 60 * 60 * 24 * 5,
        path: '/',
      });
    } else {
      return NextResponse.json({ success: false, message: 'Token de acesso não configurado' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Acesso concedido' }, { status: 200 });
  } else {
    return NextResponse.json({ success: false, message: 'Código inválido' }, { status: 401 });
  }
}