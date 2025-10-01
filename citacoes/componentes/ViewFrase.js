import React, {useState} from "react";
import { Text, View, Button, Image } from "react-native";
import { frases } from './Frases';
import styles from './Styles';

//Cria o componente personalizado ViewFrase que mostra uma frase aleatória sempre que o botão é pressionado
export default function ViewFrase() {
    const [fraseIndex, setFraseIndex] = useState(0);

    //Componentes gerado com props que busca os atributos de MostraFoto e reenderização a foto
    const MostrarFoto = ({ caminho }) => (
        <Image source={caminho} style={styles.foto} />
    );
//Função que sorteia uma das posições da Frase.js
    const sorteioAleatorioIndex = () => {
        return Math.floor(Math.random() * frases.length);
    };

//Aqui executamos o sorteio buscamos o valor e atribuimos ao FraseIndex
const geradorFraseAleatorio = () => {
    setFraseIndex(sorteioAleatorioIndex());
};

return (
    <View style={styles.container}>
        <MostrarFoto caminho={frases[fraseIndex].foto}></MostrarFoto>
        <Text style={styles.frase}>
            "{frases[fraseIndex].frase}"
        </Text>
        <Text style={styles.autor}>
            "{frases[fraseIndex].autor}"
        </Text>
        <View style={styles.botao}>
            <Button title= "Gerar outra frase" color="orange" onPress={geradorFraseAleatorio} />
        </View>
    </View>
);
}