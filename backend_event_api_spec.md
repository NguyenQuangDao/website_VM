# Tài Liệu Đặc Tả Yêu Cầu Backend API Java - Phân Hệ Sự Kiện (Events)

Tài liệu này mô tả chi tiết thiết kế cơ sở dữ liệu, cấu trúc thực thể (Entities), các API endpoints và các lưu ý kỹ thuật để xây dựng Backend Java (sử dụng Spring Boot) phục vụ cho tính năng **Sự Kiện & Lộ Trình Phát Triển (Events)** của dự án VINMOC.

---

## 1. Kiến Trúc Cơ Sở Dữ Liệu (Database Schema)

Để hỗ trợ đầy đủ các tính năng trên frontend (bao gồm hiển thị Gantt chart/Timeline, lọc theo tháng/năm, phân loại, tiến độ, phân công người phụ trách và form đăng ký tham gia), cơ sở dữ liệu cần thiết kế các bảng sau:

```mermaid
erDiagram
    EVENT ||--o{ EVENT_ASSIGNEE : "has"
    ASSIGNEE ||--o{ EVENT_ASSIGNEE : "is assigned to"
    EVENT ||--o{ EVENT_REGISTRATION : "receives"

    EVENT {
        varchar id PK "UUID hoặc Auto-increment"
        varchar title_vi "Tiêu đề tiếng Việt"
        varchar title_en "Tiêu đề tiếng Anh"
        varchar category "ENUM: INVESTMENT, COMMUNITY, RESEARCH, EDUCATION"
        varchar status "ENUM: TODO, IN_PROGRESS, DONE, BLOCKED"
        date start_date "Ngày bắt đầu"
        date end_date "Ngày kết thúc"
        int progress "Tiến độ (0-100)"
        varchar location "Địa điểm diễn ra"
        text description_vi "Mô tả tiếng Việt"
        text description_en "Mô tả tiếng Anh"
        timestamp created_at
        timestamp updated_at
    }

    ASSIGNEE {
        varchar id PK
        varchar name "Tên nhân sự phụ trách"
        varchar avatar "Đường dẫn ảnh đại diện (URL)"
    }

    EVENT_ASSIGNEE {
        varchar event_id FK
        varchar assignee_id FK
    }

    EVENT_REGISTRATION {
        bigint id PK "Auto-increment hoặc UUID"
        varchar event_id FK "Liên kết tới EVENT"
        varchar full_name "Họ và tên người đăng ký"
        varchar email "Email liên hệ"
        varchar phone "Số điện thoại"
        text notes "Lời nhắn/Ghi chú"
        varchar status "ENUM: PENDING, APPROVED, REJECTED"
        timestamp registered_at
    }
```

### Chi tiết các Bảng và Ràng buộc:

#### Bảng `events`
*   `id`: Khóa chính. Khuyên dùng kiểu `VARCHAR(36)` (UUID) để dễ đồng bộ hoặc `BIGINT` tự tăng.
*   `title_vi` & `title_en`: Tiêu đề hỗ trợ đa ngôn ngữ. Không được để trống (`NOT NULL`).
*   `category`: Phân loại sự kiện. Lưu dưới dạng `VARCHAR(30)`. Các giá trị: `'Investment'`, `'Community'`, `'Research'`, `'Education'`.
*   `status`: Trạng thái thực hiện. Các giá trị: `'todo'`, `'in-progress'`, `'done'`, `'blocked'`.
*   `start_date` & `end_date`: Kiểu dữ liệu `DATE` (không cần giờ nếu chỉ dùng lịch ngày). `end_date` phải lớn hơn hoặc bằng `start_date`.
*   `progress`: Kiểu `INT`. Ràng buộc giá trị từ `0` đến `100`. Default là `0`.
*   `location`: `VARCHAR(255)`. Địa điểm tổ chức (Online hoặc địa chỉ thực tế).
*   `description_vi` & `description_en`: Mô tả chi tiết sự kiện hỗ trợ đa ngôn ngữ.

#### Bảng `assignees`
*   `id`: Khóa chính.
*   `name`: Tên nhân sự hoặc phòng ban phụ trách.
*   `avatar`: Lưu URL ảnh đại diện của nhân sự.

