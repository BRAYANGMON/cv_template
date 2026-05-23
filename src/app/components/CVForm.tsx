import { CVData } from '../App';
import { Plus, Trash2 } from 'lucide-react';

interface CVFormProps {
  cvData: CVData;
  setCVData: (data: CVData) => void;
}

export function CVForm({ cvData, setCVData }: CVFormProps) {
  const updatePersonalInfo = (field: keyof CVData['personalInfo'], value: string) => {
    setCVData({
      ...cvData,
      personalInfo: {
        ...cvData.personalInfo,
        [field]: value,
      },
    });
  };

  const addEducation = () => {
    setCVData({
      ...cvData,
      education: [
        ...cvData.education,
        {
          institution: '',
          degree: '',
          startDate: '',
          endDate: '',
          description: '',
        },
      ],
    });
  };

  const updateEducation = (index: number, field: string, value: string) => {
    const newEducation = [...cvData.education];
    newEducation[index] = { ...newEducation[index], [field]: value };
    setCVData({ ...cvData, education: newEducation });
  };

  const removeEducation = (index: number) => {
    setCVData({
      ...cvData,
      education: cvData.education.filter((_, i) => i !== index),
    });
  };

  const addSkill = () => {
    const skill = prompt('Ingresa una habilidad:');
    if (skill) {
      setCVData({ ...cvData, skills: [...cvData.skills, skill] });
    }
  };

  const removeSkill = (index: number) => {
    setCVData({
      ...cvData,
      skills: cvData.skills.filter((_, i) => i !== index),
    });
  };

  const addLanguage = () => {
    setCVData({
      ...cvData,
      languages: [...cvData.languages, { language: '', level: '' }],
    });
  };

  const updateLanguage = (index: number, field: string, value: string) => {
    const newLanguages = [...cvData.languages];
    newLanguages[index] = { ...newLanguages[index], [field]: value };
    setCVData({ ...cvData, languages: newLanguages });
  };

  const removeLanguage = (index: number) => {
    setCVData({
      ...cvData,
      languages: cvData.languages.filter((_, i) => i !== index),
    });
  };

  const addProject = () => {
    setCVData({
      ...cvData,
      projects: [
        ...cvData.projects,
        {
          title: '',
          description: '',
          date: '',
        },
      ],
    });
  };

  const updateProject = (index: number, field: string, value: string) => {
    const newProjects = [...cvData.projects];
    newProjects[index] = { ...newProjects[index], [field]: value };
    setCVData({ ...cvData, projects: newProjects });
  };

  const removeProject = (index: number) => {
    setCVData({
      ...cvData,
      projects: cvData.projects.filter((_, i) => i !== index),
    });
  };

  const addReference = () => {
    setCVData({
      ...cvData,
      references: [
        ...cvData.references,
        {
          name: '',
          relationship: '',
          contact: '',
        },
      ],
    });
  };

  const updateReference = (index: number, field: string, value: string) => {
    const newReferences = [...cvData.references];
    newReferences[index] = { ...newReferences[index], [field]: value };
    setCVData({ ...cvData, references: newReferences });
  };

  const removeReference = (index: number) => {
    setCVData({
      ...cvData,
      references: cvData.references.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Información Personal</h3>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Nombre completo"
            value={cvData.personalInfo.fullName}
            onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            value={cvData.personalInfo.email}
            onChange={(e) => updatePersonalInfo('email', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="tel"
            placeholder="Teléfono"
            value={cvData.personalInfo.phone}
            onChange={(e) => updatePersonalInfo('phone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="text"
            placeholder="Dirección"
            value={cvData.personalInfo.address}
            onChange={(e) => updatePersonalInfo('address', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <textarea
            placeholder="Perfil profesional (breve descripción sobre ti)"
            value={cvData.personalInfo.profile}
            onChange={(e) => updatePersonalInfo('profile', e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Educación</h3>
          <button
            onClick={addEducation}
            className="flex items-center gap-1 text-blue-600 hover:text-blue-700"
          >
            <Plus className="w-4 h-4" />
            Agregar
          </button>
        </div>
        {cvData.education.map((edu, index) => (
          <div key={index} className="space-y-3 mb-4 p-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start">
              <h4 className="text-sm font-medium text-gray-700">Educación {index + 1}</h4>
              {cvData.education.length > 1 && (
                <button
                  onClick={() => removeEducation(index)}
                  className="text-red-500 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <input
              type="text"
              placeholder="Institución"
              value={edu.institution}
              onChange={(e) => updateEducation(index, 'institution', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Título o programa"
              value={edu.degree}
              onChange={(e) => updateEducation(index, 'degree', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Fecha inicio"
                value={edu.startDate}
                onChange={(e) => updateEducation(index, 'startDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Fecha fin"
                value={edu.endDate}
                onChange={(e) => updateEducation(index, 'endDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <textarea
              placeholder="Descripción (opcional)"
              value={edu.description}
              onChange={(e) => updateEducation(index, 'description', e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        ))}
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Habilidades</h3>
          <button
            onClick={addSkill}
            className="flex items-center gap-1 text-blue-600 hover:text-blue-700"
          >
            <Plus className="w-4 h-4" />
            Agregar
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {cvData.skills.map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
            >
              <span>{skill}</span>
              <button
                onClick={() => removeSkill(index)}
                className="hover:text-blue-900"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Idiomas</h3>
          <button
            onClick={addLanguage}
            className="flex items-center gap-1 text-blue-600 hover:text-blue-700"
          >
            <Plus className="w-4 h-4" />
            Agregar
          </button>
        </div>
        {cvData.languages.map((lang, index) => (
          <div key={index} className="flex gap-3 mb-3">
            <input
              type="text"
              placeholder="Idioma"
              value={lang.language}
              onChange={(e) => updateLanguage(index, 'language', e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Nivel"
              value={lang.level}
              onChange={(e) => updateLanguage(index, 'level', e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {cvData.languages.length > 1 && (
              <button
                onClick={() => removeLanguage(index)}
                className="text-red-500 hover:text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Proyectos</h3>
          <button
            onClick={addProject}
            className="flex items-center gap-1 text-blue-600 hover:text-blue-700"
          >
            <Plus className="w-4 h-4" />
            Agregar
          </button>
        </div>
        {cvData.projects.map((project, index) => (
          <div key={index} className="space-y-3 mb-4 p-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start">
              <h4 className="text-sm font-medium text-gray-700">Proyecto {index + 1}</h4>
              <button
                onClick={() => removeProject(index)}
                className="text-red-500 hover:text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <input
              type="text"
              placeholder="Título del proyecto"
              value={project.title}
              onChange={(e) => updateProject(index, 'title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <textarea
              placeholder="Descripción del proyecto"
              value={project.description}
              onChange={(e) => updateProject(index, 'description', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Fecha"
              value={project.date}
              onChange={(e) => updateProject(index, 'date', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        ))}
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Referencias</h3>
          <button
            onClick={addReference}
            className="flex items-center gap-1 text-blue-600 hover:text-blue-700"
          >
            <Plus className="w-4 h-4" />
            Agregar
          </button>
        </div>
        {cvData.references.map((ref, index) => (
          <div key={index} className="space-y-3 mb-4 p-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start">
              <h4 className="text-sm font-medium text-gray-700">Referencia {index + 1}</h4>
              <button
                onClick={() => removeReference(index)}
                className="text-red-500 hover:text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <input
              type="text"
              placeholder="Nombre"
              value={ref.name}
              onChange={(e) => updateReference(index, 'name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Relación (ej: profesor, mentor)"
              value={ref.relationship}
              onChange={(e) => updateReference(index, 'relationship', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Contacto"
              value={ref.contact}
              onChange={(e) => updateReference(index, 'contact', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        ))}
      </section>
    </div>
  );
}
