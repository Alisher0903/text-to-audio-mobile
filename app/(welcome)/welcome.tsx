import React from "react";
import {
    Image,
    ScrollView,
    StatusBar,
    Pressable,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
    FlatList,
    View,
    Text,
} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import {AntDesign, Feather, Ionicons} from "@expo/vector-icons";
import {FontAwesome5} from "@expo/vector-icons";
import {Entypo} from "@expo/vector-icons";
import {Fontisto} from "@expo/vector-icons";
import {NavigationProp, useNavigation} from "@react-navigation/native";
import {RootStackParamList} from "@/type/root";
import NavigationMenu from "@/components/navigation/navigation";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
type SettingsScreenNavigationProp = NavigationProp<RootStackParamList, "(welcome)/welcome">;

const Welcome = () => {
    const navigation = useNavigation<SettingsScreenNavigationProp | any>();

    const data = [
        {
            title: "Ma'ruza",
            icon: <Feather name="check-circle" size={24} color="white"/>,
            onPress: () => navigation.navigate("(lecture)/lecture", {category: 'lecture'}),
        },
        {
            title: "Amaliy",
            icon: <FontAwesome5 name="calendar" size={24} color="white"/>,
            onPress: () => navigation.navigate("(lecture)/lecture", {category: 'practice'}),
        },
        {
            title: "Test",
            icon: <Entypo name="location" size={24} color="white"/>,
            onPress: () => navigation.navigate("(lecture)/lecture", {category: 'test'}),
        },
        {
            title: "Boshqalar",
            icon: <MaterialIcons name="photo" size={24} color="white"/>,
            onPress: () => navigation.navigate("(lecture)/lecture", {category: 'other'}),
        },
        {
            title: "Masala ishlash",
            icon: <MaterialIcons name="photo" size={24} color="white"/>,
            onPress: () => navigation.navigate("(calculate)/category", {category: 'calculate'}),
        }
    ];

    const renderItem = ({item, index}: { item: any, index: number }) => {
        return (
            <Pressable
                onPress={item.onPress}
                key={index}
                style={({pressed}) => [styles.pressable]}
            >
                <View style={[
                    styles.button,
                    {backgroundColor: '#fff', position: 'relative'}
                ]}>
                    <View style={styles.iconContainer}>
                        <View style={styles.iconBackground}>{item.icon}</View>
                    </View>
                    <Text style={styles.buttonTitle}>{item.title}</Text>
                </View>
            </Pressable>
        );
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar backgroundColor="#21212E" barStyle="light-content"/>
            <NavigationMenu name="Kirish"/>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[styles.scrollView, {paddingBottom: 16}]}
            >
                <View style={[styles.centeredView, {marginBottom: 20}]}>
                    <View style={styles.infoContainer}>
                        <Text style={styles.infoText}>
                            Ilovani bosqichma-bosqich o‘rganing: Ma’ruza bilan boshlang, Amaliy topshiriqlarni bajaring,
                            Test ishlash orqali bilimlaringizni sinab ko‘ring.
                        </Text>
                    </View>
                </View>
                <FlatList
                    data={data}
                    renderItem={renderItem}
                    keyExtractor={(_, index: any) => index.toString()}
                    numColumns={2}
                />
            </ScrollView>
        </SafeAreaView>
    );
};

export default Welcome;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#21212E",
    },
    scrollView: {
        paddingHorizontal: 16,
        flexGrow: 1,
        justifyContent: "flex-start",
        backgroundColor: "#21212E",
    },
    centeredView: {
        alignItems: "center",
        backgroundColor: "#21212E",
    },
    infoContainer: {
        padding: 16,
        width: "100%",
        marginTop: 20,
        borderRadius: 24,
        backgroundColor: "#b9b9c9",
    },
    infoText: {
        fontSize: 16,
        textAlign: "center",
        color: "#6e6e6e",
        padding: 8,
    },
    pressable: {
        width: screenWidth / 2.2,
        padding: 8,
    },
    button: {
        borderRadius: 24,
        minHeight: screenHeight / 4.3,
        // maxHeight: screenHeight / 4.2,
        alignItems: "center",
        paddingVertical: 20,
        paddingHorizontal: 8,
    },
    iconContainer: {
        width: "100%",
        alignItems: "center",
        backgroundColor: "transparent",
    },
    iconBackground: {
        padding: 17,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#9C0A35",
    },
    buttonTitle: {
        fontSize: 18,
        color: "black",
        marginTop: 12,
        fontWeight: "bold",
        textAlign: "center",
    },
});