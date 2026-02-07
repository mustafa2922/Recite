import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

// ============================================
// STEP 1: Define what an Ayah looks like
// ============================================
interface AyahAttributes {
  id: number;
  surahId: number;        // Foreign key to surahs table
  ayahNumber: number;     // 1, 2, 3... (verse number)
  textArabic: string;     // Arabic text
  textUthmani: string;    // Uthmani script
  pageNumber?: number;    // Optional: Mushaf page
  juzNumber?: number | null;     // Optional: Juz number
  createdAt?: Date;
  updatedAt?: Date;
}

// ============================================
// STEP 2: Define what's optional when creating
// ============================================
// When creating new ayah, we don't provide 'id' 
// (database auto-generates it)
interface AyahCreationAttributes 
  extends Optional<AyahAttributes, 'id' | 'pageNumber' | 'juzNumber'> {}

// ============================================
// STEP 3: Create the Model Class
// ============================================
class Ayah extends Model<AyahAttributes, AyahCreationAttributes> 
  implements AyahAttributes {
  
  // These properties match our database columns
  public id!: number;
  public surahId!: number;
  public ayahNumber!: number;
  public textArabic!: string;
  public textUthmani!: string;
  public pageNumber?: number;
  public juzNumber?: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// ============================================
// STEP 4: Initialize Model (Connect to Database)
// ============================================
Ayah.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    
    // Foreign key to surahs table
    surahId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'surah_id',  // Maps to snake_case column in database
    },
    
    ayahNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'ayah_number',
    },
    
    textArabic: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'text_arabic',
    },
    
    textUthmani: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'text_uthmani',
    },
    
    pageNumber: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'page_number',
    },
    
    juzNumber: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'juz_number',
    },
  },
  {
    sequelize,
    tableName: 'ayahs',
    timestamps: true,
    underscored: true,  // Converts camelCase to snake_case automatically
  }
);

export default Ayah;