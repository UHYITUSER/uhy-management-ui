// =============================================
// ===== DATA STORAGE (localStorage) =====
// =============================================

let employees = [];
let editingId = null;
let currentPage = 'dashboard';
let currentPhotoData = null;

// Load from localStorage
function loadData() {
    const data = localStorage.getItem('uhyEmployees');
    if (data) {
        employees = JSON.parse(data);
    } else {
        employees = [{
            id: 'UHY-003',
            name: 'Rimsha Nadeem',
            office: 'Karachi',
            gender: 'Female',
            designation: 'Senior Associate',
            department: 'Audit',
            lineManager: 'Omar Khan',
            contractType: 'Employee',
            hometown: 'Karachi',
            currentStay: 'Karachi',
            status: 'Active',
            email: 'rimshanadeem.uhyhnco@gmail.com',
            photo: '',
            designationStartDate: '2024-06-01',
            joiningDate: '2022-05-01',
            leavingDate: '',
            deptStartDate: '2022-05-01',
            reportingPartner: 'Mr. Hassan',
            icapQualification: 'CA Qualified',
            icapFts: 'FTS 10',
            icapCrn: 'CRN-54321',
            icapMembership: 'MEM-99887',
            icapMembershipDate: '2023-12-01',
            trainingDuration: '4 years',
            trainingStartDate: '2021-05-01',
            trainingEndDate: '2024-04-30',
            matricPercentage: '88%',
            fscPercentage: '80%',
            otherQualifications: 'IFRS',
            universityName: 'IBA Karachi',
            otherCertifications: 'CFA Level 1',
            pastExperiences: 'Audit Associate at EY',
            mobileNo: '0345-1122334',
            whatsappNo: '0345-1122334',
            personalEmail: 'rimsha@gmail.com',
            uhyEmail1: 'rimsha@uhyhnco.com',
            uhyEmail2: 'rimsha.nadeem@uhy.com',
            teamsUserId: 'rimsha.nadeem',
            uhySystemUserId: 'RN-003',
            nextOfKin: 'Mr. Nadeem',
            relationship: 'Father',
            nextOfKinContact: '0345-4433221',
            bankName: 'Meezan Bank',
            ibanNumber: 'PK45MEZ-5544332211',
            currentSalary: '120,000',
            salaryChangeDate: '2024-06-01',
            otherBenefits: 'Medical, Fuel, Bonus'
        }, {
            id: 'UHY-002',
            name: 'Zeba Farooq',
            office: 'Lahore',
            gender: 'Female',
            designation: 'Associate',
            department: 'Audit',
            lineManager: 'Sara Ahmed',
            contractType: 'Employee',
            hometown: 'Lahore',
            currentStay: 'Lahore',
            status: 'Active',
            email: 'zebafarooq@gmail.com',
            photo: '',
            designationStartDate: '2025-03-01',
            joiningDate: '2024-08-01',
            leavingDate: '',
            deptStartDate: '2024-08-01',
            reportingPartner: 'Mr. Naeem',
            icapQualification: 'CA Finalist',
            icapFts: 'FTS 5',
            icapCrn: 'CRN-67890',
            icapMembership: 'MEM-11223',
            icapMembershipDate: '2024-01-10',
            trainingDuration: '2 years',
            trainingStartDate: '2024-08-01',
            trainingEndDate: '2026-07-31',
            matricPercentage: '90%',
            fscPercentage: '85%',
            otherQualifications: 'SAP',
            universityName: 'LUMS',
            otherCertifications: 'Data Analytics',
            pastExperiences: 'Intern at KPMG',
            mobileNo: '0321-9876543',
            whatsappNo: '0321-9876543',
            personalEmail: 'zeba@gmail.com',
            uhyEmail1: 'zeba@uhyhnco.com',
            uhyEmail2: '',
            teamsUserId: 'zeba.farooq',
            uhySystemUserId: 'ZF-002',
            nextOfKin: 'Mr. Farooq',
            relationship: 'Father',
            nextOfKinContact: '0321-4567890',
            bankName: 'UBL',
            ibanNumber: 'PK76UBL-9876543210',
            currentSalary: '80,000',
            salaryChangeDate: '2025-01-01',
            otherBenefits: 'Medical, Bonuses'
        }, {
            id: 'UHY-001',
            name: 'Warisha Fatima',
            office: 'Islamabad',
            gender: 'Female',
            designation: 'Intern',
            department: 'IT',
            lineManager: 'Ali Khan',
            contractType: 'Internee',
            hometown: 'Rawalpindi',
            currentStay: 'Islamabad',
            status: 'Active',
            email: 'warishafatimaa@gmail.com',
            photo: '',
            designationStartDate: '2025-01-15',
            joiningDate: '2025-01-01',
            leavingDate: '',
            deptStartDate: '2025-01-01',
            reportingPartner: 'Mr. Hassan',
            icapQualification: 'CA Inter',
            icapFts: 'FTS 3',
            icapCrn: 'CRN-12345',
            icapMembership: 'MEM-67890',
            icapMembershipDate: '2024-06-15',
            trainingDuration: '3 years',
            trainingStartDate: '2023-07-01',
            trainingEndDate: '2026-06-30',
            matricPercentage: '85%',
            fscPercentage: '78%',
            otherQualifications: 'QuickBooks',
            universityName: 'Comsats University',
            otherCertifications: 'Python, SQL',
            pastExperiences: 'Intern at PwC',
            mobileNo: '0333-1234567',
            whatsappNo: '0333-1234567',
            personalEmail: 'warisha@gmail.com',
            uhyEmail1: 'warisha@uhyhnco.com',
            uhyEmail2: '',
            teamsUserId: 'warisha.fatima',
            uhySystemUserId: 'WF-001',
            nextOfKin: 'Mr. Fatima',
            relationship: 'Father',
            nextOfKinContact: '0333-7654321',
            bankName: 'HBL',
            ibanNumber: 'PK36HBL-1234567890',
            currentSalary: '50,000',
            salaryChangeDate: '2025-07-01',
            otherBenefits: 'Medical, Fuel'
        }];
        localStorage.setItem('uhyEmployees', JSON.stringify(employees));
    }
    updateDashboardStats();
}

