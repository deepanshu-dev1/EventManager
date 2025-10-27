import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet } from 'react-native';
import guestsData from '../data/guests';
import { Guest, InitialProps } from '../types/types';

const PAGE_SIZE = 50;

const GuestListScreen: React.FC<InitialProps> = ({ route }) => {
  const [search, setSearch] = useState('');
  const [filtered, setFiltered] = useState<Guest[]>([]);
  const [visible, setVisible] = useState<Guest[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const eventGuests = guestsData; // Could be filtered by eventId if needed
    setFiltered(eventGuests);
    setVisible(eventGuests.slice(0, PAGE_SIZE));
  }, []);

  const handleSearch = (text: string) => {
    setSearch(text);
    const filteredList = guestsData.filter(g =>
      g.name.toLowerCase().includes(text.toLowerCase()),
    );
    setFiltered(filteredList);
    setVisible(filteredList.slice(0, PAGE_SIZE));
    setPage(1);
  };

  const loadMore = () => {
    if (page * PAGE_SIZE < filtered.length) {
      const nextPage = page + 1;
      setVisible(filtered.slice(0, nextPage * PAGE_SIZE));
      setPage(nextPage);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={search}
        placeholder="Search guests..."
        onChangeText={handleSearch}
        style={styles.search}
      />
      <FlatList
        data={visible}
        keyExtractor={item => item.id.toString()}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.detail}>{item.company}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default GuestListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  search: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
  item: { padding: 15, borderBottomWidth: 1, borderColor: '#eee' },
  name: { fontWeight: 'bold' },
  detail: { color: '#555' },
});
