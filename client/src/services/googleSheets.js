import Papa from 'papaparse';

const CATEGORIES_SHEET_URL = import.meta.env.VITE_CATEGORIES_SHEET_URL;
const PRODUCTS_SHEET_URL = import.meta.env.VITE_PRODUCTS_SHEET_URL;

/**
 * Parse CSV data từ Google Sheets
 */
const parseCSV = (csvText) => {
  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: false, // Không dùng header vì có 2 rows tiếng Việt + tiếng Anh
      dynamicTyping: false, // Keep as strings, we'll convert manually
      skipEmptyLines: true,
      complete: (results) => resolve(results.data),
      error: (error) => reject(error),
    });
  });
};

/**
 * Fetch Categories từ Google Sheets
 */
export const fetchCategoriesFromSheet = async () => {
  try {
    if (!CATEGORIES_SHEET_URL) {
      throw new Error('VITE_CATEGORIES_SHEET_URL is not defined in .env');
    }

    console.log('📂 Fetching categories from Google Sheets...');
    const response = await fetch(CATEGORIES_SHEET_URL);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    const csvText = await response.text();
    const rows = await parseCSV(csvText);
    
    // Row 0: Tiếng Việt (bỏ qua)
    // Row 1: Tiếng Anh (headers)
    // Row 2+: Data
    const headers = rows[1]; // ['name', 'nameVi', 'slug', 'description', ...]
    const dataRows = rows.slice(2);
    
    const categories = dataRows
      .filter(row => row.length > 0 && row[8] === 'true') // Filter isActive (column index 8)
      .map(row => {
        const category = {
          _id: row[2] || '', // slug as ID
          name: row[0] || '',
          nameVi: row[1] || '',
          slug: row[2] || '',
          description: row[3] || '',
          icon: row[4] || '',
          image: {
            url: row[5] || '',
            alt: row[6] || row[1] || row[0],
          },
          order: Number(row[7]) || 0,
          isActive: row[8] === 'true',
          seo: {
            metaTitle: row[9] || '',
            metaDescription: row[10] || '',
            keywords: row[11] ? row[11].split(',').map(k => k.trim()) : [],
          },
        };
        
        return category;
      });
    
    // Sort by order
    categories.sort((a, b) => a.order - b.order);
    
    console.log(`✅ Loaded ${categories.length} categories`);
    return categories;
  } catch (error) {
    console.error('❌ Error fetching categories from Google Sheets:', error);
    throw error;
  }
};

/**
 * Fetch Products từ Google Sheets
 */
export const fetchProductsFromSheet = async () => {
  try {
    if (!PRODUCTS_SHEET_URL) {
      throw new Error('VITE_PRODUCTS_SHEET_URL is not defined in .env');
    }

    console.log('📦 Fetching products from Google Sheets...');
    const response = await fetch(PRODUCTS_SHEET_URL);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    const csvText = await response.text();
    const rows = await parseCSV(csvText);
    
    // Row 0: Tiếng Việt (bỏ qua)
    // Row 1: Tiếng Anh (headers)
    // Row 2+: Data
    const headers = rows[1];
    const dataRows = rows.slice(2);
    
    const products = dataRows
      .filter(row => row.length > 0 && row[0]) // Filter rows có tên sản phẩm
      .map((row, index) => {
        const product = {
          _id: row[1] || `prod-${index}`, // SKU as ID
          name: row[0] || '',
          sku: row[1] || '',
          description: row[2] || '',
          shortDescription: row[3] || '',
          price: Number(row[4]) || 0,
          originalPrice: Number(row[5]) || 0,
          discount: Number(row[6]) || 0,
          stock: Number(row[7]) || 0,
          category: row[8] || '', // slug
          brand: row[9] || '',
          images: (() => {
            // Parse multiple image URLs separated by comma
            const imageUrls = row[10] ? row[10].split(',').map(url => url.trim()) : [];
            const imageAlts = row[12] ? row[12].split(',').map(alt => alt.trim()) : []; // Cột 12 (sau videoUrl)
            
            if (imageUrls.length === 0) {
              return [{
                url: 'https://via.placeholder.com/800x600/CCCCCC/666666?text=No+Image',
                alt: row[0] || 'Product image',
                type: 'image',
              }];
            }
            
            return imageUrls.map((url, idx) => ({
              url: url || 'https://via.placeholder.com/800x600/CCCCCC/666666?text=No+Image',
              alt: imageAlts[idx] || row[0] || `${row[0]} - Ảnh ${idx + 1}`,
              type: 'image',
            }));
          })(),
          videos: (() => {
            // Parse video URLs từ cột 11 (ngay sau imageUrl)
            // Format: Google Drive share link hoặc embed link
            const videoUrls = row[11] ? row[11].split(',').map(url => url.trim()) : [];
            
            return videoUrls
              .filter(url => url)
              .map((url, idx) => {
                // Convert Google Drive share link to embed link
                // From: https://drive.google.com/file/d/FILE_ID/view
                // To: https://drive.google.com/file/d/FILE_ID/preview
                let embedUrl = url;
                
                const driveMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
                if (driveMatch) {
                  const fileId = driveMatch[1];
                  embedUrl = `https://drive.google.com/file/d/${fileId}/preview`;
                }
                
                return {
                  url: embedUrl,
                  originalUrl: url,
                  type: 'video',
                  alt: `${row[0]} - Video ${idx + 1}`,
                };
              });
          })(),
          specs: {
            power: row[13] || '', // Cột 13 (sau imageAlt)
            material: row[14] || '',
            size: row[15] || '',
            weight: row[16] || '',
            origin: row[17] || '',
            warranty: row[18] || '',
            numberOfBurners: row[19] ? Number(row[19]) : null,
            features: row[20] ? row[20].split(',').map(f => f.trim()) : [],
            safetyFeatures: row[21] ? row[21].split(',').map(f => f.trim()) : [],
          },
          isFeatured: row[22] === 'true' || row[22] === 'TRUE',
          isBestSeller: row[23] === 'true' || row[23] === 'TRUE',
          isNewArrival: row[24] === 'true' || row[24] === 'TRUE',
          ratings: Number(row[25]) || 0,
          numOfReviews: Number(row[26]) || 0,
          soldCount: Number(row[27]) || 0,
          status: 'active',
        };
        
        // Generate slug from name
        product.slug = generateSlug(product.name);
        
        return product;
      });
    
    console.log(`✅ Loaded ${products.length} products`);
    return products;
  } catch (error) {
    console.error('❌ Error fetching products from Google Sheets:', error);
    throw error;
  }
};