// Save to localStorage
function saveData() {
    localStorage.setItem('uhyEmployees', JSON.stringify(employees));
    updateDashboardStats();
    renderEmployeeTable();
}

// =============================================
// ===== NAVIGATION =====
// =============================================

function navigateTo(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    const target = document.getElementById('page-' + page);
    if (target) target.classList.add('active');

    document.querySelectorAll('.sidebar-menu li').forEach(li => li.classList.remove('active'));
    const menuItem = document.querySelector(`.sidebar-menu li[data-page="${page}"]`);
    if (menuItem) menuItem.classList.add('active');

    currentPage = page;
    closeSidebar();

    if (page === 'employees') {
        renderEmployeeTable();
    }
}

// =============================================
// ===== SIDEBAR TOGGLE =====
// =============================================

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebarOverlay').classList.toggle('active');
}

function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('active');
}

// =============================================
// ===== PHOTO UPLOAD =====
// =============================================

function uploadPhoto(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.getElementById('photoPreviewImg');
            const icon = document.getElementById('photoIcon');
            const text = document.getElementById('photoText');
            const fileName = document.getElementById('photoFileName');
            
            img.src = e.target.result;
            img.style.display = 'block';
            icon.style.display = 'none';
            text.textContent = 'Photo uploaded';
            fileName.textContent = file.name;
            currentPhotoData = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

// =============================================
// ===== EMPLOYEE CRUD =====
// =============================================

function renderEmployeeTable() {
    const tbody = document.getElementById('employeeTableBody');
    const noEmployees = document.getElementById('noEmployees');
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();

    let filtered = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm) ||
        emp.id.toLowerCase().includes(searchTerm) ||
        (emp.email && emp.email.toLowerCase().includes(searchTerm))
    );

    if (filtered.length === 0) {
        tbody.innerHTML = '';
        noEmployees.style.display = 'block';
        return;
    }
    noEmployees.style.display = 'none';

    tbody.innerHTML = filtered.map(emp => `
        <tr>
            <td><strong>${emp.name}</strong></td>
            <td>${emp.id}</td>
            <td>${emp.department || '<span class="nil-text">NIL</span>'}</td>
            <td>${emp.designation || '<span class="nil-text">NIL</span>'}</td>
            <td>${emp.email || '<span class="nil-text">NIL</span>'}</td>
            <td>
                <div class="action-icons">
                    <i class="fas fa-eye" title="View" onclick="viewEmployee('${emp.id}')"></i>
                    <i class="fas fa-edit" title="Edit" onclick="editEmployee('${emp.id}')"></i>
                    <i class="fas fa-trash" title="Delete" onclick="deleteEmployee('${emp.id}')"></i>
                </div>
            </td>
        </tr>
    `).join('');
}

