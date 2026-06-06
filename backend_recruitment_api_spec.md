# Java Spring Boot Backend API Specifications for Recruitment Registration Form

This document provides detailed specifications, database DDL, API endpoints, and Spring Boot implementation patterns for integrating the **Professional Recruitment Registration Form** with a Java backend.

---

## 1. Overview & Technical Stack

The recruitment service handles user applications including textual metadata and binary attachments (Resumes/CVs).

- **Backend Language & Framework**: Java 17+ / Spring Boot 3.x
- **Data Persistence**: Spring Data JPA / Hibernate
- **Database**: PostgreSQL 15+ (or MySQL 8.0+)
- **File Storage**: Local Disk Storage (with S3 storage support layout)
- **Validation**: Jakarta Bean Validation (`jakarta.validation-api`)

---

## 2. API Endpoints Specification

### 2.1. Submit Recruitment Application

* **Endpoint**: `/api/v1/recruitment/apply`
* **Method**: `POST`
* **Content-Type**: `multipart/form-data`
* **Description**: Submits applicant details along with their CV file.

#### Request Form Data (Parameters)

| Name | Type | Required | Validation Rules / Notes |
| :--- | :--- | :--- | :--- |
| `fullName` | String | Yes | Minimum 2 characters, maximum 100 characters. |
| `email` | String | Yes | Must be a valid email format. |
| `phone` | String | Yes | Validated using E.164 phone formats (e.g. `+84901234567`). |
| `positionId` | String | Yes | Predefined job position identifier (e.g., `fintech-product-pool`). |
| `experience` | String | Yes | Enum matching: `Intern`, `Junior`, `Middle`, `Senior`, `Lead`. |
| `coverLetter` | String | No | Maximum 1000 characters. |
| `cvFile` | File (Binary) | Yes | Permitted formats: `.pdf`, `.doc`, `.docx`. Maximum file size: **10 MB**. |

#### HTTP Responses

##### A. Success response (201 Created)
* **Status Code**: `201 Created`
* **Body (JSON)**:
```json
{
  "success": true,
  "message": "Application submitted successfully.",
  "data": {
    "applicationId": "8f2d6501-c852-4752-944a-e4905cfbe099",
    "fullName": "Nguyen Van A",
    "positionId": "fintech-product-pool",
    "cvFileName": "cv_nguyen_van_a.pdf",
    "submittedAt": "2026-06-06T09:30:00Z"
  }
}
```

##### B. Bad Request - Validation Failure (400 Bad Request)
* **Status Code**: `400 Bad Request`
* **Body (JSON)**:
```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": {
    "email": "Must be a valid email address",
    "cvFile": "File size must not exceed 10MB"
  }
}
```

##### C. Unsupported Media Type / File Format (415 Unsupported Media Type)
* **Status Code**: `415 Unsupported Media Type`
* **Body (JSON)**:
```json
{
  "success": false,
  "message": "Invalid file format. Only PDF, DOC, and DOCX are allowed."
}
```

##### D. Max Upload Size Exceeded (413 Payload Too Large)
* **Status Code**: `413 Payload Too Large`
* **Body (JSON)**:
```json
{
  "success": false,
  "message": "Maximum upload file size exceeded. Maximum permitted size is 10 MB."
}
```

---

## 3. Database Schema DDL

The database will store applicant metadata and the file path referencing the storage location of the CV.

```sql
-- DDL for PostgreSQL
CREATE TABLE recruitment_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    position_id VARCHAR(50) NOT NULL,
    experience_level VARCHAR(30) NOT NULL,
    cover_letter TEXT,
    cv_file_name VARCHAR(255) NOT NULL,
    cv_file_path VARCHAR(512) NOT NULL,
    cv_file_type VARCHAR(100) NOT NULL,
    application_status VARCHAR(30) DEFAULT 'PENDING' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Indices for performance optimizations
CREATE INDEX idx_recruitment_email ON recruitment_applications(email);
CREATE INDEX idx_recruitment_position ON recruitment_applications(position_id);
CREATE INDEX idx_recruitment_status ON recruitment_applications(application_status);
```

---

## 4. Spring Boot Architectural Layers

### 4.1. Entity Definition (`RecruitmentApplication.java`)

