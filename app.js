/**
 * ============================================
 * MALLA CURRICULAR - APPLICATION LOGIC
 * Ciencia de Datos e Inteligencia Artificial
 * Universidad Nacional de Chimborazo
 * ============================================
 */

// ============ STATE ============
let completedSubjects = new Set();

// ============ CONSTANTS ============
const RING_CIRCUMFERENCE = 326.73; // 2 * PI * 52 (radio del círculo SVG)

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', function() {
    loadProgress();
    renderMalla();
    renderCertifications();
    updateAllStates();
});

// ============ LOCAL STORAGE ============

/**
 * Carga el progreso guardado desde localStorage
 */
function loadProgress() {
    const saved = localStorage.getItem('mallaProgress_CDIA');
    if (saved) {
        try {
            completedSubjects = new Set(JSON.parse(saved));
        } catch (e) {
            console.error('Error loading progress:', e);
            completedSubjects = new Set();
        }
    }
}

/**
 * Guarda el progreso en localStorage
 */
function saveProgress() {
    localStorage.setItem('mallaProgress_CDIA', JSON.stringify([...completedSubjects]));
    showToast();
}

// ============ SUBJECT STATUS ============

/**
 * Verifica si una asignatura tiene todos sus prerrequisitos completados
 */
function isSubjectAvailable(code) {
    const subject = SUBJECTS_DATA[code];
    if (!subject || !subject.prereqs || subject.prereqs.length === 0) {
        return true;
    }
    return subject.prereqs.every(prereq => completedSubjects.has(prereq));
}

/**
 * Obtiene el estado actual de una asignatura
 */
function getSubjectStatus(code) {
    if (completedSubjects.has(code)) return 'completed';
    if (isSubjectAvailable(code)) return 'available';
    return 'locked';
}

/**
 * Obtiene las asignaturas que dependen de una asignatura específica
 */
function getDependentSubjects(code) {
    return Object.keys(SUBJECTS_DATA).filter(subjectCode =>
        SUBJECTS_DATA[subjectCode].prereqs.includes(code)
    );
}

// ============ TOGGLE SUBJECT ============

/**
 * Cambia el estado de completado de una asignatura
 */
function toggleSubject(code) {
    const status = getSubjectStatus(code);

    if (status === 'locked') return;

    if (status === 'completed') {
        const completedDependents = getDependentSubjects(code)
            .filter(depCode => completedSubjects.has(depCode));

        if (completedDependents.length > 0) {
            const names = completedDependents
                .map(depCode => SUBJECTS_DATA[depCode].name)
                .join('\n• ');
            alert(`No puedes desmarcar "${SUBJECTS_DATA[code].name}" porque las siguientes asignaturas dependen de ella:\n\n• ${names}`);
            return;
        }

        completedSubjects.delete(code);
    } else {
        completedSubjects.add(code);
    }

    saveProgress();
    updateAllStates();
}

// ============ RENDER ============

/**
 * Renderiza toda la malla curricular
 */
function renderMalla() {
    const grid = document.getElementById('mallaGrid');
    grid.innerHTML = '';

    for (let sem = 1; sem <= TOTAL_SEMESTERS; sem++) {
        const column = document.createElement('div');
        column.className = 'semester-column';
        column.id = `semester-${sem}`;

        const semesterSubjects = Object.entries(SUBJECTS_DATA)
            .filter(([_, subject]) => subject.semester === sem)
            .sort((a, b) => a[1].order - b[1].order);

        semesterSubjects.forEach(([code, subject]) => {
            column.appendChild(createSubjectCard(code, subject));
        });

        grid.appendChild(column);
    }
}

/**
 * Crea el elemento HTML de una tarjeta de asignatura
 */
