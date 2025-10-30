// // define the basic UI layout
// // work on the sql logic and backend functionality
// // build, submit, Complete the backend task, Complete IFM, Complete Bancassurance


// App.tsx - Story Keeper with Expo SQLite
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  StatusBar,
  Modal,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import * as SQLite from 'expo-sqlite';
import * as ImagePicker from 'expo-image-picker';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '@/hooks/ThemeContext';
import { styles } from '@/styles/styles';
import { themes } from '@/constants/theme';



// ==================== TYPES ====================
interface Product {
  id: number;
  name: string;
  quantity: number;
  price: number;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

// ==================== DATABASE MANAGER ====================
class DatabaseManager {
  private static db: SQLite.SQLiteDatabase | null = null;
  private static DB_NAME = 'StoryKeeper.db';

  static async init(): Promise<void> {
    this.db = await SQLite.openDatabaseAsync(this.DB_NAME);
    console.log('✅ Database opened');

    await this.db.execAsync(
      `CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        quantity INTEGER NOT NULL DEFAULT 0,
        price REAL NOT NULL DEFAULT 0.0,
        image TEXT,
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL
      );`
    );

    console.log('✅ Products table ready');
  }

  static async createProduct(
    name: string,
    quantity: number,
    price: number,
    image?: string
  ): Promise<Product> {
    if (!this.db) throw new Error('Database not initialized');
    
    const now = new Date().toISOString();
    const result = await this.db.runAsync(
      `INSERT INTO products (name, quantity, price, image, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?);`,
      [name, quantity, price, image || null, now, now]
    );

    const newProduct = await this.db.getFirstAsync<Product>(
      `SELECT * FROM products WHERE id = ?;`,
      [result.lastInsertRowId]
    );

    return newProduct!;
  }

  static async getAllProducts(): Promise<Product[]> {
    if (!this.db) throw new Error('Database not initialized');
    
    const products = await this.db.getAllAsync<Product>(
      `SELECT * FROM products ORDER BY createdAt DESC;`
    );
    return products;
  }

  static async updateProduct(
    id: number,
    name: string,
    quantity: number,
    price: number,
    image?: string
  ): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');
    
    const now = new Date().toISOString();
    await this.db.runAsync(
      `UPDATE products 
       SET name = ?, quantity = ?, price = ?, image = ?, updatedAt = ?
       WHERE id = ?;`,
      [name, quantity, price, image || null, now, id]
    );
  }

  static async deleteProduct(id: number): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');
    await this.db.runAsync(`DELETE FROM products WHERE id = ?;`, [id]);
  }

  static async searchProducts(query: string): Promise<Product[]> {
    if (!this.db) throw new Error('Database not initialized');
    
    const products = await this.db.getAllAsync<Product>(
      `SELECT * FROM products
       WHERE name LIKE ? OR CAST(quantity AS TEXT) LIKE ? OR CAST(price AS TEXT) LIKE ?
       ORDER BY createdAt DESC;`,
      [`%${query}%`, `%${query}%`, `%${query}%`]
    );
    return products;
  }

  static async getProductCount(): Promise<number> {
    if (!this.db) throw new Error('Database not initialized');
    
    const result = await this.db.getFirstAsync<{ count: number }>(
      `SELECT COUNT(*) as count FROM products;`
    );
    return result?.count || 0;
  }

  static async getTotalItems(): Promise<number> {
    if (!this.db) throw new Error('Database not initialized');
    
    const result = await this.db.getFirstAsync<{ total: number }>(
      `SELECT SUM(quantity) as total FROM products;`
    );
    return result?.total || 0;
  }
}



// ==================== IMAGE PICKER MODAL ====================
const ImagePickerModal: React.FC<{
  visible: boolean;
  onClose: () => void;
  onImageSelected: (uri: string) => void;
  theme: typeof themes.light;
}> = ({ visible, onClose, onImageSelected, theme }) => {
  const handleCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Camera permission is required');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0].uri) {
      onImageSelected(result.assets[0].uri);
      onClose();
    }
  };

  const handleGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Gallery permission is required');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0].uri) {
      onImageSelected(result.assets[0].uri);
      onClose();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={[styles.imagePickerModal, { backgroundColor: theme.card }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Add Image</Text>
            <TouchableOpacity onPress={onClose}>
              <Feather name="x" size={24} color={theme.textLight} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.imageOption, { borderColor: theme.border }]}
            onPress={handleCamera}
          >
            <Feather name="camera" size={40} color={theme.primary} />
            <Text style={[styles.imageOptionTitle, { color: theme.text }]}>
              Capture Photo
            </Text>
            <Text style={[styles.imageOptionSub, { color: theme.textLight }]}>
              Take a new photo
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.imageOption, { borderColor: theme.border }]}
            onPress={handleGallery}
          >
            <Feather name="image" size={40} color={theme.primary} />
            <Text style={[styles.imageOptionTitle, { color: theme.text }]}>
              Choose from Gallery
            </Text>
            <Text style={[styles.imageOptionSub, { color: theme.textLight }]}>
              Select existing photo
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

