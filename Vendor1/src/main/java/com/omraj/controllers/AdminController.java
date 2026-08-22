package com.omraj.controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.omraj.entities.Vendor;
import com.omraj.services.VendorService;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final VendorService vendorService;

    public AdminController(VendorService vendorService) {
        this.vendorService = vendorService;
    }

    @GetMapping("/vendors")
    public ResponseEntity<List<Vendor>> getAllVendors() {

        return ResponseEntity.ok(
                vendorService.getAllVendors()
        );
    }

    @GetMapping("/vendors/pending")
    public ResponseEntity<List<Vendor>> getPendingVendors() {

        return ResponseEntity.ok(
                vendorService.getPendingVendors()
        );
    }

    @PutMapping("/vendors/{id}/approve")
    public ResponseEntity<Vendor> approveVendor(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                vendorService.approveVendor(id)
        );
    }

    @PutMapping("/vendors/{id}/reject")
    public ResponseEntity<Vendor> rejectVendor(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                vendorService.rejectVendor(id)
        );
    }

    @DeleteMapping("/vendors/{id}")
    public ResponseEntity<String> deleteVendor(
            @PathVariable Long id) {

        vendorService.deleteVendor(id);

        return ResponseEntity.ok(
                "Vendor deleted successfully"
        );
    }
}