#### Bảng `event_assignees` (Bảng liên kết Nhiều-Nhiều)
*   `event_id`: Khóa ngoại tham chiếu đến `events(id)`.
*   `assignee_id`: Khóa ngoại tham chiếu đến `assignees(id)`.
*   Khóa chính phức hợp gồm cả hai cột `(event_id, assignee_id)`.

#### Bảng `event_registrations` (Đăng ký tham gia)
*   `id`: Khóa chính.
*   `event_id`: Khóa ngoại tham chiếu đến `events(id)`.
*   `full_name`, `email`, `phone`: Thông tin khách hàng đăng ký (`NOT NULL`).
*   `notes`: Ghi chú thêm.
*   `status`: Trạng thái duyệt đăng ký (`PENDING`, `APPROVED`, `REJECTED`). Default là `PENDING`.
*   `registered_at`: Lưu thời gian đăng ký.

---

## 2. Các Java Enums & Entities (Spring Data JPA)

### 2.1. Các Enums mẫu

```java
public enum EventCategory {
    Investment, Community, Research, Education
}

public enum EventStatus {
    todo, @JsonProperty("in-progress") IN_PROGRESS, done, blocked;
    // Lưu ý: Cần config Jackson để map đúng giá trị kebab-case "in-progress" từ/đến API JSON
}

public enum RegistrationStatus {
    PENDING, APPROVED, REJECTED
}
```

### 2.2. Các Entities mẫu

```java
@Entity
@Table(name = "events")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Event {
    @Id
    @GeneratedValue(generator = "uuid2")
    @GenericGenerator(name = "uuid2", strategy = "org.hibernate.id.UUIDGenerator")
    @Column(length = 36)
    private String id;

    @Column(name = "title_vi", nullable = false)
    private String titleVi;

    @Column(name = "title_en", nullable = false)
    private String titleEn;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private EventCategory category;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private EventStatus status;

    @Column(name = "start_date", nullable = false)
    private LocalDate startDate;

    @Column(name = "end_date", nullable = false)
    private LocalDate endDate;

    @Min(0)
    @Max(100)
    private int progress = 0;

    @Column(nullable = false)
    private String location;

    @Column(name = "description_vi", columnDefinition = "TEXT")
    private String descriptionVi;

    @Column(name = "description_en", columnDefinition = "TEXT")
    private String descriptionEn;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "event_assignees",
        joinColumns = @JoinColumn(name = "event_id"),
        inverseJoinColumns = @JoinColumn(name = "assignee_id")
    )
    private Set<Assignee> assignees = new HashSet<>();

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
```

```java
@Entity
@Table(name = "assignees")
@Getter
@Setter
@NoArgsConstructor
public class Assignee {
    @Id
    private String id;
    
    @Column(nullable = false)
    private String name;
    
    private String avatar;
}
```

```java
@Entity
@Table(name = "event_registrations")
@Getter
@Setter
@NoArgsConstructor
public class EventRegistration {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "event_id", nullable = false)
    private Event event;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String phone;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RegistrationStatus status = RegistrationStatus.PENDING;

    @CreationTimestamp
    @Column(name = "registered_at", updatable = false)
    private LocalDateTime registeredAt;
}
```

---

## 3. Đặc Tả REST API (REST API Contract)

Hệ thống API chia làm 2 nhóm quyền: **Public API** (Khách vãng lai xem thông tin và đăng ký) và **Admin API** (Quản trị viên quản lý danh sách sự kiện và duyệt người tham gia).

### 3.1. Nhóm API Public (Client Side)

#### 1. Lấy danh sách sự kiện (Có bộ lọc)
*   **Endpoint**: `GET /api/v1/public/events`
*   **Query Parameters (Optional)**:
    *   `keyword`: Tìm kiếm theo tiêu đề hoặc mô tả (Search cả tiếng Anh lẫn tiếng Việt).
    *   `status`: Lọc theo trạng thái (`todo`, `in-progress`, `done`, `blocked`).
    *   `category`: Lọc theo phân loại (`Investment`, `Community`, `Research`, `Education`).
    *   `month`: Lọc theo tháng diễn ra (1-12).
    *   `year`: Lọc theo năm diễn ra (ví dụ: 2026).
    *   `lang`: Ngôn ngữ trả về (`vi` hoặc `en`). Backend có thể tự động trả về đúng ngôn ngữ đã lọc hoặc trả về cấu trúc chứa cả 2 ngôn ngữ để frontend tự map.
