import dayjs from 'dayjs';

// ============ TDEC DECLARATIONS ============
export const TDEC_FORM_TYPES = [
  { value: 'F1', label: 'F1 - Import Declaration' },
  { value: 'F1A', label: 'F1A - Import Amendment' },
  { value: 'F1B', label: 'F1B - Import Supplementary' },
  { value: 'F2', label: 'F2 - Export/Re-export Declaration' },
  { value: 'F2A', label: 'F2A - Export Amendment' },
  { value: 'F2B', label: 'F2B - Export Supplementary' },
];

export const TDEC_STATUSES = [
  { value: 'draft', label: 'Draft', color: 'default' },
  { value: 'pending_sign', label: 'Pending Signature', color: 'processing' },
  { value: 'signed', label: 'Signed', color: 'blue' },
  { value: 'submitted', label: 'Submitted', color: 'cyan' },
  { value: 'acknowledged', label: 'Acknowledged', color: 'green' },
  { value: 'query', label: 'Query', color: 'orange' },
  { value: 'rejected', label: 'Rejected', color: 'red' },
  { value: 'resubmitted', label: 'Re-submitted', color: 'purple' },
  { value: 'cancelled', label: 'Cancelled', color: 'default' },
];

export const tdecDeclarations = [
  { id: 'TDEC-2026-00001', formType: 'F1', status: 'acknowledged', companyId: 'C001', companyName: 'Acme Trading Ltd', consignor: 'Shanghai Electronics Co.', consignee: 'Acme Trading Ltd', goodsDesc: 'Electronic Components - Semiconductors', hsCode: '8542.31', quantity: 5000, unit: 'PCS', value: 125000, currency: 'HKD', countryOrigin: 'CN', portLoading: 'Shanghai', portDischarge: 'Hong Kong', vesselName: 'COSCO STAR', voyageNo: 'V2026-001', blNo: 'COSU6A12345', createdBy: 'U001', createdByName: 'David Chan', createdAt: '2026-02-10T09:30:00', submittedAt: '2026-02-10T14:20:00', tswRef: 'TSW-IMP-2026-00234', tswResponseAt: '2026-02-10T14:25:00', paymentMethod: 'PaySmart', paymentAmount: 34, isETAS: false, branch: 'Central' },
  { id: 'TDEC-2026-00002', formType: 'F2', status: 'query', companyId: 'C001', companyName: 'Acme Trading Ltd', consignor: 'Acme Trading Ltd', consignee: 'Tokyo Import Co.', goodsDesc: 'Textile Products - Cotton Fabric', hsCode: '5208.21', quantity: 20000, unit: 'MTR', value: 450000, currency: 'HKD', countryOrigin: 'HK', portLoading: 'Hong Kong', portDischarge: 'Tokyo', vesselName: 'NYK ATLAS', voyageNo: 'V2026-088', blNo: 'NYK7B56789', createdBy: 'U001', createdByName: 'David Chan', createdAt: '2026-02-12T11:15:00', submittedAt: '2026-02-12T16:00:00', tswRef: 'TSW-EXP-2026-00456', tswResponseAt: '2026-02-12T16:10:00', queryMessage: 'Please verify the HS code for item 2. The declared quantity unit does not match.', paymentMethod: 'FPS', paymentAmount: 34, isETAS: false, branch: 'Central' },
  { id: 'TDEC-2026-00003', formType: 'F1', status: 'draft', companyId: 'C001', companyName: 'Acme Trading Ltd', consignor: 'Bangkok Plastics Co.', consignee: 'Acme Trading Ltd', goodsDesc: 'Plastic Granules - Polypropylene', hsCode: '3902.10', quantity: 50000, unit: 'KGM', value: 280000, currency: 'HKD', countryOrigin: 'TH', portLoading: 'Bangkok', portDischarge: 'Hong Kong', vesselName: '', voyageNo: '', blNo: '', createdBy: 'U001', createdByName: 'David Chan', createdAt: '2026-02-15T08:00:00', submittedAt: null, tswRef: null, tswResponseAt: null, paymentMethod: null, paymentAmount: 34, isETAS: false, branch: 'Central' },
  { id: 'TDEC-2026-00004', formType: 'F2', status: 'submitted', companyId: 'C002', companyName: 'Dragon Logistics HK', consignor: 'Dragon Logistics HK', consignee: 'LA West Trading Inc.', goodsDesc: 'Consumer Electronics - Smart Watches', hsCode: '9102.12', quantity: 3000, unit: 'PCS', value: 950000, currency: 'HKD', countryOrigin: 'HK', portLoading: 'Hong Kong', portDischarge: 'Los Angeles', vesselName: 'EVER GIVEN', voyageNo: 'V2026-112', blNo: 'EVRG8C11223', createdBy: 'U003', createdByName: 'Tom Li', createdAt: '2026-02-14T10:30:00', submittedAt: '2026-02-14T15:45:00', tswRef: 'TSW-EXP-2026-00489', tswResponseAt: null, paymentMethod: 'Bank Transfer', paymentAmount: 34, isETAS: false, branch: 'Tsim Sha Tsui' },
  { id: 'TDEC-2026-00005', formType: 'F1A', status: 'acknowledged', companyId: 'C001', companyName: 'Acme Trading Ltd', consignor: 'Shanghai Electronics Co.', consignee: 'Acme Trading Ltd', goodsDesc: 'Electronic Components - Semiconductors (Amendment)', hsCode: '8542.31', quantity: 5200, unit: 'PCS', value: 130000, currency: 'HKD', countryOrigin: 'CN', portLoading: 'Shanghai', portDischarge: 'Hong Kong', vesselName: 'COSCO STAR', voyageNo: 'V2026-001', blNo: 'COSU6A12345', createdBy: 'U001', createdByName: 'David Chan', createdAt: '2026-02-16T09:00:00', submittedAt: '2026-02-16T11:30:00', tswRef: 'TSW-IMP-2026-00512', tswResponseAt: '2026-02-16T11:35:00', originalRef: 'TDEC-2026-00001', paymentMethod: 'PaySmart', paymentAmount: 34, isETAS: false, branch: 'Central' },
  { id: 'TDEC-2026-00006', formType: 'F2', status: 'rejected', companyId: 'C003', companyName: 'Pacific Star Exports', consignor: 'Pacific Star Exports', consignee: 'London Fashion Ltd', goodsDesc: 'Garments - Silk Dresses', hsCode: '6204.43', quantity: 800, unit: 'PCS', value: 320000, currency: 'HKD', countryOrigin: 'HK', portLoading: 'Hong Kong', portDischarge: 'London', vesselName: 'MSC OSCAR', voyageNo: 'V2026-055', blNo: 'MSC9D44556', createdBy: 'U005', createdByName: 'Sarah Yip', createdAt: '2026-02-13T14:00:00', submittedAt: '2026-02-13T17:00:00', tswRef: 'TSW-EXP-2026-00467', tswResponseAt: '2026-02-13T17:15:00', rejectReason: 'Invalid HS code declared. Item classification does not match goods description.', paymentMethod: 'Cash', paymentAmount: 34, isETAS: true, branch: 'Tsim Sha Tsui', etasStaffId: 'S001', etasStaffName: 'Peter Lam' },
  { id: 'TDEC-2026-00007', formType: 'F1', status: 'pending_sign', companyId: 'C002', companyName: 'Dragon Logistics HK', consignor: 'Osaka Machine Works', consignee: 'Dragon Logistics HK', goodsDesc: 'Industrial Machinery Parts', hsCode: '8479.89', quantity: 200, unit: 'PCS', value: 780000, currency: 'HKD', countryOrigin: 'JP', portLoading: 'Osaka', portDischarge: 'Hong Kong', vesselName: 'MOL TRIUMPH', voyageNo: 'V2026-099', blNo: 'MOL1E77889', createdBy: 'U003', createdByName: 'Tom Li', createdAt: '2026-02-17T13:00:00', submittedAt: null, tswRef: null, tswResponseAt: null, paymentMethod: null, paymentAmount: 34, isETAS: false, branch: 'Tsim Sha Tsui' },
  { id: 'TDEC-2026-00008', formType: 'F2B', status: 'resubmitted', companyId: 'C001', companyName: 'Acme Trading Ltd', consignor: 'Acme Trading Ltd', consignee: 'Berlin Tech GmbH', goodsDesc: 'LED Display Panels (Supplementary)', hsCode: '8528.59', quantity: 150, unit: 'PCS', value: 560000, currency: 'HKD', countryOrigin: 'HK', portLoading: 'Hong Kong', portDischarge: 'Hamburg', vesselName: 'HAPAG EXPRESS', voyageNo: 'V2026-044', blNo: 'HAP2F99001', createdBy: 'U002', createdByName: 'Alice Wong', createdAt: '2026-02-11T10:00:00', submittedAt: '2026-02-11T14:00:00', tswRef: 'TSW-EXP-2026-00501', tswResponseAt: '2026-02-18T09:00:00', paymentMethod: 'PaySmart', paymentAmount: 34, isETAS: false, branch: 'Central' },
  { id: 'TDEC-2026-00009', formType: 'F1', status: 'signed', companyId: 'C004', companyName: 'Summit Manufacturing Ltd', consignor: 'Shenzhen Metal Works', consignee: 'Summit Manufacturing Ltd', goodsDesc: 'Aluminum Alloy Sheets', hsCode: '7606.12', quantity: 10000, unit: 'KGM', value: 190000, currency: 'HKD', countryOrigin: 'CN', portLoading: 'Shenzhen', portDischarge: 'Hong Kong', vesselName: 'OOCL HONG KONG', voyageNo: 'V2026-131', blNo: 'OOCL3G22334', createdBy: 'U007', createdByName: 'Kevin Ng', createdAt: '2026-02-18T11:00:00', submittedAt: null, tswRef: null, tswResponseAt: null, paymentMethod: null, paymentAmount: 34, isETAS: false, branch: 'Central' },
  { id: 'TDEC-2026-00010', formType: 'F2', status: 'acknowledged', companyId: 'C003', companyName: 'Pacific Star Exports', consignor: 'Pacific Star Exports', consignee: 'Singapore Distributors Pte', goodsDesc: 'Jewelry - Gold Necklaces', hsCode: '7113.19', quantity: 500, unit: 'PCS', value: 1250000, currency: 'HKD', countryOrigin: 'HK', portLoading: 'Hong Kong', portDischarge: 'Singapore', vesselName: 'PIL HARMONY', voyageNo: 'V2026-077', blNo: 'PIL4H55667', createdBy: 'S001', createdByName: 'Peter Lam', createdAt: '2026-02-17T09:30:00', submittedAt: '2026-02-17T11:00:00', tswRef: 'TSW-EXP-2026-00533', tswResponseAt: '2026-02-17T11:05:00', paymentMethod: 'Cash', paymentAmount: 34, isETAS: true, branch: 'Central', etasStaffId: 'S001', etasStaffName: 'Peter Lam' },
];

