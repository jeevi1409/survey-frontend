import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, TextInput, TouchableOpacity, StyleSheet, Text, RefreshControl } from 'react-native';
import { getSurveys } from '../../api/surveys.api';
import SurveyCard from '../../components/SurveyCard';
import EmptyState from '../../components/EmptyState';
import { useNavigation } from '@react-navigation/native';

const STATUS_FILTERS = ['', 'scheduled', 'in_progress', 'completed', 'dispute', 'out_of_scope'];

const SurveyListScreen = () => {
  const navigation = useNavigation();
  const [surveys, setSurveys] = useState([]);
  const [status, setStatus] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await getSurveys({ status: status || undefined, limit: 50 });
      setSurveys(res.data.data);
    } catch (_) {}
  }, [status]);

  useEffect(() => { load(); }, [load]);
  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  return (
    <View style={s.screen}>
      <View style={s.filters}>
        {STATUS_FILTERS.map((st) => (
          <TouchableOpacity key={st} style={[s.chip, status === st && s.active]} onPress={() => setStatus(st)}>
            <Text style={[s.chipTxt, status === st && s.activeTxt]}>{st || 'All'}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={surveys}
        keyExtractor={(i) => i._id}
        renderItem={({ item }) => (
          <SurveyCard
            survey={item}
            onPress={() => navigation.navigate('ReassignSurvey', { survey: item })}
          />
        )}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={<EmptyState message="No surveys" />}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      />
    </View>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  filters: { flexDirection: 'row', padding: 12, gap: 6, flexWrap: 'wrap' },
  chip: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, backgroundColor: '#F3F4F6' },
  active: { backgroundColor: '#1E40AF' },
  chipTxt: { fontSize: 11, color: '#6B7280', textTransform: 'capitalize' },
  activeTxt: { color: '#fff', fontWeight: '600' },
});

export default SurveyListScreen;