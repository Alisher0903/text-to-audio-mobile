import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

export interface IButton {
    title: string;
    backgroundColor?: string;
    textColor?: string;
    textSize?: number;
    onPress?: () => void;
    bordered?: boolean;
    isDisebled?: boolean;
    icon?: any
}

const Buttons: React.FC<IButton> = ({ title, backgroundColor = '#9C0A35', bordered = false, icon, textColor = 'white', textSize = 18, onPress, isDisebled = true }) => {
    return (
        <TouchableOpacity
            style={[
                styles.button,
                { backgroundColor: !isDisebled ? 'gray' : backgroundColor, borderWidth: bordered ? 1.5 : 0, borderColor: '#9C0A35' }
            ]}
            onPress={onPress}
            activeOpacity={.8}
            disabled={!isDisebled}
        >
            <Text style={[styles.buttonText, { color: textColor }, { fontSize: textSize }]}>
                {icon ? icon : ''} {title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        width: '100%',
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        fontWeight: '500',
    },
});

export default Buttons;