function viewEmployee(id) {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;

    const container = document.getElementById('viewEmployeeContent');

    const photoHtml = emp.photo ? 
        `<img src="${emp.photo}" alt="Photo">` : 
        `<i class="fas fa-user"></i>`;

    const displayValue = (val) => {
        return val && val.trim() !== '' ? val : '<span class="nil">NIL</span>';
    };

    container.innerHTML = `
        <div class="view-employee-header">
            <div class="avatar">${photoHtml}</div>
            <div class="info">
                <h2>${emp.name || 'N/A'}</h2>
                <p>${emp.designation || 'N/A'} · ${emp.department || 'N/A'} · ${emp.id || 'N/A'}</p>
                <p style="margin-top:5px;">
                    <span class="badge badge-${emp.status ? emp.status.toLowerCase() : 'active'}">
                        ${emp.status || 'Active'}
                    </span>
                </p>
            </div>
        </div>

        <div class="view-section-title">Basic Information</div>
        <div class="view-details-grid">
            <div class="view-detail-item">
                <label>Staff ID</label>
                <div class="value">${displayValue(emp.id)}</div>
            </div>
            <div class="view-detail-item">
                <label>Employee Office</label>
                <div class="value">${displayValue(emp.office)}</div>
            </div>
            <div class="view-detail-item">
                <label>Gender</label>
                <div class="value">${displayValue(emp.gender)}</div>
            </div>
            <div class="view-detail-item">
                <label>Designation</label>
                <div class="value">${displayValue(emp.designation)}</div>
            </div>
            <div class="view-detail-item">
                <label>Department</label>
                <div class="value">${displayValue(emp.department)}</div>
            </div>
            <div class="view-detail-item">
                <label>Line Manager</label>
                <div class="value">${displayValue(emp.lineManager)}</div>
            </div>
            <div class="view-detail-item">
                <label>Contract Type</label>
                <div class="value">${displayValue(emp.contractType)}</div>
            </div>
            <div class="view-detail-item">
                <label>Hometown</label>
                <div class="value">${displayValue(emp.hometown)}</div>
            </div>
            <div class="view-detail-item">
                <label>Current Place of Stay</label>
                <div class="value">${displayValue(emp.currentStay)}</div>
            </div>
        </div>

        <div class="view-section-title">UHY Job Data</div>
        <div class="view-details-grid">
            <div class="view-detail-item">
                <label>Designation Start Date</label>
                <div class="value">${displayValue(emp.designationStartDate)}</div>
            </div>
            <div class="view-detail-item">
                <label>Firm Joining Date</label>
                <div class="value">${displayValue(emp.joiningDate)}</div>
            </div>
            <div class="view-detail-item">
                <label>Firm Leaving Date</label>
                <div class="value">${displayValue(emp.leavingDate)}</div>
            </div>
            <div class="view-detail-item">
                <label>Department Start Date</label>
                <div class="value">${displayValue(emp.deptStartDate)}</div>
            </div>
            <div class="view-detail-item">
                <label>Reporting Partner</label>
                <div class="value">${displayValue(emp.reportingPartner)}</div>
            </div>
        </div>

        <div class="view-section-title">ICAP Information</div>
        <div class="view-details-grid">
            <div class="view-detail-item">
                <label>ICAP Qualification</label>
                <div class="value">${displayValue(emp.icapQualification)}</div>
            </div>
            <div class="view-detail-item">
                <label>ICAP FTS</label>
                <div class="value">${displayValue(emp.icapFts)}</div>
            </div>
            <div class="view-detail-item">
                <label>ICAP CRN No</label>
                <div class="value">${displayValue(emp.icapCrn)}</div>
            </div>
            <div class="view-detail-item">
                <label>ICAP Membership No</label>
                <div class="value">${displayValue(emp.icapMembership)}</div>
            </div>
            <div class="view-detail-item">
                <label>ICAP Membership Date</label>
                <div class="value">${displayValue(emp.icapMembershipDate)}</div>
            </div>
            <div class="view-detail-item">
                <label>Training Duration</label>
                <div class="value">${displayValue(emp.trainingDuration)}</div>
            </div>
            <div class="view-detail-item">
                <label>Training Start Date</label>
                <div class="value">${displayValue(emp.trainingStartDate)}</div>
            </div>
            <div class="view-detail-item">
                <label>Training End Date</label>
                <div class="value">${displayValue(emp.trainingEndDate)}</div>
            </div>
        </div>

        <div class="view-section-title">Academics</div>
        <div class="view-details-grid">
            <div class="view-detail-item">
                <label>Matric Percentage</label>
                <div class="value">${displayValue(emp.matricPercentage)}</div>
            </div>
            <div class="view-detail-item">
                <label>FSc Percentage</label>
                <div class="value">${displayValue(emp.fscPercentage)}</div>
            </div>
            <div class="view-detail-item">
                <label>Other Qualifications</label>
                <div class="value">${displayValue(emp.otherQualifications)}</div>
            </div>
            <div class="view-detail-item">
                <label>University Name</label>
                <div class="value">${displayValue(emp.universityName)}</div>
            </div>
            <div class="view-detail-item">
                <label>Other Certifications</label>
                <div class="value">${displayValue(emp.otherCertifications)}</div>
            </div>
            <div class="view-detail-item">
                <label>Past Experiences</label>
                <div class="value">${displayValue(emp.pastExperiences)}</div>
            </div>
        </div>

        <div class="view-section-title">Contact Details</div>
        <div class="view-details-grid">
            <div class="view-detail-item">
                <label>Mobile No</label>
                <div class="value">${displayValue(emp.mobileNo)}</div>
            </div>
            <div class="view-detail-item">
                <label>WhatsApp No</label>
                <div class="value">${displayValue(emp.whatsappNo)}</div>
            </div>
            <div class="view-detail-item">
                <label>Personal Email</label>
                <div class="value">${displayValue(emp.personalEmail)}</div>
            </div>
            <div class="view-detail-item">
                <label>UHY Email 1</label>
                <div class="value">${displayValue(emp.uhyEmail1)}</div>
            </div>
            <div class="view-detail-item">
                <label>UHY Email 2</label>
                <div class="value">${displayValue(emp.uhyEmail2)}</div>
            </div>
            <div class="view-detail-item">
                <label>Teams User ID</label>
                <div class="value">${displayValue(emp.teamsUserId)}</div>
            </div>
            <div class="view-detail-item">
                <label>UHY System User ID</label>
                <div class="value">${displayValue(emp.uhySystemUserId)}</div>
            </div>
            <div class="view-detail-item">
                <label>Next of Kin</label>
                <div class="value">${displayValue(emp.nextOfKin)}</div>
            </div>
            <div class="view-detail-item">
                <label>Relationship</label>
                <div class="value">${displayValue(emp.relationship)}</div>
            </div>
            <div class="view-detail-item">
                <label>Next of Kin Contact</label>
                <div class="value">${displayValue(emp.nextOfKinContact)}</div>
            </div>
        </div>

        <div class="view-section-title">Salary & Banking</div>
        <div class="view-details-grid">
            <div class="view-detail-item">
                <label>Bank Name</label>
                <div class="value">${displayValue(emp.bankName)}</div>
            </div>
            <div class="view-detail-item">
                <label>IBAN Number</label>
                <div class="value">${displayValue(emp.ibanNumber)}</div>
            </div>
            <div class="view-detail-item">
                <label>Current Salary/Stipend</label>
                <div class="value">${displayValue(emp.currentSalary)}</div>
            </div>
            <div class="view-detail-item">
                <label>Salary Change Date</label>
                <div class="value">${displayValue(emp.salaryChangeDate)}</div>
            </div>
            <div class="view-detail-item">
                <label>Other Benefits</label>
                <div class="value">${displayValue(emp.otherBenefits)}</div>
            </div>
        </div>

        <div style="margin-top:25px; padding-top:20px; border-top:1px solid #e5e7eb; display:flex; gap:12px;">
            <button class="btn btn-primary" onclick="editEmployee('${emp.id}')">
                <i class="fas fa-edit"></i> Edit Employee
            </button>
            <button class="btn btn-outline" onclick="navigateTo('employees')">
                <i class="fas fa-arrow-left"></i> Back
            </button>
        </div>
    `;

    navigateTo('view');
}

