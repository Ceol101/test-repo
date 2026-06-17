import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET (you already have this)
export async function GET() {
  try {
    const [rows] = await db.query("SELECT * FROM products");
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json(
      { error: "Database error", details: error },
      { status: 500 }
    );
  }
}

// POST (NEW - ADD PRODUCT)
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, price, stock, image, category_id, sku } = body;

    const [result]: any = await db.query(
      `INSERT INTO products (name, price, stock, image, category_id, sku)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, price, stock, image, category_id, sku]
    );

    return NextResponse.json({
      message: "Product created successfully",
      id: result.insertId,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create product", details: error },
      { status: 500 }
    );
  }
}