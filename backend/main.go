package main

import (
	"fmt"
	"log"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

type Mahasiswa struct {
	ID    uint   `json:"id" gorm:"primaryKey"`
	Nama  string `json:"nama"`
	NIM   string `json:"nim" gorm:"unique"`
	Email string `json:"email"`
}

func initDB() *gorm.DB {
	host := os.Getenv("DB_HOST")
	user := os.Getenv("DB_USER")
	password := os.Getenv("DB_PASSWORD")
	dbname := os.Getenv("DB_NAME")
	portStr := os.Getenv("DB_PORT")

	dsn := fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=disable TimeZone=Asia/Jakarta",
		host, user, password, dbname, portStr)

	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}

	err = db.AutoMigrate(&Mahasiswa{})
	if err != nil {
		log.Fatalf("Failed to migrate database: %v", err)
	}

	return db
}

func main() {
	db := initDB()
	r := gin.Default()

	r.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, accept, origin, Cache-Control, X-Requested-With")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT, DELETE")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}

		c.Next()
	})

	r.GET("/api/ping", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"message": "pong"})
	})

	r.GET("/api/mahasiswa", func(c *gin.Context) {
		var mhs []Mahasiswa
		db.Find(&mhs)
		c.JSON(http.StatusOK, mhs)
	})

	r.POST("/api/mahasiswa", func(c *gin.Context) {
		var input Mahasiswa
		if err := c.ShouldBindJSON(&input); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}
		db.Create(&input)
		c.JSON(http.StatusOK, input)
	})

	r.DELETE("/api/mahasiswa/:id", func(c *gin.Context) {
		id := c.Param("id")
		db.Delete(&Mahasiswa{}, id)
		c.JSON(http.StatusOK, gin.H{"message": "deleted"})
	})

	log.Println("Server running on port 8080")
	r.Run(":8080")
}
