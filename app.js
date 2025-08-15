const { Sequelize, DataTypes } = require('sequelize');

// Capitalize Sequelize when creating an instance
const sequelize = new Sequelize('democlass', 'root', 'Pavan@0310', {
    host: 'localhost',
    dialect: 'mysql'
});

async function main() {
    try {
        await sequelize.authenticate();
        console.log('DB connected');

        // Define the model correctly
        const Book = sequelize.define('Book', {
            title: {
                type: DataTypes.STRING,
                allowNull: false
            },
            author: {
                type: DataTypes.STRING,
                allowNull: false
            },
            releaseDate: {
                type: DataTypes.DATEONLY,
                allowNull: false
            },
            subject: {
                type: DataTypes.INTEGER,
                allowNull: false
            }
        });

        // Sync the model with the database
        await Book.sync({ force: true }); // Optional: force true drops table if exists
        console.log('Book model synced');

    } catch (error) {
        console.error('Error connecting to the database:', error);
    }
}

main();