function createSubjectCard(code, subject) {
    const status = getSubjectStatus(code);
    const prereqNames = subject.prereqs
        .map(p => SUBJECTS_DATA[p]?.name || p)
        .join(', ');

    const card = document.createElement('div');
    card.className = `subject ${status}`;
    card.id = `subject-${code}`;
    card.setAttribute('data-type', subject.type);
    card.setAttribute('data-prereqs', prereqNames ? `Prerrequisitos: ${prereqNames}` : '');
    card.onclick = () => toggleSubject(code);

    card.innerHTML = `
        <div class="subject-header">
            <span class="subject-code">${code}</span>
            <span class="subject-order">${subject.order}</span>
        </div>
        <div class="subject-name">${subject.name}</div>
        <div class="subject-footer">
            <div class="subject-credits">
                <span class="credit-badge">${subject.credits} cr</span>
            </div>
            <span class="subject-status">
                ${getStatusIcon(status)}
            </span>
        </div>
        ${subject.prereqs.length > 0 ? `
            <div class="prereq-indicator">
                <i class="fas fa-link"></i>
                ${subject.prereqs.length} prerreq.
            </div>
        ` : ''}
    `;

    return card;
}

/**
 * Obtiene el icono correspondiente al estado
 */
function getStatusIcon(status) {
    switch (status) {
        case 'completed': return '<i class="fas fa-check-circle"></i>';
        case 'available': return '<i class="far fa-circle"></i>';
        case 'locked': return '<i class="fas fa-lock"></i>';
        default: return '';
    }
}

/**
 * Renderiza las tarjetas de certificaciones
 */