```java
package com.vinmoc.recruitment.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "recruitment_applications")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RecruitmentApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "full_name", nullable = false, length = 100)
    private String fullName;

    @Column(nullable = false, length = 150)
    private String email;

    @Column(nullable = false, length = 20)
    private String phone;

    @Column(name = "position_id", nullable = false, length = 50)
    private String positionId;

    @Column(name = "experience_level", nullable = false, length = 30)
    private String experienceLevel;

    @Column(name = "cover_letter", columnDefinition = "TEXT")
    private String coverLetter;

    @Column(name = "cv_file_name", nullable = false, length = 255)
    private String cvFileName;

    @Column(name = "cv_file_path", nullable = false, length = 512)
    private String cvFilePath;

    @Column(name = "cv_file_type", nullable = false, length = 100)
    private String cvFileType;

    @Enumerated(EnumType.STRING)
    @Column(name = "application_status", nullable = false, length = 30)
    @Builder.Default
    private ApplicationStatus applicationStatus = ApplicationStatus.PENDING;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    public enum ApplicationStatus {
        PENDING,
        REVIEWING,
        INTERVIEWED,
        ACCEPTED,
        REJECTED
    }
}
```

### 4.2. Request Data Transfer Object (`RecruitmentApplicationRequest.java`)

```java
package com.vinmoc.recruitment.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
public class RecruitmentApplicationRequest {

    @NotBlank(message = "Full name must not be blank")
    @Size(min = 2, max = 100, message = "Full name must be between 2 and 100 characters")
    private String fullName;

    @NotBlank(message = "Email must not be blank")
    @Email(message = "Email must be a valid format")
    private String email;

    @NotBlank(message = "Phone number must not be blank")
    @Pattern(regexp = "^\\+?[1-9]\\d{1,14}$", message = "Phone must match valid international E.164 formats")
    private String phone;

    @NotBlank(message = "Position ID must not be blank")
    private String positionId;

    @NotBlank(message = "Experience level must not be blank")
    @Pattern(regexp = "^(Intern|Junior|Middle|Senior|Lead)$", message = "Experience must be one of: Intern, Junior, Middle, Senior, Lead")
    private String experience;

    @Size(max = 1000, message = "Cover letter must not exceed 1000 characters")
    private String coverLetter;

    private MultipartFile cvFile;
}
```

### 4.3. Standard API Response Wrapper (`ApiResponse.java`)

```java
package com.vinmoc.recruitment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApiResponse<T> {
    private boolean success;
    private String message;
    private T data;
    private Map<String, String> errors;
}
```

### 4.4. Repository Layer (`RecruitmentApplicationRepository.java`)

```java
package com.vinmoc.recruitment.repository;

import com.vinmoc.recruitment.entity.RecruitmentApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface RecruitmentApplicationRepository extends JpaRepository<RecruitmentApplication, UUID> {
    // Audit check helper
    boolean existsByEmailAndPositionId(String email, String positionId);
}
```

### 4.5. Service Implementation Layer (`RecruitmentApplicationService.java`)

```java
package com.vinmoc.recruitment.service;

import com.vinmoc.recruitment.dto.RecruitmentApplicationRequest;
import com.vinmoc.recruitment.entity.RecruitmentApplication;

public interface RecruitmentApplicationService {
    RecruitmentApplication saveApplication(RecruitmentApplicationRequest request);
}
```

```java
package com.vinmoc.recruitment.service.impl;

import com.vinmoc.recruitment.dto.RecruitmentApplicationRequest;
import com.vinmoc.recruitment.entity.RecruitmentApplication;
import com.vinmoc.recruitment.exception.InvalidFileException;
import com.vinmoc.recruitment.repository.RecruitmentApplicationRepository;
import com.vinmoc.recruitment.service.RecruitmentApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RecruitmentApplicationServiceImpl implements RecruitmentApplicationService {

    private final RecruitmentApplicationRepository repository;

    @Value("${file.upload.dir:/var/uploads/cv}")
    private String uploadDir;

    private static final List<String> ALLOWED_MIME_TYPES = Arrays.asList(
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );

    @Override
    public RecruitmentApplication saveApplication(RecruitmentApplicationRequest request) {
        MultipartFile file = request.getCvFile();
        
        if (file == null || file.isEmpty()) {
            throw new InvalidFileException("CV file is required.");
        }

        // Validate Content-Type / MIME
        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_MIME_TYPES.contains(contentType)) {
            throw new InvalidFileException("Unsupported file type. Only PDF and Microsoft Word files are permitted.");
        }

        // Store File on Storage (Disk Storage implementation example)
        String storedFileName = UUID.randomUUID() + "_" + file.getOriginalFilename().replaceAll("[^a-zA-Z0-9.-]", "_");
        Path uploadPath = Paths.get(uploadDir);

        try {
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }
            Path filePath = uploadPath.resolve(storedFileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            // Construct Entity
            RecruitmentApplication application = RecruitmentApplication.builder()
                    .fullName(request.getFullName())
                    .email(request.getEmail())
                    .phone(request.getPhone())
                    .positionId(request.getPositionId())
                    .experienceLevel(request.getExperience())
                    .coverLetter(request.getCoverLetter())
                    .cvFileName(file.getOriginalFilename())
                    .cvFilePath(filePath.toAbsolutePath().toString())
                    .cvFileType(contentType)
                    .build();

            return repository.save(application);

        } catch (IOException e) {
            throw new RuntimeException("Could not store the CV file. Error: " + e.getMessage(), e);
        }
    }
}
```

