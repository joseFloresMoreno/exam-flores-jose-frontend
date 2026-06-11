import { NextRequest, NextResponse } from 'next/server';
import { getLicitacionDetalle } from '@/lib/mercadopublico';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ codigo: string }> }
) {
  const { codigo } = await params;

  try {
    const data = await getLicitacionDetalle(codigo);
    return NextResponse.json(data);
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'No se pudo obtener el detalle de la licitación.';
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