function renderCertifications() {
    const grid = document.getElementById('certificationsGrid');
    grid.innerHTML = '';

    Object.entries(CERTIFICATIONS).forEach(([key, cert]) => {
        const card = document.createElement('div');
        card.className = 'cert-card';
        card.id = `cert-${key}`;

        const subjectsList = cert.subjects.map(code => {
            const subject = SUBJECTS_DATA[code];
            const isCompleted = completedSubjects.has(code);
            return `
                <div class="cert-subject-item ${isCompleted ? 'completed' : 'pending'}">
                    <i class="fas ${isCompleted ? 'fa-check-circle' : 'fa-circle'}"></i>
                    ${subject?.name || code}
                </div>
            `;
        }).join('');

        card.innerHTML = `
            <div class="cert-card-header">
                <span class="cert-card-title">${cert.name}</span>
                <span class="cert-card-badge" id="cert-badge-${key}">0/${cert.subjects.length}</span>
            </div>
            <div class="cert-progress-bar">
                <div class="cert-progress-fill" id="cert-progress-${key}" style="background: ${cert.color};"></div>
            </div>
            <div class="cert-subjects">
                <span id="cert-status-${key}">0 de ${cert.subjects.length} asignaturas completadas</span>
                <div class="cert-subjects-list">
                    ${subjectsList}
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

// ============ UPDATE STATES ============

/**
 * Actualiza todos los estados visuales de la aplicación
 */
function updateAllStates() {
    updateSubjectCards();
    updateMainProgress();
    updateCreditsProgress();
    updateSemesterProgress();
    updateCertifications();
    updateCurriculumUnits();
    updateLinearProgress();
}

/**
 * Actualiza el estado visual de todas las tarjetas de asignaturas
 */
function updateSubjectCards() {
    Object.keys(SUBJECTS_DATA).forEach(code => {
        const card = document.getElementById(`subject-${code}`);
        if (!card) return;

        const status = getSubjectStatus(code);
        card.className = `subject ${status}`;
        card.setAttribute('data-type', SUBJECTS_DATA[code].type);

        const statusSpan = card.querySelector('.subject-status');
        if (statusSpan) {
            statusSpan.innerHTML = getStatusIcon(status);
        }
    });
}

/**
 * Actualiza el progreso principal (asignaturas)
 */
function updateMainProgress() {
    const totalSubjects = Object.keys(SUBJECTS_DATA).length;
    const completedCount = completedSubjects.size;
    const percent = Math.round((completedCount / totalSubjects) * 100);

    // Actualizar texto
    document.getElementById('subjectsCompleted').textContent = completedCount;
    document.getElementById('subjectsTotal').textContent = totalSubjects;
    document.getElementById('subjectsPercent').textContent = `${percent}%`;

    // Actualizar anillo de progreso
    const ring = document.getElementById('subjectsRing');
    const offset = RING_CIRCUMFERENCE - (percent / 100) * RING_CIRCUMFERENCE;
    ring.style.strokeDashoffset = offset;
    ring.style.stroke = '#667eea';

    // Actualizar contadores de estado
    const availableCount = Object.keys(SUBJECTS_DATA).filter(code =>
        !completedSubjects.has(code) && isSubjectAvailable(code)
    ).length;
    const lockedCount = totalSubjects - completedCount - availableCount;

    document.getElementById('statsCompleted').textContent = completedCount;
    document.getElementById('statsAvailable').textContent = availableCount;
    document.getElementById('statsLocked').textContent = lockedCount;
}

/**
 * Actualiza el progreso de créditos para egresar
 */
function updateCreditsProgress() {
    const creditsCompleted = [...completedSubjects].reduce((sum, code) =>
        sum + (SUBJECTS_DATA[code]?.credits || 0), 0
    );
    const percent = Math.round((creditsCompleted / TOTAL_CREDITS) * 100);

    // Actualizar texto
    document.getElementById('creditsCompleted').textContent = creditsCompleted;
    document.getElementById('creditsTotal').textContent = TOTAL_CREDITS;
    document.getElementById('creditsPercent').textContent = `${percent}%`;

    // Actualizar anillo de progreso
    const ring = document.getElementById('creditsRing');
    const offset = RING_CIRCUMFERENCE - (percent / 100) * RING_CIRCUMFERENCE;
    ring.style.strokeDashoffset = offset;
    ring.style.stroke = '#ffd700';
}

/**
 * Actualiza el progreso por semestres
 */
function updateSemesterProgress() {
    let completedSemesters = 0;
    let currentSemester = 1;

    for (let sem = 1; sem <= TOTAL_SEMESTERS; sem++) {
        const semSubjects = Object.entries(SUBJECTS_DATA)
            .filter(([_, s]) => s.semester === sem);
        const allCompleted = semSubjects.every(([code, _]) => completedSubjects.has(code));

        if (allCompleted) {
            completedSemesters++;
        } else if (currentSemester === 1 || completedSemesters === sem - 1) {
            currentSemester = sem;
        }
    }

    // Si todos están completos, mostrar 8
    if (completedSemesters === TOTAL_SEMESTERS) {
        currentSemester = 8;
    }

    document.getElementById('currentSemester').textContent = currentSemester;
    document.getElementById('semestersCompleted').textContent = completedSemesters;
}

/**
 * Actualiza las certificaciones
 */
function updateCertifications() {
    Object.entries(CERTIFICATIONS).forEach(([key, cert]) => {
        const completedInCert = cert.subjects.filter(code => completedSubjects.has(code)).length;
        const total = cert.subjects.length;
        const percent = (completedInCert / total) * 100;
        const isComplete = completedInCert === total;

        // Actualizar barra de progreso
        const progressBar = document.getElementById(`cert-progress-${key}`);
        if (progressBar) {
            progressBar.style.width = `${percent}%`;
        }

        // Actualizar badge
        const badge = document.getElementById(`cert-badge-${key}`);
        if (badge) {
            badge.textContent = `${completedInCert}/${total}`;
        }

        // Actualizar estado
        const status = document.getElementById(`cert-status-${key}`);
        if (status) {
            status.textContent = isComplete
                ? '¡Certificación completada!'
                : `${completedInCert} de ${total} asignaturas completadas`;
        }

        // Actualizar card
        const card = document.getElementById(`cert-${key}`);
        if (card) {
            card.className = `cert-card ${isComplete ? 'completed' : ''}`;
        }

        // Actualizar lista de asignaturas
        const subjectItems = card?.querySelectorAll('.cert-subject-item');
        if (subjectItems) {
            cert.subjects.forEach((code, index) => {
                const item = subjectItems[index];
                if (item) {
                    const isCompleted = completedSubjects.has(code);
                    item.className = `cert-subject-item ${isCompleted ? 'completed' : 'pending'}`;
                    item.querySelector('i').className = `fas ${isCompleted ? 'fa-check-circle' : 'fa-circle'}`;
                }
            });
        }
    });
}

/**
 * Actualiza el progreso de las unidades curriculares
 */
function updateCurriculumUnits() {
    // Unidad Básica (Semestres 1-2)
    const basicaSubjects = Object.entries(SUBJECTS_DATA).filter(([_, s]) => s.semester <= 2);
    const basicaCompleted = basicaSubjects.filter(([code, _]) => completedSubjects.has(code)).length;
    const basicaTotal = basicaSubjects.length;
    const basicaPercent = (basicaCompleted / basicaTotal) * 100;

    document.getElementById('unitBasicaProgress').style.width = `${basicaPercent}%`;
    document.getElementById('unitBasicaStatus').textContent = `${basicaCompleted}/${basicaTotal} asignaturas`;

    const unitBasica = document.getElementById('unitBasica');
    if (basicaCompleted === basicaTotal) {
        unitBasica.classList.add('completed');
    } else {
        unitBasica.classList.remove('completed');
    }

    // Unidad Profesional (Semestres 3-6)
    const profesionalSubjects = Object.entries(SUBJECTS_DATA).filter(([_, s]) => s.semester >= 3 && s.semester <= 6);
    const profesionalCompleted = profesionalSubjects.filter(([code, _]) => completedSubjects.has(code)).length;
    const profesionalTotal = profesionalSubjects.length;
    const profesionalPercent = (profesionalCompleted / profesionalTotal) * 100;

    document.getElementById('unitProfesionalProgress').style.width = `${profesionalPercent}%`;
    document.getElementById('unitProfesionalStatus').textContent = `${profesionalCompleted}/${profesionalTotal} asignaturas`;

    const unitProfesional = document.getElementById('unitProfesional');
    if (profesionalCompleted === profesionalTotal) {
        unitProfesional.classList.add('completed');
    } else {
        unitProfesional.classList.remove('completed');
    }

    // Unidad de Titulación (Semestres 7-8)
    const titulacionSubjects = Object.entries(SUBJECTS_DATA).filter(([_, s]) => s.semester >= 7);
    const titulacionCompleted = titulacionSubjects.filter(([code, _]) => completedSubjects.has(code)).length;
    const titulacionTotal = titulacionSubjects.length;
    const titulacionPercent = (titulacionCompleted / titulacionTotal) * 100;

    document.getElementById('unitTitulacionProgress').style.width = `${titulacionPercent}%`;
    document.getElementById('unitTitulacionStatus').textContent = `${titulacionCompleted}/${titulacionTotal} asignaturas`;

    const unitTitulacion = document.getElementById('unitTitulacion');
    if (titulacionCompleted === titulacionTotal) {
        unitTitulacion.classList.add('completed');
    } else {
        unitTitulacion.classList.remove('completed');
    }
}

/**
 * Actualiza la barra de progreso lineal principal
 */
function updateLinearProgress() {
    const totalSubjects = Object.keys(SUBJECTS_DATA).length;
    const progressPercent = (completedSubjects.size / totalSubjects) * 100;
    document.getElementById('mainProgressBar').style.width = `${progressPercent}%`;
}

// ============ UTILITY FUNCTIONS ============

/**
 * Muestra la notificación toast
 */
function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

/**
 * Reinicia todo el progreso
 */
function resetProgress() {
    if (confirm('¿Estás seguro de que quieres reiniciar todo tu progreso?\n\nEsta acción eliminará todas las asignaturas marcadas como aprobadas.')) {
        completedSubjects.clear();
        saveProgress();
        renderCertifications();
        updateAllStates();
    }
}

// ============ EXPORT FOR TESTING ============
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isSubjectAvailable,
        getSubjectStatus,
        getDependentSubjects,
        toggleSubject
    };
}
