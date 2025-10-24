export type Column = {
  field: string;
  header: string;
  customExportHeader?: string;
};

export const purchaseTableColumns: Column[] = [
  { field: 'code', header: 'Code', customExportHeader: 'Purchase code' },
  { field: 'name', header: 'Name', customExportHeader: 'Purchase name' },
  {
    field: 'description',
    header: 'Description',
    customExportHeader: 'Purchase description',
  },
  { field: 'price', header: 'Price', customExportHeader: 'Purchase price' },
  {
    field: 'amount',
    header: 'Amount',
    customExportHeader: 'Purchase Amount',
  },
  { field: 'total', header: 'Total', customExportHeader: 'Purchase total' },
];
