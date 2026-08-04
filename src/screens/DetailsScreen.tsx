import { Button, StyleSheet, Text, View } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type Props = {
    navigation: NativeStackNavigationProp<RootStackParamList, "Details">;
};

export default function DetailsScreen({navigation}: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Tela de Detalhe
            </Text>
            <Button 
                title="Voltar"
                onPress={() => navigation.goBack()}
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