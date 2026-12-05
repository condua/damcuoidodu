export interface StoryChapter {
  id: string;
  year: string;
  title: string;
  location: string;
  description: string;
  image: string;
  imageFocus?: string;
}

export interface TimelineItem {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'sun' | 'camera' | 'rings' | 'utensils' | 'music';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  aspect: 'wide' | 'portrait' | 'square';
  objectPosition?: string;
}

export interface BankGiftInfo {
  id: string;
  sideLabel: string;
  holderName: string;
  bankName: string;
  accountNumber: string;
  branch: string;
  note: string;
}

export interface GuestbookEntry {
  id: string;
  author: string;
  relation: string;
  message: string;
  createdAt: string;
}

export const WEDDING_IMAGES = {
  hero: '/src/assets/images/wedding_hero_couple_1796437810082.jpg',
  groom: '/src/assets/images/portrait_groom_1796437810395.jpg',
  bride: '/src/assets/images/portrait_bride_1796437810308.jpg',
  proposal: '/src/assets/images/story_proposal_1796437812770.jpg',
  ceremony: '/src/assets/images/gallery_ceremony_1796437812501.jpg',
  thankYou: '/src/assets/images/thank_you_evening_1796437811929.jpg',
} as const;

export const COUPLE_INFO = {
  bride: {
    shortName: 'Minh Anh',
    fullName: 'Nguyễn Trần Minh Anh',
    title: 'Cô Dâu',
    roleDesc: 'Kiến trúc sư nội thất · Yêu ánh nắng ban mai, hoa lan trắng và những chuyến đi chậm.',
    parents: {
      father: 'Ông Nguyễn Minh Quang',
      mother: 'Bà Trần Thị Thu Hà',
      address: 'Phường Thảo Điền, TP. Thủ Đức, TP.HCM',
    },
    portrait: WEDDING_IMAGES.bride,
  },
  groom: {
    shortName: 'Hoàng Nam',
    fullName: 'Lê Hoàng Nam',
    title: 'Chú Rể',
    roleDesc: 'Giám đốc sáng tạo · Trầm tĩnh, tinh tế và luôn giữ lời hứa pha cà phê mỗi sáng.',
    parents: {
      father: 'Ông Lê Văn Hùng',
      mother: 'Bà Phạm Ngọc Bích',
      address: 'Quận Hoàn Kiếm, Hà Nội',
    },
    portrait: WEDDING_IMAGES.groom,
  },
  weddingDateIso: '2027-02-14T11:30:00+07:00',
  weddingEndIso: '2027-02-14T15:30:00+07:00',
  displayDate: '14 . 02 . 2027',
  lunarDate: 'Ngày 09 Tháng Giêng Năm Đinh Mùi',
  dayOfWeek: 'Chủ Nhật',
  city: 'Sài Gòn',
  hashtag: '#MinhAnhHoangNam2027',
};

export const VENUE_INFO = {
  name: 'GEM Center — Sảnh Pollux',
  address: 'Số 08 Nguyễn Bỉnh Khiêm, Phường Đa Kao, Quận 1, TP. Hồ Chí Minh',
  ceremonyTime: '11:00 — Nghi thức đón khách & chụp ảnh lưu niệm',
  banquetTime: '12:00 — Khai tiệc & Nâng ly chung vui',
  valetNote: 'Hỗ trợ gửi xe hầm B1–B2 và dịch vụ Valet Parking ngay tại cổng chính.',
  mapsUrl: 'https://maps.google.com/?q=GEM+Center+8+Nguyen+Binh+Khiem+Quan+1+Ho+Chi+Minh',
  coordinatesLabel: '10.7878° N · 106.7011° E',
};

