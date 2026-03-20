import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import toast, { Toaster } from 'react-hot-toast';

export default function App() {

  const [cep, setCep] = useState('');
  const [result, setResult] = useState(null);

  // 🔢 Máscara de CEP
  const formatCep = (value) => {
    const cleaned = value.replace(/\D/g, '');

    if (cleaned.length <= 5) return cleaned;
    return `${cleaned.slice(0, 5)}-${cleaned.slice(5, 8)}`;
  };

  // 🔎 Buscar CEP
  const procuraCep = async () => {
    if (!cep) return;

    const cepLimpo = cep.replace(/\D/g, '');

    try {
      const res = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const jsonBody = await res.json();

      if (jsonBody.erro) {
        toast.error(`O CEP ${cep} não existe`);
        setResult(null);
        return;
      }

      setResult(jsonBody);
      toast.success(`CEP ${cep} encontrado`);
    } catch (err) {
      console.log(err);
      toast.error(`Erro ao buscar CEP`);
    }
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Consultar CEP</Text>

          <TextInput
            style={styles.textArea}
            placeholder="00000-000"
            keyboardType="numeric"
            onChangeText={(value) => setCep(formatCep(value))}
            value={cep}
            maxLength={9}
            onKeyPress={(e) => {
              if (e.nativeEvent.key === "Enter") {
                procuraCep();
              }
            }}
          />

          <TextInput
            style={styles.textAreaDisable}
            placeholder="Logradouro"
            value={result ? result.logradouro : ''}
            editable={false}
          />

          <TextInput
            style={styles.textAreaDisable}
            placeholder="Bairro"
            value={result ? result.bairro : ''}
            editable={false}
          />

          <TextInput
            style={styles.textAreaDisable}
            placeholder="Cidade"
            value={result ? result.localidade : ''}
            editable={false}
          />

          <TextInput
            style={styles.textAreaDisable}
            placeholder="UF"
            value={result ? result.uf : ''}
            editable={false}
          />

          <TextInput
            style={styles.textAreaDisable}
            placeholder="Região"
            value={result ? result.regiao : ''}
            editable={false}
          />

          <View style={styles.buttonContainer}>
            <Button
              title="Buscar CEP"
              onPress={procuraCep}
              color="#007BFF"
            />
          </View>
        </View>
      </View>

      <Toaster />
      <StatusBar style="auto" />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef3f8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 20,
    textAlign: 'center',
  },

  textArea: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 14,
    width: '100%',
    marginBottom: 15,
    backgroundColor: '#fff',
    fontSize: 16,
  },

  textAreaDisable: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 14,
    width: '100%',
    marginBottom: 10,
    backgroundColor: '#f1f1f1',
    fontSize: 15,
    color: '#555',
  },

  buttonContainer: {
    marginTop: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },
});