// Data asli hasil preprocessing seluruh Amazon Products Dataset 2023 (1426337 produk)
const AMAZON_CATEGORIES = [
    {
        "category_name":  "Kitchen \u0026 Dining",
        "total_products":  4882,
        "initial_sales_P0":  10432300,
        "avg_rating":  4.56,
        "avg_price":  26.42,
        "growth_rate_r":  0.00228,
        "base_x":  1.00228
    },
    {
        "category_name":  "Hair Care Products",
        "total_products":  8669,
        "initial_sales_P0":  8012850,
        "avg_rating":  4.43,
        "avg_price":  20.93,
        "growth_rate_r":  0.002215,
        "base_x":  1.002215
    },
    {
        "category_name":  "Industrial \u0026 Scientific",
        "total_products":  4433,
        "initial_sales_P0":  7093350,
        "avg_rating":  4.56,
        "avg_price":  19.92,
        "growth_rate_r":  0.00228,
        "base_x":  1.00228
    },
    {
        "category_name":  "Household Cleaning Supplies",
        "total_products":  8523,
        "initial_sales_P0":  6875700,
        "avg_rating":  4.41,
        "avg_price":  19.48,
        "growth_rate_r":  0.002205,
        "base_x":  1.002205
    },
    {
        "category_name":  "Skin Care Products",
        "total_products":  8074,
        "initial_sales_P0":  6612150,
        "avg_rating":  4.48,
        "avg_price":  20.74,
        "growth_rate_r":  0.00224,
        "base_x":  1.00224
    },
    {
        "category_name":  "Health \u0026 Household",
        "total_products":  724,
        "initial_sales_P0":  6138000,
        "avg_rating":  4.57,
        "avg_price":  15.3,
        "growth_rate_r":  0.002285,
        "base_x":  1.002285
    },
    {
        "category_name":  "Toys \u0026 Games",
        "total_products":  20846,
        "initial_sales_P0":  5858000,
        "avg_rating":  4.46,
        "avg_price":  29.75,
        "growth_rate_r":  0.00223,
        "base_x":  1.00223
    },
    {
        "category_name":  "Home Storage \u0026 Organization",
        "total_products":  15437,
        "initial_sales_P0":  5356200,
        "avg_rating":  4.45,
        "avg_price":  52.75,
        "growth_rate_r":  0.002225,
        "base_x":  1.002225
    },
    {
        "category_name":  "Dog Supplies",
        "total_products":  8325,
        "initial_sales_P0":  4576650,
        "avg_rating":  4.39,
        "avg_price":  24.79,
        "growth_rate_r":  0.002195,
        "base_x":  1.002195
    },
    {
        "category_name":  "Household Supplies",
        "total_products":  1942,
        "initial_sales_P0":  4289000,
        "avg_rating":  4.57,
        "avg_price":  16.56,
        "growth_rate_r":  0.002285,
        "base_x":  1.002285
    },
    {
        "category_name":  "Makeup",
        "total_products":  8402,
        "initial_sales_P0":  4158450,
        "avg_rating":  4.3,
        "avg_price":  14.19,
        "growth_rate_r":  0.00215,
        "base_x":  1.00215
    },
    {
        "category_name":  "Home Décor Products",
        "total_products":  8189,
        "initial_sales_P0":  4073350,
        "avg_rating":  4.49,
        "avg_price":  20.19,
        "growth_rate_r":  0.002245,
        "base_x":  1.002245
    },
    {
        "category_name":  "Sports \u0026 Fitness",
        "total_products":  6662,
        "initial_sales_P0":  4037850,
        "avg_rating":  4.46,
        "avg_price":  26.74,
        "growth_rate_r":  0.00223,
        "base_x":  1.00223
    },
    {
        "category_name":  "Personal Care Products",
        "total_products":  1301,
        "initial_sales_P0":  4003700,
        "avg_rating":  4.49,
        "avg_price":  21.69,
        "growth_rate_r":  0.002245,
        "base_x":  1.002245
    },
    {
        "category_name":  "Health Care Products",
        "total_products":  3791,
        "initial_sales_P0":  3717050,
        "avg_rating":  4.45,
        "avg_price":  19.11,
        "growth_rate_r":  0.002225,
        "base_x":  1.002225
    },
    {
        "category_name":  "Oral Care Products",
        "total_products":  4028,
        "initial_sales_P0":  3578600,
        "avg_rating":  4.42,
        "avg_price":  18.07,
        "growth_rate_r":  0.00221,
        "base_x":  1.00221
    },
    {
        "category_name":  "Foot, Hand \u0026 Nail Care Products",
        "total_products":  9535,
        "initial_sales_P0":  3379300,
        "avg_rating":  4.34,
        "avg_price":  13.48,
        "growth_rate_r":  0.00217,
        "base_x":  1.00217
    },
    {
        "category_name":  "Sports Nutrition Products",
        "total_products":  4421,
        "initial_sales_P0":  3075000,
        "avg_rating":  4.33,
        "avg_price":  33.26,
        "growth_rate_r":  0.002165,
        "base_x":  1.002165
    },
    {
        "category_name":  "Beauty Tools \u0026 Accessories",
        "total_products":  6080,
        "initial_sales_P0":  3070700,
        "avg_rating":  4.42,
        "avg_price":  15.26,
        "growth_rate_r":  0.00221,
        "base_x":  1.00221
    },
    {
        "category_name":  "Sports \u0026 Outdoors",
        "total_products":  2654,
        "initial_sales_P0":  2969650,
        "avg_rating":  4.52,
        "avg_price":  29.04,
        "growth_rate_r":  0.00226,
        "base_x":  1.00226
    },
    {
        "category_name":  "Women\u0027s Clothing",
        "total_products":  17393,
        "initial_sales_P0":  2797000,
        "avg_rating":  4.23,
        "avg_price":  35.18,
        "growth_rate_r":  0.002115,
        "base_x":  1.002115
    },
    {
        "category_name":  "Bedding",
        "total_products":  8337,
        "initial_sales_P0":  2716900,
        "avg_rating":  4.51,
        "avg_price":  33.06,
        "growth_rate_r":  0.002255,
        "base_x":  1.002255
    },
    {
        "category_name":  "Craft Supplies \u0026 Materials",
        "total_products":  7778,
        "initial_sales_P0":  2680850,
        "avg_rating":  4.52,
        "avg_price":  16.16,
        "growth_rate_r":  0.00226,
        "base_x":  1.00226
    },
    {
        "category_name":  "Bath Products",
        "total_products":  8600,
        "initial_sales_P0":  2455350,
        "avg_rating":  4.47,
        "avg_price":  23.32,
        "growth_rate_r":  0.002235,
        "base_x":  1.002235
    },
    {
        "category_name":  "Party Supplies",
        "total_products":  6935,
        "initial_sales_P0":  2316150,
        "avg_rating":  4.57,
        "avg_price":  14.2,
        "growth_rate_r":  0.002285,
        "base_x":  1.002285
    },
    {
        "category_name":  "Home Appliances",
        "total_products":  7006,
        "initial_sales_P0":  2311750,
        "avg_rating":  4.51,
        "avg_price":  26.44,
        "growth_rate_r":  0.002255,
        "base_x":  1.002255
    },
    {
        "category_name":  "Diet \u0026 Sports Nutrition",
        "total_products":  2291,
        "initial_sales_P0":  2297450,
        "avg_rating":  4.36,
        "avg_price":  26.92,
        "growth_rate_r":  0.00218,
        "base_x":  1.00218
    },
    {
        "category_name":  "Shaving \u0026 Hair Removal Products",
        "total_products":  7626,
        "initial_sales_P0":  2180450,
        "avg_rating":  4.26,
        "avg_price":  23.82,
        "growth_rate_r":  0.00213,
        "base_x":  1.00213
    },
    {
        "category_name":  "Tools \u0026 Home Improvement",
        "total_products":  1719,
        "initial_sales_P0":  2143900,
        "avg_rating":  4.53,
        "avg_price":  33.67,
        "growth_rate_r":  0.002265,
        "base_x":  1.002265
    },
    {
        "category_name":  "Painting, Drawing \u0026 Art Supplies",
        "total_products":  9346,
        "initial_sales_P0":  2092300,
        "avg_rating":  4.54,
        "avg_price":  17.51,
        "growth_rate_r":  0.00227,
        "base_x":  1.00227
    },
    {
        "category_name":  "Cat Supplies",
        "total_products":  8950,
        "initial_sales_P0":  1858700,
        "avg_rating":  4.33,
        "avg_price":  27.69,
        "growth_rate_r":  0.002165,
        "base_x":  1.002165
    },
    {
        "category_name":  "Automotive Replacement Parts",
        "total_products":  8289,
        "initial_sales_P0":  1809150,
        "avg_rating":  4.51,
        "avg_price":  24.03,
        "growth_rate_r":  0.002255,
        "base_x":  1.002255
    },
    {
        "category_name":  "Food Service Equipment \u0026 Supplies",
        "total_products":  5921,
        "initial_sales_P0":  1803250,
        "avg_rating":  4.57,
        "avg_price":  22.59,
        "growth_rate_r":  0.002285,
        "base_x":  1.002285
    },
    {
        "category_name":  "Office Electronics",
        "total_products":  9480,
        "initial_sales_P0":  1786850,
        "avg_rating":  4.34,
        "avg_price":  109.82,
        "growth_rate_r":  0.00217,
        "base_x":  1.00217
    },
    {
        "category_name":  "Baby \u0026 Toddler Feeding Supplies",
        "total_products":  7650,
        "initial_sales_P0":  1782400,
        "avg_rating":  4.44,
        "avg_price":  24.2,
        "growth_rate_r":  0.00222,
        "base_x":  1.00222
    },
    {
        "category_name":  "Women\u0027s Jewelry",
        "total_products":  17005,
        "initial_sales_P0":  1773300,
        "avg_rating":  4.36,
        "avg_price":  31.26,
        "growth_rate_r":  0.00218,
        "base_x":  1.00218
    },
    {
        "category_name":  "Safety \u0026 Security",
        "total_products":  7157,
        "initial_sales_P0":  1768700,
        "avg_rating":  4.41,
        "avg_price":  34.18,
        "growth_rate_r":  0.002205,
        "base_x":  1.002205
    },
    {
        "category_name":  "Wellness \u0026 Relaxation Products",
        "total_products":  4758,
        "initial_sales_P0":  1744300,
        "avg_rating":  4.38,
        "avg_price":  32.37,
        "growth_rate_r":  0.00219,
        "base_x":  1.00219
    },
    {
        "category_name":  "Automotive Tools \u0026 Equipment",
        "total_products":  8195,
        "initial_sales_P0":  1681750,
        "avg_rating":  4.46,
        "avg_price":  48.98,
        "growth_rate_r":  0.00223,
        "base_x":  1.00223
    },
    {
        "category_name":  "Outdoor Recreation",
        "total_products":  3550,
        "initial_sales_P0":  1673700,
        "avg_rating":  4.47,
        "avg_price":  28.86,
        "growth_rate_r":  0.002235,
        "base_x":  1.002235
    },
    {
        "category_name":  "Sewing Products",
        "total_products":  8198,
        "initial_sales_P0":  1509950,
        "avg_rating":  4.52,
        "avg_price":  14.97,
        "growth_rate_r":  0.00226,
        "base_x":  1.00226
    },
    {
        "category_name":  "Baby \u0026 Toddler Toys",
        "total_products":  9020,
        "initial_sales_P0":  1475250,
        "avg_rating":  4.51,
        "avg_price":  20.94,
        "growth_rate_r":  0.002255,
        "base_x":  1.002255
    },
    {
        "category_name":  "Games \u0026 Accessories",
        "total_products":  7789,
        "initial_sales_P0":  1452300,
        "avg_rating":  4.56,
        "avg_price":  25.67,
        "growth_rate_r":  0.00228,
        "base_x":  1.00228
    },
    {
        "category_name":  "Home Use Medical Supplies \u0026 Equipment",
        "total_products":  2734,
        "initial_sales_P0":  1443550,
        "avg_rating":  4.39,
        "avg_price":  28.78,
        "growth_rate_r":  0.002195,
        "base_x":  1.002195
    },
    {
        "category_name":  "Heating, Cooling \u0026 Air Quality",
        "total_products":  7522,
        "initial_sales_P0":  1441300,
        "avg_rating":  4.4,
        "avg_price":  56.41,
        "growth_rate_r":  0.0022,
        "base_x":  1.0022
    },
    {
        "category_name":  "Sexual Wellness Products",
        "total_products":  4547,
        "initial_sales_P0":  1406700,
        "avg_rating":  4.21,
        "avg_price":  26.29,
        "growth_rate_r":  0.002105,
        "base_x":  1.002105
    },
    {
        "category_name":  "Automotive Interior Accessories",
        "total_products":  8444,
        "initial_sales_P0":  1382000,
        "avg_rating":  4.34,
        "avg_price":  29.21,
        "growth_rate_r":  0.00217,
        "base_x":  1.00217
    },
    {
        "category_name":  "Men\u0027s Clothing",
        "total_products":  18258,
        "initial_sales_P0":  1363000,
        "avg_rating":  4.41,
        "avg_price":  45.01,
        "growth_rate_r":  0.002205,
        "base_x":  1.002205
    },
    {
        "category_name":  "Arts \u0026 Crafts Supplies",
        "total_products":  8313,
        "initial_sales_P0":  1346550,
        "avg_rating":  4.52,
        "avg_price":  13.46,
        "growth_rate_r":  0.00226,
        "base_x":  1.00226
    },
    {
        "category_name":  "Baby Care Products",
        "total_products":  6676,
        "initial_sales_P0":  1326750,
        "avg_rating":  4.48,
        "avg_price":  14.88,
        "growth_rate_r":  0.00224,
        "base_x":  1.00224
    },
    {
        "category_name":  "Men\u0027s Accessories",
        "total_products":  17679,
        "initial_sales_P0":  1223350,
        "avg_rating":  4.43,
        "avg_price":  42.72,
        "growth_rate_r":  0.002215,
        "base_x":  1.002215
    },
    {
        "category_name":  "Sports \u0026 Outdoor Play Toys",
        "total_products":  9485,
        "initial_sales_P0":  1220650,
        "avg_rating":  4.35,
        "avg_price":  29.98,
        "growth_rate_r":  0.002175,
        "base_x":  1.002175
    },
    {
        "category_name":  "Industrial Power \u0026 Hand Tools",
        "total_products":  6743,
        "initial_sales_P0":  1139200,
        "avg_rating":  4.51,
        "avg_price":  43.35,
        "growth_rate_r":  0.002255,
        "base_x":  1.002255
    },
    {
        "category_name":  "Party Decorations",
        "total_products":  8611,
        "initial_sales_P0":  1107950,
        "avg_rating":  4.52,
        "avg_price":  13.77,
        "growth_rate_r":  0.00226,
        "base_x":  1.00226
    },
    {
        "category_name":  "Beading \u0026 Jewelry Making",
        "total_products":  8246,
        "initial_sales_P0":  1099750,
        "avg_rating":  4.49,
        "avg_price":  15.62,
        "growth_rate_r":  0.002245,
        "base_x":  1.002245
    },
    {
        "category_name":  "Automotive Exterior Accessories",
        "total_products":  8536,
        "initial_sales_P0":  1069750,
        "avg_rating":  4.45,
        "avg_price":  29.46,
        "growth_rate_r":  0.002225,
        "base_x":  1.002225
    },
    {
        "category_name":  "Baby \u0026 Child Care Products",
        "total_products":  3791,
        "initial_sales_P0":  1028150,
        "avg_rating":  4.38,
        "avg_price":  19.26,
        "growth_rate_r":  0.00219,
        "base_x":  1.00219
    },
    {
        "category_name":  "Power Tools \u0026 Hand Tools",
        "total_products":  3852,
        "initial_sales_P0":  1026200,
        "avg_rating":  4.52,
        "avg_price":  37.07,
        "growth_rate_r":  0.00226,
        "base_x":  1.00226
    },
    {
        "category_name":  "Women\u0027s Accessories",
        "total_products":  13921,
        "initial_sales_P0":  1020500,
        "avg_rating":  4.41,
        "avg_price":  33.36,
        "growth_rate_r":  0.002205,
        "base_x":  1.002205
    },
    {
        "category_name":  "Janitorial \u0026 Sanitation Supplies",
        "total_products":  5138,
        "initial_sales_P0":  965100,
        "avg_rating":  4.38,
        "avg_price":  40.62,
        "growth_rate_r":  0.00219,
        "base_x":  1.00219
    },
    {
        "category_name":  "Toy Figures \u0026 Playsets",
        "total_products":  7973,
        "initial_sales_P0":  924550,
        "avg_rating":  4.62,
        "avg_price":  22.62,
        "growth_rate_r":  0.00231,
        "base_x":  1.00231
    },
    {
        "category_name":  "Video Games",
        "total_products":  5310,
        "initial_sales_P0":  923450,
        "avg_rating":  4.46,
        "avg_price":  53.63,
        "growth_rate_r":  0.00223,
        "base_x":  1.00223
    },
    {
        "category_name":  "Furniture",
        "total_products":  5829,
        "initial_sales_P0":  883200,
        "avg_rating":  4.42,
        "avg_price":  64.87,
        "growth_rate_r":  0.00221,
        "base_x":  1.00221
    },
    {
        "category_name":  "Accessories \u0026 Supplies",
        "total_products":  4226,
        "initial_sales_P0":  832100,
        "avg_rating":  4.48,
        "avg_price":  40.38,
        "growth_rate_r":  0.00224,
        "base_x":  1.00224
    },
    {
        "category_name":  "Vacuum Cleaners \u0026 Floor Care",
        "total_products":  8283,
        "initial_sales_P0":  827450,
        "avg_rating":  4.43,
        "avg_price":  45.93,
        "growth_rate_r":  0.002215,
        "base_x":  1.002215
    },
    {
        "category_name":  "Kids\u0027 Dress Up \u0026 Pretend Play",
        "total_products":  7585,
        "initial_sales_P0":  812850,
        "avg_rating":  4.39,
        "avg_price":  23.85,
        "growth_rate_r":  0.002195,
        "base_x":  1.002195
    },
    {
        "category_name":  "Car Care",
        "total_products":  8659,
        "initial_sales_P0":  772100,
        "avg_rating":  4.28,
        "avg_price":  26.79,
        "growth_rate_r":  0.00214,
        "base_x":  1.00214
    },
    {
        "category_name":  "Nursery Furniture, Bedding \u0026 Décor",
        "total_products":  6331,
        "initial_sales_P0":  743400,
        "avg_rating":  4.51,
        "avg_price":  30.6,
        "growth_rate_r":  0.002255,
        "base_x":  1.002255
    },
    {
        "category_name":  "Seasonal Décor",
        "total_products":  8810,
        "initial_sales_P0":  728850,
        "avg_rating":  4.39,
        "avg_price":  26.36,
        "growth_rate_r":  0.002195,
        "base_x":  1.002195
    },
    {
        "category_name":  "Automotive Tires \u0026 Wheels",
        "total_products":  9396,
        "initial_sales_P0":  720000,
        "avg_rating":  4.35,
        "avg_price":  42.14,
        "growth_rate_r":  0.002175,
        "base_x":  1.002175
    },
    {
        "category_name":  "Gift Wrapping Supplies",
        "total_products":  8664,
        "initial_sales_P0":  701000,
        "avg_rating":  4.6,
        "avg_price":  14.44,
        "growth_rate_r":  0.0023,
        "base_x":  1.0023
    },
    {
        "category_name":  "Novelty Toys \u0026 Amusements",
        "total_products":  7432,
        "initial_sales_P0":  700700,
        "avg_rating":  4.3,
        "avg_price":  16.12,
        "growth_rate_r":  0.00215,
        "base_x":  1.00215
    },
    {
        "category_name":  "Baby Diapering Products",
        "total_products":  2521,
        "initial_sales_P0":  688750,
        "avg_rating":  4.39,
        "avg_price":  23.29,
        "growth_rate_r":  0.002195,
        "base_x":  1.002195
    },
    {
        "category_name":  "Travel Accessories",
        "total_products":  16160,
        "initial_sales_P0":  680900,
        "avg_rating":  4.5,
        "avg_price":  20.19,
        "growth_rate_r":  0.00225,
        "base_x":  1.00225
    },
    {
        "category_name":  "Vision Products",
        "total_products":  4258,
        "initial_sales_P0":  635200,
        "avg_rating":  4.23,
        "avg_price":  17.59,
        "growth_rate_r":  0.002115,
        "base_x":  1.002115
    },
    {
        "category_name":  "Dolls \u0026 Accessories",
        "total_products":  7521,
        "initial_sales_P0":  616400,
        "avg_rating":  4.53,
        "avg_price":  25.17,
        "growth_rate_r":  0.002265,
        "base_x":  1.002265
    },
    {
        "category_name":  "Lights, Bulbs \u0026 Indicators",
        "total_products":  9238,
        "initial_sales_P0":  608250,
        "avg_rating":  4.36,
        "avg_price":  42.04,
        "growth_rate_r":  0.00218,
        "base_x":  1.00218
    },
    {
        "category_name":  "Computers",
        "total_products":  7409,
        "initial_sales_P0":  533550,
        "avg_rating":  4.41,
        "avg_price":  127.4,
        "growth_rate_r":  0.002205,
        "base_x":  1.002205
    },
    {
        "category_name":  "Women\u0027s Handbags",
        "total_products":  18994,
        "initial_sales_P0":  527400,
        "avg_rating":  4.43,
        "avg_price":  55.85,
        "growth_rate_r":  0.002215,
        "base_x":  1.002215
    },
    {
        "category_name":  "Scrapbooking \u0026 Stamping Supplies",
        "total_products":  5931,
        "initial_sales_P0":  500500,
        "avg_rating":  4.52,
        "avg_price":  15.39,
        "growth_rate_r":  0.00226,
        "base_x":  1.00226
    },
    {
        "category_name":  "Learning \u0026 Education Toys",
        "total_products":  3575,
        "initial_sales_P0":  471150,
        "avg_rating":  4.46,
        "avg_price":  24.85,
        "growth_rate_r":  0.00223,
        "base_x":  1.00223
    },
    {
        "category_name":  "Kitchen \u0026 Bath Fixtures",
        "total_products":  5796,
        "initial_sales_P0":  463450,
        "avg_rating":  4.41,
        "avg_price":  61.97,
        "growth_rate_r":  0.002205,
        "base_x":  1.002205
    },
    {
        "category_name":  "Puzzles",
        "total_products":  7181,
        "initial_sales_P0":  450600,
        "avg_rating":  4.56,
        "avg_price":  20.45,
        "growth_rate_r":  0.00228,
        "base_x":  1.00228
    },
    {
        "category_name":  "Fish \u0026 Aquatic Pets",
        "total_products":  7093,
        "initial_sales_P0":  422650,
        "avg_rating":  4.28,
        "avg_price":  24.37,
        "growth_rate_r":  0.00214,
        "base_x":  1.00214
    },
    {
        "category_name":  "Lab \u0026 Scientific Products",
        "total_products":  7694,
        "initial_sales_P0":  421600,
        "avg_rating":  4.38,
        "avg_price":  31.13,
        "growth_rate_r":  0.00219,
        "base_x":  1.00219
    },
    {
        "category_name":  "Motorcycle \u0026 Powersports",
        "total_products":  8487,
        "initial_sales_P0":  408700,
        "avg_rating":  4.36,
        "avg_price":  32.3,
        "growth_rate_r":  0.00218,
        "base_x":  1.00218
    },
    {
        "category_name":  "Electrical Equipment",
        "total_products":  7854,
        "initial_sales_P0":  404900,
        "avg_rating":  4.55,
        "avg_price":  25,
        "growth_rate_r":  0.002275,
        "base_x":  1.002275
    },
    {
        "category_name":  "Kids\u0027 Party Supplies",
        "total_products":  4241,
        "initial_sales_P0":  401550,
        "avg_rating":  4.5,
        "avg_price":  15.22,
        "growth_rate_r":  0.00225,
        "base_x":  1.00225
    },
    {
        "category_name":  "Girls\u0027 Clothing",
        "total_products":  28619,
        "initial_sales_P0":  395700,
        "avg_rating":  4.5,
        "avg_price":  24.66,
        "growth_rate_r":  0.00225,
        "base_x":  1.00225
    },
    {
        "category_name":  "Baby Safety Products",
        "total_products":  4668,
        "initial_sales_P0":  391750,
        "avg_rating":  4.14,
        "avg_price":  30.61,
        "growth_rate_r":  0.00207,
        "base_x":  1.00207
    },
    {
        "category_name":  "Women\u0027s Shoes",
        "total_products":  15626,
        "initial_sales_P0":  389800,
        "avg_rating":  4.31,
        "avg_price":  75.61,
        "growth_rate_r":  0.002155,
        "base_x":  1.002155
    },
    {
        "category_name":  "Child Safety Car Seats \u0026 Accessories",
        "total_products":  2845,
        "initial_sales_P0":  372950,
        "avg_rating":  4.36,
        "avg_price":  37.73,
        "growth_rate_r":  0.00218,
        "base_x":  1.00218
    },
    {
        "category_name":  "Baby",
        "total_products":  4825,
        "initial_sales_P0":  363350,
        "avg_rating":  4.6,
        "avg_price":  18.17,
        "growth_rate_r":  0.0023,
        "base_x":  1.0023
    },
    {
        "category_name":  "Stuffed Animals \u0026 Plush Toys",
        "total_products":  5398,
        "initial_sales_P0":  353750,
        "avg_rating":  4.61,
        "avg_price":  21.43,
        "growth_rate_r":  0.002305,
        "base_x":  1.002305
    },
    {
        "category_name":  "Professional Dental Supplies",
        "total_products":  6196,
        "initial_sales_P0":  347850,
        "avg_rating":  4.35,
        "avg_price":  23.68,
        "growth_rate_r":  0.002175,
        "base_x":  1.002175
    },
    {
        "category_name":  "Baby Boys\u0027 Clothing \u0026 Shoes",
        "total_products":  8858,
        "initial_sales_P0":  347550,
        "avg_rating":  4.6,
        "avg_price":  18.37,
        "growth_rate_r":  0.0023,
        "base_x":  1.0023
    },
    {
        "category_name":  "Ironing Products",
        "total_products":  2353,
        "initial_sales_P0":  336050,
        "avg_rating":  4.2,
        "avg_price":  36.65,
        "growth_rate_r":  0.0021,
        "base_x":  1.0021
    },
    {
        "category_name":  "RV Parts \u0026 Accessories",
        "total_products":  6476,
        "initial_sales_P0":  332200,
        "avg_rating":  4.44,
        "avg_price":  56.1,
        "growth_rate_r":  0.00222,
        "base_x":  1.00222
    },
    {
        "category_name":  "Building Supplies",
        "total_products":  7360,
        "initial_sales_P0":  328750,
        "avg_rating":  4.44,
        "avg_price":  48.57,
        "growth_rate_r":  0.00222,
        "base_x":  1.00222
    },
    {
        "category_name":  "Lighting \u0026 Ceiling Fans",
        "total_products":  8497,
        "initial_sales_P0":  327850,
        "avg_rating":  4.44,
        "avg_price":  37.01,
        "growth_rate_r":  0.00222,
        "base_x":  1.00222
    },
    {
        "category_name":  "Paint, Wall Treatments \u0026 Supplies",
        "total_products":  5330,
        "initial_sales_P0":  327650,
        "avg_rating":  4.37,
        "avg_price":  23.66,
        "growth_rate_r":  0.002185,
        "base_x":  1.002185
    },
    {
        "category_name":  "Boys\u0027 Clothing",
        "total_products":  24660,
        "initial_sales_P0":  326000,
        "avg_rating":  4.54,
        "avg_price":  25.38,
        "growth_rate_r":  0.00227,
        "base_x":  1.00227
    },
    {
        "category_name":  "Pregnancy \u0026 Maternity Products",
        "total_products":  1343,
        "initial_sales_P0":  325350,
        "avg_rating":  4.27,
        "avg_price":  32.04,
        "growth_rate_r":  0.002135,
        "base_x":  1.002135
    },
    {
        "category_name":  "Electronic Components",
        "total_products":  1759,
        "initial_sales_P0":  298600,
        "avg_rating":  4.55,
        "avg_price":  26.33,
        "growth_rate_r":  0.002275,
        "base_x":  1.002275
    },
    {
        "category_name":  "Hardware",
        "total_products":  4421,
        "initial_sales_P0":  293750,
        "avg_rating":  4.48,
        "avg_price":  24.63,
        "growth_rate_r":  0.00224,
        "base_x":  1.00224
    },
    {
        "category_name":  "Building Toys",
        "total_products":  6398,
        "initial_sales_P0":  280250,
        "avg_rating":  4.53,
        "avg_price":  42.95,
        "growth_rate_r":  0.002265,
        "base_x":  1.002265
    },
    {
        "category_name":  "Men\u0027s Shoes",
        "total_products":  19822,
        "initial_sales_P0":  275550,
        "avg_rating":  4.36,
        "avg_price":  93.6,
        "growth_rate_r":  0.00218,
        "base_x":  1.00218
    },
    {
        "category_name":  "Baby Activity \u0026 Entertainment Products",
        "total_products":  2010,
        "initial_sales_P0":  269700,
        "avg_rating":  4.4,
        "avg_price":  47.22,
        "growth_rate_r":  0.0022,
        "base_x":  1.0022
    },
    {
        "category_name":  "Industrial Adhesives, Sealants \u0026 Lubricants",
        "total_products":  9085,
        "initial_sales_P0":  266200,
        "avg_rating":  4.31,
        "avg_price":  29.61,
        "growth_rate_r":  0.002155,
        "base_x":  1.002155
    },
    {
        "category_name":  "Professional Medical Supplies",
        "total_products":  3852,
        "initial_sales_P0":  262850,
        "avg_rating":  4.32,
        "avg_price":  26.36,
        "growth_rate_r":  0.00216,
        "base_x":  1.00216
    },
    {
        "category_name":  "Knitting \u0026 Crochet Supplies",
        "total_products":  8386,
        "initial_sales_P0":  262100,
        "avg_rating":  4.48,
        "avg_price":  16.75,
        "growth_rate_r":  0.00224,
        "base_x":  1.00224
    },
    {
        "category_name":  "Fasteners",
        "total_products":  7928,
        "initial_sales_P0":  261200,
        "avg_rating":  4.53,
        "avg_price":  15.4,
        "growth_rate_r":  0.002265,
        "base_x":  1.002265
    },
    {
        "category_name":  "Laptop Accessories",
        "total_products":  6763,
        "initial_sales_P0":  252350,
        "avg_rating":  4.44,
        "avg_price":  38.37,
        "growth_rate_r":  0.00222,
        "base_x":  1.00222
    },
    {
        "category_name":  "Retail Store Fixtures \u0026 Equipment",
        "total_products":  4719,
        "initial_sales_P0":  247050,
        "avg_rating":  4.48,
        "avg_price":  24.17,
        "growth_rate_r":  0.00224,
        "base_x":  1.00224
    },
    {
        "category_name":  "Material Handling Products",
        "total_products":  7407,
        "initial_sales_P0":  245650,
        "avg_rating":  4.4,
        "avg_price":  48.02,
        "growth_rate_r":  0.0022,
        "base_x":  1.0022
    },
    {
        "category_name":  "Girls\u0027 Jewelry",
        "total_products":  18514,
        "initial_sales_P0":  240750,
        "avg_rating":  4.39,
        "avg_price":  24.04,
        "growth_rate_r":  0.002195,
        "base_x":  1.002195
    },
    {
        "category_name":  "Occupational Health \u0026 Safety Products",
        "total_products":  4265,
        "initial_sales_P0":  234750,
        "avg_rating":  4.41,
        "avg_price":  24.27,
        "growth_rate_r":  0.002205,
        "base_x":  1.002205
    },
    {
        "category_name":  "Vehicle Electronics",
        "total_products":  6346,
        "initial_sales_P0":  222300,
        "avg_rating":  4.26,
        "avg_price":  101.55,
        "growth_rate_r":  0.00213,
        "base_x":  1.00213
    },
    {
        "category_name":  "Kids\u0027 Furniture",
        "total_products":  6568,
        "initial_sales_P0":  219650,
        "avg_rating":  4.31,
        "avg_price":  103.36,
        "growth_rate_r":  0.002155,
        "base_x":  1.002155
    },
    {
        "category_name":  "Cutting Tools",
        "total_products":  8146,
        "initial_sales_P0":  215400,
        "avg_rating":  4.42,
        "avg_price":  27.05,
        "growth_rate_r":  0.00221,
        "base_x":  1.00221
    },
    {
        "category_name":  "Kids\u0027 Home Store",
        "total_products":  1870,
        "initial_sales_P0":  210350,
        "avg_rating":  4.55,
        "avg_price":  29.91,
        "growth_rate_r":  0.002275,
        "base_x":  1.002275
    },
    {
        "category_name":  "Baby Strollers \u0026 Accessories",
        "total_products":  2321,
        "initial_sales_P0":  210100,
        "avg_rating":  4.27,
        "avg_price":  69.8,
        "growth_rate_r":  0.002135,
        "base_x":  1.002135
    },
    {
        "category_name":  "Packaging \u0026 Shipping Supplies",
        "total_products":  6239,
        "initial_sales_P0":  205850,
        "avg_rating":  4.41,
        "avg_price":  50.15,
        "growth_rate_r":  0.002205,
        "base_x":  1.002205
    },
    {
        "category_name":  "Beauty \u0026 Personal Care",
        "total_products":  2876,
        "initial_sales_P0":  205300,
        "avg_rating":  4.23,
        "avg_price":  19.82,
        "growth_rate_r":  0.002115,
        "base_x":  1.002115
    },
    {
        "category_name":  "Toilet Training Products",
        "total_products":  1403,
        "initial_sales_P0":  204050,
        "avg_rating":  4.31,
        "avg_price":  19.32,
        "growth_rate_r":  0.002155,
        "base_x":  1.002155
    },
    {
        "category_name":  "Arts, Crafts \u0026 Sewing Storage",
        "total_products":  7592,
        "initial_sales_P0":  197550,
        "avg_rating":  4.42,
        "avg_price":  20.64,
        "growth_rate_r":  0.00221,
        "base_x":  1.00221
    },
    {
        "category_name":  "Baby Travel Gear",
        "total_products":  3007,
        "initial_sales_P0":  191150,
        "avg_rating":  4.41,
        "avg_price":  49.22,
        "growth_rate_r":  0.002205,
        "base_x":  1.002205
    },
    {
        "category_name":  "Wall Art",
        "total_products":  8527,
        "initial_sales_P0":  187200,
        "avg_rating":  4.5,
        "avg_price":  20.43,
        "growth_rate_r":  0.00225,
        "base_x":  1.00225
    },
    {
        "category_name":  "Men\u0027s Watches",
        "total_products":  12839,
        "initial_sales_P0":  175300,
        "avg_rating":  4.29,
        "avg_price":  123.17,
        "growth_rate_r":  0.002145,
        "base_x":  1.002145
    },
    {
        "category_name":  "PlayStation 4 Games, Consoles \u0026 Accessories",
        "total_products":  6188,
        "initial_sales_P0":  172250,
        "avg_rating":  4.31,
        "avg_price":  31.13,
        "growth_rate_r":  0.002155,
        "base_x":  1.002155
    },
    {
        "category_name":  "Measuring \u0026 Layout",
        "total_products":  5163,
        "initial_sales_P0":  172250,
        "avg_rating":  4.38,
        "avg_price":  66.1,
        "growth_rate_r":  0.00219,
        "base_x":  1.00219
    },
    {
        "category_name":  "Nintendo Switch Consoles, Games \u0026 Accessories",
        "total_products":  5761,
        "initial_sales_P0":  171800,
        "avg_rating":  4.42,
        "avg_price":  29.83,
        "growth_rate_r":  0.00221,
        "base_x":  1.00221
    },
    {
        "category_name":  "Portable Audio \u0026 Video",
        "total_products":  8859,
        "initial_sales_P0":  167400,
        "avg_rating":  4.33,
        "avg_price":  48.95,
        "growth_rate_r":  0.002165,
        "base_x":  1.002165
    },
    {
        "category_name":  "Abrasive \u0026 Finishing Products",
        "total_products":  8646,
        "initial_sales_P0":  160300,
        "avg_rating":  4.38,
        "avg_price":  24.39,
        "growth_rate_r":  0.00219,
        "base_x":  1.00219
    },
    {
        "category_name":  "Rain Umbrellas",
        "total_products":  1774,
        "initial_sales_P0":  154200,
        "avg_rating":  4.25,
        "avg_price":  28.68,
        "growth_rate_r":  0.002125,
        "base_x":  1.002125
    },
    {
        "category_name":  "Tricycles, Scooters \u0026 Wagons",
        "total_products":  6890,
        "initial_sales_P0":  149800,
        "avg_rating":  4.33,
        "avg_price":  48.55,
        "growth_rate_r":  0.002165,
        "base_x":  1.002165
    },
    {
        "category_name":  "Printmaking Supplies",
        "total_products":  5734,
        "initial_sales_P0":  145050,
        "avg_rating":  4.31,
        "avg_price":  78.23,
        "growth_rate_r":  0.002155,
        "base_x":  1.002155
    },
    {
        "category_name":  "Test, Measure \u0026 Inspect",
        "total_products":  4370,
        "initial_sales_P0":  143700,
        "avg_rating":  4.33,
        "avg_price":  68.33,
        "growth_rate_r":  0.002165,
        "base_x":  1.002165
    },
    {
        "category_name":  "Needlework Supplies",
        "total_products":  8355,
        "initial_sales_P0":  128550,
        "avg_rating":  4.5,
        "avg_price":  18.74,
        "growth_rate_r":  0.00225,
        "base_x":  1.00225
    },
    {
        "category_name":  "Baby Gifts",
        "total_products":  4098,
        "initial_sales_P0":  127650,
        "avg_rating":  4.57,
        "avg_price":  19.26,
        "growth_rate_r":  0.002285,
        "base_x":  1.002285
    },
    {
        "category_name":  "Small Animal Supplies",
        "total_products":  6011,
        "initial_sales_P0":  126500,
        "avg_rating":  4.16,
        "avg_price":  24.6,
        "growth_rate_r":  0.00208,
        "base_x":  1.00208
    },
    {
        "category_name":  "Backpacks",
        "total_products":  9580,
        "initial_sales_P0":  122600,
        "avg_rating":  4.45,
        "avg_price":  52.03,
        "growth_rate_r":  0.002225,
        "base_x":  1.002225
    },
    {
        "category_name":  "Stationery \u0026 Gift Wrapping Supplies",
        "total_products":  456,
        "initial_sales_P0":  122350,
        "avg_rating":  4.63,
        "avg_price":  13.47,
        "growth_rate_r":  0.002315,
        "base_x":  1.002315
    },
    {
        "category_name":  "Luggage",
        "total_products":  3267,
        "initial_sales_P0":  113600,
        "avg_rating":  4.39,
        "avg_price":  114.28,
        "growth_rate_r":  0.002195,
        "base_x":  1.002195
    },
    {
        "category_name":  "Kids\u0027 Play Cars \u0026 Race Cars",
        "total_products":  4689,
        "initial_sales_P0":  112550,
        "avg_rating":  4.53,
        "avg_price":  22.37,
        "growth_rate_r":  0.002265,
        "base_x":  1.002265
    },
    {
        "category_name":  "Perfumes \u0026 Fragrances",
        "total_products":  882,
        "initial_sales_P0":  110500,
        "avg_rating":  4.09,
        "avg_price":  31.36,
        "growth_rate_r":  0.002045,
        "base_x":  1.002045
    },
    {
        "category_name":  "Televisions \u0026 Video Products",
        "total_products":  8823,
        "initial_sales_P0":  104300,
        "avg_rating":  4.39,
        "avg_price":  41.69,
        "growth_rate_r":  0.002195,
        "base_x":  1.002195
    },
    {
        "category_name":  "Industrial Hardware",
        "total_products":  9364,
        "initial_sales_P0":  104100,
        "avg_rating":  4.43,
        "avg_price":  18.94,
        "growth_rate_r":  0.002215,
        "base_x":  1.002215
    },
    {
        "category_name":  "Kids\u0027 Electronics",
        "total_products":  4295,
        "initial_sales_P0":  103000,
        "avg_rating":  4.12,
        "avg_price":  38.54,
        "growth_rate_r":  0.00206,
        "base_x":  1.00206
    },
    {
        "category_name":  "Pet Bird Supplies",
        "total_products":  4396,
        "initial_sales_P0":  101400,
        "avg_rating":  4.14,
        "avg_price":  18.52,
        "growth_rate_r":  0.00207,
        "base_x":  1.00207
    },
    {
        "category_name":  "Girls\u0027 Shoes",
        "total_products":  10938,
        "initial_sales_P0":  96200,
        "avg_rating":  4.45,
        "avg_price":  37.14,
        "growth_rate_r":  0.002225,
        "base_x":  1.002225
    },
    {
        "category_name":  "Additive Manufacturing Products",
        "total_products":  7619,
        "initial_sales_P0":  94100,
        "avg_rating":  4.26,
        "avg_price":  53.66,
        "growth_rate_r":  0.00213,
        "base_x":  1.00213
    },
    {
        "category_name":  "Baby Girls\u0027 Clothing \u0026 Shoes",
        "total_products":  3266,
        "initial_sales_P0":  88900,
        "avg_rating":  4.57,
        "avg_price":  17.92,
        "growth_rate_r":  0.002285,
        "base_x":  1.002285
    },
    {
        "category_name":  "Camera \u0026 Photo",
        "total_products":  6169,
        "initial_sales_P0":  85350,
        "avg_rating":  4.47,
        "avg_price":  160.58,
        "growth_rate_r":  0.002235,
        "base_x":  1.002235
    },
    {
        "category_name":  "Reptiles \u0026 Amphibian Supplies",
        "total_products":  3583,
        "initial_sales_P0":  85000,
        "avg_rating":  4.21,
        "avg_price":  24.97,
        "growth_rate_r":  0.002105,
        "base_x":  1.002105
    },
    {
        "category_name":  "Home Lighting \u0026 Ceiling Fans",
        "total_products":  4073,
        "initial_sales_P0":  82350,
        "avg_rating":  4.43,
        "avg_price":  42.03,
        "growth_rate_r":  0.002215,
        "base_x":  1.002215
    },
    {
        "category_name":  "Welding \u0026 Soldering",
        "total_products":  7563,
        "initial_sales_P0":  81250,
        "avg_rating":  4.4,
        "avg_price":  72.08,
        "growth_rate_r":  0.0022,
        "base_x":  1.0022
    },
    {
        "category_name":  "Travel Duffel Bags",
        "total_products":  2401,
        "initial_sales_P0":  80950,
        "avg_rating":  4.46,
        "avg_price":  70.96,
        "growth_rate_r":  0.00223,
        "base_x":  1.00223
    },
    {
        "category_name":  "Filtration",
        "total_products":  5704,
        "initial_sales_P0":  77650,
        "avg_rating":  4.36,
        "avg_price":  64.93,
        "growth_rate_r":  0.00218,
        "base_x":  1.00218
    },
    {
        "category_name":  "Oils \u0026 Fluids",
        "total_products":  1458,
        "initial_sales_P0":  72800,
        "avg_rating":  4.5,
        "avg_price":  48.41,
        "growth_rate_r":  0.00225,
        "base_x":  1.00225
    },
    {
        "category_name":  "Women\u0027s Watches",
        "total_products":  6542,
        "initial_sales_P0":  68700,
        "avg_rating":  4.26,
        "avg_price":  81.7,
        "growth_rate_r":  0.00213,
        "base_x":  1.00213
    },
    {
        "category_name":  "Fabric Decorating",
        "total_products":  2179,
        "initial_sales_P0":  67400,
        "avg_rating":  4.33,
        "avg_price":  28.36,
        "growth_rate_r":  0.002165,
        "base_x":  1.002165
    },
    {
        "category_name":  "Kids\u0027 Play Trucks",
        "total_products":  2438,
        "initial_sales_P0":  65350,
        "avg_rating":  4.47,
        "avg_price":  28.32,
        "growth_rate_r":  0.002235,
        "base_x":  1.002235
    },
    {
        "category_name":  "Hydraulics, Pneumatics \u0026 Plumbing",
        "total_products":  8723,
        "initial_sales_P0":  65150,
        "avg_rating":  4.44,
        "avg_price":  31.14,
        "growth_rate_r":  0.00222,
        "base_x":  1.00222
    },
    {
        "category_name":  "Boys\u0027 Jewelry",
        "total_products":  10868,
        "initial_sales_P0":  54900,
        "avg_rating":  4.39,
        "avg_price":  15.89,
        "growth_rate_r":  0.002195,
        "base_x":  1.002195
    },
    {
        "category_name":  "Pumps \u0026 Plumbing Equipment",
        "total_products":  7794,
        "initial_sales_P0":  53600,
        "avg_rating":  4.4,
        "avg_price":  44.14,
        "growth_rate_r":  0.0022,
        "base_x":  1.0022
    },
    {
        "category_name":  "Boys\u0027 Accessories",
        "total_products":  3660,
        "initial_sales_P0":  53050,
        "avg_rating":  4.48,
        "avg_price":  18.76,
        "growth_rate_r":  0.00224,
        "base_x":  1.00224
    },
    {
        "category_name":  "Travel Tote Bags",
        "total_products":  1716,
        "initial_sales_P0":  52900,
        "avg_rating":  4.5,
        "avg_price":  27.62,
        "growth_rate_r":  0.00225,
        "base_x":  1.00225
    },
    {
        "category_name":  "Toy Vehicle Playsets",
        "total_products":  2634,
        "initial_sales_P0":  50200,
        "avg_rating":  4.43,
        "avg_price":  30.08,
        "growth_rate_r":  0.002215,
        "base_x":  1.002215
    },
    {
        "category_name":  "Craft \u0026 Hobby Fabric",
        "total_products":  7665,
        "initial_sales_P0":  46650,
        "avg_rating":  4.51,
        "avg_price":  19.21,
        "growth_rate_r":  0.002255,
        "base_x":  1.002255
    },
    {
        "category_name":  "Girls\u0027 Accessories",
        "total_products":  3842,
        "initial_sales_P0":  46150,
        "avg_rating":  4.48,
        "avg_price":  16.48,
        "growth_rate_r":  0.00224,
        "base_x":  1.00224
    },
    {
        "category_name":  "Cell Phones \u0026 Accessories",
        "total_products":  3444,
        "initial_sales_P0":  42950,
        "avg_rating":  4.36,
        "avg_price":  25.1,
        "growth_rate_r":  0.00218,
        "base_x":  1.00218
    },
    {
        "category_name":  "Home Audio \u0026 Theater Products",
        "total_products":  4826,
        "initial_sales_P0":  42750,
        "avg_rating":  4.43,
        "avg_price":  73.79,
        "growth_rate_r":  0.002215,
        "base_x":  1.002215
    },
    {
        "category_name":  "Xbox Series X \u0026 S Consoles, Games \u0026 Accessories",
        "total_products":  5645,
        "initial_sales_P0":  42300,
        "avg_rating":  4.21,
        "avg_price":  25.66,
        "growth_rate_r":  0.002105,
        "base_x":  1.002105
    },
    {
        "category_name":  "Puppets \u0026 Puppet Theaters",
        "total_products":  1655,
        "initial_sales_P0":  42000,
        "avg_rating":  4.49,
        "avg_price":  25.15,
        "growth_rate_r":  0.002245,
        "base_x":  1.002245
    },
    {
        "category_name":  "Boys\u0027 Shoes",
        "total_products":  5975,
        "initial_sales_P0":  39200,
        "avg_rating":  4.46,
        "avg_price":  39.83,
        "growth_rate_r":  0.00223,
        "base_x":  1.00223
    },
    {
        "category_name":  "Power Transmission Products",
        "total_products":  8777,
        "initial_sales_P0":  37300,
        "avg_rating":  4.46,
        "avg_price":  19.69,
        "growth_rate_r":  0.00223,
        "base_x":  1.00223
    },
    {
        "category_name":  "Slot Cars, Race Tracks \u0026 Accessories",
        "total_products":  1366,
        "initial_sales_P0":  37200,
        "avg_rating":  4.48,
        "avg_price":  42.24,
        "growth_rate_r":  0.00224,
        "base_x":  1.00224
    },
    {
        "category_name":  "PC Games \u0026 Accessories",
        "total_products":  5069,
        "initial_sales_P0":  36850,
        "avg_rating":  4.28,
        "avg_price":  56.33,
        "growth_rate_r":  0.00214,
        "base_x":  1.00214
    },
    {
        "category_name":  "Xbox One Games, Consoles \u0026 Accessories",
        "total_products":  3582,
        "initial_sales_P0":  35900,
        "avg_rating":  4.26,
        "avg_price":  29.99,
        "growth_rate_r":  0.00213,
        "base_x":  1.00213
    },
    {
        "category_name":  "Headphones \u0026 Earbuds",
        "total_products":  9242,
        "initial_sales_P0":  34150,
        "avg_rating":  4.05,
        "avg_price":  52.72,
        "growth_rate_r":  0.002025,
        "base_x":  1.002025
    },
    {
        "category_name":  "Industrial Materials",
        "total_products":  7839,
        "initial_sales_P0":  31400,
        "avg_rating":  4.43,
        "avg_price":  29.84,
        "growth_rate_r":  0.002215,
        "base_x":  1.002215
    },
    {
        "category_name":  "Smart Home: Other Solutions",
        "total_products":  140,
        "initial_sales_P0":  31300,
        "avg_rating":  4.42,
        "avg_price":  101.61,
        "growth_rate_r":  0.00221,
        "base_x":  1.00221
    },
    {
        "category_name":  "Light Bulbs",
        "total_products":  9254,
        "initial_sales_P0":  28600,
        "avg_rating":  4.4,
        "avg_price":  22.77,
        "growth_rate_r":  0.0022,
        "base_x":  1.0022
    },
    {
        "category_name":  "Computer Components",
        "total_products":  8443,
        "initial_sales_P0":  27550,
        "avg_rating":  4.39,
        "avg_price":  91.1,
        "growth_rate_r":  0.002195,
        "base_x":  1.002195
    },
    {
        "category_name":  "Automotive Performance Parts \u0026 Accessories",
        "total_products":  9418,
        "initial_sales_P0":  27350,
        "avg_rating":  4.42,
        "avg_price":  106.93,
        "growth_rate_r":  0.00221,
        "base_x":  1.00221
    },
    {
        "category_name":  "Horse Supplies",
        "total_products":  3865,
        "initial_sales_P0":  25250,
        "avg_rating":  4.26,
        "avg_price":  48.98,
        "growth_rate_r":  0.00213,
        "base_x":  1.00213
    },
    {
        "category_name":  "Boys\u0027 Watches",
        "total_products":  492,
        "initial_sales_P0":  23800,
        "avg_rating":  4.21,
        "avg_price":  18.32,
        "growth_rate_r":  0.002105,
        "base_x":  1.002105
    },
    {
        "category_name":  "PlayStation 5 Consoles, Games \u0026 Accessories",
        "total_products":  5136,
        "initial_sales_P0":  23750,
        "avg_rating":  4.24,
        "avg_price":  32.55,
        "growth_rate_r":  0.00212,
        "base_x":  1.00212
    },
    {
        "category_name":  "Commercial Door Products",
        "total_products":  8066,
        "initial_sales_P0":  21750,
        "avg_rating":  4.32,
        "avg_price":  23.77,
        "growth_rate_r":  0.00216,
        "base_x":  1.00216
    },
    {
        "category_name":  "Wearable Technology",
        "total_products":  8089,
        "initial_sales_P0":  20400,
        "avg_rating":  4.26,
        "avg_price":  30.73,
        "growth_rate_r":  0.00213,
        "base_x":  1.00213
    },
    {
        "category_name":  "Messenger Bags",
        "total_products":  1244,
        "initial_sales_P0":  20100,
        "avg_rating":  4.4,
        "avg_price":  47.16,
        "growth_rate_r":  0.0022,
        "base_x":  1.0022
    },
    {
        "category_name":  "Security \u0026 Surveillance Equipment",
        "total_products":  6647,
        "initial_sales_P0":  19500,
        "avg_rating":  4.17,
        "avg_price":  98.26,
        "growth_rate_r":  0.002085,
        "base_x":  1.002085
    },
    {
        "category_name":  "Laptop Bags",
        "total_products":  5618,
        "initial_sales_P0":  19200,
        "avg_rating":  4.44,
        "avg_price":  52.8,
        "growth_rate_r":  0.00222,
        "base_x":  1.00222
    },
    {
        "category_name":  "Kids\u0027 Play Tractors",
        "total_products":  455,
        "initial_sales_P0":  17450,
        "avg_rating":  4.5,
        "avg_price":  50.6,
        "growth_rate_r":  0.00225,
        "base_x":  1.00225
    },
    {
        "category_name":  "Suitcases",
        "total_products":  924,
        "initial_sales_P0":  17300,
        "avg_rating":  4.13,
        "avg_price":  122.14,
        "growth_rate_r":  0.002065,
        "base_x":  1.002065
    },
    {
        "category_name":  "Smart Home: Vacuums and Mops",
        "total_products":  78,
        "initial_sales_P0":  15550,
        "avg_rating":  3.99,
        "avg_price":  221.13,
        "growth_rate_r":  0.001995,
        "base_x":  1.001995
    },
    {
        "category_name":  "Xbox 360 Games, Consoles \u0026 Accessories",
        "total_products":  3809,
        "initial_sales_P0":  15400,
        "avg_rating":  4.21,
        "avg_price":  29.77,
        "growth_rate_r":  0.002105,
        "base_x":  1.002105
    },
    {
        "category_name":  "Automotive Paint \u0026 Paint Supplies",
        "total_products":  842,
        "initial_sales_P0":  15050,
        "avg_rating":  4.12,
        "avg_price":  57.45,
        "growth_rate_r":  0.00206,
        "base_x":  1.00206
    },
    {
        "category_name":  "Science Education Supplies",
        "total_products":  3652,
        "initial_sales_P0":  13550,
        "avg_rating":  4.26,
        "avg_price":  107,
        "growth_rate_r":  0.00213,
        "base_x":  1.00213
    },
    {
        "category_name":  "Smart Home: Lawn and Garden",
        "total_products":  76,
        "initial_sales_P0":  12900,
        "avg_rating":  4.24,
        "avg_price":  137.65,
        "growth_rate_r":  0.00212,
        "base_x":  1.00212
    },
    {
        "category_name":  "Car Electronics \u0026 Accessories",
        "total_products":  1931,
        "initial_sales_P0":  12700,
        "avg_rating":  4.24,
        "avg_price":  34.21,
        "growth_rate_r":  0.00212,
        "base_x":  1.00212
    },
    {
        "category_name":  "Kids\u0027 Play Trains \u0026 Trams",
        "total_products":  526,
        "initial_sales_P0":  12200,
        "avg_rating":  4.57,
        "avg_price":  25.58,
        "growth_rate_r":  0.002285,
        "base_x":  1.002285
    },
    {
        "category_name":  "Wii U Games, Consoles \u0026 Accessories",
        "total_products":  968,
        "initial_sales_P0":  12150,
        "avg_rating":  4.34,
        "avg_price":  35.63,
        "growth_rate_r":  0.00217,
        "base_x":  1.00217
    },
    {
        "category_name":  "Heavy Duty \u0026 Commercial Vehicle Equipment",
        "total_products":  5187,
        "initial_sales_P0":  12100,
        "avg_rating":  4.44,
        "avg_price":  49.68,
        "growth_rate_r":  0.00222,
        "base_x":  1.00222
    },
    {
        "category_name":  "Smart Home - Heating \u0026 Cooling",
        "total_products":  279,
        "initial_sales_P0":  11600,
        "avg_rating":  4.05,
        "avg_price":  220.46,
        "growth_rate_r":  0.002025,
        "base_x":  1.002025
    },
    {
        "category_name":  "Kids\u0027 Play Buses",
        "total_products":  274,
        "initial_sales_P0":  11400,
        "avg_rating":  4.45,
        "avg_price":  27.64,
        "growth_rate_r":  0.002225,
        "base_x":  1.002225
    },
    {
        "category_name":  "Girls\u0027 Watches",
        "total_products":  447,
        "initial_sales_P0":  10700,
        "avg_rating":  4.28,
        "avg_price":  19.49,
        "growth_rate_r":  0.00214,
        "base_x":  1.00214
    },
    {
        "category_name":  "Finger Toys",
        "total_products":  1883,
        "initial_sales_P0":  9750,
        "avg_rating":  4.29,
        "avg_price":  25.83,
        "growth_rate_r":  0.002145,
        "base_x":  1.002145
    },
    {
        "category_name":  "Video Projectors",
        "total_products":  837,
        "initial_sales_P0":  8100,
        "avg_rating":  3.99,
        "avg_price":  162,
        "growth_rate_r":  0.001995,
        "base_x":  1.001995
    },
    {
        "category_name":  "GPS \u0026 Navigation",
        "total_products":  6432,
        "initial_sales_P0":  7750,
        "avg_rating":  4.18,
        "avg_price":  70.54,
        "growth_rate_r":  0.00209,
        "base_x":  1.00209
    },
    {
        "category_name":  "Girls\u0027 School Uniforms",
        "total_products":  302,
        "initial_sales_P0":  7250,
        "avg_rating":  4.31,
        "avg_price":  18.67,
        "growth_rate_r":  0.002155,
        "base_x":  1.002155
    },
    {
        "category_name":  "Tablet Accessories",
        "total_products":  8466,
        "initial_sales_P0":  7200,
        "avg_rating":  4.36,
        "avg_price":  25.89,
        "growth_rate_r":  0.00218,
        "base_x":  1.00218
    },
    {
        "category_name":  "Legacy Systems",
        "total_products":  1488,
        "initial_sales_P0":  6900,
        "avg_rating":  4.36,
        "avg_price":  34.98,
        "growth_rate_r":  0.00218,
        "base_x":  1.00218
    },
    {
        "category_name":  "Baby Stationery",
        "total_products":  1651,
        "initial_sales_P0":  5800,
        "avg_rating":  4.67,
        "avg_price":  12.46,
        "growth_rate_r":  0.002335,
        "base_x":  1.002335
    },
    {
        "category_name":  "Smart Home: New Smart Devices",
        "total_products":  42,
        "initial_sales_P0":  4800,
        "avg_rating":  4.1,
        "avg_price":  134.1,
        "growth_rate_r":  0.00205,
        "base_x":  1.00205
    },
    {
        "category_name":  "Luggage Sets",
        "total_products":  149,
        "initial_sales_P0":  4750,
        "avg_rating":  4.26,
        "avg_price":  229.59,
        "growth_rate_r":  0.00213,
        "base_x":  1.00213
    },
    {
        "category_name":  "Video Game Consoles \u0026 Accessories",
        "total_products":  770,
        "initial_sales_P0":  4050,
        "avg_rating":  4.34,
        "avg_price":  28.51,
        "growth_rate_r":  0.00217,
        "base_x":  1.00217
    },
    {
        "category_name":  "Computer Networking",
        "total_products":  8250,
        "initial_sales_P0":  3400,
        "avg_rating":  4.13,
        "avg_price":  107.69,
        "growth_rate_r":  0.002065,
        "base_x":  1.002065
    },
    {
        "category_name":  "Kids\u0027 Play Boats",
        "total_products":  438,
        "initial_sales_P0":  3150,
        "avg_rating":  4.39,
        "avg_price":  113.81,
        "growth_rate_r":  0.002195,
        "base_x":  1.002195
    },
    {
        "category_name":  "Mac Games \u0026 Accessories",
        "total_products":  1477,
        "initial_sales_P0":  3100,
        "avg_rating":  4.07,
        "avg_price":  42.92,
        "growth_rate_r":  0.002035,
        "base_x":  1.002035
    },
    {
        "category_name":  "PlayStation Vita Games, Consoles \u0026 Accessories",
        "total_products":  593,
        "initial_sales_P0":  3050,
        "avg_rating":  4.25,
        "avg_price":  41.98,
        "growth_rate_r":  0.002125,
        "base_x":  1.002125
    },
    {
        "category_name":  "Wii Games, Consoles \u0026 Accessories",
        "total_products":  2292,
        "initial_sales_P0":  2550,
        "avg_rating":  4.05,
        "avg_price":  25.17,
        "growth_rate_r":  0.002025,
        "base_x":  1.002025
    },
    {
        "category_name":  "PlayStation 3 Games, Consoles \u0026 Accessories",
        "total_products":  2700,
        "initial_sales_P0":  2100,
        "avg_rating":  4.21,
        "avg_price":  65.73,
        "growth_rate_r":  0.002105,
        "base_x":  1.002105
    },
    {
        "category_name":  "Boys\u0027 School Uniforms",
        "total_products":  280,
        "initial_sales_P0":  1950,
        "avg_rating":  4.4,
        "avg_price":  17.62,
        "growth_rate_r":  0.0022,
        "base_x":  1.0022
    },
    {
        "category_name":  "Virtual Reality Hardware \u0026 Accessories",
        "total_products":  5104,
        "initial_sales_P0":  1850,
        "avg_rating":  4.16,
        "avg_price":  107.11,
        "growth_rate_r":  0.00208,
        "base_x":  1.00208
    },
    {
        "category_name":  "Smart Home: Voice Assistants and Hubs",
        "total_products":  50,
        "initial_sales_P0":  1000,
        "avg_rating":  3.91,
        "avg_price":  64.66,
        "growth_rate_r":  0.001955,
        "base_x":  1.001955
    },
    {
        "category_name":  "Automotive Enthusiast Merchandise",
        "total_products":  253,
        "initial_sales_P0":  800,
        "avg_rating":  4.57,
        "avg_price":  32.24,
        "growth_rate_r":  0.002285,
        "base_x":  1.002285
    },
    {
        "category_name":  "Nintendo DS Games, Consoles \u0026 Accessories",
        "total_products":  2367,
        "initial_sales_P0":  750,
        "avg_rating":  4.08,
        "avg_price":  27.55,
        "growth_rate_r":  0.00204,
        "base_x":  1.00204
    },
    {
        "category_name":  "Nintendo 3DS \u0026 2DS Consoles, Games \u0026 Accessories",
        "total_products":  1192,
        "initial_sales_P0":  750,
        "avg_rating":  4.27,
        "avg_price":  31.71,
        "growth_rate_r":  0.002135,
        "base_x":  1.002135
    },
    {
        "category_name":  "Smart Home: Plugs and Outlets",
        "total_products":  226,
        "initial_sales_P0":  600,
        "avg_rating":  4.14,
        "avg_price":  30.34,
        "growth_rate_r":  0.00207,
        "base_x":  1.00207
    },
    {
        "category_name":  "Computer Monitors",
        "total_products":  3584,
        "initial_sales_P0":  600,
        "avg_rating":  4.2,
        "avg_price":  219.81,
        "growth_rate_r":  0.0021,
        "base_x":  1.0021
    },
    {
        "category_name":  "Smart Home: Lighting",
        "total_products":  141,
        "initial_sales_P0":  550,
        "avg_rating":  4.38,
        "avg_price":  56.14,
        "growth_rate_r":  0.00219,
        "base_x":  1.00219
    },
    {
        "category_name":  "Sony PSP Games, Consoles \u0026 Accessories",
        "total_products":  1023,
        "initial_sales_P0":  500,
        "avg_rating":  4.04,
        "avg_price":  31.52,
        "growth_rate_r":  0.00202,
        "base_x":  1.00202
    },
    {
        "category_name":  "Garment Bags",
        "total_products":  40,
        "initial_sales_P0":  450,
        "avg_rating":  4.3,
        "avg_price":  82.58,
        "growth_rate_r":  0.00215,
        "base_x":  1.00215
    },
    {
        "category_name":  "Data Storage",
        "total_products":  6120,
        "initial_sales_P0":  350,
        "avg_rating":  4.24,
        "avg_price":  154.2,
        "growth_rate_r":  0.00212,
        "base_x":  1.00212
    },
    {
        "category_name":  "Computers \u0026 Tablets",
        "total_products":  8364,
        "initial_sales_P0":  250,
        "avg_rating":  4.11,
        "avg_price":  544.38,
        "growth_rate_r":  0.002055,
        "base_x":  1.002055
    },
    {
        "category_name":  "Smart Home: Security Cameras and Systems",
        "total_products":  276,
        "initial_sales_P0":  200,
        "avg_rating":  4.24,
        "avg_price":  117.78,
        "growth_rate_r":  0.00212,
        "base_x":  1.00212
    },
    {
        "category_name":  "eBook Readers \u0026 Accessories",
        "total_products":  582,
        "initial_sales_P0":  200,
        "avg_rating":  4.31,
        "avg_price":  34.77,
        "growth_rate_r":  0.002155,
        "base_x":  1.002155
    },
    {
        "category_name":  "Online Video Game Services",
        "total_products":  94,
        "initial_sales_P0":  150,
        "avg_rating":  4.19,
        "avg_price":  9.26,
        "growth_rate_r":  0.002095,
        "base_x":  1.002095
    },
    {
        "category_name":  "Computer External Components",
        "total_products":  2507,
        "initial_sales_P0":  100,
        "avg_rating":  3.93,
        "avg_price":  163.55,
        "growth_rate_r":  0.001965,
        "base_x":  1.001965
    },
    {
        "category_name":  "Smart Home: Home Entertainment",
        "total_products":  176,
        "initial_sales_P0":  100,
        "avg_rating":  4.33,
        "avg_price":  347.99,
        "growth_rate_r":  0.002165,
        "base_x":  1.002165
    }
];