// ============ HKCO APPLICATIONS ============
export const HKCO_TYPES = [
  { value: 'CHKO', label: 'CHKO - Certificate of Hong Kong Origin' },
  { value: 'COP', label: 'COP - Certificate of Origin (Processing)' },
  { value: 'CEPA', label: 'CEPA - Closer Economic Partnership Arrangement' },
  { value: 'FORM_AHK', label: 'FORM AHK - ASEAN-HK FTA Certificate' },
];

export const HKCO_STATUSES = [
  { value: 'draft', label: 'Draft', color: 'default' },
  { value: 'pending_sign', label: 'Pending Signature', color: 'processing' },
  { value: 'submitted', label: 'Submitted', color: 'cyan' },
  { value: 'acknowledged', label: 'Acknowledged', color: 'blue' },
  { value: 'approved', label: 'Government Approved', color: 'green' },
  { value: 'query', label: 'Query', color: 'orange' },
  { value: 'rejected', label: 'Rejected', color: 'red' },
  { value: 'resubmitted', label: 'Re-submitted', color: 'purple' },
  { value: 'cancelled', label: 'Cancelled', color: 'default' },
];

export const hkcoApplications = [
  { id: 'HKCO-2026-00001', coType: 'CHKO', status: 'approved', appType: 'full', companyId: 'C001', companyName: 'Acme Trading Ltd', exporterName: 'Acme Trading Ltd', exporterAddr: '12/F, Central Tower, 28 Queens Road, Central, Hong Kong', manufacturerName: 'Acme Manufacturing (Dongguan) Ltd', manufacturerAddr: 'Block A, Industrial Estate, Dongguan, Guangdong', consigneeName: 'Dubai General Trading LLC', consigneeAddr: 'Jebel Ali Free Zone, Dubai, UAE', goodsDesc: 'LED Light Bulbs (E27, 10W)', hsCode: '9405.42', quantity: 25000, unit: 'PCS', fobValue: 375000, currency: 'HKD', countryDest: 'AE', portDischarge: 'Jebel Ali', invoiceNo: 'INV-2026-0234', invoiceDate: '2026-02-05', createdBy: 'U001', createdByName: 'David Chan', createdAt: '2026-02-06T10:00:00', submittedAt: '2026-02-06T14:30:00', approvedAt: '2026-02-08T09:00:00', tswRef: 'TSW-CO-2026-00123', certNo: 'CHKO-2026-00456', paymentMethod: 'PaySmart', paymentAmount: 125, isETAS: false, branch: 'Central', deliveryMethod: 'electronic' },
  { id: 'HKCO-2026-00002', coType: 'CEPA', status: 'query', appType: 'full', companyId: 'C001', companyName: 'Acme Trading Ltd', exporterName: 'Acme Trading Ltd', exporterAddr: '12/F, Central Tower, 28 Queens Road, Central, Hong Kong', manufacturerName: 'Acme Manufacturing (Dongguan) Ltd', manufacturerAddr: 'Block A, Industrial Estate, Dongguan, Guangdong', consigneeName: 'Guangzhou Import Trading Co.', consigneeAddr: '88 Huanshi East Road, Guangzhou, China', goodsDesc: 'Plastic Kitchenware Set', hsCode: '3924.10', quantity: 10000, unit: 'SET', fobValue: 280000, currency: 'HKD', countryDest: 'CN', portDischarge: 'Guangzhou', invoiceNo: 'INV-2026-0267', invoiceDate: '2026-02-10', createdBy: 'U001', createdByName: 'David Chan', createdAt: '2026-02-10T11:30:00', submittedAt: '2026-02-10T16:00:00', approvedAt: null, tswRef: 'TSW-CO-2026-00145', queryMessage: 'Manufacturing process details required. Please provide additional evidence for CEPA qualification.', paymentMethod: 'FPS', paymentAmount: 175, isETAS: false, branch: 'Central', deliveryMethod: 'electronic' },
  { id: 'HKCO-2026-00003', coType: 'FORM_AHK', status: 'submitted', appType: 'full', companyId: 'C002', companyName: 'Dragon Logistics HK', exporterName: 'Dragon Logistics HK', exporterAddr: '5/F, Harbour Centre, Tsim Sha Tsui, Kowloon', manufacturerName: 'HK Precision Parts Ltd', manufacturerAddr: 'Unit 3, Tai Po Industrial Estate, NT', consigneeName: 'Bangkok Electronics Mall', consigneeAddr: 'Sukhumvit Road, Bangkok, Thailand', goodsDesc: 'Printed Circuit Boards (Multi-layer)', hsCode: '8534.00', quantity: 5000, unit: 'PCS', fobValue: 620000, currency: 'HKD', countryDest: 'TH', portDischarge: 'Bangkok', invoiceNo: 'INV-2026-0301', invoiceDate: '2026-02-14', createdBy: 'U003', createdByName: 'Tom Li', createdAt: '2026-02-15T09:00:00', submittedAt: '2026-02-15T14:00:00', approvedAt: null, tswRef: 'TSW-CO-2026-00167', paymentMethod: 'PaySmart', paymentAmount: 175, isETAS: false, branch: 'Tsim Sha Tsui', deliveryMethod: 'paper' },
  { id: 'HKCO-2026-00004', coType: 'COP', status: 'draft', appType: 'partial', companyId: 'C001', companyName: 'Acme Trading Ltd', exporterName: 'Acme Trading Ltd', exporterAddr: '12/F, Central Tower, 28 Queens Road, Central, Hong Kong', manufacturerName: '', manufacturerAddr: '', consigneeName: 'Seoul Trading Co.', consigneeAddr: 'Gangnam-gu, Seoul, South Korea', goodsDesc: 'Processed Food - Instant Noodles', hsCode: '1902.30', quantity: 50000, unit: 'PKG', fobValue: 150000, currency: 'HKD', countryDest: 'KR', portDischarge: 'Busan', invoiceNo: 'INV-2026-0322', invoiceDate: '2026-02-18', createdBy: 'U002', createdByName: 'Alice Wong', createdAt: '2026-02-18T08:30:00', submittedAt: null, approvedAt: null, tswRef: null, paymentMethod: null, paymentAmount: 125, isETAS: false, branch: 'Central', deliveryMethod: 'electronic' },
  { id: 'HKCO-2026-00005', coType: 'CHKO', status: 'approved', appType: 'full', companyId: 'C003', companyName: 'Pacific Star Exports', exporterName: 'Pacific Star Exports', exporterAddr: '22/F, Pacific Place, Admiralty, Hong Kong', manufacturerName: 'Pacific Star Factory', manufacturerAddr: 'Yuen Long Industrial Estate, NT', consigneeName: 'Sydney Imports Pty Ltd', consigneeAddr: '456 Kent Street, Sydney, NSW, Australia', goodsDesc: 'Cosmetics - Skincare Set', hsCode: '3304.99', quantity: 8000, unit: 'SET', fobValue: 480000, currency: 'HKD', countryDest: 'AU', portDischarge: 'Sydney', invoiceNo: 'INV-2026-0198', invoiceDate: '2026-02-01', createdBy: 'S002', createdByName: 'Mary Cheung', createdAt: '2026-02-02T10:00:00', submittedAt: '2026-02-02T15:00:00', approvedAt: '2026-02-04T10:00:00', tswRef: 'TSW-CO-2026-00098', certNo: 'CHKO-2026-00389', paymentMethod: 'Cash', paymentAmount: 125, isETAS: true, etasStaffId: 'S002', etasStaffName: 'Mary Cheung', branch: 'Tsim Sha Tsui', deliveryMethod: 'paper' },
  { id: 'HKCO-2026-00006', coType: 'CHKO', status: 'rejected', appType: 'full', companyId: 'C004', companyName: 'Summit Manufacturing Ltd', exporterName: 'Summit Manufacturing Ltd', exporterAddr: '8/F, Summit Tower, Kwun Tong, Kowloon', manufacturerName: 'Summit Factory', manufacturerAddr: 'Kwai Chung Container Terminal Rd, NT', consigneeName: 'Mexico City Imports SA', consigneeAddr: 'Av. Reforma 222, Mexico City, Mexico', goodsDesc: 'Stainless Steel Cookware', hsCode: '7323.93', quantity: 3000, unit: 'SET', fobValue: 210000, currency: 'HKD', countryDest: 'MX', portDischarge: 'Manzanillo', invoiceNo: 'INV-2026-0288', invoiceDate: '2026-02-08', createdBy: 'U007', createdByName: 'Kevin Ng', createdAt: '2026-02-09T13:00:00', submittedAt: '2026-02-09T16:30:00', approvedAt: null, tswRef: 'TSW-CO-2026-00134', rejectReason: 'Manufacturing origin evidence insufficient. Factory inspection records required.', paymentMethod: 'Bank Transfer', paymentAmount: 125, isETAS: false, branch: 'Central', deliveryMethod: 'electronic' },
  { id: 'HKCO-2026-00007', coType: 'CEPA', status: 'pending_sign', appType: 'full', companyId: 'C002', companyName: 'Dragon Logistics HK', exporterName: 'Dragon Logistics HK', exporterAddr: '5/F, Harbour Centre, Tsim Sha Tsui, Kowloon', manufacturerName: 'Dragon Tech Factory', manufacturerAddr: 'Kwai Chung, NT', consigneeName: 'Shenzhen Electronics Co.', consigneeAddr: 'Futian District, Shenzhen, China', goodsDesc: 'Audio Equipment - Bluetooth Speakers', hsCode: '8518.22', quantity: 15000, unit: 'PCS', fobValue: 890000, currency: 'HKD', countryDest: 'CN', portDischarge: 'Shenzhen', invoiceNo: 'INV-2026-0345', invoiceDate: '2026-02-17', createdBy: 'U003', createdByName: 'Tom Li', createdAt: '2026-02-18T14:00:00', submittedAt: null, approvedAt: null, tswRef: null, paymentMethod: null, paymentAmount: 175, isETAS: false, branch: 'Tsim Sha Tsui', deliveryMethod: 'electronic' },
  { id: 'HKCO-2026-00008', coType: 'COP', status: 'acknowledged', appType: 'full', companyId: 'C001', companyName: 'Acme Trading Ltd', exporterName: 'Acme Trading Ltd', exporterAddr: '12/F, Central Tower, 28 Queens Road, Central, Hong Kong', manufacturerName: 'Acme Processing Plant', manufacturerAddr: 'Tuen Mun Industrial Estate, NT', consigneeName: 'Jakarta Trading Co.', consigneeAddr: 'Jl. Sudirman, Jakarta, Indonesia', goodsDesc: 'Processed Textiles - Dyed Polyester', hsCode: '5407.61', quantity: 30000, unit: 'MTR', fobValue: 540000, currency: 'HKD', countryDest: 'ID', portDischarge: 'Jakarta', invoiceNo: 'INV-2026-0356', invoiceDate: '2026-02-16', createdBy: 'U001', createdByName: 'David Chan', createdAt: '2026-02-17T10:00:00', submittedAt: '2026-02-17T15:30:00', approvedAt: null, tswRef: 'TSW-CO-2026-00178', paymentMethod: 'FPS', paymentAmount: 125, isETAS: false, branch: 'Central', deliveryMethod: 'electronic' },
];

