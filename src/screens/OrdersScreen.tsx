import React, { useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AuroraTheme } from '../theme/auroraTheme';
import { OrderItem, OrderStatus } from '../data/mockSalesData';
import { GlassCard } from '../components/GlassCard';

interface OrdersScreenProps {
  theme: AuroraTheme;
  orders: OrderItem[];
  onAddOrder: (order: OrderItem) => void;
}

const FILTERS: ('All' | OrderStatus)[] = ['All', 'Paid', 'Shipping', 'Pending'];

export const OrdersScreen: React.FC<OrdersScreenProps> = ({ theme, orders, onAddOrder }) => {
  const [filter, setFilter] = useState<'All' | OrderStatus>('All');
  const [search, setSearch] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [clientName, setClientName] = useState('');
  const [productName, setProductName] = useState('');
  const [amountInput, setAmountInput] = useState('');

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = filter === 'All' || order.status === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      order.client.toLowerCase().includes(q) ||
      order.invoiceNo.toLowerCase().includes(q) ||
      order.product.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleCreateOrder = () => {
    const parsedAmount = parseFloat(amountInput);
    if (!clientName.trim() || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      return;
    }

    const newOrder: OrderItem = {
      id: Date.now().toString(),
      invoiceNo: `#INV-${883 + orders.length}`,
      client: clientName.trim(),
      product: productName.trim() || 'Custom Digital Package',
      amount: parsedAmount,
      itemsCount: 1,
      status: 'Pending',
      dateLabel: 'Just now',
    };

    onAddOrder(newOrder);
    setClientName('');
    setProductName('');
    setAmountInput('');
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search + Add Button */}
        <View style={styles.topRow}>
          <View
            style={[
              styles.searchBox,
              { backgroundColor: theme.inputBg, borderColor: theme.glassBorder },
            ]}
          >
            <Ionicons name="search-outline" size={16} color={theme.textMuted} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search client or invoice..."
              placeholderTextColor={theme.textMuted}
              style={[styles.searchInput, { color: theme.textPrimary }]}
            />
          </View>

          <TouchableOpacity activeOpacity={0.85} onPress={() => setModalVisible(true)}>
            <LinearGradient
              colors={[theme.primaryGradient[0], theme.primaryGradient[2]]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.addBtn}
            >
              <Ionicons name="add" size={20} color="#FFFFFF" />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Filter Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
          <View style={styles.chipRow}>
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <TouchableOpacity
                  key={item}
                  onPress={() => setFilter(item)}
                  style={[
                    styles.filterChip,
                    {
                      backgroundColor: active ? theme.primaryGradient[0] : theme.chipInactiveBg,
                      borderColor: theme.glassBorder,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      { color: active ? '#FFFFFF' : theme.chipInactiveText },
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>

        {/* Order Cards */}
        <View style={styles.list}>
          {filteredOrders.map((order) => {
            const statusStyle = theme.statusColors[order.status];
            return (
              <GlassCard key={order.id} theme={theme} style={styles.orderCard}>
                <View style={styles.orderLeft}>
                  <Text style={[styles.clientName, { color: theme.textPrimary }]}>
                    {order.client}
                  </Text>
                  <Text style={[styles.productSub, { color: theme.textSecondary }]}>
                    {order.invoiceNo} · {order.product}
                  </Text>
                  <Text style={[styles.dateSub, { color: theme.textMuted }]}>
                    {order.dateLabel}
                  </Text>
                </View>

                <View style={styles.orderRight}>
                  <Text style={[styles.amountText, { color: theme.textPrimary }]}>
                    ${order.amount.toLocaleString()}
                  </Text>
                  <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                    <Text style={[styles.statusText, { color: statusStyle.text }]}>
                      {order.status}
                    </Text>
                  </View>
                </View>
              </GlassCard>
            );
          })}
        </View>
      </ScrollView>

      {/* New Order Modal */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View
            style={[
              styles.modalCard,
              { backgroundColor: theme.modalBg, borderColor: theme.glassBorder },
            ]}
          >
            <Text style={[styles.modalTitle, { color: theme.textPrimary }]}>New Invoice</Text>

            <TextInput
              value={clientName}
              onChangeText={setClientName}
              placeholder="Client Name (e.g. Aria Studio)"
              placeholderTextColor={theme.textMuted}
              style={[
                styles.modalInput,
                { backgroundColor: theme.inputBg, color: theme.textPrimary, borderColor: theme.glassBorder },
              ]}
            />
            <TextInput
              value={productName}
              onChangeText={setProductName}
              placeholder="Product / Service"
              placeholderTextColor={theme.textMuted}
              style={[
                styles.modalInput,
                { backgroundColor: theme.inputBg, color: theme.textPrimary, borderColor: theme.glassBorder },
              ]}
            />
            <TextInput
              value={amountInput}
              onChangeText={setAmountInput}
              placeholder="Amount ($)"
              keyboardType="numeric"
              placeholderTextColor={theme.textMuted}
              style={[
                styles.modalInput,
                { backgroundColor: theme.inputBg, color: theme.textPrimary, borderColor: theme.glassBorder },
              ]}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={[styles.cancelBtn, { borderColor: theme.glassBorder }]}
              >
                <Text style={{ color: theme.textSecondary, fontWeight: '700' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleCreateOrder} style={styles.saveBtnWrapper}>
                <LinearGradient
                  colors={[theme.primaryGradient[0], theme.primaryGradient[1]]}
                  style={styles.saveBtn}
                >
                  <Text style={styles.saveBtnText}>Add Order</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 104,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 44,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipScroll: {
    flexGrow: 0,
  },
  chipRow: {
    flexDirection: 'row',
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 12,
    fontWeight: '700',
  },
  list: {
    gap: 10,
  },
  orderCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 20,
    paddingVertical: 14,
  },
  orderLeft: {
    flex: 1,
    paddingRight: 10,
  },
  clientName: {
    fontSize: 14,
    fontWeight: '800',
  },
  productSub: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
  dateSub: {
    fontSize: 11,
    marginTop: 3,
  },
  orderRight: {
    alignItems: 'flex-end',
    gap: 6,
  },
  amountText: {
    fontSize: 15,
    fontWeight: '900',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    gap: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  modalInput: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 44,
    fontSize: 14,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  cancelBtn: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnWrapper: {
    flex: 1,
  },
  saveBtn: {
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
});
