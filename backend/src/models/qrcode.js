'use strict';

const {
  Model
} = require('sequelize');


module.exports = (sequelize, DataTypes) => {
  class QRCode extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  QRCode.init({

    id: {

      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    productCode: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    productName: {
      type: DataTypes.STRING,
      allowNull: false,
      set(value) {
        this.setDataValue("productName", value.trim())
      }
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
      set(value) {
        this.setDataValue("category" , value.trim())
      }

    },
    subcategory: {
      type: DataTypes.STRING,
      allowNull: false,
       set(value) {
        this.setDataValue("subcategory" , value.trim())
      }
    },
    productType: {
      type: DataTypes.STRING,
      allowNull: false,
       set(value) {
        this.setDataValue("productType" , value.trim())
      }
    },
    qrCodeImage: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isUrl: true
      }
    },
    linkInQrCode: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isUrl: true
      }
    },
    productPdfPath: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isUrl: true
      }
    },
    productImageUrl: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isUrl: true
      }
    },
    scanCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive', 'pending'),
      allowNull: false,
      defaultValue: "active"
    }

  }, {
    sequelize,
    modelName: 'QRCode',
    tableName: 'QRCodes',
    timestamps: true,

    indexes: [
      { unique: true, fields: ['productCode'] },
      { fields: ['category'] },
      { fields: ['status'] }
    ]

  });
  return QRCode;
};