import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Event, InitialProps } from '../types/types';
import events from '../data/events';

const EventListScreen: React.FC<InitialProps> = ({ navigation }) => {
  const renderItem = ({ item }: { item: Event }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('EventDetails', { event: item })}
    >
      <Text style={styles.title}>{item.name}</Text>
      <Text>{item.date}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={events}
        keyExtractor={i => i.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};

export default EventListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 16, borderBottomWidth: 1, borderColor: '#ddd' },
  title: { fontSize: 18, fontWeight: 'bold' },
});
