import {useEffect, useRef, useState, type FormEvent} from 'react';
import {AlertCircle, ArrowUpRight, Check, CheckCircle2, Copy, Mail, MapPin} from 'lucide-react';
import {
  CHILOE_COMUNAS,
  INSTITUTION_FORM_CONFIGS,
  type InstitutionType,
} from '../data/ecoceanData';
import {GreenrayButton, RevealBlock} from './GreenrayPrimitives';

const INSTITUTION_TYPES: InstitutionType[] = [
  'Colegio / Jardín',
  'Municipalidad',
  'Empresa RSE',
  'Fondo / ONG',
  'Comunidad',
];

interface ContactSectionProps {
  selectedInstitution: InstitutionType;
  onInstitutionChange: (type: InstitutionType) => void;
  prefilledSubject?: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface SubmittedReceipt {
  folio: string;
  institutionType: InstitutionType;
  organizationName: string;
  name: string;
  email: string;
  phone: string;
  comuna: string;
  suggestedSubject: string;
  secondaryDetail: string;
  message: string;
}

export function ContactSection({
  selectedInstitution,
  onInstitutionChange,
  prefilledSubject = '',
}: ContactSectionProps) {
  const activeConfig = INSTITUTION_FORM_CONFIGS[selectedInstitution];
  const receiptHeadingRef = useRef<HTMLHeadingElement | null>(null);

  const [organizationName, setOrganizationName] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [comuna, setComuna] = useState('Castro');
  const [suggestedSubject, setSuggestedSubject] = useState(
    activeConfig.suggestedSubjectOptions[0]
  );
  const [secondaryDetail, setSecondaryDetail] = useState('');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submittedReceipt, setSubmittedReceipt] = useState<SubmittedReceipt | null>(null);
  const [copiedFolio, setCopiedFolio] = useState(false);

  useEffect(() => {
    setSuggestedSubject(INSTITUTION_FORM_CONFIGS[selectedInstitution].suggestedSubjectOptions[0]);
    setFieldErrors({});
  }, [selectedInstitution]);

  useEffect(() => {
    if (prefilledSubject) {
      setMessage((prev) =>
        prev.trim().length === 0 ? `Consulta vinculada a: ${prefilledSubject}. ` : prev
      );
      setSubmittedReceipt(null);
    }
  }, [prefilledSubject]);