### 4.6. Controller Layer (`RecruitmentApplicationController.java`)

```java
package com.vinmoc.recruitment.controller;

import com.vinmoc.recruitment.dto.ApiResponse;
import com.vinmoc.recruitment.dto.RecruitmentApplicationRequest;
import com.vinmoc.recruitment.entity.RecruitmentApplication;
import com.vinmoc.recruitment.service.RecruitmentApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/recruitment")
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // Update according to CORS requirements
public class RecruitmentApplicationController {

    private final RecruitmentApplicationService service;

    @PostMapping(value = "/apply", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Map<String, Object>>> submitApplication(
            @ModelAttribute @Valid RecruitmentApplicationRequest request) {

        RecruitmentApplication app = service.saveApplication(request);

        Map<String, Object> data = Map.of(
                "applicationId", app.getId(),
                "fullName", app.getFullName(),
                "positionId", app.getPositionId(),
                "cvFileName", app.getCvFileName(),
                "submittedAt", app.getCreatedAt()
        );

        ApiResponse<Map<String, Object>> response = ApiResponse.<Map<String, Object>>builder()
                .success(true)
                .message("Application submitted successfully.")
                .data(data)
                .build();

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
}
```

### 4.7. Global Exception Handler (`GlobalExceptionHandler.java`)

```java
package com.vinmoc.recruitment.exception;

import com.vinmoc.recruitment.dto.ApiResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.multipart.MaxUploadSizeExceededException;

import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // Handling Request DTO validation errors
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<Void>> handleValidationExceptions(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getAllErrors().forEach((error) -> {
            String fieldName = ((FieldError) error).getField();
            String errorMessage = error.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });

        ApiResponse<Void> response = ApiResponse.<Void>builder()
                .success(false)
                .message("Validation failed.")
                .errors(errors)
                .build();

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    // Custom Invalid File Exception (e.g. wrong content type)
    @ExceptionHandler(InvalidFileException.class)
    public ResponseEntity<ApiResponse<Void>> handleInvalidFileException(InvalidFileException ex) {
        ApiResponse<Void> response = ApiResponse.<Void>builder()
                .success(false)
                .message(ex.getMessage())
                .build();

        return new ResponseEntity<>(response, HttpStatus.UNSUPPORTED_MEDIA_TYPE);
    }

    // Spring file upload size limitation handling
    @ExceptionHandler(MaxUploadSizeExceededException.class)
    public ResponseEntity<ApiResponse<Void>> handleMaxSizeException(MaxUploadSizeExceededException exc) {
        ApiResponse<Void> response = ApiResponse.<Void>builder()
                .success(false)
                .message("Maximum upload file size exceeded. Maximum permitted size is 10 MB.")
                .build();

        return new ResponseEntity<>(response, HttpStatus.PAYLOAD_TOO_LARGE);
    }

    // General Runtime fallback Exception
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<Void>> handleGeneralException(Exception ex) {
        ApiResponse<Void> response = ApiResponse.<Void>builder()
                .success(false)
                .message("Internal server error: " + ex.getMessage())
                .build();

        return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
```

---

## 5. Security & Configuration Settings

### 5.1. Spring Boot Multipart Configuration (`application.yml`)

Add the following to ensure the Spring Boot application accepts the payload structure and filters out payloads larger than 10MB:

```yaml
spring:
  servlet:
    multipart:
      enabled: true
      max-file-size: 10MB
      max-request-size: 10MB

# Folder configurations on the backend server environment
file:
  upload:
    dir: /var/uploads/vinmoc-cvs
```

### 5.2. Recommended Security Mitigations

1. **File Path Traversal**: Files should be saved using dynamic UUID generated names (as seen in `RecruitmentApplicationServiceImpl.java`) to prevent Directory Traversal Attacks. Never use raw user input (`file.getOriginalFilename()`) directly on disk path resolutions.
2. **MIME Verification**: Validate binary header signatures (magic bytes) on Spring Boot services rather than relying on file extensions which can be easily forged.
3. **CORS Headers**: Restrict the `@CrossOrigin` origins to the domain of the React frontend application (e.g., `https://vinmoc.com`) rather than using wildcard `*`.
4. **Rate Limiting**: Apply API Rate-Limiting filters (e.g., Spring Cloud Gateway RateLimiter or bucket4j) to prevent DDOS and bots submitting thousands of dummy applications.
