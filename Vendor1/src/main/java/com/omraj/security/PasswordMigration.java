package com.omraj.security;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.omraj.repositories.AdminRepository;
import com.omraj.repositories.CustomerRepository;
import com.omraj.repositories.VendorRepository;

@Configuration
public class PasswordMigration {

    @Bean
    CommandLineRunner migrateExistingPasswords(
            AdminRepository adminRepository,
            VendorRepository vendorRepository,
            CustomerRepository customerRepository,
            PasswordEncoder encoder) {

        return args -> {
            adminRepository.findAll().forEach(admin -> {
                if (isPlainText(admin.getPassword())) {
                    admin.setPassword(encoder.encode(admin.getPassword()));
                    adminRepository.save(admin);
                }
            });

            vendorRepository.findAll().forEach(vendor -> {
                if (isPlainText(vendor.getPassword())) {
                    vendor.setPassword(encoder.encode(vendor.getPassword()));
                    vendorRepository.save(vendor);
                }
            });

            customerRepository.findAll().forEach(customer -> {
                if (isPlainText(customer.getPassword())) {
                    customer.setPassword(encoder.encode(customer.getPassword()));
                    customerRepository.save(customer);
                }
            });
        };
    }

    private boolean isPlainText(String password) {
        return password != null && !password.isBlank()
                && !(password.startsWith("$2a$")
                || password.startsWith("$2b$")
                || password.startsWith("$2y$"));
    }
}
