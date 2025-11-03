export async function GET() {
    const products = [
      { id: "p1", name: "Laptop", price: 1200, category: "Electronics", stock: 5 },
      { id: "p2", name: "Desk Chair", price: 150, category: "Furniture", stock: 3 },
      { id: "p3", name: "Phone", price: 900, category: "Electronics", stock: 4 },
      { id: "p4", name: "Headphones", price: 120, category: "Electronics", stock: 8 },
      { id: "p5", name: "Sofa", price: 700, category: "Furniture", stock: 2 },
      { id: "p6", name: "T-shirt", price: 25, category: "Clothing", stock: 10 },
      { id: "p7", name: "Sneakers", price: 90, category: "Clothing", stock: 6 },
      { id: "p8", name: "Table Lamp", price: 60, category: "Furniture", stock: 5 },
      { id: "p9", name: "Smartwatch", price: 250, category: "Electronics", stock: 7 },
      { id: "p10", name: "Jeans", price: 45, category: "Clothing", stock: 9 },
    ];
    return Response.json(products);
  }