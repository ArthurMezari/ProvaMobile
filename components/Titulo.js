import {Text, View, StyleSheet} from 'react-native';

export default function Titulo () {

    return (
        <View>
            <Text style={styles.inicio}>SEJA BEM VINDO AO MEU APP</Text>
        </View>
    )
}

const styles = StyleSheet.create ({

    inicio: {
        color: '#f09c00ff',
        fontSize: 20,
        borderWidth: 1,
        borderRadius: 10,
        bordercolor: 'rgba(252, 252, 252, 1)',
        alignItems: 'center'
    }
})