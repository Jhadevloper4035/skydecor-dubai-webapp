'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('QRCodes', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      productCode: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      productName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      category: {
        type: Sequelize.STRING,
        allowNull: false
      },
      subcategory: {
        type: Sequelize.STRING,
        allowNull: false
      },
      productType: {
        type: Sequelize.STRING,
        allowNull: false
      },
      qrCodeImage: {
        type: Sequelize.STRING,
        allowNull: false
      },
      linkInQrCode: {
        type: Sequelize.STRING,
        allowNull: false
      },
      productPdfPath: {
        type: Sequelize.STRING,
        allowNull: false
      },
      productImageUrl: {
        type: Sequelize.STRING,
        allowNull: false
      },
      scanCount: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      status: {
        type: Sequelize.ENUM('active', 'inactive', 'pending'),
        allowNull: false,
        defaultValue: 'active'
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });

    await queryInterface.addIndex('QRCodes', ['category']);
    await queryInterface.addIndex('QRCodes', ['status']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('QRCodes');
  }
};