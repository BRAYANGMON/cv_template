import { forwardRef } from 'react';
import { CVData } from '../App';

interface CVPreviewProps {
  cvData: CVData;
}

export const CVPreview = forwardRef<HTMLDivElement, CVPreviewProps>(({ cvData }, ref) => {
  const styles = {
    container: {
      all: 'initial' as const,
      display: 'block',
      backgroundColor: '#ffffff',
      padding: '32px',
      minHeight: '297mm',
      border: '1px solid #e5e7eb',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      color: '#000000',
      boxSizing: 'border-box' as const,
    },
    title: {
      fontSize: '30px',
      fontWeight: '700' as const,
      color: '#111827',
      marginBottom: '8px',
    },
    contactInfo: {
      display: 'flex',
      flexWrap: 'wrap' as const,
      gap: '16px',
      fontSize: '14px',
      color: '#4b5563',
    },
    sectionTitle: {
      fontSize: '20px',
      fontWeight: '600' as const,
      color: '#111827',
      marginBottom: '12px',
      paddingBottom: '8px',
      borderBottom: '2px solid #2563eb',
    },
    text: {
      color: '#374151',
      fontSize: '14px',
      lineHeight: '1.6',
    },
    textSmall: {
      color: '#4b5563',
      fontSize: '14px',
    },
    skillBadge: {
      backgroundColor: '#eff6ff',
      color: '#1d4ed8',
      padding: '4px 12px',
      borderRadius: '9999px',
      fontSize: '14px',
      display: 'inline-block' as const,
    },
  };

  return (
    <div ref={ref} style={styles.container}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={styles.title}>
          {cvData.personalInfo.fullName || 'Tu Nombre'}
        </h1>
        <div style={styles.contactInfo}>
          {cvData.personalInfo.email && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>📧 {cvData.personalInfo.email}</span>
            </div>
          )}
          {cvData.personalInfo.phone && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>📞 {cvData.personalInfo.phone}</span>
            </div>
          )}
          {cvData.personalInfo.address && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>📍 {cvData.personalInfo.address}</span>
            </div>
          )}
        </div>
      </div>

      {cvData.personalInfo.profile && (
        <section style={{ marginBottom: '24px' }}>
          <h2 style={styles.sectionTitle}>Perfil Profesional</h2>
          <p style={styles.text}>{cvData.personalInfo.profile}</p>
        </section>
      )}

      {cvData.education.some((edu) => edu.institution || edu.degree) && (
        <section style={{ marginBottom: '24px' }}>
          <h2 style={styles.sectionTitle}>Educación</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {cvData.education.map(
              (edu, index) =>
                (edu.institution || edu.degree) && (
                  <div key={index}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '4px' }}>
                      <h3 style={{ fontWeight: '600' as const, color: '#111827' }}>{edu.degree || 'Título'}</h3>
                      <span style={styles.textSmall}>
                        {edu.startDate && edu.endDate
                          ? `${edu.startDate} - ${edu.endDate}`
                          : edu.startDate || edu.endDate}
                      </span>
                    </div>
                    <p style={{ ...styles.text, marginBottom: '4px' }}>{edu.institution}</p>
                    {edu.description && (
                      <p style={styles.textSmall}>{edu.description}</p>
                    )}
                  </div>
                )
            )}
          </div>
        </section>
      )}

      {cvData.skills.length > 0 && (
        <section style={{ marginBottom: '24px' }}>
          <h2 style={styles.sectionTitle}>Habilidades</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {cvData.skills.map((skill, index) => (
              <span key={index} style={styles.skillBadge}>
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {cvData.projects.some((project) => project.title) && (
        <section style={{ marginBottom: '24px' }}>
          <h2 style={styles.sectionTitle}>Proyectos</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {cvData.projects.map(
              (project, index) =>
                project.title && (
                  <div key={index}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '4px' }}>
                      <h3 style={{ fontWeight: '600' as const, color: '#111827' }}>{project.title}</h3>
                      {project.date && <span style={styles.textSmall}>{project.date}</span>}
                    </div>
                    {project.description && (
                      <p style={styles.text}>{project.description}</p>
                    )}
                  </div>
                )
            )}
          </div>
        </section>
      )}

      {cvData.languages.some((lang) => lang.language) && (
        <section style={{ marginBottom: '24px' }}>
          <h2 style={styles.sectionTitle}>Idiomas</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {cvData.languages.map(
              (lang, index) =>
                lang.language && (
                  <div key={index} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#111827' }}>{lang.language}</span>
                    {lang.level && <span style={{ color: '#4b5563' }}>{lang.level}</span>}
                  </div>
                )
            )}
          </div>
        </section>
      )}

      {cvData.references.some((ref) => ref.name) && (
        <section style={{ marginBottom: '24px' }}>
          <h2 style={styles.sectionTitle}>Referencias</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {cvData.references.map(
              (ref, index) =>
                ref.name && (
                  <div key={index}>
                    <h3 style={{ fontWeight: '600' as const, color: '#111827' }}>{ref.name}</h3>
                    {ref.relationship && (
                      <p style={styles.text}>{ref.relationship}</p>
                    )}
                    {ref.contact && <p style={styles.textSmall}>{ref.contact}</p>}
                  </div>
                )
            )}
          </div>
        </section>
      )}
    </div>
  );
});

CVPreview.displayName = 'CVPreview';
