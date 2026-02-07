import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

// ============================================
// Define Word structure
// ============================================
interface WordAttributes {
  id: number;
  ayahId: number;           // Which ayah does this word belong to?
  wordPosition: number;     // 1st, 2nd, 3rd word in the ayah
  textArabic: string;
  textUthmani: string;
  transliteration?: string; // How to pronounce (e.g., "Bismillah")
  translationEn?: string;   // English meaning
  audioStartTime?: number;  // When word starts (milliseconds)
  audioEndTime?: number;    // When word ends (milliseconds)
  createdAt?: Date;
  updatedAt?: Date;
}

interface WordCreationAttributes 
  extends Optional<WordAttributes, 
    'id' | 'transliteration' | 'translationEn' | 'audioStartTime' | 'audioEndTime'> {}

class Word extends Model<WordAttributes, WordCreationAttributes> 
  implements WordAttributes {
  
  public id!: number;
  public ayahId!: number;
  public wordPosition!: number;
  public textArabic!: string;
  public textUthmani!: string;
  public transliteration?: string;
  public translationEn?: string;
  public audioStartTime?: number;
  public audioEndTime?: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Word.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    
    ayahId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'ayah_id',
    },
    
    wordPosition: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'word_position',
    },
    
    textArabic: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'text_arabic',
    },
    
    textUthmani: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'text_uthmani',
    },
    
    transliteration: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    
    translationEn: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'translation_en',
    },
    
    // ============================================
    // Audio timing fields (CRITICAL for word sync)
    // ============================================
    audioStartTime: {
      type: DataTypes.DECIMAL(10, 3),
      allowNull: true,
      field: 'audio_start_time',
    },
    
    audioEndTime: {
      type: DataTypes.DECIMAL(10, 3),
      allowNull: true,
      field: 'audio_end_time',
    },
  },
  {
    sequelize,
    tableName: 'words',
    timestamps: true,
    underscored: true,
  }
);

export default Word;