function filterEmployees() {
    renderEmployeeTable();
}

function openAddEmployee() {
    editingId = null;
    document.getElementById('formTitle').textContent = 'Add New Employee';
    clearForm();
    navigateTo('form');
    switchTab('basic');
}

function editEmployee(id) {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;

    editingId = id;
    document.getElementById('formTitle').textContent = 'Edit Employee';

    document.getElementById('staffId').value = emp.id || '';
    document.getElementById('employeeOffice').value = emp.office || '';
    document.getElementById('employeeName').value = emp.name || '';
    document.getElementById('gender').value = emp.gender || '';
    document.getElementById('designation').value = emp.designation || '';
    document.getElementById('department').value = emp.department || '';
    document.getElementById('lineManager').value = emp.lineManager || '';
    document.getElementById('contractType').value = emp.contractType || '';
    document.getElementById('hometown').value = emp.hometown || '';
    document.getElementById('currentStay').value = emp.currentStay || '';
    document.getElementById('status').value = emp.status || '';

    if (emp.photo) {
        const img = document.getElementById('photoPreviewImg');
        const icon = document.getElementById('photoIcon');
        const text = document.getElementById('photoText');
        const fileName = document.getElementById('photoFileName');
        img.src = emp.photo;
        img.style.display = 'block';
        icon.style.display = 'none';
        text.textContent = 'Photo uploaded';
        fileName.textContent = 'Current photo';
        currentPhotoData = emp.photo;
    }

    document.getElementById('designationStartDate').value = emp.designationStartDate || '';
    document.getElementById('joiningDate').value = emp.joiningDate || '';
    document.getElementById('leavingDate').value = emp.leavingDate || '';
    document.getElementById('deptStartDate').value = emp.deptStartDate || '';
    document.getElementById('reportingPartner').value = emp.reportingPartner || '';

    document.getElementById('icapQualification').value = emp.icapQualification || '';
    document.getElementById('icapFts').value = emp.icapFts || '';
    document.getElementById('icapCrn').value = emp.icapCrn || '';
    document.getElementById('icapMembership').value = emp.icapMembership || '';
    document.getElementById('icapMembershipDate').value = emp.icapMembershipDate || '';
    document.getElementById('trainingDuration').value = emp.trainingDuration || '';
    document.getElementById('trainingStartDate').value = emp.trainingStartDate || '';
    document.getElementById('trainingEndDate').value = emp.trainingEndDate || '';

    document.getElementById('matricPercentage').value = emp.matricPercentage || '';
    document.getElementById('fscPercentage').value = emp.fscPercentage || '';
    document.getElementById('otherQualifications').value = emp.otherQualifications || '';
    document.getElementById('universityName').value = emp.universityName || '';
    document.getElementById('otherCertifications').value = emp.otherCertifications || '';
    document.getElementById('pastExperiences').value = emp.pastExperiences || '';

    document.getElementById('mobileNo').value = emp.mobileNo || '';
    document.getElementById('whatsappNo').value = emp.whatsappNo || '';
    document.getElementById('personalEmail').value = emp.personalEmail || '';
    document.getElementById('uhyEmail1').value = emp.uhyEmail1 || '';
    document.getElementById('uhyEmail2').value = emp.uhyEmail2 || '';
    document.getElementById('teamsUserId').value = emp.teamsUserId || '';
    document.getElementById('uhySystemUserId').value = emp.uhySystemUserId || '';
    document.getElementById('nextOfKin').value = emp.nextOfKin || '';
    document.getElementById('relationship').value = emp.relationship || '';
    document.getElementById('nextOfKinContact').value = emp.nextOfKinContact || '';

    document.getElementById('bankName').value = emp.bankName || '';
    document.getElementById('ibanNumber').value = emp.ibanNumber || '';
    document.getElementById('currentSalary').value = emp.currentSalary || '';
    document.getElementById('salaryChangeDate').value = emp.salaryChangeDate || '';
    document.getElementById('otherBenefits').value = emp.otherBenefits || '';

    navigateTo('form');
    switchTab('basic');
}

