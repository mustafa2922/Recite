import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface SurahAttributes {
  id: number;
  number: number;
  nameArabic: string;
  nameEnglish: string;
  nameTransliteration: string;
  revelationType: 'Meccan' | 'Medinan';
  totalAyahs: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface SurahCreationAttributes extends Optional<SurahAttributes, 'id'> {}

class Surah extends Model<SurahAttributes, SurahCreationAttributes> 
  implements SurahAttributes {
  
  public id!: number;
  public number!: number;
  public nameArabic!: string;
  public nameEnglish!: string;
  public nameTransliteration!: string;
  public revelationType!: 'Meccan' | 'Medinan';
  public totalAyahs!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Surah.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    number: {
      type: DataTypes.INTEGER,
      unique: true,
      allowNull: false,
    },
    nameArabic: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'name_arabic',
    },
    nameEnglish: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'name_english',
    },
    nameTransliteration: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'name_transliteration',
    },
    revelationType: {
      type: DataTypes.ENUM('Meccan', 'Medinan'),
      allowNull: false,
      field: 'revelation_type',
    },
    totalAyahs: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'total_ayahs',
    },
  },
  {
    sequelize,
    tableName: 'surahs',
    timestamps: true,
    underscored: true,
  }
);


export default Surah;