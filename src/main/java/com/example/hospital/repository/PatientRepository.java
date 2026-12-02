package com.example.hospital.repository;

import com.example.hospital.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
import java.util.List;

public interface PatientRepository extends JpaRepository<Patient, Integer> {
    List<Patient> findByAdmissionDateBetween(LocalDate startDate, LocalDate endDate);
    List<Patient> findByAilmentContainingIgnoreCase(String ailment);
    List<Patient> findByAssignedDoctorIgnoreCase(String doctorName);

    interface DoctorPatientCount {
        String getDoctorName();
        Long getPatientCount();
    }

    @Query("SELECT p.assignedDoctor AS doctorName, COUNT(p) AS patientCount " +
           "FROM Patient p GROUP BY p.assignedDoctor ORDER BY COUNT(p) DESC")
    List<DoctorPatientCount> countPatientsGroupedByDoctor();
}
