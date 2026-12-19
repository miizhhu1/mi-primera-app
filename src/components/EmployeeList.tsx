import { StyleSheet, Text, View, TextInput, FlatList } from "react-native";
import ProfileCard from "./ProfileCard";

const EMPLEADOS = [
    {
        id: '1',
        nombre: 'Mishell Yanez',
        cargo: 'Diseño UX',
        fotoUrl: 'https://thumbs.dreamstime.com/z/ilustraci%C3%B3n-de-dibujos-animados-feliz-trabajador-la-construcci%C3%B3n-sonriente-con-uniforme-trabajo-y-casco-color-naranja-perfecto-381876449.jpg'
    },
    {
        id: '2',
        nombre: 'Kevin Yanez',
        cargo: 'Diseño UI',
        fotoUrl: 'https://thumbs.dreamstime.com/z/ilustraci%C3%B3n-de-dibujos-animados-feliz-trabajador-la-construcci%C3%B3n-sonriente-con-uniforme-trabajo-y-casco-color-naranja-perfecto-381876449.jpg'
    },
    {
        id: '3',
        nombre: 'Cris Perez',
        cargo: 'QA',
        fotoUrl: 'https://thumbs.dreamstime.com/z/ilustraci%C3%B3n-de-dibujos-animados-feliz-trabajador-la-construcci%C3%B3n-sonriente-con-uniforme-trabajo-y-casco-color-naranja-perfecto-381876449.jpg'
    },
    {
        id: '4',
        nombre: 'Jenny Tufiño',
        cargo: 'Desarrollador',
        fotoUrl: 'https://thumbs.dreamstime.com/z/ilustraci%C3%B3n-de-dibujos-animados-feliz-trabajador-la-construcci%C3%B3n-sonriente-con-uniforme-trabajo-y-casco-color-naranja-perfecto-381876449.jpg'
    },

];

export default function EmployeeList() {
    return (
        <View>
            <Text> Directorio de Empleados</Text>
            <TextInput
                placeholder="Buscar empleado..."
                placeholderTextColor='#999'
            />
            <FlatList
                data={EMPLEADOS}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (

                    <View>
                        <ProfileCard
                            nombre={item.nombre}
                            cargo={item.cargo}
                            imagen={{uri: item.fotoUrl}}
                        />
                    </View>
                )}
            />
        </View>
    )
}