// ==================== PRODUCT FORM MODAL ====================
const ProductForm: React.FC<{
  visible: boolean;
  product?: Product;
  onClose: () => void;
  onSave: (name: string, qty: number, price: number, img?: string) => void;
  theme: typeof themes.light;
}> = ({ visible, product, onClose, onSave, theme }) => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (product) {
      setName(product.name);
      setQuantity(product.quantity.toString());
      setPrice(product.price.toString());
      setImage(product.image || '');
    } else {
      setName('');
      setQuantity('');
      setPrice('');
      setImage('');
    }
    setErrors({});
  }, [product, visible]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Name required';
    if (!quantity || isNaN(Number(quantity)) || Number(quantity) < 0) {
      errs.quantity = 'Valid quantity required';
    }
    if (!price || isNaN(Number(price)) || Number(price) < 0) {
      errs.price = 'Valid price required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSave(name.trim(), Number(quantity), Number(price), image || undefined);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={[styles.formModal, { backgroundColor: theme.card }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>
              {product ? 'Edit Product' : 'Add Product'}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Feather name="x" size={24} color={theme.textLight} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {image ? (
              <View style={styles.imagePreview}>
                <Image source={{ uri: image }} style={styles.previewImg} />
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => setImage('')}
                >
                  <Feather name="trash-2" size={16} color="#FFF" />
                </TouchableOpacity>
              </View>
            ) : null}

            <TouchableOpacity
              style={[styles.addImageBtn, { backgroundColor: theme.primary }]}
              onPress={() => setShowImagePicker(true)}
            >
              <Feather name="camera" size={20} color="#FFF" />
              <Text style={styles.addImageText}>
                {image ? 'Change Image' : 'Add Image'}
              </Text>
            </TouchableOpacity>

            <View style={styles.formGroup}>
              <Text style={[styles.label, { color: theme.text }]}>Product Name *</Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.card,
                    color: theme.text,
                    borderColor: errors.name ? theme.danger : theme.border,
                  },
                ]}
                value={name}
                onChangeText={setName}
                placeholder="Enter product name"
                placeholderTextColor={theme.textLight}
              />
              {errors.name && <Text style={styles.error}>{errors.name}</Text>}
            </View>

            <View style={styles.row}>
              <View style={[styles.formGroup, styles.half]}>
                <Text style={[styles.label, { color: theme.text }]}>Quantity *</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.card,
                      color: theme.text,
                      borderColor: errors.quantity ? theme.danger : theme.border,
                    },
                  ]}
                  value={quantity}
                  onChangeText={setQuantity}
                  placeholder="0"
                  placeholderTextColor={theme.textLight}
                  keyboardType="numeric"
                />
                {errors.quantity && <Text style={styles.error}>{errors.quantity}</Text>}
              </View>

              <View style={[styles.formGroup, styles.half]}>
                <Text style={[styles.label, { color: theme.text }]}>Price (₦) *</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.card,
                      color: theme.text,
                      borderColor: errors.price ? theme.danger : theme.border,
                    },
                  ]}
                  value={price}
                  onChangeText={setPrice}
                  placeholder="0.00"
                  placeholderTextColor={theme.textLight}
                  keyboardType="decimal-pad"
                />
                {errors.price && <Text style={styles.error}>{errors.price}</Text>}
              </View>
            </View>

            <View style={styles.formActions}>
              <TouchableOpacity
                style={[styles.cancelBtn, { borderColor: theme.border }]}
                onPress={onClose}
              >
                <Text style={[styles.cancelText, { color: theme.text }]}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.submitBtn, { backgroundColor: theme.primary }]}
                onPress={handleSubmit}
              >
                <Text style={styles.submitText}>
                  {product ? 'Update' : 'Add'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          <ImagePickerModal
            visible={showImagePicker}
            onClose={() => setShowImagePicker(false)}
            onImageSelected={setImage}
            theme={theme}
          />
        </View>
      </View>
    </Modal>
  );
};