// ============ USERS ============
export const users = [
  { id: 'U001', name: 'David Chan', email: 'david.chan@acmetrading.hk', companyId: 'C001', company: 'Acme Trading Ltd', role: 'external_user', status: 'active', phone: '+852 9123 4567', createdAt: '2025-06-15', lastLogin: '2026-02-18T16:30:00', branch: 'Central' },
  { id: 'U002', name: 'Alice Wong', email: 'alice.wong@acmetrading.hk', companyId: 'C001', company: 'Acme Trading Ltd', role: 'company_admin', status: 'active', phone: '+852 9234 5678', createdAt: '2025-06-15', lastLogin: '2026-02-18T09:00:00', branch: 'Central' },
  { id: 'U003', name: 'Tom Li', email: 'tom.li@dragonlogistics.hk', companyId: 'C002', company: 'Dragon Logistics HK', role: 'external_user', status: 'active', phone: '+852 9345 6789', createdAt: '2025-08-20', lastLogin: '2026-02-17T14:00:00', branch: 'Tsim Sha Tsui' },
  { id: 'U004', name: 'Jenny Lau', email: 'jenny.lau@dragonlogistics.hk', companyId: 'C002', company: 'Dragon Logistics HK', role: 'company_admin', status: 'active', phone: '+852 9456 7890', createdAt: '2025-08-20', lastLogin: '2026-02-16T11:00:00', branch: 'Tsim Sha Tsui' },
  { id: 'U005', name: 'Sarah Yip', email: 'sarah.yip@pacificstar.hk', companyId: 'C003', company: 'Pacific Star Exports', role: 'external_user', status: 'active', phone: '+852 9567 8901', createdAt: '2025-10-01', lastLogin: '2026-02-15T10:00:00', branch: 'Central' },
  { id: 'U006', name: 'Michael Tam', email: 'michael.tam@pacificstar.hk', companyId: 'C003', company: 'Pacific Star Exports', role: 'company_admin', status: 'suspended', phone: '+852 9678 9012', createdAt: '2025-10-01', lastLogin: '2026-01-10T09:00:00', branch: 'Central' },
  { id: 'U007', name: 'Kevin Ng', email: 'kevin.ng@summitmfg.hk', companyId: 'C004', company: 'Summit Manufacturing Ltd', role: 'external_user', status: 'active', phone: '+852 9789 0123', createdAt: '2025-12-01', lastLogin: '2026-02-18T13:00:00', branch: 'Central' },
  { id: 'U008', name: 'Grace Hui', email: 'grace.hui@summitmfg.hk', companyId: 'C004', company: 'Summit Manufacturing Ltd', role: 'company_admin', status: 'active', phone: '+852 9890 1234', createdAt: '2025-12-01', lastLogin: '2026-02-14T15:00:00', branch: 'Central' },
  { id: 'S001', name: 'Peter Lam', email: 'peter.lam@hkgcc.org.hk', companyId: 'HKGCC', company: 'HKGCC', role: 'counter_staff', status: 'active', phone: '+852 2823 1001', createdAt: '2024-01-15', lastLogin: '2026-02-18T08:30:00', branch: 'Central' },
  { id: 'S002', name: 'Mary Cheung', email: 'mary.cheung@hkgcc.org.hk', companyId: 'HKGCC', company: 'HKGCC', role: 'cert_officer', status: 'active', phone: '+852 2823 1002', createdAt: '2024-01-15', lastLogin: '2026-02-18T08:45:00', branch: 'Tsim Sha Tsui' },
  { id: 'S003', name: 'Lawrence Ho', email: 'lawrence.ho@hkgcc.org.hk', companyId: 'HKGCC', company: 'HKGCC', role: 'supervisor', status: 'active', phone: '+852 2823 1003', createdAt: '2023-06-01', lastLogin: '2026-02-18T09:00:00', branch: 'Central' },
  { id: 'S004', name: 'Wendy Fung', email: 'wendy.fung@hkgcc.org.hk', companyId: 'HKGCC', company: 'HKGCC', role: 'counter_staff', status: 'active', phone: '+852 2823 1004', createdAt: '2024-06-01', lastLogin: '2026-02-18T08:30:00', branch: 'Tsim Sha Tsui' },
  { id: 'A001', name: 'Admin User', email: 'admin@hkgcc.org.hk', companyId: 'HKGCC', company: 'HKGCC', role: 'admin', status: 'active', phone: '+852 2823 1000', createdAt: '2023-01-01', lastLogin: '2026-02-18T07:00:00', branch: 'Central' },
];