/**
 * Generate slug from Vietnamese text
 */
const generateSlug = (text) => {
  if (!text) return '';
  
  const from = 'àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ';
  const to = 'aaaaaaaaaaaaaaaaaeeeeeeeeeeeiiiiiooooooooooooooooouuuuuuuuuuuyyyyyd';
  
  let str = text.toLowerCase();
  
  // Replace Vietnamese characters
  for (let i = 0; i < from.length; i++) {
    str = str.replace(new RegExp(from[i], 'g'), to[i]);
  }
  
  // Convert to slug
  return str
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
};

/**
 * Filter products locally
 */
export const filterProducts = (products, filters = {}) => {
  let filtered = [...products];

  // Search
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(p => 
      (p.name?.toLowerCase().includes(searchLower)) ||
      (p.brand?.toLowerCase().includes(searchLower)) ||
      (p.sku?.toLowerCase().includes(searchLower)) ||
      (p.description?.toLowerCase().includes(searchLower))
    );
  }

  // Category
  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter(p => p.category === filters.category);
  }

  // Brand
  if (filters.brand && filters.brand !== 'all') {
    filtered = filtered.filter(p => p.brand === filters.brand);
  }

  // Price range
  if (filters.minPrice) {
    filtered = filtered.filter(p => p.price >= Number(filters.minPrice));
  }
  if (filters.maxPrice) {
    filtered = filtered.filter(p => p.price <= Number(filters.maxPrice));
  }

  // Featured
  if (filters.isFeatured) {
    filtered = filtered.filter(p => p.isFeatured);
  }

  // Best seller
  if (filters.isBestSeller) {
    filtered = filtered.filter(p => p.isBestSeller);
  }

  // New arrival
  if (filters.isNewArrival) {
    filtered = filtered.filter(p => p.isNewArrival);
  }

  // Sort
  const sortBy = filters.sortBy || 'name';
  const order = filters.order || 'asc';
  
  filtered.sort((a, b) => {
    if (sortBy === 'price') {
      return order === 'asc' ? a.price - b.price : b.price - a.price;
    } else if (sortBy === 'discount') {
      return order === 'asc' ? a.discount - b.discount : b.discount - a.discount;
    } else if (sortBy === 'ratings') {
      return order === 'asc' ? a.ratings - b.ratings : b.ratings - a.ratings;
    } else if (sortBy === 'soldCount') {
      return order === 'asc' ? a.soldCount - b.soldCount : b.soldCount - a.soldCount;
    } else if (sortBy === 'newest') {
      // Sort by isNewArrival first, then by name
      if (a.isNewArrival && !b.isNewArrival) return -1;
      if (!a.isNewArrival && b.isNewArrival) return 1;
      return a.name.localeCompare(b.name);
    } else {
      // String comparison
      const aVal = a[sortBy] || '';
      const bVal = b[sortBy] || '';
      return order === 'asc' 
        ? aVal.toString().localeCompare(bVal.toString())
        : bVal.toString().localeCompare(aVal.toString());
    }
  });

  return filtered;
};

/**
 * Paginate products
 */
export const paginateProducts = (products, page = 1, limit = 12) => {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  
  return {
    products: products.slice(startIndex, endIndex),
    pagination: {
      page,
      limit,
      total: products.length,
      totalPages: Math.ceil(products.length / limit),
    },
  };
};

/**
 * Get product by slug
 */
export const getProductBySlug = (products, slug) => {
  return products.find(p => p.slug === slug);
};

/**
 * Get product by SKU
 */
export const getProductBySKU = (products, sku) => {
  return products.find(p => p.sku === sku);
};

/**
 * Get unique brands
 */
export const getUniqueBrands = (products) => {
  const brands = [...new Set(products.map(p => p.brand).filter(Boolean))];
  return brands.sort();
};

/**
 * Get products by category
 */
export const getProductsByCategory = (products, categorySlug) => {
  return products.filter(p => p.category === categorySlug);
};

/**
 * Get featured products
 */
export const getFeaturedProducts = (products, limit = 8) => {
  return products.filter(p => p.isFeatured).slice(0, limit);
};

/**
 * Get best seller products
 */
export const getBestSellerProducts = (products, limit = 8) => {
  return products.filter(p => p.isBestSeller).slice(0, limit);
};

/**
 * Get new arrival products
 */
export const getNewArrivalProducts = (products, limit = 8) => {
  return products.filter(p => p.isNewArrival).slice(0, limit);
};