export const WEDDING_TIMELINE: TimelineItem[] = [
  {
    id: 'vu-quy',
    time: '08:30',
    title: 'Lễ Gia Tiên & Rước Dâu',
    subtitle: 'Tư gia Nhà Gái · Thảo Điền',
    description: 'Nghi thức dâng hương gia tiên, trao tráp lễ và lời chúc phúc ấm áp từ hai bên gia đình.',
    icon: 'sun',
  },
  {
    id: 'welcome',
    time: '11:00',
    title: 'Đón Khách & Gallery Kỷ Niệm',
    subtitle: 'Sảnh Pollux · GEM Center',
    description: 'Thưởng thức trà hoa, ký tên lưu bút và lưu giữ những khung hình đầu tiên cùng cô dâu chú rể.',
    icon: 'camera',
  },
  {
    id: 'ceremony',
    time: '11:45',
    title: 'Nghi Thức Thành Hôn & Trao Nhẫn',
    subtitle: 'Sân khấu chính · Ánh nến Champagne',
    description: 'Khoảnh khắc thiêng liêng trao lời thề nguyện, cắt bánh cưới và rót tháp champagne khai tiệc.',
    icon: 'rings',
  },
  {
    id: 'banquet',
    time: '12:15',
    title: 'Khai Tiệc Trưa Thân Mật',
    subtitle: 'Thực đơn Fine Dining 6 món',
    description: 'Cùng nâng ly chúc mừng trong giai điệu acoustic du dương và không gian hoa tươi lãng mạn.',
    icon: 'utensils',
  },
  {
    id: 'first-dance',
    time: '14:00',
    title: 'First Dance & Tung Hoa Cưới',
    subtitle: 'Khép lại buổi tiệc trọn vẹn',
    description: 'Điệu nhảy đầu tiên của hai vợ chồng và nghi thức tung hoa gửi trao may mắn tới bạn bè thân thương.',
    icon: 'music',
  },
];

export const LOVE_STORY: StoryChapter[] = [
  {
    id: 'first-met',
    year: 'Thu 2021',
    title: 'Lần Đầu Gặp Gỡ Dưới Mái Hiên Mưa',
    location: 'Một triển lãm kiến trúc tại Quận 1',
    description:
      'Cả hai cùng trú mưa bên hiên phòng tranh trên đường Đồng Khởi. Câu chuyện bắt đầu từ cuốn catalogue triển lãm bị ướt góc và tách trà gừng ấm.',
    image: WEDDING_IMAGES.ceremony,
    imageFocus: 'object-left',
  },
  {
    id: 'first-trip',
    year: 'Xuân 2023',
    title: 'Chuyến Đi Đầu Tiên Lên Cao Nguyên',
    location: 'Hồ Tuyền Lâm, Đà Lạt',
    description:
      'Những buổi sáng sương giăng mặt hồ, đi bộ dưới hàng thông già và nhận ra chỉ cần có nhau thì mọi hành trình đều trở thành nhà.',
    image: WEDDING_IMAGES.proposal,
    imageFocus: 'object-center',
  },
  {
    id: 'proposal',
    year: 'Đông 2025',
    title: 'Lời Cầu Hôn Giữa Ánh Hoàng Hôn',
    location: 'Cầu gỗ ven hồ lúc chạng vạng',
    description:
      'Khi mặt trời dần khuất sau rặng thông, Hoàng Nam quỳ gối với chiếc nhẫn nhỏ giấu suốt ba tháng trời — và Minh Anh gật đầu trong nước mắt hạnh phúc.',
    image: WEDDING_IMAGES.hero,
    imageFocus: 'object-center',
  },
  {
    id: 'forever',
    year: '14 . 02 . 2027',
    title: 'Chương Mới Mang Tên Gia Đình',
    location: 'Sài Gòn',
    description:
      'Sau hơn năm năm đồng hành, chúng mình chính thức nắm tay nhau bước vào hành trình hôn nhân, với sự chứng giám yêu thương của gia đình và bạn bè.',
    image: WEDDING_IMAGES.thankYou,
    imageFocus: 'object-center',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g-1',
    src: WEDDING_IMAGES.hero,
    title: 'Khúc Dạo Đầu Trong Nhà Kính',
    caption: 'Khoảnh khắc nắng vàng xuyên qua vòm hoa hồng trắng và khăn voan lụa.',
    aspect: 'wide',
    objectPosition: 'center',
  },
  {
    id: 'g-2',
    src: WEDDING_IMAGES.bride,
    title: 'Nét Dịu Dàng Ban Mai',
    caption: 'Minh Anh trong thiết kế váy cưới satin cổ điển cùng hoa lan hồ điệp trắng.',
    aspect: 'portrait',
    objectPosition: 'top',
  },
  {
    id: 'g-3',
    src: WEDDING_IMAGES.groom,
    title: 'Chờ Đợi Giờ Khắc Thiêng Liêng',
    caption: 'Hoàng Nam bên khung cửa vòm gỗ cổ điển trước giờ đón dâu.',
    aspect: 'portrait',
    objectPosition: 'top',
  },
  {
    id: 'g-4',
    src: WEDDING_IMAGES.proposal,
    title: 'Hoàng Hôn Hồ Tuyền Lâm',
    caption: 'Bộ ảnh kỷ niệm tại Đà Lạt — nơi lưu giữ lời hứa trăm năm.',
    aspect: 'square',
    objectPosition: 'center',
  },
  {
    id: 'g-5',
    src: WEDDING_IMAGES.ceremony,
    title: 'Bàn Tiệc Ánh Nến & Hoa Hồng',
    caption: 'Không gian tiệc cưới tinh giản với nến cao, pha lê và khăn trải champagne.',
    aspect: 'square',
    objectPosition: 'center',
  },
  {
    id: 'g-6',
    src: WEDDING_IMAGES.thankYou,
    title: 'Điệu Nhảy Dưới Ánh Đèn Đêm',
    caption: 'Điệu First Dance ấm áp dưới ngàn ánh đèn lung linh cùng những người thân yêu.',
    aspect: 'wide',
    objectPosition: 'center',
  },
];

