// src/components/FilterModal.tsx
import React, { useState } from 'react';
import { Modal, SafeAreaView, View, Text, TouchableOpacity, ScrollView, TextInput, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../home/HomeScreen.styles';
import { VIETNAM_LOCATIONS } from '../../../constants/VietnamLocation';

// Reuse your picker modal logic here or import a generic Picker component

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: { city: string; district: string; min?: number; max?: number; sort: any }) => void;
}

export const FilterModal = ({ visible, onClose, onApply }: FilterModalProps) => {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const provinces = React.useMemo(() => VIETNAM_LOCATIONS.map(p => p.name), []);
  const [districts, setDistricts] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState<'price_asc' | 'price_desc' | null>(null);
  
  // State for internal sub-modals (city picker)
  const [showCityPicker, setShowCityPicker] = useState(false);
  const [showDistrictPicker, setShowDistrictPicker] = useState(false);

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    setSelectedDistrict('');
    const prov = VIETNAM_LOCATIONS.find(p => p.name === city);
    console.log("prov", prov);
    setDistricts(prov ? prov.districts : []);
  };

  const handleReset = () => {
      setSelectedCity(''); setSelectedDistrict(''); setMinPrice(''); setMaxPrice(''); setSortBy(null);
  };

const renderLocationPicker = (
    visible: boolean,
    title: string,
    data: string[],
    onSelect: (item: string) => void,
    onClose: () => void
  ) => (
    <Modal visible={visible} animationType="slide" transparent>
      {/* Container mờ phía sau */}
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
        
        {/* Container nội dung màu trắng */}
        <View style={{ 
            backgroundColor: '#fff', 
            borderTopLeftRadius: 20, 
            borderTopRightRadius: 20, 
            height: '70%', // ✅ Cố định chiều cao 70% màn hình để không bị tụt
            paddingBottom: 30 // ✅ Thêm đệm dưới đáy để tránh thanh Home của iPhone
        }}>
          
          {/* Header của Modal con */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderColor: '#eee' }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{title}</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>
          </View>

          {/* Danh sách */}
          <FlatList
            data={data}
            keyExtractor={(item, index) => item + index}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={{ padding: 16, borderBottomWidth: 1, borderColor: '#f0f0f0' }}
                onPress={() => { onSelect(item); onClose(); }}
              >
                <Text style={{ fontSize: 16 }}>{item}</Text>
              </TouchableOpacity>
            )}
            // Nếu danh sách rỗng, hiện thông báo
            ListEmptyComponent={
                <View style={{padding: 20, alignItems: 'center'}}>
                    <Text style={{color: '#999'}}>Không có dữ liệu</Text>
                </View>
            }
          />
        </View>
      </View>
    </Modal>
  );

  const handleApply = () => {
    onApply({
      city: selectedCity,
      district: selectedDistrict,
      min: minPrice ? parseInt(minPrice) : undefined,
      max: maxPrice ? parseInt(maxPrice) : undefined,
      sort: sortBy
    });
    onClose();
  };

  // ... (Giữ nguyên phần render UI của Modal nhưng dùng các state local ở trên)
  // Lưu ý: Thay vì viết hết code render ở đây, hãy copy phần Modal từ code cũ sang
  
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
        <SafeAreaView style={styles.modalContainer}>
            {/* Header */}
            <View style={styles.modalHeader}>
                <TouchableOpacity onPress={onClose}><Ionicons name="close" size={24} /></TouchableOpacity>
                <Text style={styles.modalTitle}>Bộ lọc tìm kiếm</Text>
                <TouchableOpacity onPress={handleReset}><Text style={{color:'#3B9AFF'}}>Đặt lại</Text></TouchableOpacity>
            </View>
            
        <ScrollView contentContainerStyle={styles.modalContent}>
          {/* Area Section */}
          <View style={styles.filterSection}>
            <Text style={styles.sectionHeader}>Khu vực</Text>
            <View style={styles.locationContainer}>

              {/* City Picker Trigger */}
              <TouchableOpacity
                style={[styles.dropdownBox, !selectedCity && styles.placeholderDropdown]}
                onPress={() => setShowCityPicker(true)}
              >
                <Ionicons name="location-sharp" size={20} color={selectedCity ? "#3B9AFF" : "#999"} style={{ marginRight: 8 }} />
                <Text style={[styles.dropdownText, !selectedCity && { color: '#999' }]}>
                  {selectedCity || "Chọn Tỉnh/Thành phố"}
                </Text>
                <Ionicons name="chevron-down" size={16} color="#999" style={{ marginLeft: 'auto' }} />
              </TouchableOpacity>

              {/* District Picker Trigger */}
              <TouchableOpacity
                style={[styles.dropdownBox, !selectedDistrict && styles.placeholderDropdown, { marginTop: 12 }]}
                onPress={() => {
                  if (!selectedCity) {
                    alert("Vui lòng chọn Tỉnh/Thành phố trước.");
                  } else {
                    setShowDistrictPicker(true);
                  }
                }}
              >
                <Ionicons name="map" size={20} color={selectedDistrict ? "#3B9AFF" : "#999"} style={{ marginRight: 8 }} />
                <Text style={[styles.dropdownText, !selectedDistrict && { color: '#999' }]}>
                  {selectedDistrict || "Chọn Quận/Huyện"}
                </Text>
                <Ionicons name="chevron-down" size={16} color="#999" style={{ marginLeft: 'auto' }} />
              </TouchableOpacity>

            </View>
          </View>

          {/* Sort Section */}
          <View style={styles.filterSection}>
            <Text style={styles.sectionHeader}>Sắp xếp</Text>
            <View style={styles.keywordsContainer}>
              <TouchableOpacity
                style={[styles.keywordChip, sortBy === 'price_asc' && styles.keywordChipActive]}
                onPress={() => setSortBy(sortBy === 'price_asc' ? null : 'price_asc')}
              >
                <Text style={[styles.keywordText, sortBy === 'price_asc' && styles.keywordTextActive]}>Giá tăng dần</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.keywordChip, sortBy === 'price_desc' && styles.keywordChipActive]}
                onPress={() => setSortBy(sortBy === 'price_desc' ? null : 'price_desc')}
              >
                <Text style={[styles.keywordText, sortBy === 'price_desc' && styles.keywordTextActive]}>Giá giảm dần</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Price Section */}
          <View style={styles.filterSection}>
            <Text style={styles.sectionHeader}>Khoảng giá (VNĐ)</Text>
            <View style={styles.priceInputRow}>
              <View style={styles.priceInputContainer}>
                <Text style={styles.priceInputLabel}>Từ</Text>
                <TextInput
                  style={styles.priceInput}
                  placeholder="0"
                  keyboardType="numeric"
                  value={minPrice}
                  onChangeText={setMinPrice}
                />
              </View>
              <View style={styles.priceDash}></View>
              <View style={styles.priceInputContainer}>
                <Text style={styles.priceInputLabel}>Đến</Text>
                <TextInput
                  style={styles.priceInput}
                  placeholder="500.000"
                  keyboardType="numeric"
                  value={maxPrice}
                  onChangeText={setMaxPrice}
                />
              </View>
            </View>
          </View>

          {/* Amenities / Keywords Section */}
          <View style={styles.filterSection}>
            <Text style={styles.sectionHeader}>Tiện ích</Text>
            <View style={styles.keywordsContainer}>
              {['Wifi miễn phí', 'Chỗ để xe', 'Máy lạnh', 'Canteen', 'Shop cầu lông'].map((item) => (
                <TouchableOpacity key={item} style={styles.keywordChip}>
                  <Text style={styles.keywordText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

            <View style={styles.modalFooter}>
                <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
                    <Text style={styles.applyButtonText}>Áp dụng</Text>
                </TouchableOpacity>
            </View>

            {/* Sub-modals cho City/District */}
            {/* ... */}
            {renderLocationPicker(
          showCityPicker,
          "Chọn Tỉnh/Thành phố",
          provinces,
          handleCitySelect,
          () => setShowCityPicker(false)
        )}

        {renderLocationPicker(
          showDistrictPicker,
          "Chọn Quận/Huyện",
          districts,
          (district) => setSelectedDistrict(district),
          () => setShowDistrictPicker(false)
        )}
        </SafeAreaView>
    </Modal>
  );
};