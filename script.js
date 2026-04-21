// DOM Elements
const form = document.getElementById('resumeForm');
const preview = document.getElementById('resumePreview');
const saveDraftBtn = document.getElementById('saveDraft');
const exportBtn = document.getElementById('exportPDF');
const resetBtn = document.getElementById('resetForm');
const lightModeBtn = document.getElementById('lightMode');
const darkModeBtn = document.getElementById('darkMode');
const templateSelect = document.getElementById('templateStyle');

// Load saved data on page load
document.addEventListener('DOMContentLoaded', () => {
    loadDraft();
    setupEventListeners();
    updatePreview();
    
    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        darkModeBtn.classList.add('active');
        lightModeBtn.classList.remove('active');
    } else {
        lightModeBtn.classList.add('active');
        darkModeBtn.classList.remove('active');
    }
});

function setupEventListeners() {
    // Real-time preview on any input
    const inputs = ['fullName', 'title', 'email', 'phone', 'location', 'socialLink', 
                    'summary', 'skills', 'experience', 'education'];
    inputs.forEach(id => {
        document.getElementById(id).addEventListener('input', updatePreview);
    });
    
    templateSelect.addEventListener('change', updatePreview);
    saveDraftBtn.addEventListener('click', saveDraft);
    exportBtn.addEventListener('click', exportToPDF);
    resetBtn.addEventListener('click', resetForm);
    lightModeBtn.addEventListener('click', () => setTheme('light'));
    darkModeBtn.addEventListener('click', () => setTheme('dark'));
}

