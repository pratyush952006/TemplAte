/**
 * Additional Framework Generators:
 * - Go Gin REST API
 * - C++ Competitive Programming / CMake
 * - Java Spring Boot 3
 */

function generateGoGinProject(options = {}) {
  const { projectName = 'go-gin-api' } = options;
  return [
    {
      path: 'go.mod',
      language: 'plaintext',
      content: `module ${projectName}\n\ngo 1.22\n\nrequire github.com/gin-gonic/gin v1.9.1\n`
    },
    {
      path: 'main.go',
      language: 'go',
      content: `package main

import (
\t"net/http"
\t"github.com/gin-gonic/gin"
)

func main() {
\tr := gin.Default()

\tr.GET("/health", func(c *gin.Context) {
\t\tc.JSON(http.StatusOK, gin.H{
\t\t\t"status":  "healthy",
\t\t\t"service": "${projectName}",
\t\t})
\t})

\tapi := r.Group("/api/v1")
\t{
\t\tapi.GET("/ping", func(c *gin.Context) {
\t\t\tc.JSON(http.StatusOK, gin.H{"message": "pong"})
\t\t})
\t}

\tr.Run(":8080")
}
`
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${projectName}\n\nHigh performance Go Gin microservice starter.\n\n\`\`\`bash\ngo run main.go\n\`\`\`\n`
    }
  ];
}

function generateCppProject(options = {}) {
  const { projectName = 'cpp-template' } = options;
  return [
    {
      path: 'CMakeLists.txt',
      language: 'cmake',
      content: `cmake_minimum_required(VERSION 3.16)
project(${projectName} CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_executable(solution src/main.cpp)
target_include_directories(solution PRIVATE include)
`
    },
    {
      path: 'include/template.hpp',
      language: 'cpp',
      content: `#pragma once
#include <iostream>
#include <vector>
#include <string>
#include <algorithm>

inline void fast_io() {
    std::ios_base::sync_with_stdio(false);
    std::cin.tie(NULL);
}
`
    },
    {
      path: 'src/main.cpp',
      language: 'cpp',
      content: `#include "template.hpp"

int main() {
    fast_io();
    std::cout << "templAte C++ Skeleton Ready!" << std::endl;
    return 0;
}
`
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${projectName}\n\nModern C++20 Project with CMake.\n\n\`\`\`bash\nmkdir build && cd build\ncmake ..\ncmake --build .\n./solution\n\`\`\`\n`
    }
  ];
}

function generateSpringBootProject(options = {}) {
  const { projectName = 'spring-boot-api' } = options;
  return [
    {
      path: 'pom.xml',
      language: 'xml',
      content: `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.4</version>
        <relativePath/>
    </parent>
    <groupId>com.template</groupId>
    <artifactId>${projectName}</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <name>${projectName}</name>
    <description>Enterprise Spring Boot 3 starter</description>
    <properties>
        <java.version>17</java.version>
    </properties>
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
    </dependencies>
</project>
`
    },
    {
      path: 'src/main/java/com/template/Application.java',
      language: 'java',
      content: `package com.template;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class Application {

    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }

    @GetMapping("/health")
    public String health() {
        return "{\\"status\\":\\"UP\\",\\"service\\":\\"${projectName}\\"}";
    }
}
`
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${projectName}\n\nSpring Boot 3 REST starter.\n\n\`\`\`bash\n./mvnw spring-boot:run\n\`\`\`\n`
    }
  ];
}

module.exports = {
  generateGoGinProject,
  generateCppProject,
  generateSpringBootProject
};
