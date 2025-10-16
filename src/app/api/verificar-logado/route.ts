'use server'

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const tokenAcesso = process.env.TOKEN_ACESSO;

export async function POST(request: Request) {
  if (tokenAcesso) {
    const cookieStore = cookies();
    const authToken = cookieStore.get('auth_token');
    if (authToken && authToken.value == tokenAcesso) {
      return NextResponse.json({ loggedIn: true }, { status: 200 });
    } else {
      return NextResponse.json({ loggedIn: false }, { status: 401 });
    }
  } else {
    return NextResponse.json({ success: false, message: 'Código inválido' }, { status: 401 });
  }
}