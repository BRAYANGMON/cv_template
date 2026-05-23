import { useState, useRef } from 'react';
import { CVForm } from './components/CVForm';
import { CVPreview } from './components/CVPreview';
import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export interface CVData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    profile: string;
  };
  education: Array<{
    institution: string;
    degree: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  skills: string[];
  languages: Array<{
    language: string;
    level: string;
  }>;
  projects: Array<{
    title: string;
    description: string;
    date: string;
  }>;
  references: Array<{
    name: string;
    relationship: string;
    contact: string;
  }>;
}

export default function App() {
  const cvPreviewRef = useRef<HTMLDivElement>(null);
  const [cvData, setCVData] = useState<CVData>({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      profile: '',
    },
    education: [
      {
        institution: '',
        degree: '',
        startDate: '',
        endDate: '',
        description: '',
      },
    ],
    skills: [],
    languages: [
      {
        language: '',
        level: '',
      },
    ],
    projects: [],
    references: [],
  });

  const handleDownloadPDF = async () => {
    try {
      // Create a temporary container with pure HTML and inline styles
      const tempDiv = document.createElement('div');
      tempDiv.style.cssText = `
        position: absolute;
        left: -9999px;
        top: 0;
        width: 794px;
        background: #ffffff;
        padding: 32px;
        font-family: Arial, sans-serif;
        color: #000000;
      `;

      // Build HTML content with inline styles only
      let html = `
        <div style="background: #ffffff; padding: 32px; font-family: Arial, sans-serif; color: #111827;">
          <div style="margin-bottom: 24px;">
            <h1 style="font-size: 30px; font-weight: 700; color: #111827; margin: 0 0 8px 0;">
              ${cvData.personalInfo.fullName || 'Tu Nombre'}
            </h1>
            <div style="display: flex; flex-wrap: wrap; gap: 16px; font-size: 14px; color: #4b5563;">
              ${cvData.personalInfo.email ? `<span>📧 ${cvData.personalInfo.email}</span>` : ''}
              ${cvData.personalInfo.phone ? `<span>📞 ${cvData.personalInfo.phone}</span>` : ''}
              ${cvData.personalInfo.address ? `<span>📍 ${cvData.personalInfo.address}</span>` : ''}
            </div>
          </div>
      `;

      if (cvData.personalInfo.profile) {
        html += `
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 20px; font-weight: 600; color: #111827; margin: 0 0 12px 0; padding-bottom: 8px; border-bottom: 2px solid #2563eb;">
              Perfil Profesional
            </h2>
            <p style="color: #374151; font-size: 14px; line-height: 1.6; margin: 0;">
              ${cvData.personalInfo.profile}
            </p>
          </div>
        `;
      }

      if (cvData.education.some(edu => edu.institution || edu.degree)) {
        html += `
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 20px; font-weight: 600; color: #111827; margin: 0 0 12px 0; padding-bottom: 8px; border-bottom: 2px solid #2563eb;">
              Educación
            </h2>
        `;
        cvData.education.forEach(edu => {
          if (edu.institution || edu.degree) {
            html += `
              <div style="margin-bottom: 16px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                  <h3 style="font-weight: 600; color: #111827; margin: 0; font-size: 16px;">
                    ${edu.degree || 'Título'}
                  </h3>
                  <span style="color: #4b5563; font-size: 14px;">
                    ${edu.startDate && edu.endDate ? `${edu.startDate} - ${edu.endDate}` : edu.startDate || edu.endDate || ''}
                  </span>
                </div>
                <p style="color: #374151; font-size: 14px; margin: 4px 0;">
                  ${edu.institution}
                </p>
                ${edu.description ? `<p style="color: #4b5563; font-size: 14px; margin: 0;">${edu.description}</p>` : ''}
              </div>
            `;
          }
        });
        html += `</div>`;
      }

      if (cvData.skills.length > 0) {
        html += `
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 20px; font-weight: 600; color: #111827; margin: 0 0 12px 0; padding-bottom: 8px; border-bottom: 2px solid #2563eb;">
              Habilidades
            </h2>
            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        `;
        cvData.skills.forEach(skill => {
          html += `
            <span style="background: #eff6ff; color: #1d4ed8; padding: 4px 12px; border-radius: 9999px; font-size: 14px; display: inline-block;">
              ${skill}
            </span>
          `;
        });
        html += `</div></div>`;
      }

      if (cvData.projects.some(p => p.title)) {
        html += `
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 20px; font-weight: 600; color: #111827; margin: 0 0 12px 0; padding-bottom: 8px; border-bottom: 2px solid #2563eb;">
              Proyectos
            </h2>
        `;
        cvData.projects.forEach(project => {
          if (project.title) {
            html += `
              <div style="margin-bottom: 16px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                  <h3 style="font-weight: 600; color: #111827; margin: 0; font-size: 16px;">
                    ${project.title}
                  </h3>
                  ${project.date ? `<span style="color: #4b5563; font-size: 14px;">${project.date}</span>` : ''}
                </div>
                ${project.description ? `<p style="color: #374151; font-size: 14px; line-height: 1.6; margin: 0;">${project.description}</p>` : ''}
              </div>
            `;
          }
        });
        html += `</div>`;
      }

      if (cvData.languages.some(l => l.language)) {
        html += `
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 20px; font-weight: 600; color: #111827; margin: 0 0 12px 0; padding-bottom: 8px; border-bottom: 2px solid #2563eb;">
              Idiomas
            </h2>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
        `;
        cvData.languages.forEach(lang => {
          if (lang.language) {
            html += `
              <div style="display: flex; justify-content: space-between;">
                <span style="color: #111827;">${lang.language}</span>
                ${lang.level ? `<span style="color: #4b5563;">${lang.level}</span>` : ''}
              </div>
            `;
          }
        });
        html += `</div></div>`;
      }

      if (cvData.references.some(r => r.name)) {
        html += `
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 20px; font-weight: 600; color: #111827; margin: 0 0 12px 0; padding-bottom: 8px; border-bottom: 2px solid #2563eb;">
              Referencias
            </h2>
        `;
        cvData.references.forEach(ref => {
          if (ref.name) {
            html += `
              <div style="margin-bottom: 12px;">
                <h3 style="font-weight: 600; color: #111827; margin: 0 0 4px 0; font-size: 16px;">
                  ${ref.name}
                </h3>
                ${ref.relationship ? `<p style="color: #374151; font-size: 14px; margin: 0 0 2px 0;">${ref.relationship}</p>` : ''}
                ${ref.contact ? `<p style="color: #4b5563; font-size: 14px; margin: 0;">${ref.contact}</p>` : ''}
              </div>
            `;
          }
        });
        html += `</div>`;
      }

      html += `</div>`;
      tempDiv.innerHTML = html;
      document.body.appendChild(tempDiv);

      const canvas = await html2canvas(tempDiv, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      document.body.removeChild(tempDiv);

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`${cvData.personalInfo.fullName || 'CV'}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Generador de Hoja de Vida</h1>
            <p className="text-gray-600 mt-1">Crea tu CV profesional sin experiencia laboral</p>
          </div>
          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-5 h-5" />
            Descargar PDF
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-6 text-gray-900">Información del CV</h2>
            <CVForm cvData={cvData} setCVData={setCVData} />
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-6 text-gray-900">Vista Previa</h2>
            <div className="overflow-auto max-h-[calc(100vh-200px)]">
              <CVPreview ref={cvPreviewRef} cvData={cvData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}