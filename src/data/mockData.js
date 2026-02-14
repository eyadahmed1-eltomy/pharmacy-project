// ============================
// Centralized Mock Data
// ============================

export const medicines = [
  { id: 1, name: 'Paracetamol', nameAr: 'باراسيتامول', category: 'Pain Relief', price: 12.50, stock: 350, minStock: 50, supplier: 'PharmaCorp', batch: 'BCH-001', expiry: '2026-08-15', status: 'In Stock' },
  { id: 2, name: 'Amoxicillin', nameAr: 'أموكسيسيلين', category: 'Antibiotics', price: 25.00, stock: 35, minStock: 40, supplier: 'MediSupply', batch: 'BCH-002', expiry: '2026-03-20', status: 'Low Stock' },
  { id: 3, name: 'Ibuprofen', nameAr: 'إيبوبروفين', category: 'Pain Relief', price: 15.00, stock: 0, minStock: 30, supplier: 'HealthGen', batch: 'BCH-003', expiry: '2026-12-01', status: 'Out of Stock' },
  { id: 4, name: 'Metformin', nameAr: 'ميتفورمين', category: 'Diabetes', price: 30.00, stock: 120, minStock: 20, supplier: 'PharmaCorp', batch: 'BCH-004', expiry: '2027-01-10', status: 'In Stock' },
  { id: 5, name: 'Omeprazole', nameAr: 'أوميبرازول', category: 'Gastro', price: 18.00, stock: 15, minStock: 25, supplier: 'MediSupply', batch: 'BCH-005', expiry: '2026-04-05', status: 'Low Stock' },
  { id: 6, name: 'Atorvastatin', nameAr: 'أتورفاستاتين', category: 'Cardiovascular', price: 45.00, stock: 200, minStock: 30, supplier: 'CardioMed', batch: 'BCH-006', expiry: '2027-06-20', status: 'In Stock' },
  { id: 7, name: 'Ciprofloxacin', nameAr: 'سيبروفلوكساسين', category: 'Antibiotics', price: 22.00, stock: 80, minStock: 20, supplier: 'HealthGen', batch: 'BCH-007', expiry: '2026-11-30', status: 'In Stock' },
  { id: 8, name: 'Losartan', nameAr: 'لوسارتان', category: 'Cardiovascular', price: 35.00, stock: 10, minStock: 20, supplier: 'CardioMed', batch: 'BCH-008', expiry: '2026-02-28', status: 'Low Stock' },
  { id: 9, name: 'Cetirizine', nameAr: 'سيتيريزين', category: 'Allergy', price: 8.00, stock: 500, minStock: 50, supplier: 'PharmaCorp', batch: 'BCH-009', expiry: '2027-09-15', status: 'In Stock' },
  { id: 10, name: 'Azithromycin', nameAr: 'أزيثروميسين', category: 'Antibiotics', price: 40.00, stock: 5, minStock: 15, supplier: 'MediSupply', batch: 'BCH-010', expiry: '2026-05-10', status: 'Low Stock' },
  { id: 11, name: 'Doxycycline', nameAr: 'دوكسيسايكلين', category: 'Antibiotics', price: 20.00, stock: 60, minStock: 20, supplier: 'HealthGen', batch: 'BCH-011', expiry: '2026-07-22', status: 'In Stock' },
  { id: 12, name: 'Aspirin', nameAr: 'أسبرين', category: 'Pain Relief', price: 5.00, stock: 800, minStock: 100, supplier: 'PharmaCorp', batch: 'BCH-012', expiry: '2027-03-01', status: 'In Stock' },
];

export const categories = ['All', 'Pain Relief', 'Antibiotics', 'Diabetes', 'Gastro', 'Cardiovascular', 'Allergy'];

export const salesData = [
  { date: '2026-02-01', total: 1250.00, items: 45, profit: 320.00 },
  { date: '2026-02-02', total: 980.00, items: 32, profit: 245.00 },
  { date: '2026-02-03', total: 1500.00, items: 55, profit: 410.00 },
  { date: '2026-02-04', total: 870.00, items: 28, profit: 190.00 },
  { date: '2026-02-05', total: 2100.00, items: 72, profit: 560.00 },
  { date: '2026-02-06', total: 1800.00, items: 61, profit: 480.00 },
  { date: '2026-02-07', total: 1350.00, items: 48, profit: 350.00 },
];

export const monthlySalesChart = [
  { name: 'Jan', sales: 4000, profit: 2400 },
  { name: 'Feb', sales: 3000, profit: 1398 },
  { name: 'Mar', sales: 5000, profit: 3800 },
  { name: 'Apr', sales: 2780, profit: 1908 },
  { name: 'May', sales: 1890, profit: 800 },
  { name: 'Jun', sales: 2390, profit: 1200 },
  { name: 'Jul', sales: 3490, profit: 2300 },
  { name: 'Aug', sales: 4200, profit: 2900 },
  { name: 'Sep', sales: 5100, profit: 3600 },
];