// ============ COMPANIES ============
export const companies = [
  { id: 'C001', name: 'Acme Trading Ltd', brn: '12345678-000-01-26-1', addr: '12/F, Central Tower, 28 Queens Road, Central, Hong Kong', phone: '+852 2123 4567', email: 'info@acmetrading.hk', membershipTier: 'Gold', membershipExpiry: '2027-06-30', paysmart_balance: 5680, status: 'active' },
  { id: 'C002', name: 'Dragon Logistics HK', brn: '23456789-000-02-25-8', addr: '5/F, Harbour Centre, Tsim Sha Tsui, Kowloon', phone: '+852 2234 5678', email: 'info@dragonlogistics.hk', membershipTier: 'Silver', membershipExpiry: '2026-12-31', paysmart_balance: 12300, status: 'active' },
  { id: 'C003', name: 'Pacific Star Exports', brn: '34567890-000-03-24-5', addr: '22/F, Pacific Place, Admiralty, Hong Kong', phone: '+852 2345 6789', email: 'info@pacificstar.hk', membershipTier: 'Gold', membershipExpiry: '2027-03-31', paysmart_balance: 890, status: 'active' },
  { id: 'C004', name: 'Summit Manufacturing Ltd', brn: '45678901-000-04-25-2', addr: '8/F, Summit Tower, Kwun Tong, Kowloon', phone: '+852 2456 7890', email: 'info@summitmfg.hk', membershipTier: 'Standard', membershipExpiry: '2026-09-30', paysmart_balance: 3450, status: 'active' },
];

