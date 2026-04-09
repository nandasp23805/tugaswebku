FROM golang:1.22-alpine

WORKDIR /app

# Install Compile Daemon for hot reload
RUN go install github.com/githubnemo/CompileDaemon@latest

# The source code is mounted at /app
# We will run CompileDaemon
CMD go mod tidy && go get github.com/gin-gonic/gin gorm.io/gorm gorm.io/driver/postgres && CompileDaemon --build="go build -o main main.go" --command=./main
