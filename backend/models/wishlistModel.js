const { DataTypes } = require("sequelize");
const { sequelize } = require("../database/database");

const Wishlist = sequelize.define(
    "Wishlist",
    {
        wishlist_id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        product_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        tableName: "wishlist",
        timestamps: true,
    }
);

Wishlist.belongsTo(Product, {
    foreignKey: "product_id",
});
module.exports = Wishlist;