  useEffect(() => {
    if (submittedReceipt) {
      requestAnimationFrame(() => {
        receiptHeadingRef.current?.focus();
      });
    }
  }, [submittedReceipt]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const nextErrors: FieldErrors = {};

    if (trimmedName.length < 2) {
      nextErrors.name = 'Ingresa tu nombre completo o persona de contacto.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      nextErrors.email = 'Ingresa un correo electrónico válido (ej. nombre@institucion.cl).';
    }

    if (trimmedMessage.length < 10) {
      nextErrors.message = 'Describe brevemente tu requerimiento o consulta (mínimo 10 caracteres).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedReceipt({
      folio: `ECO-2026-${randomCode}`,
      institutionType: selectedInstitution,
      organizationName: organizationName.trim(),
      name: trimmedName,
      email: trimmedEmail,
      phone: phone.trim(),
      comuna,
      suggestedSubject,
      secondaryDetail: secondaryDetail.trim(),
      message: trimmedMessage,
    });
  };

  const handleCopySummary = async () => {
    if (!submittedReceipt) return;
    const summaryText = [
      `Folio: ${submittedReceipt.folio}`,
      `Tipo: ${submittedReceipt.institutionType}`,
      submittedReceipt.organizationName ? `Institución: ${submittedReceipt.organizationName}` : null,
      `Contacto: ${submittedReceipt.name} (${submittedReceipt.email})`,
      submittedReceipt.phone ? `Teléfono: ${submittedReceipt.phone}` : null,
      `Comuna: ${submittedReceipt.comuna}`,
      `Programa: ${submittedReceipt.suggestedSubject}`,
      submittedReceipt.secondaryDetail ? `Detalle: ${submittedReceipt.secondaryDetail}` : null,
      `Mensaje: ${submittedReceipt.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedFolio(true);
      setTimeout(() => setCopiedFolio(false), 2500);
    } catch {
      setCopiedFolio(false);
    }
  };

  const handleReset = () => {
    setSubmittedReceipt(null);
    setOrganizationName('');
    setName('');
    setEmail('');
    setPhone('');
    setSecondaryDetail('');
    setMessage('');
    setFieldErrors({});
    setCopiedFolio(false);
  };

  const hasErrors = Object.keys(fieldErrors).length > 0;

  return (
    <section id="contacto" className="py-20 lg:py-28 bg-[#f2f2f2]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Columna izquierda: Contexto institucional */}
          <RevealBlock className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm sm:text-base font-medium text-[#00814c]">
                {'{ Contacto y Cotización Segmentada }'}
              </p>
              <h2
                style={{textWrap: 'balance'}}
                className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-[#00140c] leading-[1.1] tracking-[-0.015em]"
              >
                Solicita un taller, propuesta técnica o alianza en Chiloé
              </h2>
              <p className="mt-4 text-base text-[#626262] leading-relaxed">
                Selecciona el tipo de institución u organización para ajustar automáticamente los
                campos sugeridos y agilizar el envío de una propuesta formal.
              </p>
            </div>

            <div className="p-7 rounded-[10px] bg-white space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#00814c]">
                Perfil seleccionado: {selectedInstitution}
              </p>
              <h3 className="font-display text-xl font-normal text-[#00140c]">
                {activeConfig.helperTitle}
              </h3>
              <p className="text-sm text-[#626262] leading-relaxed">
                {activeConfig.helperDescription}
              </p>

              <dl className="pt-5 border-t border-[#e5e5e5] space-y-3 text-sm text-[#496358]">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#00814c] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Territorio</dt>
                    <dd>Archipiélago de Chiloé, Región de Los Lagos</dd>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#00814c] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Canal institucional</dt>
                    <dd>@ecoceanchile · contacto@ecoceanchile.cl</dd>
                  </div>
                </div>
              </dl>
            </div>
          </RevealBlock>

          {/* Columna derecha: Formulario interactivo */}
          <RevealBlock delay={0.08} className="lg:col-span-7">
            <div className="bg-white rounded-[10px] p-6 sm:p-8 lg:p-10">
              {submittedReceipt ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-3 pb-5 border-b border-[#e5e5e5]">
                    <CheckCircle2
                      className="w-7 h-7 text-[#00814c] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#00814c]">
                        Solicitud registrada correctamente
                      </p>
                      <h3
                        ref={receiptHeadingRef}
                        tabIndex={-1}
                        className="mt-1 font-display text-2xl font-normal text-[#00140c] focus:outline-none"
                      >
                        Gracias por escribir a Ecocean Chile
                      </h3>
                      <p className="mt-1 text-sm text-[#626262]">
                        Hemos generado el registro de referencia{' '}
                        <span className="font-mono font-semibold text-[#00140c]">
                          {submittedReceipt.folio}
                        </span>{' '}
                        para coordinar respuesta según tu perfil institucional.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#f2f2f2] p-5 rounded-[10px]">
                    <div>
                      <dt className="text-xs font-medium text-[#626262]">Tipo de institución</dt>
                      <dd className="mt-0.5 font-semibold text-[#00140c]">
                        {submittedReceipt.institutionType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#626262]">Comuna</dt>
                      <dd className="mt-0.5 font-semibold text-[#00140c]">
                        {submittedReceipt.comuna}
                      </dd>
                    </div>
                    {submittedReceipt.organizationName && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-medium text-[#626262]">
                          Establecimiento / Institución
                        </dt>
                        <dd className="mt-0.5 font-medium text-[#00140c]">
                          {submittedReceipt.organizationName}
                        </dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-xs font-medium text-[#626262]">Contacto</dt>
                      <dd className="mt-0.5 font-medium text-[#00140c]">
                        {submittedReceipt.name} ({submittedReceipt.email})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#626262]">Línea de interés</dt>
                      <dd className="mt-0.5 font-medium text-[#00140c]">
                        {submittedReceipt.suggestedSubject}
                      </dd>
                    </div>
                    {submittedReceipt.phone && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-medium text-[#626262]">Teléfono</dt>
                        <dd className="mt-0.5 font-medium text-[#00140c]">
                          {submittedReceipt.phone}
                        </dd>
                      </div>
                    )}
                    {submittedReceipt.secondaryDetail && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-medium text-[#626262]">Detalle específico</dt>
                        <dd className="mt-0.5 font-medium text-[#00140c]">
                          {submittedReceipt.secondaryDetail}
                        </dd>
                      </div>
                    )}
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-[#626262]">Mensaje</dt>
                      <dd className="mt-0.5 text-[#496358]">{submittedReceipt.message}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#00140c] bg-[#f2f2f2] hover:bg-[#e5e5e5] rounded-full transition-colors cursor-pointer"
                    >
                      {copiedFolio ? (
                        <>
                          <Check className="w-4 h-4 text-[#00814c]" aria-hidden="true" />
                          <span>Resumen copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copiar resumen</span>
                        </>
                      )}
                    </button>

                    <GreenrayButton
                      label="Enviar otra consulta"
                      onClick={handleReset}
                      variant="green"
                    />
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Selector segmentado de institución */}
                  <div>
                    <span className="block text-sm font-medium text-[#00140c] mb-3">
                      1. Tipo de institución u organización
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Tipo de institución"
                      className="flex flex-wrap gap-2"
                    >
                      {INSTITUTION_TYPES.map((type) => {
                        const isSelected = selectedInstitution === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => onInstitutionChange(type)}
                            className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00814c] ${
                              isSelected
                                ? 'bg-[#00814c] text-white'
                                : 'bg-[#f2f2f2] text-[#00140c] hover:bg-[#e5e5e5]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Campos dinámicos sugeridos según institución */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#e5e5e5]">
                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-medium text-[#00140c] mb-1.5"
                      >
                        {activeConfig.suggestedSubjectLabel}
                      </label>
                      <select
                        id="contact-subject"
                        value={suggestedSubject}
                        onChange={(e) => setSuggestedSubject(e.target.value)}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#00140c] bg-[#f2f2f2] border border-transparent rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#00814c] focus:bg-white"
                      >
                        {activeConfig.suggestedSubjectOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-secondary"
                        className="block text-sm font-medium text-[#00140c] mb-1.5"
                      >
                        {activeConfig.secondaryFieldLabel}
                      </label>
                      <input
                        id="contact-secondary"
                        type="text"
                        value={secondaryDetail}
                        onChange={(e) => setSecondaryDetail(e.target.value)}
                        placeholder={activeConfig.secondaryFieldPlaceholder}
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#00140c] bg-[#f2f2f2] border border-transparent rounded-[8px] placeholder:text-[#626262] focus:outline-none focus:ring-2 focus:ring-[#00814c] focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* Identificación institucional y contacto */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#00140c] mb-1.5"
                      >
                        Nombre completo <span className="text-[#b91c1c]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? 'error-contact-name' : undefined}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (fieldErrors.name) setFieldErrors((prev) => ({...prev, name: undefined}));
                        }}
                        placeholder="Ej. Carolina Barría"
                        className={`w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#00140c] bg-[#f2f2f2] border rounded-[8px] placeholder:text-[#626262] focus:outline-none focus:ring-2 focus:ring-[#00814c] focus:bg-white ${
                          fieldErrors.name ? 'border-[#dc2626]' : 'border-transparent'
                        }`}
                      />
                      {fieldErrors.name && (
                        <p id="error-contact-name" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#00140c] mb-1.5"
                      >
                        Correo electrónico <span className="text-[#b91c1c]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? 'error-contact-email' : undefined}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (fieldErrors.email) setFieldErrors((prev) => ({...prev, email: undefined}));
                        }}
                        placeholder="nombre@institucion.cl"
                        className={`w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#00140c] bg-[#f2f2f2] border rounded-[8px] placeholder:text-[#626262] focus:outline-none focus:ring-2 focus:ring-[#00814c] focus:bg-white ${
                          fieldErrors.email ? 'border-[#dc2626]' : 'border-transparent'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p id="error-contact-email" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-sm font-medium text-[#00140c] mb-1.5"
                      >
                        Nombre de la institución (opcional)
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organizationName}
                        onChange={(e) => setOrganizationName(e.target.value)}
                        placeholder="Ej. Escuela Rural / Ilustre Municipalidad / Empresa"
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#00140c] bg-[#f2f2f2] border border-transparent rounded-[8px] placeholder:text-[#626262] focus:outline-none focus:ring-2 focus:ring-[#00814c] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-[#00140c] mb-1.5"
                      >
                        Teléfono o WhatsApp (opcional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+56 9 XXXX XXXX"
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#00140c] bg-[#f2f2f2] border border-transparent rounded-[8px] placeholder:text-[#626262] focus:outline-none focus:ring-2 focus:ring-[#00814c] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-comuna"
                      className="block text-sm font-medium text-[#00140c] mb-1.5"
                    >
                      Comuna en Chiloé / Territorio <span className="text-[#b91c1c]">*</span>
                    </label>
                    <select
                      id="contact-comuna"
                      value={comuna}
                      onChange={(e) => setComuna(e.target.value)}
                      className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#00140c] bg-[#f2f2f2] border border-transparent rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#00814c] focus:bg-white"
                    >
                      {CHILOE_COMUNAS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#00140c] mb-1.5"
                    >
                      Mensaje y detalles del requerimiento <span className="text-[#b91c1c]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? 'error-contact-message' : undefined}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (fieldErrors.message) {
                          setFieldErrors((prev) => ({...prev, message: undefined}));
                        }
                      }}
                      placeholder={activeConfig.messagePlaceholder}
                      className={`w-full px-3.5 py-2.5 text-sm text-[#00140c] bg-[#f2f2f2] border rounded-[8px] placeholder:text-[#626262] focus:outline-none focus:ring-2 focus:ring-[#00814c] focus:bg-white ${
                        fieldErrors.message ? 'border-[#dc2626]' : 'border-transparent'
                      }`}
                    />
                    {fieldErrors.message && (
                      <p id="error-contact-message" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {hasErrors && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-[8px] bg-[#FEF2F2] border border-[#DC2626]/30 text-sm text-[#991B1B]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Revisa los campos marcados arriba antes de enviar tu solicitud.</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                    <p className="text-xs text-[#626262]">
                      Respuesta institucional orientada a colegios, municipios, empresas y comunidades.
                    </p>
                    <GreenrayButton
                      type="submit"
                      label="Enviar solicitud"
                      variant="green"
                      icon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
                    />
                  </div>
                </form>
              )}
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
