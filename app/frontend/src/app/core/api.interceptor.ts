import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { URL_API } from './configuracao';
import { MemoriaSessao } from './memoria-sessao';

export const criarInterceptorApi = (origem: string): HttpInterceptorFn => (req, next) => {
  let destino: URL;
  try {
    destino = new URL(req.url, globalThis.location?.origin ?? origem);
  } catch {
    return next(req);
  }
  if (destino.origin !== new URL(origem).origin || !destino.pathname.startsWith('/api/v1/')) {
    return next(req);
  }

  const token = inject(MemoriaSessao).accessToken();
  if (!token) {
    return next(req);
  }

  return next(
    req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    }),
  );
};

export const apiInterceptor = criarInterceptorApi(URL_API);
