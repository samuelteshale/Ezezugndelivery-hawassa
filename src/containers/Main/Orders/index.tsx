import { View, Text, FlatList, Platform, RefreshControl, Dimensions } from 'react-native';
import React, { useEffect, useState } from 'react';
import { NavigationProp } from '@react-navigation/native';
import Colors from '../../../style/Colors';
import Font from '../../../assets/fonts/Typography';
import { StatusBar } from 'react-native';
import OrderItem from '../../../components/OrderItem';
import { useRequest } from '../../../hooks/useRequest';
import { fetchMyOrder$ } from '../../../api/Order/fetchOrder';
import LoadingComponent from '../../../components/LoadingComponent';
import { useUserStore } from '../../../store/userStore';
import useAuthStore from '../../../store/authStore';

interface OrdersProps {
  navigation: NavigationProp<any>;
}

interface OrderType {
  // Add your order type properties here
  id: string;
  // ... other properties
}

const Orders: React.FC<OrdersProps> = ({ navigation }) => {
  const fetchMyOrderReq = useRequest();
  const [allOrders, setAllMyOrders] = useState<OrderType[]>([]);
  const { closeModal, modalVisible, openModal } = useAuthStore() as {
    closeModal: () => void;
    modalVisible: boolean;
    openModal: () => void;
  };
  const { user } = useUserStore(({ user }) => ({ user }));
  const [refreshingOrder, setRefreshingOrder] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchOrders = (currentPage: number, limit: number) => {
    if (!hasMore) return;
    fetchMyOrderReq.doRequest(fetchMyOrder$(user?.token, currentPage, limit));
  };

  useEffect(() => {
    if (user) {
      fetchOrders(1, 10);
    } else {
      openModal();
    }
  }, []);

  const onRefresh = () => {
    setPage(1);
    setHasMore(true);
    setAllMyOrders([]);
    fetchOrders(1, 10);
  };

  const onEndReached = () => {
    if (!fetchMyOrderReq.isLoading && hasMore) {
      setPage((prev) => prev + 1);
    }
  };

  useEffect(() => {
    if (page > 1 && user) {
      fetchOrders(page, 10);
    }
  }, [page]);

  useEffect(() => {
    let subscribe = true;
    if (subscribe && fetchMyOrderReq.isSuccess) {
      const newOrders = fetchMyOrderReq?.response?.orders || [];
      if (newOrders.length === 0) {
        setHasMore(false);
      }
      setAllMyOrders((prev) => (page === 1 ? newOrders : [...prev, ...newOrders]));
    }
    return () => {
      subscribe = false;
    };
  }, [fetchMyOrderReq.isSuccess]);

  return (
    <View
      style={{
        backgroundColor: '#f9f9f9',
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: Platform.OS === 'ios' ? 40 : 0,
      }}
    >
      <StatusBar backgroundColor={'#f9f9f9'} barStyle={'dark-content'} />
      <Text style={{ color: Colors.BLACK, fontSize: 22, fontFamily: Font.Bold }}>My Orders</Text>
      {fetchMyOrderReq.isLoading && page === 1 ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <LoadingComponent height={200} />
        </View>
      ) : (
        <View style={{ marginTop: 20 }}>
          <FlatList
            data={allOrders}
            refreshControl={<RefreshControl refreshing={refreshingOrder} onRefresh={onRefresh} />}
            renderItem={({ item, index }) => (
              <OrderItem
                key={index}
                item={item}
                onPress={() => {
                  navigation.navigate('OrderDetail', { item });
                }}
              />
            )}
            ListFooterComponent={() => (
              <View style={{ height: 20 }}>
                {fetchMyOrderReq.isLoading && page > 1 && <LoadingComponent height={50} />}
              </View>
            )}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
            ListEmptyComponent={() => (
              <View
                style={{
                  flex: 1,
                  marginTop: Dimensions.get('screen').height / 2 - 50,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: Colors.BLACK, fontSize: 22, fontFamily: Font.Bold }}>
                  No Order Found
                </Text>
              </View>
            )}
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
      )}
    </View>
  );
};

export default Orders;