// ============ PAYMENTS ============
export const payments = [
  { id: 'PAY-2026-001', refId: 'TDEC-2026-00001', refType: 'TDEC', companyId: 'C001', companyName: 'Acme Trading Ltd', method: 'PaySmart', amount: 34, currency: 'HKD', status: 'completed', createdAt: '2026-02-10T14:18:00', processedAt: '2026-02-10T14:18:05', branch: 'Central', staffId: null },
  { id: 'PAY-2026-002', refId: 'TDEC-2026-00002', refType: 'TDEC', companyId: 'C001', companyName: 'Acme Trading Ltd', method: 'FPS', amount: 34, currency: 'HKD', status: 'completed', createdAt: '2026-02-12T15:58:00', processedAt: '2026-02-12T15:58:30', branch: 'Central', staffId: null },
  { id: 'PAY-2026-003', refId: 'HKCO-2026-00001', refType: 'HKCO', companyId: 'C001', companyName: 'Acme Trading Ltd', method: 'PaySmart', amount: 125, currency: 'HKD', status: 'completed', createdAt: '2026-02-06T14:28:00', processedAt: '2026-02-06T14:28:10', branch: 'Central', staffId: null },
  { id: 'PAY-2026-004', refId: 'HKCO-2026-00002', refType: 'HKCO', companyId: 'C001', companyName: 'Acme Trading Ltd', method: 'FPS', amount: 175, currency: 'HKD', status: 'completed', createdAt: '2026-02-10T15:58:00', processedAt: '2026-02-10T15:59:00', branch: 'Central', staffId: null },
  { id: 'PAY-2026-005', refId: 'TDEC-2026-00006', refType: 'TDEC', companyId: 'C003', companyName: 'Pacific Star Exports', method: 'Cash', amount: 34, currency: 'HKD', status: 'completed', createdAt: '2026-02-13T16:55:00', processedAt: '2026-02-13T16:55:00', branch: 'Tsim Sha Tsui', staffId: 'S001' },
  { id: 'PAY-2026-006', refId: 'HKCO-2026-00005', refType: 'HKCO', companyId: 'C003', companyName: 'Pacific Star Exports', method: 'Cash', amount: 125, currency: 'HKD', status: 'completed', createdAt: '2026-02-02T14:55:00', processedAt: '2026-02-02T14:55:00', branch: 'Tsim Sha Tsui', staffId: 'S002' },
  { id: 'PAY-2026-007', refId: 'TDEC-2026-00004', refType: 'TDEC', companyId: 'C002', companyName: 'Dragon Logistics HK', method: 'Bank Transfer', amount: 34, currency: 'HKD', status: 'completed', createdAt: '2026-02-14T15:40:00', processedAt: '2026-02-14T16:00:00', branch: 'Tsim Sha Tsui', staffId: null },
  { id: 'PAY-2026-008', refId: 'TDEC-2026-00010', refType: 'TDEC', companyId: 'C003', companyName: 'Pacific Star Exports', method: 'Cash', amount: 34, currency: 'HKD', status: 'completed', createdAt: '2026-02-17T10:55:00', processedAt: '2026-02-17T10:55:00', branch: 'Central', staffId: 'S001' },
  { id: 'PAY-2026-009', refId: 'HKCO-2026-00006', refType: 'HKCO', companyId: 'C004', companyName: 'Summit Manufacturing Ltd', method: 'Bank Transfer', amount: 125, currency: 'HKD', status: 'completed', createdAt: '2026-02-09T16:25:00', processedAt: '2026-02-09T16:40:00', branch: 'Central', staffId: null },
  { id: 'PAY-2026-010', refId: 'HKCO-2026-00003', refType: 'HKCO', companyId: 'C002', companyName: 'Dragon Logistics HK', method: 'PaySmart', amount: 175, currency: 'HKD', status: 'completed', createdAt: '2026-02-15T13:55:00', processedAt: '2026-02-15T13:55:05', branch: 'Tsim Sha Tsui', staffId: null },
];

// ============ NOTIFICATIONS ============
export const notifications = [
  { id: 'N001', userId: 'U001', type: 'tdec', title: 'TDEC Query Received', message: 'Your declaration TDEC-2026-00002 has received a query from TSW. Please review and re-submit.', refId: 'TDEC-2026-00002', read: false, createdAt: '2026-02-12T16:10:00' },
  { id: 'N002', userId: 'U001', type: 'tdec', title: 'TDEC Acknowledged', message: 'Your declaration TDEC-2026-00001 has been acknowledged by TSW.', refId: 'TDEC-2026-00001', read: true, createdAt: '2026-02-10T14:25:00' },
  { id: 'N003', userId: 'U001', type: 'hkco', title: 'CO Approved', message: 'Your HKCO application HKCO-2026-00001 has been approved. Certificate is ready for download.', refId: 'HKCO-2026-00001', read: true, createdAt: '2026-02-08T09:00:00' },
  { id: 'N004', userId: 'U001', type: 'hkco', title: 'CO Query Received', message: 'Your CEPA application HKCO-2026-00002 has received a query. Manufacturing process details required.', refId: 'HKCO-2026-00002', read: false, createdAt: '2026-02-11T10:00:00' },
  { id: 'N005', userId: 'U001', type: 'payment', title: 'Payment Successful', message: 'Payment of HKD 34.00 via PaySmart for TDEC-2026-00001 processed successfully.', refId: 'PAY-2026-001', read: true, createdAt: '2026-02-10T14:18:05' },
  { id: 'N006', userId: 'S001', type: 'system', title: 'New ETAS Walk-in', message: 'A walk-in customer requires ETAS assistance for TDEC submission at Central branch.', refId: null, read: false, createdAt: '2026-02-18T10:00:00' },
  { id: 'N007', userId: 'S003', type: 'system', title: 'Daily Volume Alert', message: 'TDEC submission volume exceeded 150 for today. Please monitor system performance.', refId: null, read: false, createdAt: '2026-02-18T15:00:00' },
  { id: 'N008', userId: 'U003', type: 'tdec', title: 'TDEC Submitted', message: 'Your declaration TDEC-2026-00004 has been submitted and is pending TSW acknowledgement.', refId: 'TDEC-2026-00004', read: true, createdAt: '2026-02-14T15:45:00' },
  { id: 'N009', userId: 'A001', type: 'system', title: 'Fee Table Updated', message: 'The TDEC fee table has been updated by Lawrence Ho. Effective from 2026-03-01.', refId: null, read: false, createdAt: '2026-02-17T09:30:00' },
  { id: 'N010', userId: 'U005', type: 'tdec', title: 'TDEC Rejected', message: 'Your declaration TDEC-2026-00006 has been rejected. Invalid HS code declared.', refId: 'TDEC-2026-00006', read: true, createdAt: '2026-02-13T17:15:00' },
];