// ==================== PRODUCT CARD ====================
// const ProductCard: React.FC<{
//   product: Product;
//   onEdit: () => void;
//   onDelete: () => void;
//   theme: typeof themes.light;
// }> = ({ product, onEdit, onDelete, theme }) => {
//   return (
//     <View style={[styles.card, { backgroundColor: theme.card }]}>
//       {product.image ? (
//         <Image source={{ uri: product.image }} style={styles.cardImg} />
//       ) : (
//         <View style={styles.cardImgPlaceholder}>
//           <Feather name="package" size={48} color="#FFF" />
//         </View>
//       )}

//       <View style={styles.cardContent}>
//         <Text style={[styles.cardTitle, { color: theme.text }]} numberOfLines={1}>
//           {product.name}
//         </Text>

//         <View style={styles.cardStats}>
//           <View style={[styles.stat, { backgroundColor: theme.bg }]}>
//             <Text style={[styles.statLabel, { color: theme.textLight }]}>Qty</Text>
//             <Text style={[styles.statValue, { color: theme.text }]}>
//               {product.quantity}
//             </Text>
//           </View>

//           <View style={[styles.stat, { backgroundColor: theme.bg }]}>
//             <Text style={[styles.statLabel, { color: theme.textLight }]}>Price</Text>
//             <Text style={[styles.statValue, { color: theme.text }]}>
//               ${product.price.toFixed(2)}
//             </Text>
//           </View>
//         </View>

//         <View style={styles.cardActions}>
//           <TouchableOpacity
//             style={[styles.editBtn, { backgroundColor: theme.primary }]}
//             onPress={onEdit}
//           >
//             <Feather name="edit-3" size={16} color="#FFF" />
//             <Text style={styles.btnText}>Edit</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={[styles.deleteBtn, { backgroundColor: theme.danger }]}
//             onPress={onDelete}
//           >
//             <Feather name="trash-2" size={16} color="#FFF" />
//             <Text style={styles.btnText}>Delete</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//   );
// };

const ProductCard: React.FC<{
  product: Product;
  onEdit: () => void;
  onDelete: () => void;
  theme: typeof themes.light;
}> = ({ product, onEdit, onDelete, theme }) => {
  return (
    <View style={[styles.card, { backgroundColor: theme.card }]}>
      {/* Left Image Section */}
      <View style={styles.imageContainer}>
        {product.image ? (
          <Image source={{ uri: product.image }} style={styles.cardImg} />
        ) : (
          <View style={styles.cardImgPlaceholder}>
            <Feather name="package" size={32} color="#FFF" />
          </View>
        )}
      </View>

      {/* Right Content Section */}
      <View style={styles.cardContent}>
        <Text style={[styles.cardTitle, { color: theme.text }]} numberOfLines={1}>
          {product.name}
        </Text>

        <View style={styles.cardStats}>
          <View style={[styles.stat]}>
            <Text style={[styles.statLabel, { color: theme.text }]}>Product Qty - </Text>
            <Text style={[styles.statValue, { color: theme.text }]}>{product.quantity}</Text>
          </View>

          <View style={[styles.stat]}>
            <Text style={[styles.statLabel, { color: theme.text }]}>Price - </Text>
            <Text style={[styles.statValue, { color: theme.text }]}>
              ₦{product.price.toFixed(2)}
            </Text>
          </View>
        </View>

        <View style={styles.cardActions}>
          <TouchableOpacity style={[styles.editBtn ]} onPress={onEdit} >
            <Feather name="edit-3" size={16} color = {theme.primary} />
            <Text style={[styles.statLabel, { color: theme.primary }]}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.deleteBtn ]} onPress={onDelete} >
            <Feather name="trash-2" size={16} color = {theme.danger} />
              <Text style={[styles.statLabel, { color: theme.danger }]}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};