export const DRESS_CODE = [
  {
    name: 'Champagne Gold',
    hex: '#D6B88D',
    note: 'Thanh lịch & ấm áp',
  },
  {
    name: 'Warm Ivory',
    hex: '#F2ECE1',
    note: 'Nhẹ nhàng, trang nhã',
  },
  {
    name: 'Espresso Brown',
    hex: '#3A2E25',
    note: 'Sang trọng cổ điển',
  },
  {
    name: 'Sage Olive',
    hex: '#7E8774',
    note: 'Tự nhiên & hài hòa',
  },
];

export const BANK_GIFTS: BankGiftInfo[] = [
  {
    id: 'groom-bank',
    sideLabel: 'Mừng Cưới Nhà Trai',
    holderName: 'LE HOANG NAM',
    bankName: 'Vietcombank · CN Hoàn Kiếm',
    accountNumber: '0011004589210',
    branch: 'Hà Nội',
    note: 'Nội dung: Tên bạn + Chúc mừng Hoàng Nam & Minh Anh',
  },
  {
    id: 'bride-bank',
    sideLabel: 'Mừng Cưới Nhà Gái',
    holderName: 'NGUYEN TRAN MINH ANH',
    bankName: 'Techcombank · CN Sài Gòn',
    accountNumber: '19036842105018',
    branch: 'TP. Hồ Chí Minh',
    note: 'Nội dung: Tên bạn + Chúc mừng Minh Anh & Hoàng Nam',
  },
];

export const INITIAL_GUESTBOOK: GuestbookEntry[] = [
  {
    id: 'gb-seed-1',
    author: 'Gia đình Anh Tuấn & Chị Lan',
    relation: 'Người thân Nhà Gái',
    message:
      'Chúc hai em Minh Anh và Hoàng Nam trăm năm hạnh phúc, luôn yêu thương, thấu hiểu và đồng hành cùng nhau trên mọi nẻo đường.',
    createdAt: '2026-12-01T09:15:00Z',
  },
  {
    id: 'gb-seed-2',
    author: 'Phạm Gia Huy',
    relation: 'Bạn thân Đại học của Chú Rể',
    message:
      'Từ những ngày đầu chứng kiến hai bạn đi trú mưa cùng nhau tới hôm nay, thật sự ngưỡng mộ hành trình của cả hai. Chúc mừng hạnh phúc viên mãn!',
    createdAt: '2026-12-02T14:40:00Z',
  },
  {
    id: 'gb-seed-3',
    author: 'Ngọc Diệp & Studio KTS',
    relation: 'Đồng nghiệp Cô Dâu',
    message:
      'Chúc cô dâu xinh đẹp nhất team luôn rạng rỡ, an yên và có một ngày cưới thật đáng nhớ bên gia đình nhỏ mới.',
    createdAt: '2026-12-03T18:20:00Z',
  },
];
