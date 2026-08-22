package com.omraj.controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.omraj.entities.Vendor;
import com.omraj.services.VendorService;

@RestController
@RequestMapping("/api/vendors")
@CrossOrigin("*")
public class VendorController {

    private final VendorService vendorService;

    public VendorController(VendorService vendorService) {
        this.vendorService = vendorService;
    }

    // Vendor Registration
    @PostMapping("/register")
    public ResponseEntity<Vendor> register(
            @RequestBody Vendor vendor) {

        return ResponseEntity.ok(
                vendorService.registerVendor(vendor)
        );
    }

    // Get all vendors
    @GetMapping
    public ResponseEntity<List<Vendor>> getAllVendors() {

        return ResponseEntity.ok(
                vendorService.getAllVendors()
        );
    }

    // Get vendor by ID
    @GetMapping("/{id}")
    public ResponseEntity<Vendor> getVendor(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                vendorService.getVendorById(id)
        );
    }

    // Update vendor
    @PutMapping("/{id}")
    public ResponseEntity<Vendor> updateVendor(
            @PathVariable Long id,
            @RequestBody Vendor vendor) {

        return ResponseEntity.ok(
                vendorService.updateVendor(id, vendor)
        );
    }

    // Delete vendor
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteVendor(
            @PathVariable Long id) {

        vendorService.deleteVendor(id);

        return ResponseEntity.ok(
                "Vendor deleted successfully"
        );
    }

    // Get approved vendors
    @GetMapping("/approved")
    public ResponseEntity<List<Vendor>> getApprovedVendors() {

        return ResponseEntity.ok(
                vendorService.getApprovedVendors()
        );
    }

    // Get pending vendors
    @GetMapping("/pending")
    public ResponseEntity<List<Vendor>> getPendingVendors() {

        return ResponseEntity.ok(
                vendorService.getPendingVendors()
        );
    }

    // Search by city
    @GetMapping("/city/{city}")
    public ResponseEntity<List<Vendor>> searchByCity(
            @PathVariable String city) {

        return ResponseEntity.ok(
                vendorService.searchByCity(city)
        );
    }
}