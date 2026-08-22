package com.omraj.services;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.omraj.dto.LoginRequest;
import com.omraj.dto.LoginResponse;
import com.omraj.entities.Admin;
import com.omraj.entities.Customer;
import com.omraj.entities.Vendor;
import com.omraj.repositories.AdminRepository;
import com.omraj.repositories.CustomerRepository;
import com.omraj.repositories.VendorRepository;
import com.omraj.security.JwtService;

@Service
public class AuthService {

    private final AdminRepository adminRepository;
    private final VendorRepository vendorRepository;
    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            AdminRepository adminRepository,
            VendorRepository vendorRepository,
            CustomerRepository customerRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {
        this.adminRepository = adminRepository;
        this.vendorRepository = vendorRepository;
        this.customerRepository = customerRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public LoginResponse login(LoginRequest request) {
        String role = request.role().trim().toUpperCase();

        return switch (role) {
            case "ADMIN" -> loginAdmin(request);
            case "VENDOR" -> loginVendor(request);
            case "CUSTOMER" -> loginCustomer(request);
            default -> throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid account type");
        };
    }

    private LoginResponse loginAdmin(LoginRequest request) {
        Admin admin = adminRepository.findByEmail(request.email().trim().toLowerCase())
                .orElseThrow(() -> unauthorized());

        checkPassword(request.password(), admin.getPassword());

        String token = jwtService.generateToken(admin.getId(), admin.getEmail(), "ADMIN");
        return new LoginResponse(token, admin.getId(), "ADMIN", admin.getName(), admin.getEmail());
    }

    private LoginResponse loginVendor(LoginRequest request) {
        Vendor vendor = vendorRepository.findByEmail(request.email().trim().toLowerCase())
                .orElseThrow(() -> unauthorized());

        checkPassword(request.password(), vendor.getPassword());

        if (!vendor.isApproved() || !"APPROVED".equalsIgnoreCase(vendor.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Vendor account is not approved/verified by the administrator");
        }

        String token = jwtService.generateToken(vendor.getId(), vendor.getEmail(), "VENDOR");
        return new LoginResponse(token, vendor.getId(), "VENDOR", vendor.getOwnerName(), vendor.getEmail());
    }

    private LoginResponse loginCustomer(LoginRequest request) {
        Customer customer = customerRepository.findByEmail(request.email().trim().toLowerCase())
                .orElseThrow(() -> unauthorized());

        checkPassword(request.password(), customer.getPassword());

        String token = jwtService.generateToken(customer.getId(), customer.getEmail(), "CUSTOMER");
        return new LoginResponse(token, customer.getId(), "CUSTOMER", customer.getName(), customer.getEmail());
    }

    private void checkPassword(String raw, String encoded) {
        if (encoded == null || !passwordEncoder.matches(raw, encoded)) {
            throw unauthorized();
        }
    }

    private ResponseStatusException unauthorized() {
        return new ResponseStatusException(
                HttpStatus.UNAUTHORIZED, "Invalid email or password");
    }
}
