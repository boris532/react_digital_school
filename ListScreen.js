import React from "react";
import {Text,StyleSheet,FlatList,View} from 'react-native'

const students=[
    {name:'Sara',surname:'Saric',age:'25'},
    {name:'Nidal',surname:'Nidalovic',age:'28'},
    {name:'Lejla',surname:'Begic',age:'17'},
];

const movies=[
    {name:'Skyfall',year:'2012',duration:'2hrs'},
    {name:'Wolf of Wallstreet',year:'2004',duration:'2hrs 10min'},
    {name:'Fight Club',year:'2004',duration:'1hr 40min'},
]

const ListScreen=()=>{
    return (
    <View>
        <Text>ListScreen</Text>
        <FlatList
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={student=>student.surname}
        data={students}
        renderItem={({item})=>{
            return <Text style={StyleSheet.studentWrapper}>{item.name}-{item.surname}-{item.age}</Text>
            
        }                            
    }
        />
        <FlatList
        horizontal={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={movie=>movies.surname}
        data={movies}
        renderItem={({item})=>{
            return <Text style={StyleSheet.moviesWrapper}>{item.name}-{item.year}-{item.duration}</Text>
            
        }                            
    }
        />
    
    </View>

 )
}

const style=StyleSheet.create({})

export default ListScreen;

//NOVI SCREEN

let name = "Boris";
let surname = "Popović";
let date = "10.9.2006";
let index = "1";


return (
    <View style={styles.container}>
        <Text>Student Info:</Text>
        <Text>{name}</Text>
        <Text>{surname}</Text>
        <Text>{date}</Text>
        <Text>{grades}</Text>
    </View>
);

const grades=[
    {grade: '10'},
    {grade: '8'},
    {grade: '8'},
];

const hobbies=[
    {hobbi: 'Coding'},
    {hobbi: 'Gym'},
    {hobbi: 'Reading'},
];


const ListScreen1=()=>{
    return (
    <View>
        <Text>Grades</Text>
        <FlatList
        horizontal={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={grade=>grade.grade}
        data={grades}
        renderItem={({item})=>{
            return <Text style={StyleSheet.gradesWrapper}>{item.grade}</Text>
            
        }                            
    }
        />
        <Text>Hobbies</Text>
        <FlatList
        horizontal={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={hobbi=>hobbi.hobbi}
        data={hobbi}
        renderItem={({item})=>{
            return <Text style={StyleSheet.hobbiesWrapper}>{item.hobbi}</Text>
            
        }                            
    }
        />
     
    
    </View>
 )
}

const styles = StyleSheet.create({
    container: {
        fontWeight: 400,
    }
})