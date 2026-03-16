// src/components/CourtCard.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Skeleton } from '../../../components/common/Skeleton'; 
import { getCourtImageSource } from '../../../utils/imageHelper';
import { Court } from '../../../types/court';
import { styles } from '../home/HomeScreen.styles';

interface CourtCardProps {
  item: Court;
  onPress: (item: Court) => void;
}

export const CourtCard = React.memo(({ item, onPress }: CourtCardProps) => {
  const [imageSource, setImageSource] = useState(getCourtImageSource(item.image?.uri));
  const isMaintenance = item.status === 'MAINTENANCE';

  useEffect(() => {
    setImageSource(getCourtImageSource(item.image?.uri));
  }, [item.image?.uri]);

  if (item.isSkeleton) {
    return (
       <View style={[styles.cardContainer, { backgroundColor: 'white' }]}>
         <View style={styles.imageContainer}><Skeleton width="100%" height="100%" /></View>
         <View style={styles.cardContent}>
            <Skeleton width="80%" height={16} style={{ marginBottom: 8 }} />
            <Skeleton width="40%" height={12} style={{ marginBottom: 16 }} />
         </View>
       </View>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.cardContainer, isMaintenance && styles.cardDisabled]}
      activeOpacity={isMaintenance ? 1 : 0.9}
      onPress={() => !isMaintenance && onPress(item)}
    >
      <View style={styles.imageContainer}>
        <Image 
            source={imageSource} 
            style={[styles.courtImage, isMaintenance && { opacity: 0.6 }]}
            onError={() => setImageSource(getCourtImageSource(null))}
        />
        {isMaintenance && <View style={styles.maintenanceOverlay}><Text style={styles.maintenanceText}>BẢO TRÌ</Text></View>}
        {!isMaintenance && (
             <View style={styles.overlayIcons}>
               <View style={styles.iconBadge}><Ionicons name="heart-outline" size={16} color="#3B9AFF" /></View>
             </View>
        )}
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.courtName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.courtAddress} numberOfLines={2}>{item.address}</Text>
        <Text style={styles.courtTime}>
           <Text style={{ fontWeight: 'bold' }}>{item.openTime?.substring(0, 5)}</Text> - <Text style={{ fontWeight: 'bold' }}>{item.closeTime?.substring(0, 5)}</Text>
        </Text>
        <TouchableOpacity 
            style={[styles.bookButton, isMaintenance && { backgroundColor: '#ccc' }]}
            disabled={isMaintenance}
            onPress={() => !isMaintenance && onPress(item)}
        >
            <Text style={styles.bookButtonText}>{isMaintenance ? "Bảo trì" : "Đặt ngay"}</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
});