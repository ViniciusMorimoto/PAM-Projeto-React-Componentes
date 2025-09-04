import { useState } from 'react';
import { StyleSheet, Text, View, Image, TextInput, ScrollView, TouchableOpacity } from 'react-native';

export default function App() {
  const [nome, setNome] = useState("");
  const [img, setImg] = useState();

  const Imagens = {
    'cachorro': require('./img/cachorro.jpg'),
    'gato': require('./img/gato.webp'),
    'coelho': require('./img/coelho.png'),
    'vaca': require('./img/vaca.jpg'),
    'ovelha': require('./img/ovelha.jpg'),
    'porco': require('./img/porco.jpg'),
    'galinha': require('./img/galinha.jpg'),
    'pato': require('./img/pato.png'),
    'cavalo': require('./img/cavalo.avif'),
    'papagaio': require('./img/papagaio.jpg'),
    'hamster': require('./img/hamster.jpg'),
  };

  const trocaImagem = () => {
    const nomeImagem = String(nome || '').toLowerCase().trim();
    
    // Verifica se o animal existe no objeto
    if (Imagens[nomeImagem]) {
      setImg(Imagens[nomeImagem]);
    } else {
      setImg(require('./img/nao-encontrado.png'));
      alert('Imagem não encontrada!');
    }
  }
  return (
    <ScrollView>
      <View style={styles.container}>
        <Text style={styles.title}>
          Digite um nome de um animal doméstico: 
        </Text>

        <TextInput 
          style={styles.input}
          value={nome}
          onChangeText={setNome}
        />
        
        <TouchableOpacity style={styles.button} onPress={trocaImagem}>
          <Text style={styles.buttonText}>
            Clique Aqui
          </Text>
        </TouchableOpacity>

        <Image
          style={styles.img}
          source={img}
          resizeMode="stretch"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    fontFamily: 'Arial',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '5%',
    padding: 40,
    backgroundColor: '#dddddd',
    borderRadius: 20
  },
  title: {
    fontSize: 30,
    color: '#333333',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20
  },
  input: {
    borderWidth: 1,
    borderColor: 'black',
    width: '100%',
    margin: 5,
    height: 40,
    padding: 10,
    borderRadius: 5,
    backgroundColor: 'white'
  },
  button: {
    width: '70%',
    height: 50,
    backgroundColor: '#33cc77',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    margin: 10
  },
  buttonText: {
    fontWeight: 'bold',
    fontSize: 25,
    color: '#ffffff'
  },
  img: {
    marginTop: 20,
    backgroundColor: '#ffffff',
    borderRadius: 20,  
    width: 300,
    height: 225,
    alignSelf: 'center'
  }
});