export const transactions = [
  { id: 'INV-1001', date: '2026-02-13', customer: 'أحمد محمد', items: 3, total: 95.80, status: 'Completed', paymentMethod: 'Cash' },
  { id: 'INV-1002', date: '2026-02-13', customer: 'سارة علي', items: 5, total: 120.25, status: 'Completed', paymentMethod: 'Card' },
  { id: 'INV-1003', date: '2026-02-12', customer: 'محمد حسن', items: 2, total: 45.00, status: 'Pending', paymentMethod: 'Cash' },
  { id: 'INV-1004', date: '2026-02-12', customer: 'فاطمة أحمد', items: 7, total: 210.50, status: 'Completed', paymentMethod: 'Card' },
  { id: 'INV-1005', date: '2026-02-11', customer: 'خالد عمر', items: 1, total: 30.00, status: 'Refunded', paymentMethod: 'Cash' },
  { id: 'INV-1006', date: '2026-02-11', customer: 'نورا سعيد', items: 4, total: 88.00, status: 'Completed', paymentMethod: 'Cash' },
];

export const customers = [
  { id: 1, name: 'أحمد محمد', phone: '0101234567', totalPurchases: 15, totalSpent: 1250.00, lastVisit: '2026-02-13' },
  { id: 2, name: 'سارة علي', phone: '0109876543', totalPurchases: 8, totalSpent: 680.00, lastVisit: '2026-02-13' },
  { id: 3, name: 'محمد حسن', phone: '0112345678', totalPurchases: 22, totalSpent: 2100.00, lastVisit: '2026-02-12' },
  { id: 4, name: 'فاطمة أحمد', phone: '0123456789', totalPurchases: 5, totalSpent: 420.00, lastVisit: '2026-02-12' },
  { id: 5, name: 'خالد عمر', phone: '0154321098', totalPurchases: 12, totalSpent: 950.00, lastVisit: '2026-02-11' },
];

export const suppliers = [
  { id: 1, name: 'PharmaCorp', contact: 'Ali Ahmed', phone: '0201234567', email: 'ali@pharmacorp.com', totalOrders: 45, status: 'Active', address: 'Cairo, Nasr City', taxId: 'TX-PC-001' },
  { id: 2, name: 'MediSupply', contact: 'Sara Hassan', phone: '0209876543', email: 'sara@medisupply.com', totalOrders: 32, status: 'Active', address: 'Alexandria, Smouha', taxId: 'TX-MS-002' },
  { id: 3, name: 'HealthGen', contact: 'Omar Khalil', phone: '0205551234', email: 'omar@healthgen.com', totalOrders: 18, status: 'Active', address: 'Giza, 6th October', taxId: 'TX-HG-003' },
  { id: 4, name: 'CardioMed', contact: 'Hana Mostafa', phone: '0207778899', email: 'hana@cardiomed.com', totalOrders: 12, status: 'Inactive', address: 'Mansoura, Downtown', taxId: 'TX-CM-004' },
];

