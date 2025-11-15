import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function App() {
  
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(null)
  const [error, setError] = useState(null)

  useEffect (()=>{
    getLocation()
  }, [])

  async function getLocation() {
    
    try {
      setLoading(true)
      setError(null)

      let {status} = await Location.requestForegroundPermissionsAsync()
      if (status !== 'granted') {
        setError('Permiso de ubicacion negado')

        setLoading(false)
        return
      }



      let lastKnown = await Location.getLastKnownPositionAsync({})
      if (lastKnown) {
        setLocation(lastKnown.coords)
        setLoading(false)
        return
      }

      let currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
        
        maximunAge: 10000
      })
      setLocation(currentLocation.coords)
      setLoading(false)
    } catch (err) {
      console.log('Error:', err)
      setError(err.message)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.loadingText}>📍 Obteniendo ubicación...</Text>
      </View>
    )
  }

  if (error || !location) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error || 'Error desconocido'}</Text>
        <TouchableOpacity style={styles.button} onPress={getLocation}>
          <Text style={styles.buttonText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <View style={styles.container}>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01
        }}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        <Marker 
          coordinate={{
            latitude: location.latitude,
            longitude: location.longitude
          }}
          title='Tu Ubicación'
          description={`Lat: ${location.latitude.toFixed(6)}, Lng: ${location.longitude.toFixed(6)}`}
          pinColor='red'
        />

      </MapView>

      <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>📍 Tu ubicación</Text>
          <Text style={styles.infoText}>

            Lat: {location.latitude.toFixed(6)}
          </Text>


          <Text style={styles.infoText}>
            Lng: {location.longitude.toFixed(6)}
          </Text>
      </View>

      <TouchableOpacity style={styles.refreshButton} onPress={getLocation}>

          <Text style={styles.buttonText}>🔄️ Actualizar</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1419',
  },
  centerContainer: {
    flex:1,
    justifyContent: 'center',
    alignItems: 'center',
    padding:20,
    backgroundColor: '#0f1419'
  },
  map: {
    flex:1
  },
  loadingText:{
    fontSize:18,
    color: '#e0e0e0',
    fontWeight:'600'
  },
  errorText:{
    fontSize:16,
    color: "#ff6b6b",
    textAlign:'center',
    marginBottom:20,
    fontWeight: '500'
  },
  button: {
    backgroundColor: '#00d4ff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 15
  },
  buttonText: {
    color: '#0f1419',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center'
  },
  infoContainer:{
    position: 'absolute',
    top:60,
    left:20,
    right:20,
    backgroundColor: '#1a202c',
    padding:16,
    borderRadius:14,
    borderLeftWidth: 4,
   
    shadowColor:"#000",
    shadowOffset: {width:0, height:4},
    shadowOpacity:0.4,
    shadowRadius:8,
    elevation:8
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#00d4ff',
    marginBottom: 10
  },
  infoText: {
    fontSize: 14,
    color: '#b0b0b0',
    marginBottom: 6,
    fontFamily: 'Courier New'
  },
  refreshButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#00d4ff',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    shadowColor:"#00d4ff",
    shadowOffset: {width:0, height:4},
    shadowOpacity:0.3,
    shadowRadius:6,
    elevation:6
  }
});
