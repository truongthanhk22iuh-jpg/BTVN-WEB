const order = {
  customer: { name: 'Mai', city: 'Đà Nẵng' },
  items: [
    { name: 'Sổ', price: 30000, quantity: 2 },
    { name: 'Bút', price: 10000, quantity: 3 },
  ],
  discount: 0.1,
};

// Hàm 1 (arrow function + destructuring từng item): tính tổng tiền trước giảm
const tinhTongTruocGiam = (items) =>
  items.reduce((tong, { price, quantity }) => tong + price * quantity, 0);

// Hàm 2 (arrow function): tính số tiền được giảm
const tinhTienGiam = (tongTruocGiam, discount) => tongTruocGiam * discount;

// Hàm 3 (destructuring object lồng nhau): tạo hóa đơn, không sửa dữ liệu gốc
function taoHoaDon(order) {
  const { customer: { name }, items, discount } = order;
  const tongTruocGiam = tinhTongTruocGiam(items);
  const tienGiam = tinhTienGiam(tongTruocGiam, discount);
  return {
    tenKhach: name,
    tongTruocGiam,
    tienGiam,
    tongCuoi: tongTruocGiam - tienGiam,
  };
}

// Hàm 4 (destructuring tham số): in hóa đơn ra console
function inHoaDon({ tenKhach, tongTruocGiam, tienGiam, tongCuoi }) {
  console.log('Khách hàng:', tenKhach);
  console.log('Tổng trước giảm:', tongTruocGiam);
  console.log('Tiền giảm:', tienGiam);
  console.log('Tổng cuối:', tongCuoi);
}

const hoaDon = taoHoaDon(order);
inHoaDon(hoaDon);