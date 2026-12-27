package com.hospital.appointment.service;

import com.hospital.appointment.entity.Patient;
import com.hospital.appointment.repository.PatientRepository;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.ConstraintViolationException;
import jakarta.validation.Validator;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Set;

@Service
public class PatientService {

    private final PatientRepository patientRepository;
    private final Validator validator;

    public PatientService(PatientRepository patientRepository,
                          Validator validator) {
        this.patientRepository = patientRepository;
        this.validator = validator;
    }

    // POST - Register Patient
    public Patient registerPatient(Patient patient) {

        if (patientRepository.existsByEmail(patient.getEmail())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already registered!"
            );
        }

        return patientRepository.save(patient);
    }

    // GET - Get All Patients
    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    // GET - Get Patient By ID
    public Patient getPatientById(Long id) {

        return patientRepository.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Patient not found with ID: " + id
                        )
                );
    }

    // PUT - Update Complete Patient
    public Patient updatePatient(Long id, Patient updatedPatient) {

        Patient existingPatient = getPatientById(id);

        checkEmail(existingPatient, updatedPatient.getEmail());

        existingPatient.setName(updatedPatient.getName());
        existingPatient.setEmail(updatedPatient.getEmail());
        existingPatient.setPhone(updatedPatient.getPhone());
        existingPatient.setAge(updatedPatient.getAge());
        existingPatient.setGender(updatedPatient.getGender());

        return patientRepository.save(existingPatient);
    }

    // PATCH - Update Selected Patient Details
    public Patient patchPatient(Long id, Patient updatedPatient) {

        Patient existingPatient = getPatientById(id);

        // Update name
        if (updatedPatient.getName() != null) {
            existingPatient.setName(updatedPatient.getName());
        }

        // Update email
        if (updatedPatient.getEmail() != null) {
            checkEmail(existingPatient, updatedPatient.getEmail());
            existingPatient.setEmail(updatedPatient.getEmail());
        }

        // Update phone
        if (updatedPatient.getPhone() != null) {
            existingPatient.setPhone(updatedPatient.getPhone());
        }

        // Update age
        if (updatedPatient.getAge() != null) {
            existingPatient.setAge(updatedPatient.getAge());
        }

        // Update gender
        if (updatedPatient.getGender() != null) {
            existingPatient.setGender(updatedPatient.getGender());
        }

        // Validate the updated patient
        Set<ConstraintViolation<Patient>> violations =
                validator.validate(existingPatient);

        if (!violations.isEmpty()) {
            throw new ConstraintViolationException(violations);
        }

        return patientRepository.save(existingPatient);
    }

    // Check Duplicate Email
    private void checkEmail(Patient existingPatient, String email) {

        if (!existingPatient.getEmail().equals(email)
                && patientRepository.existsByEmail(email)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already registered!"
            );
        }
    }

    // DELETE - Delete Patient
    public void deletePatient(Long id) {

        Patient existingPatient = getPatientById(id);

        patientRepository.delete(existingPatient);
    }
}