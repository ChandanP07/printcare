// Location: src/config/reports.ts
// Purpose: Central configuration for all 42 MIS reports

export interface FilterConfig {
  type: 'text' | 'autocomplete' | 'daterange' | 'dropdown' | 'monthyear'
  name: string
  label: string
  placeholder?: string
  options?: string[]
}

export interface ColumnConfig {
  header: string
  key: string
  width: number
}

export interface ReportConfig {
  id: string
  title: string
  category: string
  categoryPath: string
  reportPath: string
  filters: FilterConfig[]
  columns: ColumnConfig[]
  exportFileName: string
  model?: string
}

export const reports: Record<string, ReportConfig> = {
  // CLIENT DETAILS REPORTS
  'client-details-all-clients': {
    id: 'client-details-all-clients',
    title: 'All Clients',
    category: 'CLIENT DETAILS',
    categoryPath: 'client-details',
    reportPath: 'all-clients',
    model: 'client',
    filters: [
      { type: 'text', name: 'group', label: 'Group', placeholder: 'Enter group name' },
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Client Name', key: 'name', width: 30 },
      { header: 'Address', key: 'address', width: 40 },
      { header: 'City', key: 'city', width: 20 },
      { header: 'Pincode', key: 'pincode', width: 15 },
      { header: 'Location', key: 'location', width: 25 },
      { header: 'Contact Person', key: 'contactPerson', width: 25 },
      { header: 'STD Code', key: 'stdCode', width: 12 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Fax', key: 'fax', width: 15 },
      { header: 'Mobile', key: 'mobile', width: 15 },
      { header: 'Email-1', key: 'email1', width: 30 },
      { header: 'Email-2', key: 'email2', width: 30 },
      { header: 'Total Printers', key: 'totalPrinters', width: 15 },
      { header: 'Login ID', key: 'loginId', width: 20 }
    ],
    exportFileName: 'All_Clients'
  },

  'client-details-present-clients': {
    id: 'client-details-present-clients',
    title: 'Present Clients',
    category: 'CLIENT DETAILS',
    categoryPath: 'client-details',
    reportPath: 'present-clients',
    model: 'client',
    filters: [
      { type: 'text', name: 'group', label: 'Group', placeholder: 'Enter group name' },
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Client Name', key: 'name', width: 30 },
      { header: 'Address', key: 'address', width: 40 },
      { header: 'City', key: 'city', width: 20 },
      { header: 'Pincode', key: 'pincode', width: 15 },
      { header: 'Location', key: 'location', width: 25 },
      { header: 'Contact Person', key: 'contactPerson', width: 25 },
      { header: 'STD Code', key: 'stdCode', width: 12 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Fax', key: 'fax', width: 15 },
      { header: 'Mobile', key: 'mobile', width: 15 },
      { header: 'Email-1', key: 'email1', width: 30 },
      { header: 'Email-2', key: 'email2', width: 30 },
      { header: 'Total Printers', key: 'totalPrinters', width: 15 },
      { header: 'Login ID', key: 'loginId', width: 20 }
    ],
    exportFileName: 'Present_Clients'
  },

  'client-details-payments': {
    id: 'client-details-payments',
    title: 'Payments',
    category: 'CLIENT DETAILS',
    categoryPath: 'client-details',
    reportPath: 'payments',
    model: 'payment',
    filters: [
      { type: 'text', name: 'group', label: 'Group', placeholder: 'Enter group name' },
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Amount', key: 'amount', width: 15 },
      { header: 'Payment Mode', key: 'paymentMode', width: 20 },
      { header: 'Cheque No', key: 'chequeNo', width: 20 },
      { header: 'Bank', key: 'bank', width: 25 },
      { header: 'Remarks', key: 'remarks', width: 40 }
    ],
    exportFileName: 'Payments'
  },

  'client-details-cr-dr': {
    id: 'client-details-cr-dr',
    title: 'CR/DR',
    category: 'CLIENT DETAILS',
    categoryPath: 'client-details',
    reportPath: 'cr-dr',
    model: 'transaction',
    filters: [
      { type: 'text', name: 'group', label: 'Group', placeholder: 'Enter group name' },
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SRNO', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Location', key: 'location', width: 25 },
      { header: 'Cheque Date', key: 'chequeDate', width: 15 },
      { header: 'Amount', key: 'amount', width: 15 },
      { header: 'Cheque', key: 'chequeNo', width: 20 },
      { header: 'Bank', key: 'bank', width: 25 },
      { header: 'Mode of Payment', key: 'paymentMode', width: 20 },
      { header: 'Boy Followed By', key: 'boyFollowedBy', width: 25 },
      { header: 'On Account', key: 'onAccount', width: 20 },
      { header: 'Remarks', key: 'remarks', width: 40 }
    ],
    exportFileName: 'CR_DR'
  },

  // EMPLOYEE DETAILS REPORT
  'employee-details': {
    id: 'employee-details',
    title: 'Employee Details',
    category: 'EMPLOYEE DETAILS',
    categoryPath: 'employee-details',
    reportPath: '',
    model: 'employee',
    filters: [
      { 
        type: 'dropdown', 
        name: 'employeeType', 
        label: 'Employee Type',
        options: ['SELECT', 'ALL', 'BACK OFFICE', 'DELIVERY BOY', 'ENGINEER', 'FACTORY WORKER', 'LEFT JOB']
      },
      { type: 'text', name: 'city', label: 'Employee City', placeholder: 'Enter city' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Name', key: 'name', width: 30 },
      { header: 'Type', key: 'type', width: 20 },
      { header: 'City', key: 'city', width: 20 },
      { header: 'Address', key: 'address', width: 40 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Mobile', key: 'mobile', width: 15 },
      { header: 'Email', key: 'email', width: 30 },
      { header: 'DOB', key: 'dob', width: 15 },
      { header: 'Joining Date', key: 'joiningDate', width: 15 },
      { header: 'Salary', key: 'salary', width: 15 },
      { header: 'Reference 1', key: 'reference1', width: 30 },
      { header: 'Reference 2', key: 'reference2', width: 30 }
    ],
    exportFileName: 'Employee_Details'
  },

  // PURCHASE DETAILS REPORTS
  'purchase-details-all': {
    id: 'purchase-details-all',
    title: 'All Purchases',
    category: 'PURCHASE DETAILS',
    categoryPath: 'purchase-details',
    reportPath: 'all',
    model: 'purchase',
    filters: [
      { type: 'autocomplete', name: 'supplier', label: 'Supplier', placeholder: 'Search supplier' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Supplier', key: 'supplierName', width: 30 },
      { header: 'Item', key: 'itemName', width: 30 },
      { header: 'Quantity', key: 'quantity', width: 15 },
      { header: 'Rate', key: 'rate', width: 15 },
      { header: 'Amount', key: 'amount', width: 15 },
      { header: 'Invoice No', key: 'invoiceNo', width: 20 }
    ],
    exportFileName: 'All_Purchases'
  },

  'purchase-details-printers': {
    id: 'purchase-details-printers',
    title: 'Printer Purchases',
    category: 'PURCHASE DETAILS',
    categoryPath: 'purchase-details',
    reportPath: 'printers',
    model: 'printerPurchase',
    filters: [
      { type: 'daterange', name: 'dateRange', label: 'Purchased Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Printer Model', key: 'printerModel', width: 30 },
      { header: 'Supplier', key: 'supplierName', width: 30 },
      { header: 'Quantity', key: 'quantity', width: 15 },
      { header: 'Rate', key: 'rate', width: 15 },
      { header: 'Amount', key: 'amount', width: 15 }
    ],
    exportFileName: 'Printer_Purchases'
  },

  'purchase-details-printer-parts': {
    id: 'purchase-details-printer-parts',
    title: 'Printer Parts',
    category: 'PURCHASE DETAILS',
    categoryPath: 'purchase-details',
    reportPath: 'printer-parts',
    model: 'printerPartPurchase',
    filters: [
      { type: 'autocomplete', name: 'supplier', label: 'Supplier', placeholder: 'Search supplier' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Part Name', key: 'partName', width: 30 },
      { header: 'Supplier', key: 'supplierName', width: 30 },
      { header: 'Quantity', key: 'quantity', width: 15 },
      { header: 'Rate', key: 'rate', width: 15 },
      { header: 'Amount', key: 'amount', width: 15 }
    ],
    exportFileName: 'Printer_Parts'
  },

  // DISPATCH DETAILS REPORTS
  'dispatch-details-client': {
    id: 'dispatch-details-client',
    title: 'Client Wise Dispatch',
    category: 'DISPATCH DETAILS',
    categoryPath: 'dispatch-details',
    reportPath: 'client',
    model: 'dispatch',
    filters: [
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'autocomplete', name: 'city', label: 'City', placeholder: 'Search city' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'City', key: 'city', width: 20 },
      { header: 'Cartridge Model', key: 'cartridgeModel', width: 25 },
      { header: 'Quantity', key: 'quantity', width: 15 },
      { header: 'Challan No', key: 'challanNo', width: 20 }
    ],
    exportFileName: 'Client_Wise_Dispatch'
  },

  'dispatch-details-franchise': {
    id: 'dispatch-details-franchise',
    title: 'Franchise Wise Dispatch',
    category: 'DISPATCH DETAILS',
    categoryPath: 'dispatch-details',
    reportPath: 'franchise',
    model: 'franchiseDispatch',
    filters: [
      { type: 'autocomplete', name: 'franchise', label: 'Franchise Name', placeholder: 'Search franchise' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Franchise Name', key: 'franchiseName', width: 30 },
      { header: 'Cartridge Model', key: 'cartridgeModel', width: 25 },
      { header: 'Quantity', key: 'quantity', width: 15 },
      { header: 'Challan No', key: 'challanNo', width: 20 }
    ],
    exportFileName: 'Franchise_Wise_Dispatch'
  },

  'dispatch-details-cartridge': {
    id: 'dispatch-details-cartridge',
    title: 'Cartridge Wise Dispatch',
    category: 'DISPATCH DETAILS',
    categoryPath: 'dispatch-details',
    reportPath: 'cartridge',
    model: 'cartridgeDispatch',
    filters: [
      { type: 'autocomplete', name: 'franchise', label: 'Franchise', placeholder: 'Search franchise' },
      { type: 'autocomplete', name: 'cartridge', label: 'Cartridge Model', placeholder: 'Search cartridge' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Cartridge Model', key: 'cartridgeModel', width: 25 },
      { header: 'Franchise', key: 'franchiseName', width: 30 },
      { header: 'Quantity', key: 'quantity', width: 15 }
    ],
    exportFileName: 'Cartridge_Wise_Dispatch'
  },

  'dispatch-details-month-wise': {
    id: 'dispatch-details-month-wise',
    title: 'Month Wise Dispatch',
    category: 'DISPATCH DETAILS',
    categoryPath: 'dispatch-details',
    reportPath: 'month-wise',
    model: 'monthlyDispatch',
    filters: [
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'autocomplete', name: 'cartridge', label: 'Cartridge Model', placeholder: 'Search cartridge' },
      { type: 'autocomplete', name: 'city', label: 'City', placeholder: 'Search city' },
      { type: 'text', name: 'branch', label: 'Branch', placeholder: 'Enter branch' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'Client', key: 'clientName', width: 30 },
      { header: 'Jan', key: 'jan', width: 12 },
      { header: 'Feb', key: 'feb', width: 12 },
      { header: 'Mar', key: 'mar', width: 12 },
      { header: 'Apr', key: 'apr', width: 12 },
      { header: 'May', key: 'may', width: 12 },
      { header: 'Jun', key: 'jun', width: 12 },
      { header: 'Jul', key: 'jul', width: 12 },
      { header: 'Aug', key: 'aug', width: 12 },
      { header: 'Sep', key: 'sep', width: 12 },
      { header: 'Oct', key: 'oct', width: 12 },
      { header: 'Nov', key: 'nov', width: 12 },
      { header: 'Dec', key: 'dec', width: 12 }
    ],
    exportFileName: 'Month_Wise_Dispatch'
  },

  'dispatch-details-boy-wise': {
    id: 'dispatch-details-boy-wise',
    title: 'Boy Wise Dispatch',
    category: 'DISPATCH DETAILS',
    categoryPath: 'dispatch-details',
    reportPath: 'boy-wise',
    model: 'boyDispatch',
    filters: [
      { type: 'text', name: 'boy', label: 'Boy Name', placeholder: 'Enter boy name' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Boy Name', key: 'boyName', width: 25 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Cartridge Model', key: 'cartridgeModel', width: 25 },
      { header: 'Quantity', key: 'quantity', width: 15 }
    ],
    exportFileName: 'Boy_Wise_Dispatch'
  },

  'dispatch-details-challan-wise': {
    id: 'dispatch-details-challan-wise',
    title: 'Challan Wise Dispatch',
    category: 'DISPATCH DETAILS',
    categoryPath: 'dispatch-details',
    reportPath: 'challan-wise',
    model: 'challanDispatch',
    filters: [
      { type: 'text', name: 'group', label: 'Group', placeholder: 'Enter group' },
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Challan No', key: 'challanNo', width: 20 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Items', key: 'items', width: 40 },
      { header: 'Total Qty', key: 'totalQty', width: 15 }
    ],
    exportFileName: 'Challan_Wise_Dispatch'
  },

  'dispatch-details-order-bill': {
    id: 'dispatch-details-order-bill',
    title: 'Order-Bill Details',
    category: 'DISPATCH DETAILS',
    categoryPath: 'dispatch-details',
    reportPath: 'order-bill',
    model: 'orderBill',
    filters: [
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Order No', key: 'orderNo', width: 20 },
      { header: 'Bill No', key: 'billNo', width: 20 },
      { header: 'Amount', key: 'amount', width: 15 }
    ],
    exportFileName: 'Order_Bill_Details'
  },

  'dispatch-details-courier': {
    id: 'dispatch-details-courier',
    title: 'Courier Details',
    category: 'DISPATCH DETAILS',
    categoryPath: 'dispatch-details',
    reportPath: 'courier-details',
    model: 'courier',
    filters: [
      { type: 'autocomplete', name: 'courier', label: 'Courier Company', placeholder: 'Search courier' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Courier Company', key: 'courierName', width: 30 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Tracking No', key: 'trackingNo', width: 25 },
      { header: 'Items', key: 'items', width: 40 }
    ],
    exportFileName: 'Courier_Details'
  },

  // EMPTY DETAILS REPORTS
  'empty-details-client-wise': {
    id: 'empty-details-client-wise',
    title: 'Client Wise Empty',
    category: 'EMPTY DETAILS',
    categoryPath: 'empty-details',
    reportPath: 'client-wise',
    model: 'clientEmpty',
    filters: [
      { type: 'text', name: 'group', label: 'Group', placeholder: 'Enter group' },
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Cartridge Model', key: 'cartridgeModel', width: 25 },
      { header: 'Empty Qty', key: 'emptyQty', width: 15 }
    ],
    exportFileName: 'Client_Wise_Empty'
  },

  'empty-details-cart-wise': {
    id: 'empty-details-cart-wise',
    title: 'Cart Wise Empty',
    category: 'EMPTY DETAILS',
    categoryPath: 'empty-details',
    reportPath: 'cart-wise',
    model: 'cartEmpty',
    filters: [
      { type: 'autocomplete', name: 'cartridge', label: 'Cartridge Model', placeholder: 'Search cartridge' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Cartridge Model', key: 'cartridgeModel', width: 25 },
      { header: 'Total Empty', key: 'totalEmpty', width: 15 },
      { header: 'Received', key: 'received', width: 15 },
      { header: 'Balance', key: 'balance', width: 15 }
    ],
    exportFileName: 'Cart_Wise_Empty'
  },

  'empty-details-replacements': {
    id: 'empty-details-replacements',
    title: 'Replacements',
    category: 'EMPTY DETAILS',
    categoryPath: 'empty-details',
    reportPath: 'replacements',
    model: 'replacement',
    filters: [
      { type: 'text', name: 'group', label: 'Group', placeholder: 'Enter group' },
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Old Cartridge', key: 'oldCartridge', width: 25 },
      { header: 'New Cartridge', key: 'newCartridge', width: 25 },
      { header: 'Reason', key: 'reason', width: 40 }
    ],
    exportFileName: 'Replacements'
  },

  // SALES MIS REPORTS
  'sales-mis-monthly-sales': {
    id: 'sales-mis-monthly-sales',
    title: 'Monthly Sales',
    category: 'SALES MIS',
    categoryPath: 'sales-mis',
    reportPath: 'monthly-sales',
    model: 'monthlySales',
    filters: [
      { type: 'text', name: 'group', label: 'Group', placeholder: 'Enter group' },
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'autocomplete', name: 'city', label: 'City', placeholder: 'Search city' },
      { type: 'monthyear', name: 'monthYear', label: 'Month/Year' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Month', key: 'month', width: 15 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'City', key: 'city', width: 20 },
      { header: 'Sales Amount', key: 'salesAmount', width: 15 },
      { header: 'Items Sold', key: 'itemsSold', width: 15 }
    ],
    exportFileName: 'Monthly_Sales'
  },

  'sales-mis-sales-register': {
    id: 'sales-mis-sales-register',
    title: 'Sales Register',
    category: 'SALES MIS',
    categoryPath: 'sales-mis',
    reportPath: 'sales-register',
    model: 'salesRegister',
    filters: [
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Bill No', key: 'billNo', width: 20 },
      { header: 'Items', key: 'items', width: 40 },
      { header: 'Amount', key: 'amount', width: 15 }
    ],
    exportFileName: 'Sales_Register'
  },

  'sales-mis-bill-entries': {
    id: 'sales-mis-bill-entries',
    title: 'Bill Entries',
    category: 'SALES MIS',
    categoryPath: 'sales-mis',
    reportPath: 'bill-entries',
    model: 'billEntry',
    filters: [
      { type: 'text', name: 'group', label: 'Group', placeholder: 'Enter group' },
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Bill No', key: 'billNo', width: 20 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Amount', key: 'amount', width: 15 },
      { header: 'Status', key: 'status', width: 15 }
    ],
    exportFileName: 'Bill_Entries'
  },

  'sales-mis-per-page': {
    id: 'sales-mis-per-page',
    title: 'Per Page MIS',
    category: 'SALES MIS',
    categoryPath: 'sales-mis',
    reportPath: 'per-page',
    model: 'perPageMIS',
    filters: [
      { type: 'text', name: 'vendor', label: 'Vendor Name', placeholder: 'Enter vendor name' },
      { type: 'monthyear', name: 'monthYear', label: 'Month/Year' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Vendor', key: 'vendorName', width: 30 },
      { header: 'Total Pages', key: 'totalPages', width: 15 },
      { header: 'Rate', key: 'rate', width: 15 },
      { header: 'Amount', key: 'amount', width: 15 }
    ],
    exportFileName: 'Per_Page_MIS'
  },

  'sales-mis-collection': {
    id: 'sales-mis-collection',
    title: 'Collection',
    category: 'SALES MIS',
    categoryPath: 'sales-mis',
    reportPath: 'collection',
    model: 'collection',
    filters: [
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'dropdown', name: 'type', label: 'Collection Type', options: ['All', 'Cash', 'Cheque', 'Online'] },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Amount', key: 'amount', width: 15 },
      { header: 'Type', key: 'type', width: 15 },
      { header: 'Reference', key: 'reference', width: 25 }
    ],
    exportFileName: 'Collection'
  },

  // COMPLAINT DETAILS REPORT
  'complaint-details': {
    id: 'complaint-details',
    title: 'Complaint Details',
    category: 'COMPLAINT DETAILS',
    categoryPath: 'complaint-details',
    reportPath: '',
    model: 'complaint',
    filters: [
      { type: 'text', name: 'group', label: 'Group', placeholder: 'Enter group' },
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'monthyear', name: 'monthYear', label: 'Month/Year' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Complaint Type', key: 'complaintType', width: 25 },
      { header: 'Status', key: 'status', width: 15 },
      { header: 'Resolved Date', key: 'resolvedDate', width: 15 },
      { header: 'Details', key: 'details', width: 40 }
    ],
    exportFileName: 'Complaint_Details'
  },

  // ORDER DETAILS REPORT
  'order-details': {
    id: 'order-details',
    title: 'Order Details',
    category: 'ORDER DETAILS',
    categoryPath: 'order-details',
    reportPath: '',
    model: 'order',
    filters: [
      { type: 'text', name: 'group', label: 'Group', placeholder: 'Enter group' },
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'autocomplete', name: 'cartridge', label: 'Cartridge Model', placeholder: 'Search cartridge' },
      { type: 'daterange', name: 'dateRange', label: 'Order Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Order Date', key: 'orderDate', width: 15 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Cartridge Model', key: 'cartridgeModel', width: 25 },
      { header: 'Quantity', key: 'quantity', width: 15 },
      { header: 'Status', key: 'status', width: 15 }
    ],
    exportFileName: 'Order_Details'
  },

  // ORDER COUNT REPORT
  'order-count': {
    id: 'order-count',
    title: 'Order Count',
    category: 'ORDER COUNT',
    categoryPath: 'order-count',
    reportPath: '',
    model: 'orderCount',
    filters: [
      { type: 'daterange', name: 'dateRange', label: 'Date Range' },
      { type: 'dropdown', name: 'user', label: 'User', options: ['All Users', 'User 1', 'User 2', 'User 3'] }
    ],
    columns: [
      { header: 'Date', key: 'date', width: 15 },
      { header: 'User', key: 'userName', width: 25 },
      { header: 'Total Orders', key: 'totalOrders', width: 15 },
      { header: 'Completed', key: 'completed', width: 15 },
      { header: 'Pending', key: 'pending', width: 15 },
      { header: 'Cancelled', key: 'cancelled', width: 15 }
    ],
    exportFileName: 'Order_Count'
  },

  // FACTORY DETAILS REPORTS
  'factory-details-cartridge-stock': {
    id: 'factory-details-cartridge-stock',
    title: 'Cartridge Stock',
    category: 'FACTORY DETAILS',
    categoryPath: 'factory-details',
    reportPath: 'cartridge-stock',
    model: 'cartridgeStock',
    filters: [
      { type: 'autocomplete', name: 'cartridge', label: 'Cartridge Model', placeholder: 'Search cartridge' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Cartridge Model', key: 'cartridgeModel', width: 30 },
      { header: 'In Stock', key: 'inStock', width: 15 },
      { header: 'Minimum Stock', key: 'minStock', width: 15 },
      { header: 'Status', key: 'status', width: 15 }
    ],
    exportFileName: 'Cartridge_Stock'
  },

  'factory-details-stock-by-workman': {
    id: 'factory-details-stock-by-workman',
    title: 'Stock by Workman',
    category: 'FACTORY DETAILS',
    categoryPath: 'factory-details',
    reportPath: 'stock-by-workman',
    model: 'workmanStock',
    filters: [
      { type: 'text', name: 'boy', label: 'Boy Name', placeholder: 'Enter boy name' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Workman Name', key: 'workmanName', width: 25 },
      { header: 'Cartridge Model', key: 'cartridgeModel', width: 25 },
      { header: 'Quantity', key: 'quantity', width: 15 }
    ],
    exportFileName: 'Stock_By_Workman'
  },

  'factory-details-productions': {
    id: 'factory-details-productions',
    title: 'Productions',
    category: 'FACTORY DETAILS',
    categoryPath: 'factory-details',
    reportPath: 'productions',
    model: 'production',
    filters: [
      { type: 'autocomplete', name: 'cartridge', label: 'Cartridge Name', placeholder: 'Search cartridge' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Cartridge Model', key: 'cartridgeModel', width: 25 },
      { header: 'Produced Qty', key: 'producedQty', width: 15 },
      { header: 'OK Qty', key: 'okQty', width: 15 },
      { header: 'Rejected Qty', key: 'rejectedQty', width: 15 }
    ],
    exportFileName: 'Productions'
  },

  'factory-details-rejections': {
    id: 'factory-details-rejections',
    title: 'Rejections',
    category: 'FACTORY DETAILS',
    categoryPath: 'factory-details',
    reportPath: 'rejections',
    model: 'rejection',
    filters: [
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Cartridge Model', key: 'cartridgeModel', width: 25 },
      { header: 'Rejected Qty', key: 'rejectedQty', width: 15 },
      { header: 'Reason', key: 'reason', width: 40 }
    ],
    exportFileName: 'Rejections'
  },

  'factory-details-material-purchase': {
    id: 'factory-details-material-purchase',
    title: 'Material Purchase',
    category: 'FACTORY DETAILS',
    categoryPath: 'factory-details',
    reportPath: 'material-purchase',
    model: 'materialPurchase',
    filters: [
      { type: 'text', name: 'material', label: 'Material Name', placeholder: 'Enter material name' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Material Name', key: 'materialName', width: 30 },
      { header: 'Quantity', key: 'quantity', width: 15 },
      { header: 'Rate', key: 'rate', width: 15 },
      { header: 'Amount', key: 'amount', width: 15 }
    ],
    exportFileName: 'Material_Purchase'
  },

  'factory-details-material-usage': {
    id: 'factory-details-material-usage',
    title: 'Material Usage',
    category: 'FACTORY DETAILS',
    categoryPath: 'factory-details',
    reportPath: 'material-usage',
    model: 'materialUsage',
    filters: [
      { type: 'text', name: 'material', label: 'Material Name', placeholder: 'Enter material name' },
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Date', key: 'date', width: 15 },
      { header: 'Material Name', key: 'materialName', width: 30 },
      { header: 'Used Qty', key: 'usedQty', width: 15 },
      { header: 'Purpose', key: 'purpose', width: 40 }
    ],
    exportFileName: 'Material_Usage'
  },

  'factory-details-material-to-cartridge': {
    id: 'factory-details-material-to-cartridge',
    title: 'Material to Cartridge',
    category: 'FACTORY DETAILS',
    categoryPath: 'factory-details',
    reportPath: 'material-to-cartridge',
    model: 'materialToCartridge',
    filters: [
      { type: 'daterange', name: 'dateRange', label: 'Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Material Name', key: 'materialName', width: 30 },
      { header: 'Cartridge Model', key: 'cartridgeModel', width: 25 },
      { header: 'Quantity Used', key: 'quantityUsed', width: 15 }
    ],
    exportFileName: 'Material_To_Cartridge'
  },

  // PRINTER DETAILS REPORTS
  'printer-details-all-client': {
    id: 'printer-details-all-client',
    title: 'All Client Printers',
    category: 'PRINTER DETAILS',
    categoryPath: 'printer-details',
    reportPath: 'all-client',
    model: 'clientPrinter',
    filters: [
      { type: 'text', name: 'group', label: 'Group', placeholder: 'Enter group' },
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'text', name: 'boy', label: 'Boy Name', placeholder: 'Enter boy name' },
      { type: 'daterange', name: 'dateRange', label: 'Agreement Date Range' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Printer Model', key: 'printerModel', width: 25 },
      { header: 'Serial No', key: 'serialNo', width: 20 },
      { header: 'Agreement Date', key: 'agreementDate', width: 15 },
      { header: 'Boy Name', key: 'boyName', width: 20 }
    ],
    exportFileName: 'All_Client_Printers'
  },

  'printer-details-purchase': {
    id: 'printer-details-purchase',
    title: 'Printer Purchase Details',
    category: 'PRINTER DETAILS',
    categoryPath: 'printer-details',
    reportPath: 'purchase',
    model: 'printerPurchaseDetail',
    filters: [
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' },
      { type: 'text', name: 'vendor', label: 'Vendor Name', placeholder: 'Enter vendor name' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Purchase Date', key: 'purchaseDate', width: 15 },
      { header: 'Vendor', key: 'vendorName', width: 30 },
      { header: 'Printer Model', key: 'printerModel', width: 25 },
      { header: 'Serial No', key: 'serialNo', width: 20 },
      { header: 'Rate', key: 'rate', width: 15 }
    ],
    exportFileName: 'Printer_Purchase_Details'
  },

  'printer-details-outstation': {
    id: 'printer-details-outstation',
    title: 'Outstation Printers',
    category: 'PRINTER DETAILS',
    categoryPath: 'printer-details',
    reportPath: 'outstation',
    model: 'outstationPrinter',
    filters: [],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'City', key: 'city', width: 20 },
      { header: 'Printer Model', key: 'printerModel', width: 25 },
      { header: 'Serial No', key: 'serialNo', width: 20 }
    ],
    exportFileName: 'Outstation_Printers'
  },

  'printer-details-local': {
    id: 'printer-details-local',
    title: 'Local Printers',
    category: 'PRINTER DETAILS',
    categoryPath: 'printer-details',
    reportPath: 'local',
    model: 'localPrinter',
    filters: [],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Location', key: 'location', width: 25 },
      { header: 'Printer Model', key: 'printerModel', width: 25 },
      { header: 'Serial No', key: 'serialNo', width: 20 }
    ],
    exportFileName: 'Local_Printers'
  },

  'printer-details-per-page': {
    id: 'printer-details-per-page',
    title: 'Per Page Printers',
    category: 'PRINTER DETAILS',
    categoryPath: 'printer-details',
    reportPath: 'per-page',
    model: 'perPagePrinter',
    filters: [],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Printer Model', key: 'printerModel', width: 25 },
      { header: 'Rate per Page', key: 'ratePerPage', width: 15 },
      { header: 'Total Pages', key: 'totalPages', width: 15 }
    ],
    exportFileName: 'Per_Page_Printers'
  },

  'printer-details-stock': {
    id: 'printer-details-stock',
    title: 'Printer Stock',
    category: 'PRINTER DETAILS',
    categoryPath: 'printer-details',
    reportPath: 'stock',
    model: 'printerStock',
    filters: [
      { type: 'autocomplete', name: 'printer', label: 'Printer Name', placeholder: 'Search printer' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Printer Model', key: 'printerModel', width: 30 },
      { header: 'In Stock', key: 'inStock', width: 15 },
      { header: 'Available', key: 'available', width: 15 },
      { header: 'Deployed', key: 'deployed', width: 15 }
    ],
    exportFileName: 'Printer_Stock'
  },

  'printer-details-all-printer': {
    id: 'printer-details-all-printer',
    title: 'All Printers',
    category: 'PRINTER DETAILS',
    categoryPath: 'printer-details',
    reportPath: 'all-printer',
    model: 'printer',
    filters: [
      { type: 'dropdown', name: 'printer', label: 'Printer Name', options: ['All', 'HP', 'Canon', 'Epson', 'Brother'] }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Printer Model', key: 'printerModel', width: 30 },
      { header: 'Brand', key: 'brand', width: 20 },
      { header: 'Total', key: 'total', width: 15 },
      { header: 'Available', key: 'available', width: 15 },
      { header: 'Deployed', key: 'deployed', width: 15 }
    ],
    exportFileName: 'All_Printers'
  },

  'printer-details-clients-printer': {
    id: 'printer-details-clients-printer',
    title: "Client's Printers",
    category: 'PRINTER DETAILS',
    categoryPath: 'printer-details',
    reportPath: 'clients-printer',
    model: 'clientPrinterDetail',
    filters: [
      { type: 'autocomplete', name: 'client', label: 'Client Name', placeholder: 'Search client' }
    ],
    columns: [
      { header: 'SR', key: 'id', width: 10 },
      { header: 'Client Name', key: 'clientName', width: 30 },
      { header: 'Printer Model', key: 'printerModel', width: 25 },
      { header: 'Serial No', key: 'serialNo', width: 20 },
      { header: 'Status', key: 'status', width: 15 }
    ],
    exportFileName: 'Clients_Printers'
  }
}

export default reports