*   **Response (200 OK)**:
    ```json
    [
      {
        "id": "1",
        "title": "Hội nghị Thượng đỉnh Fintech Bangkok 2026",
        "category": "Investment",
        "status": "in-progress",
        "startDate": "2026-06-03",
        "endDate": "2026-06-09",
        "progress": 85,
        "location": "Bangkok, Thailand",
        "description": "Giới thiệu Ebila AI tại thị trường Đông Nam Á. Hội nghị tập trung kết nối các quỹ đầu tư mạo hiểm...",
        "assignees": [
          {
            "id": "e1",
            "name": "Phạm Thành Biên",
            "avatar": "/images/committed_staff/image1.jpg"
          },
          {
            "id": "e2",
            "name": "Nguyễn Lan",
            "avatar": "/images/committed_staff/image2.jpg"
          }
        ]
      }
    ]
    ```

#### 2. Lấy chi tiết một sự kiện
*   **Endpoint**: `GET /api/v1/public/events/{id}`
*   **Response (200 OK)**: Trả về chi tiết Object sự kiện tương tự phần tử trong danh sách.

#### 3. Đăng ký tham gia sự kiện
*   **Endpoint**: `POST /api/v1/public/events/{id}/register`
*   **Request Body**:
    ```json
    {
      "fullName": "Nguyễn Văn A",
      "email": "nguyenvana@example.com",
      "phone": "0901234567",
      "notes": "Tôi muốn đăng ký thêm 1 chỗ cho đồng nghiệp."
    }
    ```
*   **Response (201 Created)**:
    ```json
    {
      "id": 105,
      "eventId": "1",
      "status": "PENDING",
      "message": "Registration submitted successfully"
    }
    ```

---

### 3.2. Nhóm API Admin (Dashboard Management)

Các API này yêu cầu phải cấu hình **Spring Security (JWT/OAuth2)** để bảo vệ, chỉ cho phép User có role `ROLE_ADMIN` hoặc `ROLE_STAFF` truy cập.

#### 1. Tạo mới sự kiện
*   **Endpoint**: `POST /api/v1/admin/events`
*   **Request Body**:
    ```json
    {
      "titleVi": "Ebila AI Trading Masterclass",
      "titleEn": "Ebila AI Trading Masterclass",
      "category": "Education",
      "status": "todo",
      "startDate": "2026-06-18",
      "endDate": "2026-06-26",
      "progress": 0,
      "location": "Online (Zoom Premium)",
      "descriptionVi": "Khóa huấn luyện đặc quyền giúp học viên làm chủ...",
      "descriptionEn": "Exclusive coaching course helping students master...",
      "assigneeIds": ["e1", "e4"]
    }
    ```
*   **Response (201 Created)**: Trả về Object sự kiện vừa tạo kèm `id` sinh tự động.

#### 2. Cập nhật sự kiện
*   **Endpoint**: `PUT /api/v1/admin/events/{id}`
*   **Request Body**: Tương tự như API tạo mới (gửi toàn bộ trường cần cập nhật).
*   **Response (200 OK)**: Trả về Object sự kiện đã cập nhật thành công.

#### 3. Xóa sự kiện
*   **Endpoint**: `DELETE /api/v1/admin/events/{id}`
*   **Response (204 No Content)**

#### 4. Xem danh sách đăng ký tham gia sự kiện
*   **Endpoint**: `GET /api/v1/admin/events/{id}/registrations`
*   **Query Parameters**: `page`, `size`, `status`
*   **Response (200 OK)**: Trả về danh sách phân trang (Pageable) chứa thông tin người đăng ký.

#### 5. Duyệt/Từ chối đơn đăng ký tham gia
*   **Endpoint**: `PATCH /api/v1/admin/registrations/{id}/status`
*   **Request Body**:
    ```json
    {
      "status": "APPROVED" // hoặc "REJECTED"
    }
    ```
*   **Response (200 OK)**

---

## 4. Gợi Ý Cấu Trúc Thư Mục Project Spring Boot

Cấu trúc chuẩn theo mô hình Layered Architecture phổ biến trong các dự án Java:

