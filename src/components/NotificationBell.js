import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getNotifications } from '../api/notifications.api';

const NotificationBell = () => {
  const [unread, setUnread] = useState(0);
  const navigation = useNavigation();

  useEffect(() => {
    let mounted = true;
    const fetch = async () => {
      try {
        const res = await getNotifications({ isRead: false, limit: 1 });
        if (mounted) setUnread(res.data.unreadCount || 0);
      } catch (_) {}
    };
    fetch();
    const interval = setInterval(fetch, 30000); // poll every 30s
    return () => { mounted = false; clearInterval(interval); };
  }, []);

  return (
    <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Notifications')}>
      <Text style={styles.icon}>🔔</Text>
      {unread > 0 && (
        <View style={styles.badge}>
          <Text style={styles.count}>{unread > 99 ? '99+' : unread}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: { padding: 8, marginRight: 4 },
  icon: { fontSize: 20 },
  badge: { position: 'absolute', top: 4, right: 4, backgroundColor: '#EF4444', borderRadius: 8, minWidth: 16, height: 16, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 3 },
  count: { fontSize: 9, color: '#fff', fontWeight: '700' },
});

export default NotificationBell;