function updatePreview() {
    // Get form values
    const fullName = document.getElementById('fullName').value || 'Your Name';
    const title = document.getElementById('title').value || 'Professional Title';
    const email = document.getElementById('email').value || 'email@example.com';
    const phone = document.getElementById('phone').value || '+1 234 567 8900';
    const location = document.getElementById('location').value || 'City, Country';
    const socialLink = document.getElementById('socialLink').value || '#';
    const summary = document.getElementById('summary').value || 'Write your professional summary here...';
    const skills = document.getElementById('skills').value.split(',').map(s => s.trim());
    const experience = document.getElementById('experience').value || 'Add your work experience...';
    const education = document.getElementById('education').value || 'Add your education...';
    const template = templateSelect.value;
    
    preview.className = `resume-preview ${template}`;
    
    const validSkills = skills.filter(s => s !== '');
    const skillsHTML = validSkills.length > 0 
        ? `<div class="skills-list">${validSkills.map(skill => `<span class="skill-tag">${escapeHtml(skill)}</span>`).join('')}</div>`
        : '<p>No skills added yet</p>';
    
    const socialHTML = socialLink && socialLink !== '#'
        ? `<a href="${escapeHtml(socialLink)}" target="_blank" style="color: inherit; text-decoration: none;">🔗 Portfolio/LinkedIn</a>`
        : '';
    
    // Template rendering
    if (template === 'gradient') {
        preview.innerHTML = `
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 25px; border-radius: 12px 12px 0 0; margin: -30px -30px 20px -30px;">
                <h1 style="color: white; margin: 0;">${escapeHtml(fullName)}</h1>
                <div style="font-size: 18px; opacity: 0.95; margin-top: 8px;">${escapeHtml(title)}</div>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                <div>📧 ${escapeHtml(email)}</div>
                <div>📞 ${escapeHtml(phone)}</div>
                <div>📍 ${escapeHtml(location)}</div>
                ${socialHTML ? `<div>${socialHTML}</div>` : ''}
            </div>
            <div class="section"><div class="section-title" style="border-left-color: #764ba2;">Professional Summary</div><p>${escapeHtml(summary).replace(/\n/g, '<br>')}</p></div>
            <div class="section"><div class="section-title" style="border-left-color: #764ba2;">Core Skills</div>${skillsHTML}</div>
            <div class="section"><div class="section-title" style="border-left-color: #764ba2;">Work Experience</div><div class="experience-item">${escapeHtml(experience).replace(/\n/g, '<br>')}</div></div>
            <div class="section"><div class="section-title" style="border-left-color: #764ba2;">Education</div><div class="education-item">${escapeHtml(education).replace(/\n/g, '<br>')}</div></div>
        `;
    } 
    else if (template === 'sidebar') {
        preview.innerHTML = `
            <div style="display: grid; grid-template-columns: 0.8fr 2fr; gap: 25px;">
                <div style="background: #1e293b; color: white; padding: 20px; border-radius: 12px; margin: -30px 0 -30px -30px; width: calc(100% + 15px);">
                    <h2 style="color: white; font-size: 24px; margin-bottom: 5px;">${escapeHtml(fullName)}</h2>
                    <div style="color: #94a3b8; margin-bottom: 20px;">${escapeHtml(title)}</div>
                    <div style="margin-top: 20px;"><strong>📧</strong><br>${escapeHtml(email)}</div>
                    <div style="margin-top: 12px;"><strong>📞</strong><br>${escapeHtml(phone)}</div>
                    <div style="margin-top: 12px;"><strong>📍</strong><br>${escapeHtml(location)}</div>
                    ${socialHTML ? `<div style="margin-top: 12px;"><strong>🔗</strong><br>${socialHTML}</div>` : ''}
                </div>
                <div>
                    <div class="section"><div class="section-title">Summary</div><p>${escapeHtml(summary).replace(/\n/g, '<br>')}</p></div>
                    <div class="section"><div class="section-title">Skills</div>${skillsHTML}</div>
                    <div class="section"><div class="section-title">Experience</div><div class="experience-item">${escapeHtml(experience).replace(/\n/g, '<br>')}</div></div>
                    <div class="section"><div class="section-title">Education</div><div class="education-item">${escapeHtml(education).replace(/\n/g, '<br>')}</div></div>
                </div>
            </div>
        `;
    }
    else if (template === 'cards') {
        preview.innerHTML = `
            <h1 style="text-align: center; color: #1e293b;">${escapeHtml(fullName)}</h1>
            <div style="text-align: center; color: #667eea; margin-bottom: 20px;">${escapeHtml(title)}</div>
            <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; padding: 15px; background: #f8fafc; border-radius: 12px; margin-bottom: 25px;">
                <span>📧 ${escapeHtml(email)}</span>
                <span>📞 ${escapeHtml(phone)}</span>
                <span>📍 ${escapeHtml(location)}</span>
                ${socialHTML ? `<span>${socialHTML}</span>` : ''}
            </div>
            <div style="background: white; border-radius: 12px; padding: 15px; margin-bottom: 15px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); border: 1px solid #e2e8f0;">
                <div class="section-title">📌 Professional Summary</div>
                <p>${escapeHtml(summary).replace(/\n/g, '<br>')}</p>
            </div>
            <div style="background: white; border-radius: 12px; padding: 15px; margin-bottom: 15px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); border: 1px solid #e2e8f0;">
                <div class="section-title">⚡ Core Skills</div>${skillsHTML}
            </div>
            <div style="background: white; border-radius: 12px; padding: 15px; margin-bottom: 15px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); border: 1px solid #e2e8f0;">
                <div class="section-title">💼 Work Experience</div>
                <div class="experience-item">${escapeHtml(experience).replace(/\n/g, '<br>')}</div>
            </div>
            <div style="background: white; border-radius: 12px; padding: 15px; margin-bottom: 15px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); border: 1px solid #e2e8f0;">
                <div class="section-title">🎓 Education</div>
                <div class="education-item">${escapeHtml(education).replace(/\n/g, '<br>')}</div>
            </div>
        `;
    }
    else if (template === 'elegant') {
        preview.innerHTML = `
            <div style="text-align: center; border-bottom: 2px solid #d4af37; padding-bottom: 20px; margin-bottom: 20px;">
                <h1 style="margin-bottom: 5px;">${escapeHtml(fullName)}</h1>
                <div style="color: #b8860b; font-size: 18px; letter-spacing: 1px;">${escapeHtml(title)}</div>
                <div style="margin-top: 15px; color: #666;">${escapeHtml(email)} | ${escapeHtml(phone)} | ${escapeHtml(location)} ${socialHTML ? `| ${socialHTML}` : ''}</div>
            </div>
            <div class="section"><div class="section-title">Professional Summary</div><p style="font-style: italic;">${escapeHtml(summary).replace(/\n/g, '<br>')}</p></div>
            <div class="section"><div class="section-title">Core Skills</div>${skillsHTML}</div>
            <div class="section"><div class="section-title">Work Experience</div><div class="experience-item">${escapeHtml(experience).replace(/\n/g, '<br>')}</div></div>
            <div class="section"><div class="section-title">Education</div><div class="education-item">${escapeHtml(education).replace(/\n/g, '<br>')}</div></div>
        `;
    }
    else if (template === 'tech') {
        preview.innerHTML = `
            <div style="border-bottom: 2px solid #00ff88; padding-bottom: 15px; margin-bottom: 20px;">
                <h1 style="font-size: 32px;">> ${escapeHtml(fullName)}</h1>
                <div style="color: #00ff88;">$ ${escapeHtml(title)}</div>
                <div style="margin-top: 10px; font-size: 12px;">${escapeHtml(email)} | ${escapeHtml(phone)} | ${escapeHtml(location)}</div>
                ${socialHTML ? `<div style="font-size: 12px;">${socialHTML}</div>` : ''}
            </div>
            <div class="section"><div class="section-title">// Professional Summary</div><p>${escapeHtml(summary).replace(/\n/g, '<br>')}</p></div>
            <div class="section"><div class="section-title">// Core Skills</div>${skillsHTML}</div>
            <div class="section"><div class="section-title">// Work Experience</div><div class="experience-item">${escapeHtml(experience).replace(/\n/g, '<br>')}</div></div>
            <div class="section"><div class="section-title">// Education</div><div class="education-item">${escapeHtml(education).replace(/\n/g, '<br>')}</div></div>
        `;
    }
    else if (template === 'creative') {
        preview.innerHTML = `
            <div style="text-align: center; padding: 20px; background: rgba(255,255,255,0.15); border-radius: 20px; margin-bottom: 25px;">
                <h1 style="font-size: 42px;">✨ ${escapeHtml(fullName)} ✨</h1>
                <div style="font-size: 20px;">${escapeHtml(title)}</div>
            </div>
            <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; margin-bottom: 25px;">${escapeHtml(email)} | ${escapeHtml(phone)} | ${escapeHtml(location)} ${socialHTML ? `| ${socialHTML}` : ''}</div>
            <div class="section"><div class="section-title">🎯 About Me</div><p>${escapeHtml(summary).replace(/\n/g, '<br>')}</p></div>
            <div class="section"><div class="section-title">🛠️ Skills & Tools</div>${skillsHTML}</div>
            <div class="section"><div class="section-title">💼 Work Journey</div><div class="experience-item">${escapeHtml(experience).replace(/\n/g, '<br>')}</div></div>
            <div class="section"><div class="section-title">📚 Education</div><div class="education-item">${escapeHtml(education).replace(/\n/g, '<br>')}</div></div>
        `;
    }
    else if (template === 'corporate') {
        preview.innerHTML = `
            <div style="margin-bottom: 20px;">
                <h1 style="color: #003366;">${escapeHtml(fullName)}</h1>
                <div style="color: #006699; font-size: 18px;">${escapeHtml(title)}</div>
                <hr style="border: 1px solid #003366; margin: 10px 0;">
                <div>📧 ${escapeHtml(email)} | 📞 ${escapeHtml(phone)} | 📍 ${escapeHtml(location)} ${socialHTML ? `| ${socialHTML}` : ''}</div>
            </div>
            <div class="section"><div class="section-title">PROFESSIONAL SUMMARY</div><p>${escapeHtml(summary).replace(/\n/g, '<br>')}</p></div>
            <div class="section"><div class="section-title">CORE COMPETENCIES</div>${skillsHTML}</div>
            <div class="section"><div class="section-title">PROFESSIONAL EXPERIENCE</div><div class="experience-item">${escapeHtml(experience).replace(/\n/g, '<br>')}</div></div>
            <div class="section"><div class="section-title">EDUCATION</div><div class="education-item">${escapeHtml(education).replace(/\n/g, '<br>')}</div></div>
        `;
    }
    else if (template === 'academic') {
        preview.innerHTML = `
            <div style="text-align: center; margin-bottom: 25px;">
                <h1 style="margin-bottom: 0;">${escapeHtml(fullName)}</h1>
                <div style="font-size: 16px; color: #2c3e2f;">${escapeHtml(title)}</div>
                <div style="margin-top: 10px;">${escapeHtml(email)} | ${escapeHtml(phone)} | ${escapeHtml(location)}</div>
                ${socialHTML ? `<div>${socialHTML}</div>` : ''}
            </div>
            <div class="section"><div class="section-title">Abstract / Summary</div><p>${escapeHtml(summary).replace(/\n/g, '<br>')}</p></div>
            <div class="section"><div class="section-title">Research Skills</div>${skillsHTML}</div>
            <div class="section"><div class="section-title">Academic Experience</div><div class="experience-item">${escapeHtml(experience).replace(/\n/g, '<br>')}</div></div>
            <div class="section"><div class="section-title">Education & Credentials</div><div class="education-item">${escapeHtml(education).replace(/\n/g, '<br>')}</div></div>
        `;
    }
    else if (template === 'freelance') {
        preview.innerHTML = `
            <div style="background: #e67e22; color: white; padding: 20px; margin: -30px -30px 20px -30px;">
                <h1 style="color: white; margin: 0;">${escapeHtml(fullName)}</h1>
                <div style="font-size: 18px;">${escapeHtml(title)}</div>
                <div style="margin-top: 10px;">📧 ${escapeHtml(email)} | 📞 ${escapeHtml(phone)} | 📍 ${escapeHtml(location)}</div>
                ${socialHTML ? `<div>${socialHTML}</div>` : ''}
            </div>
            <div class="section"><div class="section-title">About Me</div><p>${escapeHtml(summary).replace(/\n/g, '<br>')}</p></div>
            <div class="section"><div class="section-title">Skills & Expertise</div>${skillsHTML}</div>
            <div class="section"><div class="section-title">Client Work</div><div class="experience-item">${escapeHtml(experience).replace(/\n/g, '<br>')}</div></div>
            <div class="section"><div class="section-title">Education</div><div class="education-item">${escapeHtml(education).replace(/\n/g, '<br>')}</div></div>
        `;
    }
    else if (template === 'executive') {
        preview.innerHTML = `
            <div style="text-align: center; border-bottom: 3px double #c0a050; padding-bottom: 20px; margin-bottom: 20px;">
                <h1 style="font-size: 48px; letter-spacing: 4px;">${escapeHtml(fullName)}</h1>
                <div style="color: #c0a050; font-size: 20px; font-family: 'Georgia', serif;">${escapeHtml(title)}</div>
                <div style="margin-top: 15px;">${escapeHtml(email)} | ${escapeHtml(phone)} | ${escapeHtml(location)}</div>
                ${socialHTML ? `<div>${socialHTML}</div>` : ''}
            </div>
            <div class="section"><div class="section-title">Executive Summary</div><p>${escapeHtml(summary).replace(/\n/g, '<br>')}</p></div>
            <div class="section"><div class="section-title">Core Competencies</div>${skillsHTML}</div>
            <div class="section"><div class="section-title">Leadership Experience</div><div class="experience-item">${escapeHtml(experience).replace(/\n/g, '<br>')}</div></div>
            <div class="section"><div class="section-title">Education & Certifications</div><div class="education-item">${escapeHtml(education).replace(/\n/g, '<br>')}</div></div>
        `;
    }
    else if (template === 'modern') {
        preview.innerHTML = `
            <h1>${escapeHtml(fullName)}</h1>
            <div class="job-title">${escapeHtml(title)}</div>
            <div class="contact-info">
                <span>📧 ${escapeHtml(email)}</span>
                <span>📞 ${escapeHtml(phone)}</span>
                <span>📍 ${escapeHtml(location)}</span>
                ${socialHTML ? `<span>${socialHTML}</span>` : ''}
            </div>
            <div class="section"><div class="section-title">Professional Summary</div><p>${escapeHtml(summary).replace(/\n/g, '<br>')}</p></div>
            <div class="section"><div class="section-title">Core Skills</div>${skillsHTML}</div>
            <div class="section"><div class="section-title">Work Experience</div><div class="experience-item">${escapeHtml(experience).replace(/\n/g, '<br>')}</div></div>
            <div class="section"><div class="section-title">Education</div><div class="education-item">${escapeHtml(education).replace(/\n/g, '<br>')}</div></div>
        `;
    }
    else if (template === 'classic') {
        preview.innerHTML = `
            <h1 style="text-align: center;">${escapeHtml(fullName)}</h1>
            <div style="text-align: center; font-size: 18px; margin-bottom: 20px;">${escapeHtml(title)}</div>
            <div style="text-align: center; padding: 10px; border-top: 1px solid #ccc; border-bottom: 1px solid #ccc; margin-bottom: 20px;">
                ${escapeHtml(email)} | ${escapeHtml(phone)} | ${escapeHtml(location)} ${socialHTML ? `| ${socialHTML}` : ''}
            </div>
            <div class="section"><div class="section-title">Professional Summary</div><p>${escapeHtml(summary).replace(/\n/g, '<br>')}</p></div>
            <div class="section"><div class="section-title">Core Skills</div>${skillsHTML}</div>
            <div class="section"><div class="section-title">Work Experience</div><div class="experience-item">${escapeHtml(experience).replace(/\n/g, '<br>')}</div></div>
            <div class="section"><div class="section-title">Education</div><div class="education-item">${escapeHtml(education).replace(/\n/g, '<br>')}</div></div>
        `;
    }
    else if (template === 'minimal') {
        preview.innerHTML = `
            <h1 style="font-size: 28px; margin-bottom: 5px;">${escapeHtml(fullName)}</h1>
            <div style="font-size: 16px; color: #666; margin-bottom: 15px;">${escapeHtml(title)}</div>
            <div style="font-size: 13px; color: #888; margin-bottom: 25px;">${escapeHtml(email)} | ${escapeHtml(phone)} | ${escapeHtml(location)} ${socialHTML ? `| ${socialHTML}` : ''}</div>
            <div class="section"><div class="section-title">Summary</div><p style="font-size: 14px;">${escapeHtml(summary).replace(/\n/g, '<br>')}</p></div>
            <div class="section"><div class="section-title">Skills</div>${skillsHTML}</div>
            <div class="section"><div class="section-title">Experience</div><div class="experience-item" style="font-size: 14px;">${escapeHtml(experience).replace(/\n/g, '<br>')}</div></div>
            <div class="section"><div class="section-title">Education</div><div class="education-item" style="font-size: 14px;">${escapeHtml(education).replace(/\n/g, '<br>')}</div></div>
        `;
    }
}

