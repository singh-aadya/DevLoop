package com.aadya.agri_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class AgriBackendApplication {

    public static void main(String[] args) {
        System.setProperty("server.port", "8081"); // FORCE PORT
        SpringApplication.run(AgriBackendApplication.class, args);
    }
}
