import { View, Text, StyleSheet } from 'react-native';
import { AntDesign, Feather, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import {sliceText} from "@/hooks/lib";

interface INavigationProps {
    name: string;
    deleteIcon?: boolean;
    all?: boolean;
    toggleModal?: () => void;
    delOnPress?: () => void;
    addOnPress?: () => void;
    editOnPress?: () => void;
    clicks?: () => void;
    navigate?: () => void;
    size?: number;
}

const NavigationMenu = ({ toggleModal, name, deleteIcon, all = false, delOnPress, editOnPress, addOnPress, navigate, size }: INavigationProps) => {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <Feather name="chevron-left" size={30} color="white" onPress={navigate ? navigate : () => navigation.goBack()} />
            <Text style={styles.title}>{sliceText(name, size ? size : 27)}</Text>
            {deleteIcon
                ? <MaterialIcons name="delete" size={25} color="white" onPress={toggleModal} />
                : <Text style={styles.emptySpace}></Text>
            }
            {all ?
                <View style={styles.iconContainer}>
                    <Ionicons name="add-circle-outline" size={25} color="white" onPress={addOnPress} />
                    <AntDesign name="edit" size={25} color="white" onPress={editOnPress} />
                    <MaterialIcons name="delete" size={25} color="white" onPress={delOnPress} />
                </View> : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 20,
        paddingHorizontal: 10,
    },
    title: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    emptySpace: {
        marginRight: 16,
    },
    iconContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    }
});

export default NavigationMenu;