import { NextRequest, NextResponse } from 'next/server';
import { getLicitaciones } from '@/lib/mercadopublico';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const fecha = searchParams.get('fecha') ?? '';
  const estado = searchParams.get('estado') ?? 'vigente';

  try {
    const data = await getLicitaciones(fecha, estado);
    return NextResponse.json(data);
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'No se pudo conectar con la API de Mercado Público.';
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