// Helper function to prevent XSS attacks
function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function saveDraft() {
    const formData = {
        fullName: document.getElementById('fullName').value,
        title: document.getElementById('title').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        location: document.getElementById('location').value,
        socialLink: document.getElementById('socialLink').value,
        summary: document.getElementById('summary').value,
        skills: document.getElementById('skills').value,
        experience: document.getElementById('experience').value,
        education: document.getElementById('education').value,
        template: document.getElementById('templateStyle').value
    };
    
    localStorage.setItem('resumeDraft', JSON.stringify(formData));
    showNotification('✅ Draft saved successfully!', 'success');
}

function loadDraft() {
    const saved = localStorage.getItem('resumeDraft');
    if (saved) {
        const data = JSON.parse(saved);
        document.getElementById('fullName').value = data.fullName || '';
        document.getElementById('title').value = data.title || '';
        document.getElementById('email').value = data.email || '';
        document.getElementById('phone').value = data.phone || '';
        document.getElementById('location').value = data.location || '';
        document.getElementById('socialLink').value = data.socialLink || '';
        document.getElementById('summary').value = data.summary || '';
        document.getElementById('skills').value = data.skills || '';
        document.getElementById('experience').value = data.experience || '';
        document.getElementById('education').value = data.education || '';
        document.getElementById('templateStyle').value = data.template || 'modern';
        updatePreview();
        showNotification('📂 Draft loaded', 'info');
    }
}

function resetForm() {
    if (confirm('Are you sure you want to clear all fields?')) {
        form.reset();
        updatePreview();
        showNotification('🗑️ Form cleared', 'info');
    }
}

function exportToPDF() {
    const element = document.getElementById('resumePreview');
    const opt = {
        margin: [0.5, 0.5, 0.5, 0.5],
        filename: `${document.getElementById('fullName').value || 'resume'}_resume.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, letterRendering: true },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    showNotification('📄 Generating PDF...', 'info');
    html2pdf().set(opt).from(element).save()
        .then(() => {
            showNotification('✅ PDF exported successfully!', 'success');
        })
        .catch(err => {
            showNotification('❌ Error generating PDF', 'error');
            console.error(err);
        });
}

function setTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
        darkModeBtn.classList.add('active');
        lightModeBtn.classList.remove('active');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
        lightModeBtn.classList.add('active');
        darkModeBtn.classList.remove('active');
    }
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        font-weight: 500;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);