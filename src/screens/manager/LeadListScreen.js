import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, TextInput, TouchableOpacity, StyleSheet, Text, RefreshControl } from 'react-native';
import { getLeads } from '../../api/leads.api';
import LeadCard from '../../components/LeadCard';
import EmptyState from '../../components/EmptyState';

const STATUS_FILTERS = ['', 'new', 'assigned', 'in_progress', 'completed', 'dispute', 'out_of_scope'];

const LeadListScreen = ({ navigation }) => {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const load = useCallback(async (pg = 1, append = false) => {
    try {
      const res = await getLeads({ search: search || undefined, status: status || undefined, page: pg, limit: 20 });
      const newLeads = res.data.data;
      setLeads(append ? (prev) => [...prev, ...newLeads] : newLeads);
      setHasMore(pg < res.data.pages);
    } catch (_) {}
  }, [search, status]);

  useEffect(() => { setPage(1); load(1); }, [load]);

  const onRefresh = async () => { setRefreshing(true); await load(1); setRefreshing(false); };

  const loadMore = () => {
    if (!hasMore) return;
    const next = page + 1;
    setPage(next);
    load(next, true);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.topBar}>
        <TextInput style={styles.search} placeholder="🔍  Search leads..." value={search} onChangeText={setSearch} />
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('CreateLead')}>
          <Text style={styles.addTxt}>+ New</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.importBtn} onPress={() => navigation.navigate('ImportLeads')}>
          <Text style={styles.importTxt}>📥</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filters}>
        {STATUS_FILTERS.map((s) => (
          <TouchableOpacity key={s} style={[styles.chip, status === s && styles.chipActive]} onPress={() => setStatus(s)}>
            <Text style={[styles.chipTxt, status === s && styles.chipActiveTxt]}>{s || 'All'}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={leads}
        keyExtractor={(i) => i._id}
        renderItem={({ item }) => <LeadCard lead={item} onPress={() => navigation.navigate('LeadDetail', { id: item._id })} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState message="No leads found" />}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        onEndReached={loadMore}
        onEndReachedThreshold={0.3}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  topBar: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 8 },
  search: { flex: 1, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10, padding: 10, backgroundColor: '#fff', fontSize: 14 },
  addBtn: { backgroundColor: '#1E40AF', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10 },
  addTxt: { color: '#fff', fontWeight: '700', fontSize: 13 },
  importBtn: { backgroundColor: '#F3F4F6', padding: 10, borderRadius: 10 },
  importTxt: { fontSize: 18 },
  filters: { flexDirection: 'row', paddingHorizontal: 12, paddingBottom: 8, gap: 6, flexWrap: 'wrap' },
  chip: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, backgroundColor: '#F3F4F6' },
  chipActive: { backgroundColor: '#1E40AF' },
  chipTxt: { fontSize: 12, color: '#6B7280', textTransform: 'capitalize' },
  chipActiveTxt: { color: '#fff', fontWeight: '600' },
  list: { paddingHorizontal: 12, paddingBottom: 20 },
});

export default LeadListScreen;