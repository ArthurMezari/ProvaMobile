import {View, Text, StyleSheet, Image} from 'react-native';
import Titulo from '../components/Titulo';


export default function Perfil () {
    return (
       <View style={styles.container}>

           <View style={styles.inicio}>
                <Titulo/>
            </View>


            <Image 
                source={require('../Imagens/fotoperfil1.avif')}
                style={styles.imagem}
            />
            <View >
                <Text style={styles.nome}>Meu nome é Ricardo, tenho 27 anos  </Text>
                <Text style={styles.idade}>Atualmente trabalho com carros </Text>
            </View>

         
        </View>
    )
}

const styles = StyleSheet.create({

    

  inicio: {
    flex: 1,
    backgroundColor: '#000000ff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  imagem: {
    width: 250,
    height: 250,
    alignItems: 'center',
    justifyContent: 'center'

  },

  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center'
  },

  nome: {
    fontSize: 20,
    textAlign: 'center',
    color: '#ffffffff'
  },

    idade: {
    fontSize: 20,
    textAlign: 'center',
    color: '#ffffffff'
  }


});