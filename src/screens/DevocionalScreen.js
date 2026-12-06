import {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useTradition} from '../context/TraditionContext';
import {livrosDaTradicao} from '../data/livros';
import {getDevocionalDoDia} from '../services/versiculoDoDiaService';
import {colors, fonts, radius, spacing} from '../theme';
import Screen from './Screen';

const DIAS_DA_SEMANA = [
  'domingo',
  'segunda-feira',
  'terça-feira',
  'quarta-feira',
  'quinta-feira',
  'sexta-feira',
  'sábado',
];

const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

function formatarData(data) {
  return `${DIAS_DA_SEMANA[data.getDay()]}, ${data.getDate()} de ${MESES[data.getMonth()]}`;
}

export default function DevocionalScreen({navigation}) {
  const {tradicao, versaoId} = useTradition();
  const [dados, setDados] = useState(undefined);
  const [erro, setErro] = useState(null);
  const [tentativa, setTentativa] = useState(0);
  const hoje = new Date();

  useEffect(() => {
    let ativo = true;

    async function carregarDevocional() {
      setDados(undefined);
      setErro(null);

      try {
        const resultado = await getDevocionalDoDia(tradicao, versaoId);
        if (ativo) {
          setDados(resultado);
        }
      } catch (error) {
        if (ativo) {
          setErro(error?.message === 'REDE' ? 'rede' : 'outro');
        }
      }
    }

    carregarDevocional();
    return () => {
      ativo = false;
    };
  }, [tradicao, tentativa, versaoId]);

  const versiculo = dados?.versiculo;
  const conteudo = dados?.conteudo;
  const livro = versiculo
    ? livrosDaTradicao(tradicao).find((item) => item.id === versiculo.livroId)
    : null;

  function tentarDeNovo() {
    setTentativa((valor) => valor + 1);
  }

  function lerCapitulo() {
    navigation.navigate('Leitura', {
      livroId: versiculo.livroId,
      capitulo: versiculo.capitulo,
    });
  }

  return (
    <Screen
      titulo="Devocional do dia"
      subtitulo={formatarData(hoje)}
      onBack={() => navigation.goBack()}
    >
      {erro === 'rede' ? (
        <View>
          <Text style={styles.aviso}>Sem conexão para carregar o devocional.</Text>
          <TouchableOpacity
            style={styles.botao}
            accessibilityRole="button"
            onPress={tentarDeNovo}
          >
            <Text style={styles.textoBotao}>Tentar de novo</Text>
          </TouchableOpacity>
        </View>
      ) : erro === 'outro' ? (
        <Text style={styles.aviso}>Devocional indisponível.</Text>
      ) : dados === undefined ? (
        <ActivityIndicator size="large" color={colors.primary} />
      ) : (
        <>
          <View style={styles.versiculo}>
            <Text style={styles.referencia}>
              {livro?.nome ?? versiculo.livroId} {versiculo.capitulo}:
              {versiculo.versiculo}
            </Text>
            {versiculo.texto === null ? (
              <Text style={styles.aviso}>Texto indisponível nesta versão.</Text>
            ) : (
              <Text style={styles.textoVersiculo}>{versiculo.texto}</Text>
            )}
          </View>

          {conteudo === null ? (
            <Text style={styles.aviso}>
              O devocional deste dia estará disponível em breve.
            </Text>
          ) : (
            <>
              <Text style={styles.rotulo}>Reflexão</Text>
              <Text style={styles.paragrafo}>{conteudo.reflexao}</Text>

              <Text style={styles.rotulo}>Oração</Text>
              <Text style={[styles.paragrafo, styles.oracao]}>
                {conteudo.oracao}
              </Text>

              <Text style={styles.rotulo}>Para pensar</Text>
              <Text style={styles.paragrafo}>{conteudo.pergunta}</Text>
            </>
          )}

          <TouchableOpacity
            style={styles.botao}
            accessibilityRole="button"
            onPress={lerCapitulo}
          >
            <Text style={styles.textoBotao}>Ler o capítulo completo</Text>
          </TouchableOpacity>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  versiculo: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.large,
    padding: spacing.large,
    marginBottom: spacing.medium,
  },
  referencia: {
    color: colors.accent,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: spacing.small,
  },
  textoVersiculo: {
    color: colors.text,
    fontFamily: fonts.verse,
    fontSize: 20,
    lineHeight: 30,
  },
  rotulo: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginTop: spacing.medium,
    marginBottom: spacing.small,
  },
  paragrafo: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 26,
  },
  oracao: {
    fontFamily: fonts.verse,
    fontStyle: 'italic',
  },
  aviso: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 24,
    marginBottom: spacing.medium,
  },
  botao: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.medium,
    marginTop: spacing.large,
    padding: spacing.medium,
  },
  textoBotao: {
    color: colors.onPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
});