export const purchaseInvoices = [
  // PharmaCorp invoices
  { id: 'PI-0001', supplierId: 1, date: '2026-01-15', type: 'purchase', paymentMethod: 'credit', dueDate: '2026-03-15', status: 'Partial', subtotal: 5250.00, tax: 735.00, discount: 100, grandTotal: 5885.00, paid: 3000.00, remaining: 2885.00, hasAttachment: true, notes: 'شحنة أدوية متنوعة - الدفعة الأولى',
    items: [
      { barcode: '6001234001', name: 'Paracetamol', qty: 200, unitPrice: 10.00, total: 2000.00 },
      { barcode: '6001234009', name: 'Cetirizine', qty: 300, unitPrice: 6.50, total: 1950.00 },
      { barcode: '6001234012', name: 'Aspirin', qty: 400, unitPrice: 3.25, total: 1300.00 },
    ]},
  { id: 'PI-0002', supplierId: 1, date: '2026-02-01', type: 'purchase', paymentMethod: 'cash', dueDate: null, status: 'Paid', subtotal: 3800.00, tax: 532.00, discount: 0, grandTotal: 4332.00, paid: 4332.00, remaining: 0, hasAttachment: true, notes: 'طلب تعبئة مخزون',
    items: [
      { barcode: '6001234001', name: 'Paracetamol', qty: 150, unitPrice: 10.00, total: 1500.00 },
      { barcode: '6001234004', name: 'Metformin', qty: 100, unitPrice: 23.00, total: 2300.00 },
    ]},
  { id: 'PI-0003', supplierId: 1, date: '2026-02-10', type: 'return', paymentMethod: 'cash', dueDate: null, status: 'Refunded', subtotal: 500.00, tax: 70.00, discount: 0, grandTotal: 570.00, paid: 570.00, remaining: 0, hasAttachment: false, notes: 'مرتجع - تالف',
    items: [
      { barcode: '6001234012', name: 'Aspirin', qty: 100, unitPrice: 5.00, total: 500.00 },
    ]},

  // MediSupply invoices
  { id: 'PI-0004', supplierId: 2, date: '2026-01-20', type: 'purchase', paymentMethod: 'credit', dueDate: '2026-04-20', status: 'Unpaid', subtotal: 8900.00, tax: 1246.00, discount: 200, grandTotal: 9946.00, paid: 0, remaining: 9946.00, hasAttachment: true, notes: 'شحنة كبيرة - مضادات حيوية',
    items: [
      { barcode: '6001234002', name: 'Amoxicillin', qty: 200, unitPrice: 20.00, total: 4000.00 },
      { barcode: '6001234005', name: 'Omeprazole', qty: 150, unitPrice: 14.00, total: 2100.00 },
      { barcode: '6001234010', name: 'Azithromycin', qty: 80, unitPrice: 35.00, total: 2800.00 },
    ]},
  { id: 'PI-0005', supplierId: 2, date: '2026-02-05', type: 'purchase', paymentMethod: 'cash', dueDate: null, status: 'Paid', subtotal: 2400.00, tax: 336.00, discount: 50, grandTotal: 2686.00, paid: 2686.00, remaining: 0, hasAttachment: false, notes: 'طلب عاجل',
    items: [
      { barcode: '6001234002', name: 'Amoxicillin', qty: 120, unitPrice: 20.00, total: 2400.00 },
    ]},

  // HealthGen invoices
  { id: 'PI-0006', supplierId: 3, date: '2026-01-10', type: 'purchase', paymentMethod: 'credit', dueDate: '2026-03-10', status: 'Partial', subtotal: 4200.00, tax: 588.00, discount: 0, grandTotal: 4788.00, paid: 2000.00, remaining: 2788.00, hasAttachment: true, notes: 'شحنة شهر يناير',
    items: [
      { barcode: '6001234003', name: 'Ibuprofen', qty: 100, unitPrice: 12.00, total: 1200.00 },
      { barcode: '6001234007', name: 'Ciprofloxacin', qty: 80, unitPrice: 18.00, total: 1440.00 },
      { barcode: '6001234011', name: 'Doxycycline', qty: 90, unitPrice: 17.33, total: 1560.00 },
    ]},

  // CardioMed invoices
  { id: 'PI-0007', supplierId: 4, date: '2025-12-20', type: 'purchase', paymentMethod: 'credit', dueDate: '2026-02-20', status: 'Overdue', subtotal: 6800.00, tax: 952.00, discount: 150, grandTotal: 7602.00, paid: 1500.00, remaining: 6102.00, hasAttachment: true, notes: 'أدوية القلب - متأخرة السداد',
    items: [
      { barcode: '6001234006', name: 'Atorvastatin', qty: 100, unitPrice: 38.00, total: 3800.00 },
      { barcode: '6001234008', name: 'Losartan', qty: 100, unitPrice: 30.00, total: 3000.00 },
    ]},
];

export const users = [
  { id: 1, name: 'أحمد خليل', email: 'ahmed@pharmacy.com', pass: "ahmed", role: 'Admin', status: 'Active', lastLogin: '2026-02-13' },
  { id: 2, name: 'محمد سامي', email: 'mohamed@pharmacy.com', pass: "ahmed", role: 'Pharmacist', status: 'Active', lastLogin: '2026-02-13' },
  { id: 3, name: 'نورا حسن', email: 'noura@pharmacy.com', pass: "ahmed", role: 'Cashier', status: 'Active', lastLogin: '2026-02-12' },
];

export const dashboardStats = {
  totalSales: 12580,
  totalMedicines: 320,
  lowStock: 15,
  monthlyProfit: 4320,
  expiringNear: 4,
  todaySales: 2150,
  todayOrders: 34,
  pendingOrders: 3,
};

// Barcode → Medicine lookup for Purchase Invoice auto-fill
export const barcodeLookup = {
  '6001234001': { id: 1, name: 'Paracetamol', nameAr: 'باراسيتامول', defaultPrice: 12.50 },
  '6001234002': { id: 2, name: 'Amoxicillin', nameAr: 'أموكسيسيلين', defaultPrice: 25.00 },
  '6001234003': { id: 3, name: 'Ibuprofen', nameAr: 'إيبوبروفين', defaultPrice: 15.00 },
  '6001234004': { id: 4, name: 'Metformin', nameAr: 'ميتفورمين', defaultPrice: 30.00 },
  '6001234005': { id: 5, name: 'Omeprazole', nameAr: 'أوميبرازول', defaultPrice: 18.00 },
  '6001234006': { id: 6, name: 'Atorvastatin', nameAr: 'أتورفاستاتين', defaultPrice: 45.00 },
  '6001234007': { id: 7, name: 'Ciprofloxacin', nameAr: 'سيبروفلوكساسين', defaultPrice: 22.00 },
  '6001234008': { id: 8, name: 'Losartan', nameAr: 'لوسارتان', defaultPrice: 35.00 },
  '6001234009': { id: 9, name: 'Cetirizine', nameAr: 'سيتيريزين', defaultPrice: 8.00 },
  '6001234010': { id: 10, name: 'Azithromycin', nameAr: 'أزيثروميسين', defaultPrice: 40.00 },
  '6001234011': { id: 11, name: 'Doxycycline', nameAr: 'دوكسيسايكلين', defaultPrice: 20.00 },
  '6001234012': { id: 12, name: 'Aspirin', nameAr: 'أسبرين', defaultPrice: 5.00 },
};
