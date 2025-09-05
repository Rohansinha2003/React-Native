import { Text, View, TextInput, Image,Button,ScrollView , StyleSheet} from "react-native";
import ImageExample from "../Image/ImageExample";

const App = function () {
  return (
    <View style={styles.container}>
      <Button color="pink" onPress={() => console.log("Aaahhh...")} title="hit me , Daddy"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop:40,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App;
