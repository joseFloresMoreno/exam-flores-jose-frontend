import { NextRequest, NextResponse } from 'next/server';
import { getProveedor } from '@/lib/mercadopublico';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rut = searchParams.get('rut') ?? '';

  try {
    const data = await getProveedor(rut);
    return NextResponse.json(data);
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'No se pudo consultar el proveedor.';
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
