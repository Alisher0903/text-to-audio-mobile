import { sliceText } from "@/hooks/lib";
import { ILecture, ITestLists } from "@/type/lecture";
import { Image, Text, TouchableOpacity, View, StyleSheet } from "react-native";

export const LectureCard = (
    {
        item,
        clicks,
        size,
        source
    }: {
        item: ILecture | ITestLists;
        clicks?: () => void;
        size?: number;
        source?: string;
    }) => {
    return (
        <TouchableOpacity
            onPress={clicks}
            style={styles.container}
            activeOpacity={0.8}
        >
            <Image
                source={{uri: source ? source : 'https://png.pngtree.com/png-clipart/20190619/original/pngtree-vector-folder-icon-png-image_3997397.jpg'}}
                style={styles.image}
            />
            <View style={styles.textContainer}>
                <Text style={styles.title}>
                    {sliceText(item.title, size ? size : 15)}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: 16,
        marginBottom: 12,
        borderRadius: 16,
        backgroundColor: "#B9B9C9",
    },
    image: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    textContainer: {
        marginLeft: 16,
        justifyContent: 'space-between',
    },
    title: {
        color: 'black',
        fontSize: 18,
        fontWeight: 'bold',
        lineHeight: 22,
    },
});