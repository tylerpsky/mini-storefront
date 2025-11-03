export async function GET() {
    const products = [
      { id: 'p1', name: 'Laptop', price: 1200, category: 'Electronics', stock: 5 },
      { id: 'p2', name: 'Desk Chair', price: 150, category: 'Furniture', stock: 3 },
      { id: 'p3', name: 'Phone', price: 900, category: 'Electronics', stock: 4 },
      { id: 'p4', name: 'Shoes', price: 100, category: 'Clothing', stock: 7 },
      { id: 'p5', name: 'Backpack', price: 80, category: 'Accessories', stock: 5 },
      { id: 'p6', name: 'Table Lamp', price: 45, category: 'Furniture', stock: 8 },
      { id: 'p7', name: 'Monitor', price: 300, category: 'Electronics', stock: 6 },
      { id: 'p8', name: 'T-Shirt', price: 25, category: 'Clothing', stock: 10 },
    ];
  
    return Response.json(products);
  }