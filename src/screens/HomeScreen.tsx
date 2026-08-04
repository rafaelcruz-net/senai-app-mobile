import { Button, StyleSheet, Text, View } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type Props = {
    navigation: NativeStackNavigationProp<RootStackParamList, "Home">;
};

export default function HomeScreen({navigation}: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Bem vindo ao React Native
            </Text>
            <Button 
                title="Ir para Detalhes"
                onPress={() => navigation.navigate("Details")}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }, 
    title: {
        fontSize: 24,
        marginBottom: 20
    }
})