// src/constants/VietnamLocation.ts

// 1. Import dữ liệu JSON gốc
// (Giả sử bạn đang dùng TypeScript và có config cho phép import json, 
// nếu không thì dùng require hoặc copy object vào đây cũng được)
import provinceData from '../assets/data/province.json'; 
import wardData from '../assets/data/ward.json';

// Định nghĩa Interface (nếu dùng TypeScript)
interface ProvinceRaw {
  code: string;
  name: string;
  name_with_type: string;
  slug: string;
  type: string;
}

interface WardRaw {
  code: string;
  name: string;
  name_with_type: string;
  slug: string;
  type: string;
  parent_code: string; // Key quan trọng để liên kết với Tỉnh
}

interface LocationUI {
  name: string;
  districts: string[]; // Lưu ý: Ở đây chứa tên Phường/Xã
}

// 2. Hàm chuyển đổi dữ liệu
const generateLocations = (): LocationUI[] => {
  // Chuyển Object JSON thành Array để dễ xử lý
  const provinces = Object.values(provinceData) as ProvinceRaw[];
  const wards = Object.values(wardData) as WardRaw[];

  // Map qua từng tỉnh để tìm các xã/phường con của nó
  const result = provinces.map((province) => {
    // Lọc ra các xã/phường có parent_code trùng với code của tỉnh
    const childWards = wards
      .filter((ward) => ward.parent_code === province.code)
      .map((ward) => ward.name_with_type); // Lấy tên đầy đủ (VD: Xã Minh Châu)

    // Sắp xếp tên xã/phường theo bảng chữ cái (tuỳ chọn)
    childWards.sort((a, b) => a.localeCompare(b));

    return {
      name: province.name_with_type, // VD: Thành phố Hà Nội
      districts: childWards,         // VD: ["Xã Minh Châu", "Phường A", ...]
    };
  });

  // Sắp xếp tên Tỉnh theo bảng chữ cái (tuỳ chọn)
  result.sort((a, b) => a.name.localeCompare(b.name));

  return result;
};

// 3. Export biến VIETNAM_LOCATIONS đã được xử lý
export const VIETNAM_LOCATIONS = generateLocations();