```text
com.vinmoc.website
│
├── config
│   ├── SecurityConfig.java         # Cấu hình bảo mật JWT, CORS, phân quyền API
│   └── WebMvcConfig.java           # Định cấu hình LocaleResolver, CORS toàn cục
│
├── controller
│   ├── EventController.java        # Xử lý các request từ Client / Public
│   ├── AdminEventController.java   # Quản lý CRUD sự kiện cho Admin
│   └── RegistrationController.java # Quản lý thông tin đăng ký tham gia
│
├── entity
│   ├── Event.java
│   ├── Assignee.java
│   └── EventRegistration.java
│
├── repository
│   ├── EventRepository.java        # Kế thừa JpaRepository, viết các Custom Query lọc ngày tháng
│   ├── AssigneeRepository.java
│   └── RegistrationRepository.java
│
├── service
│   ├── EventService.java           # Xử lý nghiệp vụ logic, tính toán tiến độ
│   ├── RegistrationService.java    # Gửi mail, kiểm tra trùng lặp thông tin đăng ký
│   └── impl
│       ├── EventServiceImpl.java
│       └── RegistrationServiceImpl.java
│
├── dto
│   ├── request
│   │   ├── EventCreateRequest.java
│   │   └── RegisterEventRequest.java
│   └── response
│       ├── EventResponse.java      # Trả dữ liệu phù hợp với Locale ngôn ngữ
│       └── RegistrationResponse.java
│
├── exception
│   ├── GlobalExceptionHandler.java # Bắt lỗi Validation, ResourceNotFoundException
│   └── ResourceNotFoundException.java
│
└── utils
    └── EmailService.java           # Helper gửi email xác nhận tự động
```

---

## 5. Các Lưu Ý Quan Trọng Khi Triển Khai Backend

### 5.1. Xử lý Đa ngôn ngữ (i18n) tại Backend
Có hai cách tiếp cận phổ biến để trả dữ liệu theo ngôn ngữ:
*   **Cách 1 (Khuyên dùng)**: Backend lưu cả 2 trường trong DB (`title_vi`, `title_en`). Khi Client gửi request kèm Header `Accept-Language: vi` hoặc param `?lang=vi`, Service Java sẽ tự động map và trả về trường `title` tương ứng. Điều này giúp tối ưu hóa băng thông truyền tải.
*   **Cách 2**: Trả về toàn bộ dữ liệu (cả bản Eng và Vi) dưới dạng các trường riêng biệt (`titleVi`, `titleEn`), việc chọn hiển thị ngôn ngữ nào sẽ do React Frontend xử lý thông qua file locale JSON (`en.json`, `vi.json`).

### 5.2. Ràng buộc và Validate Dữ liệu đầu vào
Sử dụng thư viện `jakarta.validation` để kiểm soát dữ liệu gửi lên từ Form Đăng Ký:
*   `fullName`: `@NotBlank(message = "Họ tên không được để trống")`
*   `email`: `@Email(message = "Email không đúng định dạng") @NotBlank`
*   `phone`: Dùng `@Pattern(regexp = "^(0|\\+84)(\\d{9})$", message = "Số điện thoại không hợp lệ")` để validate định dạng số điện thoại Việt Nam.
*   `progress`: `@Min(0) @Max(100)`

### 5.3. Tránh Spam đăng ký (Rate Limiting)
Do API đăng ký sự kiện `POST /api/v1/public/events/{id}/register` là public, cần áp dụng cơ chế giới hạn số lần gọi API (Rate Limit) để tránh bị phá hoại hoặc spam gửi đơn đăng ký ảo:
*   Sử dụng thư viện **Bucket4j** tích hợp trong Spring Boot, hoặc cấu hình **Spring Cloud Gateway / Redis Rate Limiter**.
*   Đặt giới hạn trung bình: Tối đa 5 lượt đăng ký / IP / phút.

### 5.4. Tự động hóa gửi Email xác nhận (Email Notification)
*   Khi người dùng đăng ký sự kiện thành công và đơn đăng ký lưu vào hệ thống ở trạng thái `PENDING`, kích hoạt một tiến trình bất đồng bộ (`@Async`) gửi email xác nhận.
*   Nội dung email nên chứa: Tên sự kiện, thời gian bắt đầu - kết thúc, địa điểm và mã QR (nếu có) để check-in sự kiện.
*   Sử dụng **Spring Boot Starter Mail** kết hợp **Thymeleaf Template** để tạo email HTML chuyên nghiệp.
