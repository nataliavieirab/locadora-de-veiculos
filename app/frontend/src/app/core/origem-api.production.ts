import { validarOrigemApi } from './validar-origem-api';

declare const ORIGEM_API_PUBLICA: string;
// Ausência da substituição causa falha, nunca fallback para o desenvolvimento.
export const URL_API = validarOrigemApi(ORIGEM_API_PUBLICA);
