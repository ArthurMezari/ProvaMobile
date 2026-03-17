import {View, Text, StyleSheet, Image, TextInput} from 'react-native';
import Titulo from '../components/Titulo';

export default function Contato() {
    return (
 


    <View>
        <Contato/>
        <TextInput style={styles.contato}>Digite seu nome</TextInput>
        
    </View>
    )
}

const styles = StyleSheet.create({

    

  contato: {
    flex: 1,
    backgroundColor: '#fdfdfdff',
    alignItems: 'center',
    justifyContent: 'center',
  },

})