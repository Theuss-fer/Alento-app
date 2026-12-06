import {VERSICULOS_DO_DIA} from '../data/versiculosDoDia';
import {DEVOCIONAIS, chaveDaReferencia} from '../data/devocionais';
import {getCapitulo} from './bibleService';

export function getReferenciaDoDia(tradicao, data = new Date()) {
  const lista = VERSICULOS_DO_DIA[tradicao];

  if (!lista?.length) {
    throw new Error(`Não há referências do dia para a tradição: ${tradicao}`);
  }

  const hoje = Date.UTC(data.getFullYear(), data.getMonth(), data.getDate());
  const inicio = Date.UTC(data.getFullYear(), 0, 0);
  const diaDoAno = Math.round((hoje - inicio) / 86400000);

  return lista[diaDoAno % lista.length];
}

export async function getVersiculoDoDia(tradicao, versaoId, data) {
  const ref = getReferenciaDoDia(tradicao, data);
  const versiculos = await getCapitulo(versaoId, ref.livroId, ref.capitulo);
  const versiculo = versiculos?.find((item) => item.numero === ref.versiculo);

  return {...ref, texto: versiculo?.texto ?? null};
}

export async function getDevocionalDoDia(tradicao, versaoId, data) {
  const versiculo = await getVersiculoDoDia(tradicao, versaoId, data);
  const conteudo = DEVOCIONAIS[chaveDaReferencia(versiculo)] ?? null;

  return {versiculo, conteudo};
}
