import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { InitialProps } from '../types/types';

const EventDetailsScreen: React.FC<InitialProps> = ({ route, navigation }) => {
  const { event } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{event.name}</Text>
      <Text>{event.date}</Text>
      <Text style={styles.desc}>{event.description}</Text>

      <Button
        title="View Guest List"
        onPress={() => navigation.navigate('GuestList', { eventId: event.id })}
      />
    </View>
  );
};

export default EventDetailsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold' },
  desc: { marginVertical: 10 },
});
