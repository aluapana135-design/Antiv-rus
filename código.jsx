import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';
import { sha256 } from 'react-native-sha256';
import RNFS from 'react-native-fs';

const Antivirus = () => {
  const [arquivo, setArquivo] = useState(null);
  const [hash, setHash] = useState(null);
  const [resultado, setResultado] = useState(null);

  const verificarArquivo = async () => {
    if (!arquivo) return;

    try {
      const hashCalculado = await sha256(arquivo);
      setHash(hashCalculado);

      // Verificar se o hash está na lista de hashes conhecidos
      const hashesConhecidos = [
        'hash1',
        'hash2',
        'hash3',
      ];

      if (hashesConhecidos.includes(hashCalculado)) {
        setResultado('Arquivo seguro!');
      } else {
        setResultado('Arquivo suspeito!');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const selecionarArquivo = async () => {
    try {
      const arquivoSelecionado = await RNFS.readFile('path/to/file');
      setArquivo(arquivoSelecionado);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View>
      <Button title="Selecionar arquivo" onPress={selecionarArquivo} />
      <Button title="Verificar arquivo" onPress={verificarArquivo} />
      <Text>Hash: {hash}</Text>
      <Text>Resultado: {resultado}</Text>
    </View>
  );
};

export default Antivirus;