function deleteEmployee(id) {
    if (confirm('Are you sure you want to delete this employee?')) {
        employees = employees.filter(e => e.id !== id);
        saveData();
        showToast('Employee deleted successfully!');
    }
}

function clearForm() {
    document.querySelectorAll('#page-form input, #page-form select').forEach(el => {
        el.value = '';
    });
    document.querySelectorAll('#page-form select').forEach(el => {
        el.selectedIndex = 0;
    });
    document.getElementById('staffId').value = 'UHY-' + String(employees.length + 1).padStart(3, '0');

    const img = document.getElementById('photoPreviewImg');
    const icon = document.getElementById('photoIcon');
    const text = document.getElementById('photoText');
    const fileName = document.getElementById('photoFileName');
    img.style.display = 'none';
    img.src = '';
    icon.style.display = 'block';
    text.textContent = 'Click to upload photo';
    fileName.textContent = '';
    currentPhotoData = null;
}

function saveEmployee() {
    const empData = {
        id: document.getElementById('staffId').value || 'UHY-' + String(employees.length + 1).padStart(3, '0'),
        name: document.getElementById('employeeName').value,
        office: document.getElementById('employeeOffice').value,
        gender: document.getElementById('gender').value,
        designation: document.getElementById('designation').value,
        department: document.getElementById('department').value,
        lineManager: document.getElementById('lineManager').value,
        contractType: document.getElementById('contractType').value,
        hometown: document.getElementById('hometown').value,
        currentStay: document.getElementById('currentStay').value,
        status: document.getElementById('status').value,
        email: document.getElementById('uhyEmail1').value || document.getElementById('personalEmail').value,
        photo: currentPhotoData || '',
        designationStartDate: document.getElementById('designationStartDate').value,
        joiningDate: document.getElementById('joiningDate').value,
        leavingDate: document.getElementById('leavingDate').value,
        deptStartDate: document.getElementById('deptStartDate').value,
        reportingPartner: document.getElementById('reportingPartner').value,
        icapQualification: document.getElementById('icapQualification').value,
        icapFts: document.getElementById('icapFts').value,
        icapCrn: document.getElementById('icapCrn').value,
        icapMembership: document.getElementById('icapMembership').value,
        icapMembershipDate: document.getElementById('icapMembershipDate').value,
        trainingDuration: document.getElementById('trainingDuration').value,
        trainingStartDate: document.getElementById('trainingStartDate').value,
        trainingEndDate: document.getElementById('trainingEndDate').value,
        matricPercentage: document.getElementById('matricPercentage').value,
        fscPercentage: document.getElementById('fscPercentage').value,
        otherQualifications: document.getElementById('otherQualifications').value,
        universityName: document.getElementById('universityName').value,
        otherCertifications: document.getElementById('otherCertifications').value,
        pastExperiences: document.getElementById('pastExperiences').value,
        mobileNo: document.getElementById('mobileNo').value,
        whatsappNo: document.getElementById('whatsappNo').value,
        personalEmail: document.getElementById('personalEmail').value,
        uhyEmail1: document.getElementById('uhyEmail1').value,
        uhyEmail2: document.getElementById('uhyEmail2').value,
        teamsUserId: document.getElementById('teamsUserId').value,
        uhySystemUserId: document.getElementById('uhySystemUserId').value,
        nextOfKin: document.getElementById('nextOfKin').value,
        relationship: document.getElementById('relationship').value,
        nextOfKinContact: document.getElementById('nextOfKinContact').value,
        bankName: document.getElementById('bankName').value,
        ibanNumber: document.getElementById('ibanNumber').value,
        currentSalary: document.getElementById('currentSalary').value,
        salaryChangeDate: document.getElementById('salaryChangeDate').value,
        otherBenefits: document.getElementById('otherBenefits').value
    };

    if (!empData.name) {
        alert('Please enter employee name.');
        return;
    }

    if (editingId) {
        const index = employees.findIndex(e => e.id === editingId);
        if (index !== -1) {
            employees[index] = empData;
            showToast('Employee updated successfully!');
        }
    } else {
        employees.push(empData);
        showToast('Employee added successfully!');
    }

    saveData();
    navigateTo('employees');
}

