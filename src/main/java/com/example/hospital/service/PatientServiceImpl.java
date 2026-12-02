package com.example.hospital.service;

import com.example.hospital.dto.PatientDTO;
import com.example.hospital.entity.Patient;
import com.example.hospital.exception.ResourceNotFoundException;
import com.example.hospital.repository.PatientRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.*;

@Service
@Transactional
public class PatientServiceImpl implements PatientService {
    private final PatientRepository repository;

    public PatientServiceImpl(PatientRepository repository) {
        this.repository = repository;
    }

    @Override
    public PatientDTO addPatient(PatientDTO dto) {
        Patient patient = new Patient();
        copyToEntity(dto, patient);
        return toDTO(repository.save(patient));
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientDTO> getAllPatients() {
        return repository.findAll().stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public PatientDTO getPatientById(Integer patientId) {
        return toDTO(findPatient(patientId));
    }

    @Override
    public PatientDTO updatePatient(Integer patientId, PatientDTO dto) {
        Patient patient = findPatient(patientId);
        copyToEntity(dto, patient);
        return toDTO(repository.save(patient));
    }

    @Override
    public void deletePatient(Integer patientId) {
        repository.delete(findPatient(patientId));
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientDTO> getAdmissionsBetween(LocalDate start, LocalDate end) {
        if (start.isAfter(end)) throw new IllegalArgumentException("Start date must be on or before end date");
        return repository.findByAdmissionDateBetween(start, end).stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientDTO> searchByAilment(String ailment) {
        if (ailment == null || ailment.isBlank()) throw new IllegalArgumentException("Ailment is required");
        return repository.findByAilmentContainingIgnoreCase(ailment.trim()).stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientDTO> getByDoctor(String doctor) {
        if (doctor == null || doctor.isBlank()) throw new IllegalArgumentException("Doctor name is required");
        return repository.findByAssignedDoctorIgnoreCase(doctor.trim()).stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getDoctorPatientCounts() {
        return repository.countPatientsGroupedByDoctor().stream().map(row -> {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("doctorName", row.getDoctorName());
            item.put("patientCount", row.getPatientCount());
            return item;
        }).toList();
    }

    private Patient findPatient(Integer id) {
        return repository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Patient not found with ID: " + id));
    }

    private void copyToEntity(PatientDTO dto, Patient patient) {
        patient.setPatientName(dto.getPatientName().trim());
        patient.setAge(dto.getAge());
        patient.setGender(dto.getGender().trim());
        patient.setAdmissionDate(dto.getAdmissionDate());
        patient.setAilment(dto.getAilment().trim());
        patient.setAssignedDoctor(dto.getAssignedDoctor().trim());
    }

    private PatientDTO toDTO(Patient patient) {
        PatientDTO dto = new PatientDTO();
        dto.setPatientId(patient.getPatientId());
        dto.setPatientName(patient.getPatientName());
        dto.setAge(patient.getAge());
        dto.setGender(patient.getGender());
        dto.setAdmissionDate(patient.getAdmissionDate());
        dto.setAilment(patient.getAilment());
        dto.setAssignedDoctor(patient.getAssignedDoctor());
        return dto;
    }
}