// ============ COURIER SHIPMENTS ============
export const courierShipments = [
  { id: 'SHIP-001', refId: 'HKCO-2026-00005', refType: 'HKCO', companyName: 'Pacific Star Exports', recipientName: 'Sarah Yip', recipientAddr: '22/F, Pacific Place, Admiralty, HK', courier: 'SF Express', trackingNo: 'SF1234567890', status: 'delivered', createdAt: '2026-02-04T11:00:00', deliveredAt: '2026-02-05T14:00:00', branch: 'Tsim Sha Tsui' },
  { id: 'SHIP-002', refId: 'HKCO-2026-00001', refType: 'HKCO', companyName: 'Acme Trading Ltd', recipientName: 'David Chan', recipientAddr: '12/F, Central Tower, 28 Queens Road, Central, HK', courier: 'SF Express', trackingNo: 'SF2345678901', status: 'in_transit', createdAt: '2026-02-08T10:00:00', deliveredAt: null, branch: 'Central' },
  { id: 'SHIP-003', refId: 'HKCO-2026-00003', refType: 'HKCO', companyName: 'Dragon Logistics HK', recipientName: 'Tom Li', recipientAddr: '5/F, Harbour Centre, TST, Kowloon', courier: 'SF Express', trackingNo: 'SF3456789012', status: 'pending', createdAt: '2026-02-18T09:00:00', deliveredAt: null, branch: 'Tsim Sha Tsui' },
];

// ============ AUDIT TRAIL ============
export const auditTrail = [
  { id: 'AUD-001', action: 'CREATE', module: 'TDEC', refId: 'TDEC-2026-00001', userId: 'U001', userName: 'David Chan', details: 'Created import declaration F1', ipAddress: '203.198.45.67', timestamp: '2026-02-10T09:30:00' },
  { id: 'AUD-002', action: 'EDIT', module: 'TDEC', refId: 'TDEC-2026-00001', userId: 'U001', userName: 'David Chan', details: 'Updated goods description and quantity', ipAddress: '203.198.45.67', timestamp: '2026-02-10T10:15:00' },
  { id: 'AUD-003', action: 'AI_ASSIST', module: 'TDEC', refId: 'TDEC-2026-00001', userId: 'U001', userName: 'David Chan', details: 'AI OCR extracted data from invoice INV-2026-0234. Fields auto-filled: consignor, goods description, HS code, quantity.', ipAddress: '203.198.45.67', timestamp: '2026-02-10T10:20:00' },
  { id: 'AUD-004', action: 'AI_PRECHECK', module: 'TDEC', refId: 'TDEC-2026-00001', userId: 'U001', userName: 'David Chan', details: 'AI pre-check completed. No issues found.', ipAddress: '203.198.45.67', timestamp: '2026-02-10T14:10:00' },
  { id: 'AUD-005', action: 'SIGN', module: 'TDEC', refId: 'TDEC-2026-00001', userId: 'U001', userName: 'David Chan', details: 'Declaration digitally signed', ipAddress: '203.198.45.67', timestamp: '2026-02-10T14:15:00' },
  { id: 'AUD-006', action: 'PAYMENT', module: 'TDEC', refId: 'TDEC-2026-00001', userId: 'U001', userName: 'David Chan', details: 'Payment of HKD 34.00 via PaySmart. Ref: PAY-2026-001', ipAddress: '203.198.45.67', timestamp: '2026-02-10T14:18:00' },
  { id: 'AUD-007', action: 'SUBMIT', module: 'TDEC', refId: 'TDEC-2026-00001', userId: 'U001', userName: 'David Chan', details: 'Submitted to TSW via S-to-S. TSW Ref: TSW-IMP-2026-00234', ipAddress: '203.198.45.67', timestamp: '2026-02-10T14:20:00' },
  { id: 'AUD-008', action: 'TSW_RESPONSE', module: 'TDEC', refId: 'TDEC-2026-00001', userId: 'SYSTEM', userName: 'System', details: 'TSW acknowledged. Status updated to Acknowledged.', ipAddress: 'SYSTEM', timestamp: '2026-02-10T14:25:00' },
  { id: 'AUD-009', action: 'CREATE', module: 'HKCO', refId: 'HKCO-2026-00001', userId: 'U001', userName: 'David Chan', details: 'Created CHKO application - Full application', ipAddress: '203.198.45.67', timestamp: '2026-02-06T10:00:00' },
  { id: 'AUD-010', action: 'AI_ASSIST', module: 'HKCO', refId: 'HKCO-2026-00001', userId: 'U001', userName: 'David Chan', details: 'AI OCR extracted invoice data. AI pre-check passed.', ipAddress: '203.198.45.67', timestamp: '2026-02-06T10:30:00' },
  { id: 'AUD-011', action: 'SUBMIT', module: 'HKCO', refId: 'HKCO-2026-00001', userId: 'U001', userName: 'David Chan', details: 'Submitted to TSW. TSW Ref: TSW-CO-2026-00123', ipAddress: '203.198.45.67', timestamp: '2026-02-06T14:30:00' },
  { id: 'AUD-012', action: 'TSW_RESPONSE', module: 'HKCO', refId: 'HKCO-2026-00001', userId: 'SYSTEM', userName: 'System', details: 'Government approved. Certificate No: CHKO-2026-00456', ipAddress: 'SYSTEM', timestamp: '2026-02-08T09:00:00' },
  { id: 'AUD-013', action: 'ETAS_CREATE', module: 'TDEC', refId: 'TDEC-2026-00006', userId: 'S001', userName: 'Peter Lam', details: 'ETAS: Created TDEC on behalf of Pacific Star Exports (walk-in customer)', ipAddress: '10.0.1.50', timestamp: '2026-02-13T14:00:00' },
  { id: 'AUD-014', action: 'ETAS_CREATE', module: 'HKCO', refId: 'HKCO-2026-00005', userId: 'S002', userName: 'Mary Cheung', details: 'ETAS: Created CHKO application on behalf of Pacific Star Exports', ipAddress: '10.0.2.30', timestamp: '2026-02-02T10:00:00' },
  { id: 'AUD-015', action: 'CONFIG_UPDATE', module: 'SYSTEM', refId: 'FEE-TDEC', userId: 'S003', userName: 'Lawrence Ho', details: 'Updated TDEC fee table. New rate effective 2026-03-01.', ipAddress: '10.0.1.25', timestamp: '2026-02-17T09:30:00' },
  { id: 'AUD-016', action: 'USER_LOGIN', module: 'SYSTEM', refId: null, userId: 'U001', userName: 'David Chan', details: 'User login from 203.198.45.67', ipAddress: '203.198.45.67', timestamp: '2026-02-18T16:30:00' },
  { id: 'AUD-017', action: 'CREATE', module: 'TDEC', refId: 'TDEC-2026-00002', userId: 'U001', userName: 'David Chan', details: 'Created export declaration F2', ipAddress: '203.198.45.67', timestamp: '2026-02-12T11:15:00' },
  { id: 'AUD-018', action: 'TSW_RESPONSE', module: 'TDEC', refId: 'TDEC-2026-00002', userId: 'SYSTEM', userName: 'System', details: 'TSW query received: HS code verification required for item 2.', ipAddress: 'SYSTEM', timestamp: '2026-02-12T16:10:00' },
  { id: 'AUD-019', action: 'ETAS_SUBMIT', module: 'TDEC', refId: 'TDEC-2026-00010', userId: 'S001', userName: 'Peter Lam', details: 'ETAS: Submitted TDEC on behalf of Pacific Star Exports using HKGCC digital signature', ipAddress: '10.0.1.50', timestamp: '2026-02-17T11:00:00' },
  { id: 'AUD-020', action: 'PAYMENT', module: 'TDEC', refId: 'TDEC-2026-00010', userId: 'S001', userName: 'Peter Lam', details: 'ETAS offline POS payment: Cash HKD 34.00. Ref: PAY-2026-008', ipAddress: '10.0.1.50', timestamp: '2026-02-17T10:55:00' },
];