// ==================== MAIN APP ====================
export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | undefined>();
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  const { theme } = useTheme();

  useEffect(() => {
    initApp();
  }, []);

  useEffect(() => {
    handleSearch();
  }, [search, products]);

  const initApp = async () => {
    try {
      await DatabaseManager.init();
      await loadData();
    } catch (err) {
      console.error('Init error:', err);
      Alert.alert('Error', 'Failed to initialize app');
    }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const prods = await DatabaseManager.getAllProducts();
      const count = await DatabaseManager.getProductCount();
      const items = await DatabaseManager.getTotalItems();
      setProducts(prods);
      setTotalCount(count);
      setTotalItems(items);
    } catch (err) {
      console.error('Load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!search.trim()) {
      setFiltered(products);
    } else {
      try {
        const results = await DatabaseManager.searchProducts(search);
        setFiltered(results);
      } catch (err) {
        console.error('Search error:', err);
        setFiltered([]);
      }
    }
  };

  const handleAdd = async (name: string, qty: number, price: number, img?: string) => {
    try {
      await DatabaseManager.createProduct(name, qty, price, img);
      await loadData();
      setShowForm(false);
      Alert.alert('Product added!');
    } catch (err) {
      console.error('Add error:', err);
      Alert.alert('Error', 'Failed to add product');
    }
  };

  const handleUpdate = async (name: string, qty: number, price: number, img?: string) => {
    if (!editing) return;
    try {
      await DatabaseManager.updateProduct(editing.id, name, qty, price, img);
      await loadData();
      setEditing(undefined);
      setShowForm(false);
      Alert.alert('Success', 'Product updated!');
    } catch (err) {
      console.error('Update error:', err);
      Alert.alert('Error', 'Failed to update product');
    }
  };

  const handleDelete = (id: number) => {
    Alert.alert('Delete Product', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await DatabaseManager.deleteProduct(id);
            await loadData();

            Alert.alert('Product deleted!');
          } catch (err) {
            console.error('Delete error:', err);
            Alert.alert('Error', 'Failed to delete product');
          }
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar backgroundColor={theme.card}/>

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.card }]}>
        <View style={styles.headerTop}>
          <View style={styles.headerLeft}>
            <View style={styles.logo}>
              <Feather name="package" size={24} color="#FFF" />
            </View>
            <View>
              <Text style={[styles.headerTitle, { color: theme.text }]}>
                Store Keeper
              </Text>
              <Text style={[styles.headerSub, { color: theme.textLight }]}>
                Wth SQLite Inventory
              </Text>
            </View>
          </View>

        </View>

        {/* Statistics */}
        <View style={styles.stats}>
          <View style={[styles.statCard, { backgroundColor: theme.bg }]}>
            <Text style={[styles.statCardLabel, { color: theme.textLight }]}> Products </Text>
            <Text style={[styles.statCardValue, { color: theme.text }]}>{totalCount}</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: theme.bg }]}>
            <Text style={[styles.statCardLabel, { color: theme.textLight }]}> Total Items Quantity</Text>
            <Text style={[styles.statCardValue, { color: theme.text }]}>{totalItems} </Text>
          </View>
        </View>

        {/* Search */}
        <View style={[styles.searchBar, { backgroundColor: theme.bg }]}>
          <Feather name="search" size={20} color={theme.textLight} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search products..."
            placeholderTextColor={theme.textLight}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {/* Content */}
      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={[styles.loadingText, { color: theme.textLight }]}>
            Loading from SQLite...
          </Text>
        </View>
      ) : filtered.length === 0 ? (
        <View style={styles.empty}>
          <Feather name="package" size={64} color={theme.textLight} />
          <Text style={[styles.emptyTitle, { color: theme.text }]}>
            {search ? 'No results' : 'No products yet'}
          </Text>
          <Text style={[styles.emptySub, { color: theme.textLight }]}>
            {search ? 'Try different keywords' : 'Add your first product'}
          </Text>
          {!search && (
            <TouchableOpacity
              style={[styles.emptyBtn, { backgroundColor: theme.primary }]}
              onPress={() => setShowForm(true)}
            >
              <Feather name="plus" size={20} color="#FFF" />
              <Text style={styles.emptyBtnText}>Add First Product</Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <ScrollView
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={() => {
                setEditing(product);
                setShowForm(true);
              }}
              onDelete={() => handleDelete(product.id)}
              theme={theme}
            />
          ))}
        </ScrollView>
      )}

      {/* FAB */}
      {!showForm && (
        <TouchableOpacity
          style={[styles.fab, { backgroundColor: theme.primary }]}
          onPress={() => {
            setEditing(undefined);
            setShowForm(true);
          }}
        >
          <Feather name="plus" size={28} color="#FFF" />
        </TouchableOpacity>
      )}

      {/* Form Modal */}
      <ProductForm
        visible={showForm}
        product={editing}
        onClose={() => {
          setShowForm(false);
          setEditing(undefined);
        }}
        onSave={editing ? handleUpdate : handleAdd}
        theme={theme}
      />
    </View>
  );
}

