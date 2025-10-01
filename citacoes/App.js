import { SafeAreaView, Image} from 'react-native';
import ViewFrase from './componentes/ViewFrase';
// import ViewFraseUE from './componentes/ViewFraseUE';
import styles from './componentes/Styles';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Image style={styles.logo} source={require('./assets/Arrow01.png')}></Image>
      <ViewFrase />

    </SafeAreaView>
  );
}