// ============ FEE CONFIGURATION ============
export const feeConfig = [
  { id: 'FEE-001', module: 'TDEC', feeType: 'F1 Declaration', memberRate: 30, nonMemberRate: 34, effectiveFrom: '2026-01-01', effectiveTo: '2026-12-31', status: 'published', lastUpdatedBy: 'Lawrence Ho', lastUpdatedAt: '2025-12-15' },
  { id: 'FEE-002', module: 'TDEC', feeType: 'F1A Amendment', memberRate: 30, nonMemberRate: 34, effectiveFrom: '2026-01-01', effectiveTo: '2026-12-31', status: 'published', lastUpdatedBy: 'Lawrence Ho', lastUpdatedAt: '2025-12-15' },
  { id: 'FEE-003', module: 'TDEC', feeType: 'F1B Supplementary', memberRate: 30, nonMemberRate: 34, effectiveFrom: '2026-01-01', effectiveTo: '2026-12-31', status: 'published', lastUpdatedBy: 'Lawrence Ho', lastUpdatedAt: '2025-12-15' },
  { id: 'FEE-004', module: 'TDEC', feeType: 'F2 Declaration', memberRate: 30, nonMemberRate: 34, effectiveFrom: '2026-01-01', effectiveTo: '2026-12-31', status: 'published', lastUpdatedBy: 'Lawrence Ho', lastUpdatedAt: '2025-12-15' },
  { id: 'FEE-005', module: 'TDEC', feeType: 'F2A Amendment', memberRate: 30, nonMemberRate: 34, effectiveFrom: '2026-01-01', effectiveTo: '2026-12-31', status: 'published', lastUpdatedBy: 'Lawrence Ho', lastUpdatedAt: '2025-12-15' },
  { id: 'FEE-006', module: 'TDEC', feeType: 'F2B Supplementary', memberRate: 30, nonMemberRate: 34, effectiveFrom: '2026-01-01', effectiveTo: '2026-12-31', status: 'published', lastUpdatedBy: 'Lawrence Ho', lastUpdatedAt: '2025-12-15' },
  { id: 'FEE-007', module: 'TDEC', feeType: 'Late Declaration Penalty', memberRate: 136, nonMemberRate: 136, effectiveFrom: '2026-01-01', effectiveTo: '2026-12-31', status: 'published', lastUpdatedBy: 'Lawrence Ho', lastUpdatedAt: '2025-12-15' },
  { id: 'FEE-008', module: 'HKCO', feeType: 'CHKO Certificate', memberRate: 100, nonMemberRate: 125, effectiveFrom: '2026-01-01', effectiveTo: '2026-12-31', status: 'published', lastUpdatedBy: 'Lawrence Ho', lastUpdatedAt: '2025-12-15' },
  { id: 'FEE-009', module: 'HKCO', feeType: 'COP Certificate', memberRate: 100, nonMemberRate: 125, effectiveFrom: '2026-01-01', effectiveTo: '2026-12-31', status: 'published', lastUpdatedBy: 'Lawrence Ho', lastUpdatedAt: '2025-12-15' },
  { id: 'FEE-010', module: 'HKCO', feeType: 'CEPA Certificate', memberRate: 140, nonMemberRate: 175, effectiveFrom: '2026-01-01', effectiveTo: '2026-12-31', status: 'published', lastUpdatedBy: 'Lawrence Ho', lastUpdatedAt: '2025-12-15' },
  { id: 'FEE-011', module: 'HKCO', feeType: 'FORM AHK Certificate', memberRate: 140, nonMemberRate: 175, effectiveFrom: '2026-01-01', effectiveTo: '2026-12-31', status: 'published', lastUpdatedBy: 'Lawrence Ho', lastUpdatedAt: '2025-12-15' },
  { id: 'FEE-012', module: 'TDEC', feeType: 'F1 Declaration (New Rate)', memberRate: 32, nonMemberRate: 36, effectiveFrom: '2026-03-01', effectiveTo: '2026-12-31', status: 'draft', lastUpdatedBy: 'Lawrence Ho', lastUpdatedAt: '2026-02-17' },
];

