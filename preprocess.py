import json
import pandas as pd


def preprocess_amazon_dataset():
    print("1. Membaca dataset Amazon Products 2023...")
    products = pd.read_csv(
        "amazon_products.csv",
        usecols=["category_id", "price", "stars", "boughtInLastMonth"],
    )
    categories = pd.read_csv("amazon_categories.csv")
    total_rows = len(products)

    # Pastikan kolom numerik bersih dari nilai kosong / tidak valid
    products["boughtInLastMonth"] = pd.to_numeric(
        products["boughtInLastMonth"], errors="coerce"
    ).fillna(0)
    products["stars"] = pd.to_numeric(products["stars"], errors="coerce").fillna(0)
    products["price"] = pd.to_numeric(products["price"], errors="coerce").fillna(0)

    # Gabungkan data produk dengan nama kategorinya
    df = products.merge(
        categories, left_on="category_id", right_on="id", how="inner"
    )

    # Hitung rata-rata rating hanya dari produk yang sudah memiliki rating (stars > 0)
    rated_avg = (
        df[df["stars"] > 0]
        .groupby("category_name")["stars"]
        .mean()
        .reset_index()
        .rename(columns={"stars": "avg_rating"})
    )

    # Agregasi total produk dan total penjualan bulan lalu (P0) per kategori
    summary = (
        df.groupby("category_name")
        .agg(
            total_products=("category_id", "count"),
            initial_sales_P0=("boughtInLastMonth", "sum"),
            avg_price=("price", "mean"),
        )
        .reset_index()
    )

    summary = summary.merge(rated_avg, on="category_name", how="left")
    summary["avg_rating"] = summary["avg_rating"].fillna(4.0).round(2)
    summary["avg_price"] = summary["avg_price"].round(2)

    # Hitung laju pertumbuhan (r) per periode & basis perpangkatan (x = 1 + r)
    summary["growth_rate_r"] = ((summary["avg_rating"] / 5.0) * 0.0025).round(6)
    summary["base_x"] = (1 + summary["growth_rate_r"]).round(6)

    # Filter seluruh kategori aktif yang memiliki penjualan > 0 (242 kategori)
    all_categories = summary[summary["initial_sales_P0"] > 0].sort_values(
        by="initial_sales_P0", ascending=False
    )

    # Simpan ke CSV untuk dokumentasi laporan
    all_categories.to_csv("processed_categories.csv", index=False)

    # Ekspor seluruh kategori aktif ke data.js sejajar dengan index.html
    records = all_categories.to_dict(orient="records")
    js_content = (
        f"// Data asli hasil preprocessing seluruh Amazon Products Dataset 2023 ({total_rows} produk)\n"
    )
    js_content += (
        f"const AMAZON_CATEGORIES = {json.dumps(records, indent=4)};\n"
    )

    with open("data.js", "w", encoding="utf-8") as f:
        f.write(js_content)

    print(
        f"Selesai! Total baris diproses: {total_rows} | Total kategori aktif: {len(all_categories)}"
    )
    print("File 'processed_categories.csv' dan 'data.js' berhasil dibuat.")


if __name__ == "__main__":
    preprocess_amazon_dataset()
