const BASE = 'https://api.mercadopublico.cl/servicios/v1';
const TICKET = process.env.MERCADOPUBLICO_TICKET!;

export interface LicitacionListado {
  CodigoExterno: string;
  Nombre: string;
  CodigoEstado: number;
  Estado?: string;
  FechaCierre: string;
}

export interface Comprador {
  CodigoOrganismo: string;
  NombreOrganismo: string;
  RutUnidad: string;
  CodigoUnidad: string;
  NombreUnidad: string;
  DireccionUnidad: string;
  ComunaUnidad: string;
  RegionUnidad: string;
}

export interface ItemAdjudicacion {
  RutProveedor: string;
  NombreProveedor: string;
  Cantidad: number;
  MontoUnitario: number;
}

export interface Item {
  Correlativo: number;
  CodigoProducto: string;
  CodigoCategoria: string;
  Categoria: string;
  NombreProducto: string;
  Descripcion: string;
  UnidadMedida: string;
  Cantidad: number;
  Adjudicacion?: ItemAdjudicacion;
}

export interface LicitacionDetalle extends LicitacionListado {
  Descripcion: string;
  Estado: string;
  FechaPublicacion?: string;
  FechaInicio?: string;
  Comprador: Comprador;
  Items: {
    Cantidad: number;
    Listado: Item[];
  };
}

export interface LicitacionesResponse {
  Cantidad: number;
  FechaCreacion: string;
  Version: string;
  Listado: LicitacionListado[] | LicitacionDetalle[];
}

export interface Empresa {
  CodigoEmpresa: string;
  NombreEmpresa: string;
}

export interface ProveedorResponse {
  Cantidad: number;
  FechaCreacion: string;
  listaEmpresas: Empresa[];
}

async function throwApiError(res: Response): Promise<never> {
  const body = await res.json().catch(() => null);
  const mensaje = body?.Mensaje ?? `Error del servidor (${res.status})`;
  throw new Error(mensaje);
}

export async function getLicitaciones(fecha: string, estado: string): Promise<LicitacionesResponse> {
  const url = `${BASE}/publico/licitaciones.json?fecha=${fecha}&estado=${estado}&ticket=${TICKET}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) await throwApiError(res);
  return res.json();
}

export async function getLicitacionDetalle(codigo: string): Promise<LicitacionesResponse> {
  const url = `${BASE}/publico/licitaciones.json?codigo=${encodeURIComponent(codigo)}&ticket=${TICKET}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) await throwApiError(res);
  return res.json();
}

export async function getProveedor(rut: string): Promise<ProveedorResponse> {
  const url = `${BASE}/Publico/Empresas/BuscarProveedor?rutempresaproveedor=${encodeURIComponent(rut)}&ticket=${TICKET}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) await throwApiError(res);
  return res.json();
}