// =============================================
// ===== TABS =====
// =============================================

function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.form-tab').forEach(t => t.classList.remove('active'));

    const target = document.getElementById('tab-' + tabId);
    if (target) target.classList.add('active');

    const btn = document.querySelector(`.form-tab[data-tab="${tabId}"]`);
    if (btn) btn.classList.add('active');
}

// =============================================
// ===== DASHBOARD STATS =====
// =============================================

function updateDashboardStats() {
    document.getElementById('totalEmployees').textContent = employees.length;
    document.getElementById('activeEmployees').textContent = employees.filter(e => e.status === 'Active').length;
    document.getElementById('onLeave').textContent = employees.filter(e => e.status === 'On Leave').length;

    const recent = employees.slice(-3).reverse();
    const container = document.getElementById('recentEmployees');
    if (recent.length === 0) {
        container.innerHTML = '<p class="nil-text">No employees added yet. Click "Add New" to get started.</p>';
    } else {
        container.innerHTML = recent.map(emp => `
            <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f0f2f5;">
                <span><strong>${emp.name}</strong> (${emp.id})</span>
                <span style="color: #6b7a93;">${emp.designation || 'N/A'} · ${emp.department || 'N/A'}</span>
            </div>
        `).join('');
    }
}

// =============================================
// ===== TOAST =====
// =============================================

function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMessage').textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// =============================================
// ===== LOGOUT =====
// =============================================

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        showToast('Logged out successfully!');
    }
}

// =============================================
// ===== INIT =====
// =============================================

loadData();
renderEmployeeTable();

window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        closeSidebar();
    }
});