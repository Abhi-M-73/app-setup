import { View, TextInput, StyleSheet } from "react-native";

export default function MyInput({ label, iconName: IconComponent, value, onChangeText, ...props }) {
    return (
        <View style={styles.container}>
            {/* {label && <Text style={styles.label}>{label}</Text>} */}

            <View style={styles.inputWrapper}>
                {IconComponent && (
                    <IconComponent size={20} color="#fff" style={styles.iconStyle} />
                )}
                <TextInput
                    style={[styles.input, { paddingLeft: IconComponent ? 45 : 15 }]}
                    value={value}
                    onChangeText={onChangeText}
                    placeholderTextColor="#fff"
                    underlineColorAndroid="transparent"
                    {...props}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 10,
        width: '100%',
    },
    label: {
        marginBottom: 8,
        fontSize: 14,
        fontWeight: '600',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        position: 'relative',
    },
    iconStyle: {
        position: 'absolute',
        left: 15,
        zIndex: 1,
    },
    input: {
        flex: 1,
        height: 55,
        // backgroundColor: '#f1f8f3', // Halka greenish tint jaisa design mein tha
        borderRadius: 12,
        fontSize: 15,
        color: '#fff',
        borderWidth: 1,
        borderColor: '#fff',
    },
});