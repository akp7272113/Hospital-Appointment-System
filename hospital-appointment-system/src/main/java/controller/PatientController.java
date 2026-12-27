package com.hospital.appointment.controller;

import com.hospital.appointment.entity.Patient;
import com.hospital.appointment.service.PatientService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    // POST - Register Patient
    @PostMapping("/register")
    public ResponseEntity<Patient> registerPatient(
            @Valid @RequestBody Patient patient) {

        Patient savedPatient =
                patientService.registerPatient(patient);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedPatient);
    }

    // GET - Get All Patients
    @GetMapping
    public ResponseEntity<List<Patient>> getAllPatients() {

        List<Patient> patients =
                patientService.getAllPatients();

        return ResponseEntity.ok(patients);
    }

    // GET - Get Patient By ID
    @GetMapping("/{id}")
    public ResponseEntity<Patient> getPatientById(
            @PathVariable Long id) {

        Patient patient =
                patientService.getPatientById(id);

        return ResponseEntity.ok(patient);
    }

    // PUT - Update Complete Patient
    @PutMapping("/{id}")
    public ResponseEntity<Patient> updatePatient(
            @PathVariable Long id,
            @Valid @RequestBody Patient patient) {

        Patient updatedPatient =
                patientService.updatePatient(id, patient);

        return ResponseEntity.ok(updatedPatient);
    }

    // PATCH - Update Selected Patient Details
    @PatchMapping("/{id}")
    public ResponseEntity<Patient> patchPatient(
            @PathVariable Long id,
            @RequestBody Patient patient) {

        Patient updatedPatient =
                patientService.patchPatient(id, patient);

        return ResponseEntity.ok(updatedPatient);
    }

    // DELETE - Delete Patient
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePatient(
            @PathVariable Long id) {

        patientService.deletePatient(id);

        return ResponseEntity.noContent().build();
    }
}