// ============ HOLIDAYS ============
export const holidays = [
  { id: 'HOL-001', date: '2026-01-01', name: 'New Year\'s Day', type: 'public_holiday' },
  { id: 'HOL-002', date: '2026-01-29', name: 'Lunar New Year (Day 1)', type: 'public_holiday' },
  { id: 'HOL-003', date: '2026-01-30', name: 'Lunar New Year (Day 2)', type: 'public_holiday' },
  { id: 'HOL-004', date: '2026-01-31', name: 'Lunar New Year (Day 3)', type: 'public_holiday' },
  { id: 'HOL-005', date: '2026-04-03', name: 'Good Friday', type: 'public_holiday' },
  { id: 'HOL-006', date: '2026-04-04', name: 'Day after Good Friday', type: 'public_holiday' },
  { id: 'HOL-007', date: '2026-04-06', name: 'Easter Monday', type: 'public_holiday' },
  { id: 'HOL-008', date: '2026-04-05', name: 'Ching Ming Festival', type: 'public_holiday' },
  { id: 'HOL-009', date: '2026-05-01', name: 'Labour Day', type: 'public_holiday' },
  { id: 'HOL-010', date: '2026-05-24', name: 'Birthday of the Buddha', type: 'public_holiday' },
  { id: 'HOL-011', date: '2026-06-19', name: 'Tuen Ng Festival', type: 'public_holiday' },
  { id: 'HOL-012', date: '2026-07-01', name: 'HKSAR Establishment Day', type: 'public_holiday' },
  { id: 'HOL-013', date: '2026-10-01', name: 'National Day', type: 'public_holiday' },
  { id: 'HOL-014', date: '2026-10-06', name: 'Day after Mid-Autumn Festival', type: 'public_holiday' },
  { id: 'HOL-015', date: '2026-10-07', name: 'Chung Yeung Festival', type: 'public_holiday' },
  { id: 'HOL-016', date: '2026-12-25', name: 'Christmas Day', type: 'public_holiday' },
  { id: 'HOL-017', date: '2026-12-26', name: 'Boxing Day', type: 'public_holiday' },
  { id: 'HOL-018', date: '2026-02-05', name: 'Typhoon Signal No. 8', type: 'non_working' },
];

// ============ HS CODES ============
export const hsCodes = [
  { code: '3304.99', description: 'Beauty or make-up preparations (other)', unit: 'KGM', chapter: '33', effectiveFrom: '2025-01-01' },
  { code: '3902.10', description: 'Polypropylene in primary forms', unit: 'KGM', chapter: '39', effectiveFrom: '2025-01-01' },
  { code: '3924.10', description: 'Tableware and kitchenware of plastics', unit: 'KGM', chapter: '39', effectiveFrom: '2025-01-01' },
  { code: '5208.21', description: 'Plain weave cotton fabrics, bleached', unit: 'MTR', chapter: '52', effectiveFrom: '2025-01-01' },
  { code: '5407.61', description: 'Polyester fabrics, dyed', unit: 'MTR', chapter: '54', effectiveFrom: '2025-01-01' },
  { code: '6204.43', description: 'Women\'s dresses of synthetic fibres', unit: 'PCS', chapter: '62', effectiveFrom: '2025-01-01' },
  { code: '7113.19', description: 'Articles of jewellery of precious metal', unit: 'PCS', chapter: '71', effectiveFrom: '2025-01-01' },
  { code: '7323.93', description: 'Table/kitchen articles of stainless steel', unit: 'KGM', chapter: '73', effectiveFrom: '2025-01-01' },
  { code: '7606.12', description: 'Aluminium alloy plates/sheets', unit: 'KGM', chapter: '76', effectiveFrom: '2025-01-01' },
  { code: '8479.89', description: 'Machines with individual functions n.e.s.', unit: 'PCS', chapter: '84', effectiveFrom: '2025-01-01' },
  { code: '8518.22', description: 'Multiple loudspeakers', unit: 'PCS', chapter: '85', effectiveFrom: '2025-01-01' },
  { code: '8528.59', description: 'Monitors (other)', unit: 'PCS', chapter: '85', effectiveFrom: '2025-01-01' },
  { code: '8534.00', description: 'Printed circuits', unit: 'PCS', chapter: '85', effectiveFrom: '2025-01-01' },
  { code: '8542.31', description: 'Electronic integrated circuits - processors', unit: 'PCS', chapter: '85', effectiveFrom: '2025-01-01' },
  { code: '9102.12', description: 'Wrist-watches, electro-optical display', unit: 'PCS', chapter: '91', effectiveFrom: '2025-01-01' },
  { code: '9405.42', description: 'Luminaires and lighting fittings, LED', unit: 'PCS', chapter: '94', effectiveFrom: '2025-01-01' },
  { code: '1902.30', description: 'Pasta, prepared or preserved', unit: 'KGM', chapter: '19', effectiveFrom: '2025-01-01' },
];

// ============ BRANCHES ============
export const branches = [
  { id: 'BR-001', name: 'Central', addr: '22/F, United Centre, 95 Queensway, Admiralty', phone: '+852 2823 1234', operatingHours: '09:00 - 17:30', status: 'active', manager: 'Lawrence Ho' },
  { id: 'BR-002', name: 'Tsim Sha Tsui', addr: '3/F, Silvercord Tower 2, 30 Canton Road, TST', phone: '+852 2823 5678', operatingHours: '09:00 - 17:30', status: 'active', manager: 'Wendy Fung' },
  { id: 'BR-003', name: 'Mong Kok', addr: '10/F, Langham Place Office Tower, 8 Argyle Street, MK', phone: '+852 2823 9012', operatingHours: '09:00 - 17:00', status: 'active', manager: 'TBC' },
];

// ============ MEMBERSHIP TIERS ============
export const membershipTiers = [
  { id: 'MT-001', tier: 'Standard', discount: 0, annualFee: 0, benefits: 'Basic access to all services' },
  { id: 'MT-002', tier: 'Silver', discount: 5, annualFee: 2000, benefits: '5% discount on CO/TDEC fees, priority processing' },
  { id: 'MT-003', tier: 'Gold', discount: 15, annualFee: 5000, benefits: '15% discount on CO/TDEC fees, priority processing, dedicated account manager' },
  { id: 'MT-004', tier: 'Platinum', discount: 20, annualFee: 10000, benefits: '20% discount on all fees, VIP counter service, waived courier fees' },
];

// ============ COUNTRIES ============
export const countries = [
  { code: 'HK', name: 'Hong Kong' }, { code: 'CN', name: 'China' }, { code: 'JP', name: 'Japan' },
  { code: 'KR', name: 'South Korea' }, { code: 'TH', name: 'Thailand' }, { code: 'SG', name: 'Singapore' },
  { code: 'MY', name: 'Malaysia' }, { code: 'ID', name: 'Indonesia' }, { code: 'VN', name: 'Vietnam' },
  { code: 'PH', name: 'Philippines' }, { code: 'AU', name: 'Australia' }, { code: 'US', name: 'United States' },
  { code: 'GB', name: 'United Kingdom' }, { code: 'DE', name: 'Germany' }, { code: 'FR', name: 'France' },
  { code: 'AE', name: 'United Arab Emirates' }, { code: 'MX', name: 'Mexico' }, { code: 'IN', name: 'India' },
];

export const paymentMethods = ['PaySmart', 'Cash', 'Cheque', 'FPS', 'Bank Transfer'];
export const currencies = ['HKD', 'USD', 'EUR', 'CNY', 'JPY', 'GBP'];
export const quantityUnits = ['PCS', 'KGM', 'MTR', 'SET', 'PKG', 'LTR', 'DOZ', 'CTN'];
