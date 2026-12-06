import {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import Card from '../components/Card';
import {useTradition} from '../context/TraditionContext';
import {livrosDaTradicao} from '../data/livros';
import {getVersiculoDoDia} from '../services/versiculoDoDiaService';
import {colors, fonts, radius, spacing} from '../theme';
import Screen from './Screen';

export default function HomeScreen({navigation}) {
  const {tradicao, versaoId} = useTradition();
  const [versiculo, setVersiculo] = useState(undefined);
  const [erro, setErro] = useState(null);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let ativo = true;

    async function carregarVersiculo() {
      setVersiculo(undefined);
      setErro(null);

      try {
        const resultado = await getVersiculoDoDia(tradicao, versaoId);
        if (ativo) {
          setVersiculo(resultado);
        }
      } catch (error) {
        if (ativo) {
          setErro(error?.message === 'REDE' ? 'rede' : 'outro');
        }
      }
    }

    carregarVersiculo();
    return () => {
      ativo = false;
    };
  }, [tradicao, tentativa, versaoId]);

  const livro = versiculo
    ? livrosDaTradicao(tradicao).find((item) => item.id === versiculo.livroId)
    : null;

  function tentarDeNovo() {
    setTentativa((valor) => valor + 1);
  }

  function abrirLeitura() {
    navigation.navigate('Leitura', {
      livroId: versiculo.livroId,
      capitulo: versiculo.capitulo,
    });
  }

  return (
    <Screen
      titulo="Alento"
      subtitulo="Um lugar calmo para ler a Palavra."
    >
      <TouchableOpacity
        style={styles.versiculo}
        accessibilityRole="button"
        accessibilityLabel={
          erro === 'rede'
            ? 'Tentar carregar o versículo do dia novamente'
            : 'Abrir capítulo do versículo do dia'
        }
        disabled={!versiculo && erro !== 'rede'}
        onPress={erro === 'rede' ? tentarDeNovo : abrirLeitura}
      >
        <Text style={styles.rotulo}>Versículo do dia</Text>
        {versiculo ? (
          <>
            <Text style={styles.referencia}>
              {livro?.nome ?? versiculo.livroId} {versiculo.capitulo}:
              {versiculo.versiculo}
            </Text>
            {versiculo.texto === null ? (
              <Text style={styles.aviso}>Texto indisponível nesta versão.</Text>
            ) : (
              <Text style={styles.textoVersiculo}>{versiculo.texto}</Text>
            )}
          </>
        ) : erro === 'rede' ? (
          <Text style={styles.aviso}>
            Sem conexão. Toque para tentar de novo.
          </Text>
        ) : erro === 'outro' ? (
          <Text style={styles.aviso}>Versículo do dia indisponível.</Text>
        ) : (
          <ActivityIndicator color={colors.primary} />
        )}
      </TouchableOpacity>
      <Card
        titulo="Devocional do dia"
        sub="Reflexão e oração de hoje"
        onPress={() => navigation.navigate('Devocional')}
      />
      <Card
        titulo="Ler a Bíblia"
        sub="Escolha um livro e um capítulo"
        onPress={() => navigation.navigate('Livros')}
      />
      <Card
        titulo="Configurações"
        onPress={() => navigation.navigate('Config')}
      />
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
  rotulo: {
    color: colors.textMuted,
    fontSize: 14,
    marginBottom: spacing.small,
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
  aviso: {
    color: colors.textMuted,
    fontSize: 15,
  },
});
