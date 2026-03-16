import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { styles } from './HomeScreen.styles';
import { Header } from '../../../components/Header';
import { CourtCard,  } from '../components/CourtCard';
import { FilterModal } from '../components/FilterModal';
import { useCourtLogic } from '../../../hooks/useCourtLogic';
import { Court } from '../../../types/court';

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [isFilterVisible, setFilterVisible] = useState(false);
  const [searchText, setSearchText] = useState('');

  // Sử dụng custom hook
  const { 
    courts, 
    isLoading, 
    refreshing, 
    totalPages, 
    currentPage, 
    setCurrentPage, 
    onRefresh, 
    fetchCourts 
  } = useCourtLogic();

  useEffect(() => {
    fetchCourts(); // Initial load
  }, [fetchCourts]);

  const handleSearch = () => {
    fetchCourts({ searchText });
  };

  const handleApplyFilter = (filters: any) => {
    fetchCourts({ ...filters, searchText });
    setFilterVisible(false);
  };

  // Pagination Logic (UI Component)
  const renderPagination = () => {
    if (totalPages <= 1) return null;
    // Logic tạo mảng trang đơn giản
    const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
         if(totalPages <= 5) return i + 1;
         // Logic hiển thị trang thông minh hơn (giữ nguyên logic cũ nếu muốn)
         return i + 1; 
    });

    return (
      <View style={styles.paginationContainer}>
        <TouchableOpacity 
            style={styles.pageButton} 
            disabled={currentPage === 1}
            onPress={() => setCurrentPage(currentPage - 1)}
        >
          <Ionicons name="chevron-back" size={20} color={currentPage === 1 ? "#ccc" : "#333"} />
        </TouchableOpacity>
        
        {/* Render số trang */}
        <Text style={{marginHorizontal: 10}}>Trang {currentPage} / {totalPages}</Text>

        <TouchableOpacity 
            style={styles.pageButton} 
            disabled={currentPage === totalPages}
            onPress={() => setCurrentPage(currentPage + 1)}
        >
          <Ionicons name="chevron-forward" size={20} color={currentPage === totalPages ? "#ccc" : "#333"} />
        </TouchableOpacity>
      </View>
    );
  };

  const renderHeader = () => (
    <View>
      <Header />
      <View style={styles.titleContainer}>
        <Text style={styles.mainTitle}>Đặt sân cầu lông bạn muốn!</Text>
        <View style={styles.separator} />
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color="#666" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm theo tên, địa chỉ..."
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={handleSearch}
          />
        </View>
        <TouchableOpacity style={styles.filterBtn} onPress={() => setFilterVisible(true)}>
          <Ionicons name="options-outline" size={24} color="#3B9AFF" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const SKELETON_DATA = Array(6).fill(0).map((_, i) => ({ id: -1 - i, isSkeleton: true } as Court));
  console.log("skeleton data" , SKELETON_DATA);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={isLoading ? SKELETON_DATA : courts}
        renderItem={({ item }) => (
            <CourtCard item={item} onPress={(court) => navigation.navigate('CourtDetail', { court })} />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={!isLoading ? renderPagination : null}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#3B9AFF']} />
        }
        ListEmptyComponent={
          !isLoading ? (
            <View style={{ alignItems: 'center', marginTop: 50 }}>
              <Ionicons name="search-outline" size={60} color="#ccc" />
              <Text style={{ color: '#666', marginTop: 10 }}>Không tìm thấy sân nào.</Text>
            </View>
          ) : null
        }
      />
      
      <FilterModal 
        visible={isFilterVisible} 
        onClose={() => setFilterVisible(false)} 
        onApply={handleApplyFilter} 
      />
    </SafeAreaView>
  );
}