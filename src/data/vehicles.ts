export type VehicleCategory = 'SUV' | 'Sedán' | 'Hatchback';

export interface BilingualText {
  es: string;
  ko: string;
}

export interface InspectionCheckpoint {
  area: BilingualText;
  status: BilingualText;
  detail: BilingualText;
  verified: boolean;
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  trim: string;
  year: number;
  category: VehicleCategory;
  mileageKm: number;
  fuel: BilingualText;
  transmission: BilingualText;
  drivetrain: string;
  engine: string;
  colorName: BilingualText;
  bodyTone: {
    highlight: string;
    mid: string;
    shadow: string;
  };
  priceUsd: number;
  originCity: BilingualText;
  availability: BilingualText;
  conditionSummary: BilingualText;
  isDemoUnit: boolean;
  demoNote: BilingualText;
  replacedParts: BilingualText[];
  inspectionPoints: InspectionCheckpoint[];
}

export const HERO_IMAGE_PATH = '/assets/aistudio/____________SUV________17f45cd4.png';

export const WHATSAPP_CONFIG = {
  // Reemplazar con el número oficial de la empresa en formato internacional sin signos (ej: 595981123456)
  officialNumber: '',
  displayPlaceholder: '+595 9XX XXX XXX',
};

export const VEHICLES: Vehicle[] = [
  {
    id: 'KAP-001',
    brand: 'Hyundai',
    model: 'Tucson',
    trim: 'Inspiration 2.0',
    year: 2021,
    category: 'SUV',
    mileageKm: 42000,
    fuel: { es: 'Gasolina', ko: '가솔린' },
    transmission: { es: 'Automática 6 vel.', ko: '자동 6단' },
    drivetrain: '2WD',
    engine: '2.0L Smartstream',
    colorName: { es: 'Plata Titanio', ko: '티타늄 실버' },
    bodyTone: { highlight: '#E6ECF2', mid: '#98A8B8', shadow: '#4B5D70' },
    priceUsd: 14800,
    originCity: { es: 'Seúl, Corea del Sur', ko: '대한민국 서울' },
    availability: { es: 'En preparación local', ko: '현지 정비 중' },
    conditionSummary: {
      es: 'Ficha técnica de demostración · Pendiente de inspección final',
      ko: '데모 차량 정보 · 최종 점검 대기',
    },
    isDemoUnit: true,
    demoNote: {
      es: 'Unidad ilustrativa de ejemplo. Antes de publicar, sustituir por fotografías de llegada, número de chasis real y presupuesto confirmado.',
      ko: '예시용 데모 차량입니다. 실제 운영 시 현지 입고 사진, 차대번호 및 확정 견적으로 교체해야 합니다.',
    },
    replacedParts: [
      { es: 'Filtro de aire y aceite OEM Hyundai Mobis', ko: '현대 모비스 순정 에어/오일 필터' },
      { es: 'Pastillas de freno delanteras originales', ko: '순정 프론트 브레이크 패드' },
      { es: 'Batería AGM 12V nueva', ko: '신품 AGM 12V 배터리' },
    ],
    inspectionPoints: [
      {
        area: { es: 'Motor y transmisión', ko: '엔진 및 변속기' },
        status: { es: 'Por verificar en arribo', ko: '입고 후 점검 예정' },
        detail: { es: 'Prueba de compresión, escaneo OBD y nivel de fluidos.', ko: '압축 압력 테스트, OBD 스캔 및 오일류 점검' },
        verified: true,
      },
      {
        area: { es: 'Carrocería y pintura', ko: '외판 및 도장' },
        status: { es: 'Documentación previa en Corea', ko: '한국 출고 전 기록 보유' },
        detail: { es: 'Medición de espesor de pintura y registro fotográfico.', ko: '도막 측정 및 외관 사진 기록' },
        verified: true,
      },
      {
        area: { es: 'Suspensión y frenos', ko: '하체 및 제동장치' },
        status: { es: 'Revisión programada en taller', ko: '현지 워크숍 점검 예정' },
        detail: { es: 'Control de bujes, amortiguadores y alineación para rutas locales.', ko: '부싱, 쇼크업소버 및 파라과이 도로 맞춤 얼라인먼트' },
        verified: false,
      },
    ],
  },
  {
    id: 'KAP-002',
    brand: 'Kia',
    model: 'Sportage',
    trim: 'Prestige 2.0 CRDi',
    year: 2020,
    category: 'SUV',
    mileageKm: 55000,
    fuel: { es: 'Diésel', ko: '디젤' },
    transmission: { es: 'Automática 8 vel.', ko: '자동 8단' },
    drivetrain: 'AWD',
    engine: '2.0L R-Engine',
    colorName: { es: 'Gris Grafito', ko: '그래파이트 그레이' },
    bodyTone: { highlight: '#CBD5E1', mid: '#64748B', shadow: '#2E3B4E' },
    priceUsd: 13900,
    originCity: { es: 'Incheon, Corea del Sur', ko: '대한민국 인천' },
    availability: { es: 'Disponible para reserva', ko: '예약 가능' },
    conditionSummary: {
      es: 'Ficha técnica de demostración · Documentación en revisión',
      ko: '데모 차량 정보 · 서류 검토 중',
    },
    isDemoUnit: true,
    demoNote: {
      es: 'Unidad ilustrativa de ejemplo. Sustituir por historial real de mantenimiento y reporte de exportación de Corea.',
      ko: '예시용 데모 차량입니다. 실제 정비 이력과 한국 수출 말소 서류로 대체해야 합니다.',
    },
    replacedParts: [
      { es: 'Kit de correa de accesorios Kia Genuine', ko: '기아 순정 겉벨트 세트' },
      { es: 'Juego de escobillas y filtros de cabina', ko: '와이퍼 및 에어컨 항균 필터' },
    ],
    inspectionPoints: [
      {
        area: { es: 'Motor y transmisión', ko: '엔진 및 변속기' },
        status: { es: 'Registro en puerto de salida', ko: '선적항 출고 기록 완료' },
        detail: { es: 'Verificación de inyectores, turbo y respuesta de caja.', ko: '인젝터, 터보 및 변속 반응 점검' },
        verified: true,
      },
      {
        area: { es: 'Carrocería y pintura', ko: '외판 및 도장' },
        status: { es: 'Sin daños estructurales reportados', ko: '주요 골격 무사고 기록' },
        detail: { es: 'Revisión de largueros, parachoques y ópticas originales.', ko: '프레임, 범퍼 및 순정 헤드램프 확인' },
        verified: true,
      },
      {
        area: { es: 'Climatización e interior', ko: '공조 및 실내' },
        status: { es: 'Pendiente de limpieza y prueba', ko: '실내 클리닝 및 테스트 예정' },
        detail: { es: 'Comprobación de compresor A/C adaptado al clima paraguayo.', ko: '파라과이 기후에 맞춘 에어컨 컴프레서 성능 점검' },
        verified: false,
      },
    ],
  },
  {
    id: 'KAP-003',
    brand: 'Hyundai',
    model: 'Santa Fe',
    trim: 'Calligraphy 2.2',
    year: 2019,
    category: 'SUV',
    mileageKm: 64000,
    fuel: { es: 'Diésel', ko: '디젤' },
    transmission: { es: 'Automática 8 vel.', ko: '자동 8단' },
    drivetrain: 'HTRAC AWD',
    engine: '2.2L e-VGT',
    colorName: { es: 'Plata Metálico', ko: '메탈릭 실버' },
    bodyTone: { highlight: '#F1F5F9', mid: '#94A3B8', shadow: '#3E4F65' },
    priceUsd: 18400,
    originCity: { es: 'Busan, Corea del Sur', ko: '대한민국 부산' },
    availability: { es: 'En tránsito marítimo', ko: '해상 운송 중' },
    conditionSummary: {
      es: 'Ficha técnica de demostración · Carga programada',
      ko: '데모 차량 정보 · 선적 일정 확인',
    },
    isDemoUnit: true,
    demoNote: {
      es: 'Unidad ilustrativa de ejemplo. Confirmar fecha de arribo en puerto y costos de despacho aduanero.',
      ko: '예시용 데모 차량입니다. 입항 일정 및 통관 비용 확정이 필요합니다.',
    },
    replacedParts: [
      { es: 'Amortiguadores traseros OEM', ko: '순정 리어 쇼크업소버' },
      { es: 'Neumáticos 235/55 R19 verificados', ko: '235/55 R19 타이어 상태 점검 완료' },
    ],
    inspectionPoints: [
      {
        area: { es: 'Motor y transmisión', ko: '엔진 및 변속기' },
        status: { es: 'Inspección previa aprobada', ko: '출고 전 1차 점검 완료' },
        detail: { es: 'Lectura electrónica sin códigos de falla activos.', ko: '전자 진단기 오류 코드 없음 확인' },
        verified: true,
      },
      {
        area: { es: 'Carrocería y pintura', ko: '외판 및 도장' },
        status: { es: 'Detalle menor documentado', ko: '경미한 생활 기스 기록됨' },
        detail: { es: 'Pulido preventivo incluido antes de la entrega.', ko: '인도 전 광택 작업 포함 예정' },
        verified: true,
      },
      {
        area: { es: 'Electrónica y asistencias', ko: '전자장비 및 안전옵션' },
        status: { es: 'Verificado en Corea', ko: '한국 현지 기능 확인' },
        detail: { es: 'Sensores de estacionamiento, cámara 360° y control crucero.', ko: '주차 센서, 어라운드 뷰 및 크루즈 컨트롤' },
        verified: true,
      },
    ],
  },
  {
    id: 'KAP-004',
    brand: 'Hyundai',
    model: 'Avante',
    trim: 'Smart 1.6',
    year: 2020,
    category: 'Sedán',
    mileageKm: 58000,
    fuel: { es: 'Gasolina', ko: '가솔린' },
    transmission: { es: 'IVT Automática', ko: 'IVT 무단변속기' },
    drivetrain: 'FWD',
    engine: '1.6L MPI',
    colorName: { es: 'Blanco Polar', ko: '폴라 화이트' },
    bodyTone: { highlight: '#FFFFFF', mid: '#CBD5E1', shadow: '#64748B' },
    priceUsd: 10900,
    originCity: { es: 'Suwon, Corea del Sur', ko: '대한민국 수원' },
    availability: { es: 'Lista para entrega', ko: '즉시 인도 가능' },
    conditionSummary: {
      es: 'Ficha técnica de demostración · Uso urbano eficiente',
      ko: '데모 차량 정보 · 도심 주행 최적화',
    },
    isDemoUnit: true,
    demoNote: {
      es: 'Unidad ilustrativa de ejemplo. Sustituir por documentación y ficha final del vehículo.',
      ko: '예시용 데모 차량입니다. 실제 차량 서류와 최종 점검표로 교체해 주세요.',
    },
    replacedParts: [
      { es: 'Aceite de transmisión IVT Hyundai', ko: '현대 순정 IVT 미션 오일' },
      { es: 'Bujías de iridio originales', ko: '순정 이리듐 점화플러그' },
    ],
    inspectionPoints: [
      {
        area: { es: 'Motor y transmisión', ko: '엔진 및 변속기' },
        status: { es: 'Servicio completo en taller', ko: '워크숍 정비 완료' },
        detail: { es: 'Cambio de fluidos y prueba de ruta urbana.', ko: '오일류 교환 및 시내 주행 테스트' },
        verified: true,
      },
      {
        area: { es: 'Carrocería y pintura', ko: '외판 및 도장' },
        status: { es: 'Pintura original verificada', ko: '순정 도장 상태 확인' },
        detail: { es: 'Sin reemplazo de paneles principales.', ko: '주요 외판 교환 이력 없음' },
        verified: true,
      },
      {
        area: { es: 'Sistema eléctrico', ko: '전기 계통' },
        status: { es: 'Alternador y batería revisados', ko: '알터네이터 및 배터리 점검' },
        detail: { es: 'Carga estable dentro de parámetros de fábrica.', ko: '제조사 기준 정상 전압 유지' },
        verified: true,
      },
    ],
  },
  {
    id: 'KAP-005',
    brand: 'Kia',
    model: 'Cerato (K3)',
    trim: 'Signature 1.6',
    year: 2021,
    category: 'Sedán',
    mileageKm: 47000,
    fuel: { es: 'Gasolina', ko: '가솔린' },
    transmission: { es: 'Automática 6 vel.', ko: '자동 6단' },
    drivetrain: 'FWD',
    engine: '1.6L Gamma II',
    colorName: { es: 'Azul Horizonte', ko: '호라이즌 블루' },
    bodyTone: { highlight: '#93B4D8', mid: '#3B6494', shadow: '#162D4C' },
    priceUsd: 12600,
    originCity: { es: 'Daegu, Corea del Sur', ko: '대한민국 대구' },
    availability: { es: 'En preparación local', ko: '현지 상품화 중' },
    conditionSummary: {
      es: 'Ficha técnica de demostración · Repuestos coordinados',
      ko: '데모 차량 정보 · 순정 부품 확보 완료',
    },
    isDemoUnit: true,
    demoNote: {
      es: 'Unidad ilustrativa de ejemplo. Reemplazar por fotos reales del taller antes de publicar.',
      ko: '예시용 데모 차량입니다. 게시 전 실제 워크숍 작업 사진으로 교체하세요.',
    },
    replacedParts: [
      { es: 'Paragolpes delantero original importado', ko: '수입 순정 프론트 범퍼 교체' },
      { es: 'Sensor de estacionamiento OEM', ko: '순정 주차 감지 센서' },
    ],
    inspectionPoints: [
      {
        area: { es: 'Reparación documentada', ko: '수리 내역 투명 공개' },
        status: { es: 'Registro antes / después', ko: '수리 전후 사진 보관' },
        detail: { es: 'Sustitución cosmética frontal con pieza original de Corea.', ko: '한국 직수입 순정 부품을 사용한 외장 복원' },
        verified: true,
      },
      {
        area: { es: 'Tren delantero', ko: '전륜 하체' },
        status: { es: 'Alineación y balanceo listos', ko: '얼라인먼트 및 밸런스 완료' },
        detail: { es: 'Estabilidad comprobada en ruta.', ko: '고속 및 일반 도로 주행 안정성 확인' },
        verified: true,
      },
      {
        area: { es: 'Documentación aduanera', ko: '통관 및 등록 서류' },
        status: { es: 'En gestión para habilitación', ko: '현지 등록 서류 진행 중' },
        detail: { es: 'Despacho y verificación física programada.', ko: '통관 완료 및 차량 검사 예정' },
        verified: false,
      },
    ],
  },
  {
    id: 'KAP-006',
    brand: 'Kia',
    model: 'Seltos',
    trim: 'Noblesse 1.6 Turbo',
    year: 2022,
    category: 'Hatchback',
    mileageKm: 31000,
    fuel: { es: 'Gasolina', ko: '가솔린' },
    transmission: { es: 'DCT 7 vel.', ko: '7단 DCT' },
    drivetrain: '2WD',
    engine: '1.6L T-GDI',
    colorName: { es: 'Gris Acero', ko: '스틸 그레이' },
    bodyTone: { highlight: '#DDE3EA', mid: '#7E8E9F', shadow: '#394756' },
    priceUsd: 16200,
    originCity: { es: 'Seúl, Corea del Sur', ko: '대한민국 서울' },
    availability: { es: 'Disponible bajo pedido', ko: '주문 수입 가능' },
    conditionSummary: {
      es: 'Ficha técnica de demostración · Bajo kilometraje',
      ko: '데모 차량 정보 · 짧은 주행거리',
    },
    isDemoUnit: true,
    demoNote: {
      es: 'Unidad ilustrativa de ejemplo. Confirmar disponibilidad actual en subastas de Corea.',
      ko: '예시용 데모 차량입니다. 한국 현지 매물 및 경매 가능 여부를 확인해 드립니다.',
    },
    replacedParts: [
      { es: 'Revisión de mantenimiento preventivo 30.000 km', ko: '30,000km 예방 정비 항목 점검' },
    ],
    inspectionPoints: [
      {
        area: { es: 'Historial de uso en Corea', ko: '한국 내 사용 이력' },
        status: { es: 'Propietario único declarado', ko: '1인 신조 매물 기준' },
        detail: { es: 'Reporte de seguro y kilometraje verificado.', ko: '보험 이력 및 주행거리 검증 대상' },
        verified: true,
      },
      {
        area: { es: 'Interior y conectividad', ko: '실내 및 인포테인먼트' },
        status: { es: 'Pantalla táctil y cámara trasera', ko: '터치 디스플레이 및 후방 카메라' },
        detail: { es: 'Compatible con Apple CarPlay y Android Auto.', ko: '애플 카플레이 및 안드로이드 오토 지원' },
        verified: true,
      },
    ],
  },
];
