import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, RefreshControl, Alert,
} from 'react-native';
import {
  getNotifications, markRead, markAllRead, deleteAllNotifications,
} from '../../api/notifications.api';
import { formatDateTime } from '../../utils/formatters';
import EmptyState from '../../components/EmptyState';

const typeIcon = {
  survey_assigned: '📋',
  survey_reassigned: '🔄',
  survey_completed: '✅',
  dispute_flagged: '⚠️',
  out_of_scope_flagged: '🚫',
  engineer_swapped: '🔁',
  general: '🔔',
};

const NotificationsScreen = () => {
  const [notifications, setNotifications] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await getNotifications({ limit: 50 });
      setNotifications(res.data.data);
    } catch (_) {}
  }, []);

  useEffect(() => { load(); }, [load]);

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  const handleMarkRead = async (id) => {
    try {
      await markRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
    } catch (_) {}
  };

  const handleClearAll = () =>
    Alert.alert('Clear All', 'Delete all notifications?', [
      { text: 'Cancel' },
      {
        text: 'Clear', style: 'destructive', onPress: async () => {
          await deleteAllNotifications();
          setNotifications([]);
        },
      },
    ]);

  const handleMarkAllRead = async () => {
    await markAllRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <View style={s.screen}>
      {notifications.length > 0 && (
        <View style={s.topBar}>
          {unreadCount > 0 && (
            <TouchableOpacity onPress={handleMarkAllRead} style={s.topBtn}>
              <Text style={s.topBtnTxt}>Mark all read</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={handleClearAll} style={[s.topBtn, s.dangerBtn]}>
            <Text style={[s.topBtnTxt, { color: '#EF4444' }]}>Clear all</Text>
          </TouchableOpacity>
        </View>
      )}
      <FlatList
        data={notifications}
        keyExtractor={(i) => i._id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={<EmptyState message="No notifications" icon="🔔" />}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[s.card, !item.isRead && s.unread]}
            onPress={() => !item.isRead && handleMarkRead(item._id)}
          >
            <Text style={s.icon}>{typeIcon[item.type] || '🔔'}</Text>
            <View style={{ flex: 1 }}>
              <Text style={s.title}>{item.title}</Text>
              <Text style={s.msg}>{item.message}</Text>
              <Text style={s.time}>{formatDateTime(item.createdAt)}</Text>
            </View>
            {!item.isRead && <View style={s.dot} />}
          </TouchableOpacity>
        )}
        contentContainerStyle={{ padding: 12 }}
      />
    </View>
  );
};

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  topBar: { flexDirection: 'row', justifyContent: 'flex-end', padding: 12, gap: 8 },
  topBtn: { paddingHorizontal: 12, paddingVertical: 6, backgroundColor: '#F3F4F6', borderRadius: 8 },
  dangerBtn: { backgroundColor: '#FEF2F2' },
  topBtnTxt: { fontSize: 12, fontWeight: '600', color: '#374151' },
  card: {
    flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#fff',
    borderRadius: 12, padding: 14, marginBottom: 8, gap: 10,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1,
  },
  unread: { borderLeftWidth: 3, borderLeftColor: '#1E40AF' },
  icon: { fontSize: 22, marginTop: 2 },
  title: { fontSize: 14, fontWeight: '700', color: '#111827', marginBottom: 2 },
  msg: { fontSize: 13, color: '#6B7280', marginBottom: 4 },
  time: { fontSize: 11, color: '#9CA3AF' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#1E40AF', marginTop: 6 },
});

export default NotificationsScreen;