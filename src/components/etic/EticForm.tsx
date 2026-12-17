'use client'
import React, { useState } from 'react';
import {
    ChevronRight,
    ChevronLeft,
    Shield,
    AlertTriangle,
    Eye,
    Lightbulb,
    FileText,
    User,
    Send,
    CheckCircle,
    Lock,
    Phone,
    Mail,
    MapPin,
    Calendar,
    Users
} from 'lucide-react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const INPUT_FOCUS = 'focus:border-[#C6441C] focus:ring-2 focus:ring-[#C6441C]/30 focus:outline-none';

const LineaEticaForm = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [numberLE, setNumberLE] = useState(0);
    const [slideDirection, setSlideDirection] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState(false);


    const [formData, setFormData] = useState({
        tipoReporte: '',
        esAnonimo: false,
        personas: '',
        fecha: '',
        lugar: '',
        relacionHechos: '',
        detallesAdicionales: '',
        tienePruebas: '',
        descripcionPruebas: '',
        sugerenciaPrevencion: '',
        sugerenciaCorreccion: '',
        nombre: '',
        cargo: '',
        area: '',
        telefono: '',
        email: '',
        fechaEnvio: new Date().toISOString().split('T')[0]
    });

    // Animaciones IDÉNTICAS al PQRS
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.25,
                ease: EASE_OUT,
                staggerChildren: 0.04
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 8 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.25,
                ease: EASE_OUT
            }
        }
    };

    const slideVariants: Variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 100 : -100,
            opacity: 0
        }),
        center: {
            x: 0,
            opacity: 1,
            transition: {
                duration: 0.3,
                ease: EASE_OUT
            }
        },
        exit: (direction: number) => ({
            x: direction > 0 ? -100 : 100,
            opacity: 0,
            transition: {
                duration: 0.2,
                ease: EASE_OUT
            }
        })
    };

    // Paleta de colores IDÉNTICA al PQRS
    const colorPalette = {
        primary: '#561A16',
        secondary: '#D4741C',
        accent: '#A8441A',
        light: '#F8F4F0',
        muted: '#8B7355',
        success: '#2E7D32',
        warning: '#ED6C02',
        error: '#D32F2F'
    };

    // Tipos de reporte para Línea Ética
    const tiposReporte = [
        {
            id: 'QUEJA',
            nombre: 'PRESENTAR QUEJA',
            icon: AlertTriangle,
            color: colorPalette.error,
            lightColor: '#FDEDED',
            descripcion: 'Reportar situaciones de acoso laboral o comportamientos inapropiados'
        },
        {
            id: 'SUGERENCIA',
            nombre: 'PRESENTAR SUGERENCIA',
            icon: Lightbulb,
            color: colorPalette.success,
            lightColor: '#E8F5E9',
            descripcion: 'Proponer mejoras para prevenir situaciones de acoso laboral'
        }
    ];

    // Steps adaptados para Línea Ética
    const steps = [
        { title: 'Tipo', subtitle: 'Queja o Sugerencia', component: 'tipo' },
        { title: 'Modalidad', subtitle: 'Anónimo o Identificado', component: 'modalidad' },
        { title: 'Hechos', subtitle: 'Descripción detallada', component: 'hechos' },
        { title: 'Evidencias', subtitle: 'Pruebas disponibles', component: 'evidencias' },
        { title: 'Sugerencias', subtitle: 'Prevención y corrección', component: 'sugerencias' },
        { title: 'Confirmar', subtitle: 'Revisar y enviar', component: 'confirmacion' }
    ];

    // Función IDÉNTICA al PQRS
    const handleInputChange = (field: string, value: string | boolean) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Navegación IDÉNTICA al PQRS
    const navigateStep = (direction: number) => {
        if (direction > 0 && currentStep < steps.length - 1 && canProceed()) {
            setSlideDirection(1);
            setCurrentStep(currentStep + 1);
        } else if (direction < 0 && currentStep > 0) {
            setSlideDirection(-1);
            setCurrentStep(currentStep - 1);
        }
    };

    // Lógica de validación adaptada para Línea Ética
    const canProceed = () => {
        switch (currentStep) {
            case 0:
                return formData.tipoReporte !== '';
            case 1:
                return true; // Modalidad siempre puede proceder
            case 2:
                const hasValidContactInfo = formData.esAnonimo ||
                    (formData.nombre.trim().length >= 3 &&
                        formData.telefono.length >= 7 &&
                        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email));

                return hasValidContactInfo && formData.relacionHechos.trim().length >= 20;
            case 3:
                return formData.tienePruebas !== '';
            case 4:
                return true; // Sugerencias son opcionales
            default:
                return true;
        }
    };

    const handleSubmit = async () => {
        // Prevenir múltiples envíos
        if (isSubmitting) return;

        setIsSubmitting(true);
        setSubmitError(false);

        console.log('Reporte de línea ética enviado:', formData);

        try {
            const res = await fetch("/api/email/etic-line", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            console.log("Respuesta del servidor:", data);

            if (res.ok) {
                setNumberLE(data.numeroLE);
                setSubmitSuccess(true);

                // Navegar al paso de éxito después de un breve delay
                setTimeout(() => {
                    setSlideDirection(1);
                    setCurrentStep(6);
                    setIsSubmitting(false);
                }, 1500);
            } else {
                throw new Error(data.error || 'Error en el envío');
            }
        } catch (error) {
            console.error("Error enviando PQRS:", error);
            setSubmitError(true);
            setIsSubmitting(false);

            // Auto-reset del error después de 3 segundos
            setTimeout(() => {
                setSubmitError(false);
            }, 3000);
        }
    };

    const renderStepContent = () => {
        const relacionHechosLength = formData.relacionHechos.trim().length;

        switch (currentStep) {
            case 0:
                return (
                    <motion.div
                        key="step-0"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-6"
                    >
                        <motion.div variants={itemVariants} className="text-center mb-8">
                            <Shield className="w-16 h-16 mx-auto mb-4" style={{ color: colorPalette.primary }} />
                            <h3 id="etic-tipo-heading" className="text-2xl md:text-3xl font-bold mb-3" style={{ color: colorPalette.primary }}>
                                Línea Ética Empresarial
                            </h3>
                            <p className="text-lg" style={{ color: colorPalette.muted }}>
                                Sistema confidencial para reportar situaciones de acoso laboral
                            </p>
                        </motion.div>

                        <motion.div
                            variants={containerVariants}
                            role="group"
                            aria-labelledby="etic-tipo-heading"
                            className="grid grid-cols-1 md:grid-cols-2 gap-4"
                        >
                            {tiposReporte.map((tipo, index) => {
                                const IconComponent = tipo.icon;
                                const isSelected = formData.tipoReporte === tipo.id;

                                return (
                                    <motion.button
                                        key={tipo.id}
                                        type="button"
                                        aria-pressed={isSelected}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.04, duration: 0.25, ease: EASE_OUT }}
                                        onClick={() => handleInputChange('tipoReporte', tipo.id)}
                                        className={`relative p-4 md:p-6 rounded-xl border-2 transition-[border-color,background-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6441C]/40 ${isSelected
                                            ? 'shadow-lg border-opacity-100'
                                            : 'border-gray-200 border-opacity-50 bg-white hover:border-gray-300'
                                            }`}
                                        style={{
                                            borderColor: isSelected ? tipo.color : '',
                                            backgroundColor: isSelected ? tipo.lightColor : 'white',
                                        }}
                                        whileTap={{ scale: 0.97 }}
                                    >
                                        {isSelected && (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-md"
                                            >
                                                <CheckCircle className="w-4 h-4 md:w-5 md:h-5" style={{ color: colorPalette.success }} />
                                            </motion.div>
                                        )}

                                        <div className="flex flex-col items-center text-center space-y-2 md:space-y-3">
                                            <div
                                                className="p-2 md:p-3 rounded-xl"
                                                style={{ backgroundColor: tipo.color }}
                                            >
                                                <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-white" />
                                            </div>
                                            <h4 className={`font-semibold text-sm md:text-base ${isSelected ? '' : 'text-gray-700'
                                                }`} style={{ color: isSelected ? tipo.color : '' }}>
                                                {tipo.nombre}
                                            </h4>
                                            <p className="text-xs md:text-sm text-gray-500 leading-tight">
                                                {tipo.descripcion}
                                            </p>
                                        </div>
                                    </motion.button>
                                );
                            })}
                        </motion.div>
                    </motion.div>
                );

            case 1:
                return (
                    <motion.div
                        key="step-1"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-6"
                    >
                        <motion.div variants={itemVariants} className="text-center mb-8">
                            <Eye className="w-12 h-12 mx-auto mb-4" style={{ color: colorPalette.primary }} />
                            <h3 id="etic-modalidad-heading" className="text-2xl md:text-3xl font-bold mb-3" style={{ color: colorPalette.primary }}>
                                Modalidad del Reporte
                            </h3>
                            <p className="text-lg" style={{ color: colorPalette.muted }}>
                                Elige cómo deseas presentar tu reporte
                            </p>
                        </motion.div>

                        <motion.div
                            variants={containerVariants}
                            role="group"
                            aria-labelledby="etic-modalidad-heading"
                            className="grid grid-cols-1 md:grid-cols-2 gap-4"
                        >
                            {[
                                {
                                    anonymous: false,
                                    icon: User,
                                    title: 'IDENTIFICADO',
                                    description: 'Proporcionarás tu información personal para seguimiento directo',
                                    color: colorPalette.secondary
                                },
                                {
                                    anonymous: true,
                                    icon: Lock,
                                    title: 'ANÓNIMO',
                                    description: 'Tu identidad se mantendrá completamente confidencial',
                                    color: '#8B5CF6'
                                }
                            ].map((modalidad, index) => (
                                <motion.button
                                    key={modalidad.title}
                                    type="button"
                                    aria-pressed={formData.esAnonimo === modalidad.anonymous}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.04, duration: 0.25, ease: EASE_OUT }}
                                    onClick={() => handleInputChange('esAnonimo', modalidad.anonymous)}
                                    className={`relative p-4 md:p-6 rounded-xl border-2 transition-[border-color,background-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6441C]/40 ${formData.esAnonimo === modalidad.anonymous
                                        ? 'shadow-lg border-opacity-100'
                                        : 'border-gray-200 border-opacity-50 bg-white hover:border-gray-300'
                                        }`}
                                    style={{
                                        borderColor: formData.esAnonimo === modalidad.anonymous ? modalidad.color : '',
                                        backgroundColor: formData.esAnonimo === modalidad.anonymous ? `${modalidad.color}20` : 'white',
                                    }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    {formData.esAnonimo === modalidad.anonymous && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-md"
                                        >
                                            <CheckCircle className="w-4 h-4 md:w-5 md:h-5" style={{ color: colorPalette.success }} />
                                        </motion.div>
                                    )}

                                    <div className="flex flex-col items-center text-center space-y-2 md:space-y-3">
                                        <div className="p-2 md:p-3 rounded-xl" style={{ backgroundColor: modalidad.color }}>
                                            <modalidad.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                                        </div>
                                        <h4 className="font-semibold text-sm md:text-base" style={{ color: modalidad.color }}>
                                            {modalidad.title}
                                        </h4>
                                        <p className="text-xs md:text-sm text-gray-500 leading-tight">
                                            {modalidad.description}
                                        </p>
                                    </div>
                                </motion.button>
                            ))}
                        </motion.div>

                        <motion.div variants={itemVariants} className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <p className="text-yellow-800 text-sm">
                                <strong>Importante:</strong> Los reportes anónimos son válidos pero pueden limitar el seguimiento personalizado.
                            </p>
                        </motion.div>
                    </motion.div>
                );

            case 2:
                return (
                    <motion.div
                        key="step-2"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-6"
                    >
                        <motion.div variants={itemVariants} className="text-center mb-8">
                            <FileText className="w-12 h-12 mx-auto mb-4" style={{ color: colorPalette.primary }} />
                            <h3 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: colorPalette.primary }}>
                                Relación de los Hechos
                            </h3>
                            <p className="text-lg" style={{ color: colorPalette.muted }}>
                                Describe detalladamente la situación
                            </p>
                        </motion.div>

                        {/* SECCIÓN DE DATOS PERSONALES SOLO SI ES IDENTIFICADO */}
                        {!formData.esAnonimo && (
                            <motion.div variants={itemVariants} className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                                <h4 className="font-semibold text-lg mb-4" style={{ color: colorPalette.primary }}>
                                    📝 Datos de Contacto
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label htmlFor="etic-nombre" className="block text-sm font-medium text-gray-700">
                                            Nombre Completo *
                                        </label>
                                        <div className="relative">
                                            <User aria-hidden="true" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                            <input
                                                id="etic-nombre"
                                                name="nombre"
                                                type="text"
                                                value={formData.nombre}
                                                onChange={(e) => handleInputChange('nombre', e.target.value)}
                                                aria-invalid={(formData.nombre.length > 0 && formData.nombre.length < 3) || undefined}
                                                aria-describedby={formData.nombre.length > 0 && formData.nombre.length < 3 ? 'etic-nombre-error' : undefined}
                                                className={`w-full pl-10 pr-4 py-3 border rounded-lg ${INPUT_FOCUS} transition-[border-color,box-shadow] duration-150 ${formData.nombre.length >= 3 ? 'border-[#D4741C]' : 'border-gray-300'}`}
                                                placeholder="Tu nombre completo"
                                            />
                                        </div>
                                        {formData.nombre.length > 0 && formData.nombre.length < 3 && (
                                            <p id="etic-nombre-error" className="text-red-500 text-xs mt-1">El nombre debe tener al menos 3 caracteres</p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="etic-telefono" className="block text-sm font-medium text-gray-700">
                                            Teléfono *
                                        </label>
                                        <div className="relative">
                                            <Phone aria-hidden="true" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                            <input
                                                id="etic-telefono"
                                                name="telefono"
                                                type="tel"
                                                value={formData.telefono}
                                                onChange={(e) => handleInputChange('telefono', e.target.value.replace(/[^\d]/g, ''))}
                                                aria-invalid={(formData.telefono.length > 0 && formData.telefono.length < 7) || undefined}
                                                aria-describedby={formData.telefono.length > 0 && formData.telefono.length < 7 ? 'etic-telefono-error' : undefined}
                                                className={`w-full pl-10 pr-4 py-3 border rounded-lg ${INPUT_FOCUS} transition-[border-color,box-shadow] duration-150 ${formData.telefono.length >= 7 ? 'border-[#D4741C]' : 'border-gray-300'}`}
                                                placeholder="300 123 4567"
                                                maxLength={10}
                                            />
                                        </div>
                                        {formData.telefono.length > 0 && formData.telefono.length < 7 && (
                                            <p id="etic-telefono-error" className="text-red-500 text-xs mt-1">El teléfono debe tener al menos 7 dígitos</p>
                                        )}
                                    </div>

                                    <div className="md:col-span-2 space-y-2">
                                        <label htmlFor="etic-email" className="block text-sm font-medium text-gray-700">
                                            Correo Electrónico *
                                        </label>
                                        <div className="relative">
                                            <Mail aria-hidden="true" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                            <input
                                                id="etic-email"
                                                name="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => handleInputChange('email', e.target.value)}
                                                aria-invalid={(formData.email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) || undefined}
                                                aria-describedby={formData.email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) ? 'etic-email-error' : undefined}
                                                className={`w-full pl-10 pr-4 py-3 border rounded-lg ${INPUT_FOCUS} transition-[border-color,box-shadow] duration-150 ${/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) ? 'border-[#D4741C]' : 'border-gray-300'}`}
                                                placeholder="tu@email.com"
                                            />
                                        </div>
                                        {formData.email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) && (
                                            <p id="etic-email-error" className="text-red-500 text-xs mt-1">Ingresa un correo electrónico válido</p>
                                        )}
                                    </div>
                                </div>
                                <p className="text-sm text-blue-600 mt-3">
                                    🔒 Tu información es confidencial y solo será vista por el Comité de Convivencia Laboral
                                </p>
                            </motion.div>
                        )}

                        <motion.div variants={containerVariants} className="space-y-6">
                            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label htmlFor="etic-personas" className="block text-sm font-semibold" style={{ color: colorPalette.primary }}>
                                        ¿Quiénes estuvieron involucrados? *
                                    </label>
                                    <textarea
                                        id="etic-personas"
                                        name="personas"
                                        value={formData.personas}
                                        onChange={(e) => handleInputChange('personas', e.target.value)}
                                        rows={3}
                                        className={`w-full px-4 py-3 border-2 border-gray-200 rounded-xl ${INPUT_FOCUS} transition-[border-color,box-shadow] duration-150 resize-none`}
                                        placeholder="Nombres, cargos o descripciones..."
                                    />
                                </div>

                                <motion.div variants={itemVariants} className="space-y-4">
                                    <div className="space-y-3">
                                        <label htmlFor="etic-fecha" className="block text-sm font-semibold" style={{ color: colorPalette.primary }}>
                                            ¿Cuándo ocurrió?
                                        </label>
                                        <div className="relative">
                                            <Calendar aria-hidden="true" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                            <input
                                                id="etic-fecha"
                                                name="fecha"
                                                type="date"
                                                value={formData.fecha}
                                                onChange={(e) => handleInputChange('fecha', e.target.value)}
                                                className={`w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl ${INPUT_FOCUS} transition-[border-color,box-shadow] duration-150`}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <label htmlFor="etic-lugar" className="block text-sm font-semibold" style={{ color: colorPalette.primary }}>
                                            ¿Dónde ocurrió?
                                        </label>
                                        <div className="relative">
                                            <MapPin aria-hidden="true" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                            <input
                                                id="etic-lugar"
                                                name="lugar"
                                                type="text"
                                                value={formData.lugar}
                                                onChange={(e) => handleInputChange('lugar', e.target.value)}
                                                className={`w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl ${INPUT_FOCUS} transition-[border-color,box-shadow] duration-150`}
                                                placeholder="Lugar específico..."
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>

                            <motion.div variants={itemVariants} className="space-y-4">
                                <label htmlFor="etic-relacionHechos" className="block text-sm font-semibold" style={{ color: colorPalette.primary }}>
                                    Descripción detallada de los hechos *
                                </label>
                                <textarea
                                    id="etic-relacionHechos"
                                    name="relacionHechos"
                                    value={formData.relacionHechos}
                                    onChange={(e) => handleInputChange('relacionHechos', e.target.value)}
                                    rows={6}
                                    aria-describedby="etic-relacionHechos-count"
                                    className={`w-full px-4 py-3 border-2 rounded-xl ${INPUT_FOCUS} transition-[border-color,box-shadow] duration-150 resize-none ${relacionHechosLength >= 20 ? 'border-[#D4741C]' :
                                        relacionHechosLength >= 10 ? 'border-[#D4741C]/50' : 'border-gray-200'
                                        }`}
                                    placeholder="Describe de forma cronológica y detallada lo que ocurrió..."
                                />
                                <motion.div
                                    id="etic-relacionHechos-count"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.25, ease: EASE_OUT }}
                                    className="flex justify-between items-center text-sm"
                                >
                                    <span style={{ color: colorPalette.muted }}>Mínimo 20 caracteres</span>
                                    <span
                                        style={{
                                            color: relacionHechosLength >= 20 ? colorPalette.success :
                                                relacionHechosLength >= 10 ? colorPalette.secondary : colorPalette.error
                                        }}
                                    >
                                        {relacionHechosLength} caracteres{relacionHechosLength >= 20 && ' ✓'}
                                    </span>
                                </motion.div>
                            </motion.div>

                            <motion.div variants={itemVariants} className="space-y-3">
                                <label htmlFor="etic-detallesAdicionales" className="block text-sm font-semibold" style={{ color: colorPalette.primary }}>
                                    Detalles adicionales (opcional)
                                </label>
                                <textarea
                                    id="etic-detallesAdicionales"
                                    name="detallesAdicionales"
                                    value={formData.detallesAdicionales}
                                    onChange={(e) => handleInputChange('detallesAdicionales', e.target.value)}
                                    rows={3}
                                    className={`w-full px-4 py-3 border-2 border-gray-200 rounded-xl ${INPUT_FOCUS} transition-[border-color,box-shadow] duration-150 resize-none`}
                                    placeholder="Información adicional que consideres relevante..."
                                />
                            </motion.div>
                        </motion.div>
                    </motion.div>
                );
            case 3:
                return (
                    <motion.div
                        key="step-3"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-6"
                    >
                        <motion.div variants={itemVariants} className="text-center mb-8">
                            <FileText className="w-12 h-12 mx-auto mb-4" style={{ color: colorPalette.primary }} />
                            <h3 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: colorPalette.primary }}>
                                Evidencias y Pruebas
                            </h3>
                            <p className="text-lg" style={{ color: colorPalette.muted }}>
                                ¿Cuentas con alguna prueba de lo ocurrido?
                            </p>
                        </motion.div>

                        <motion.div variants={containerVariants} className="space-y-6">
                            <motion.fieldset variants={itemVariants} className="space-y-4 border-0 p-0 m-0 min-w-0">
                                <legend className="block text-sm font-semibold mb-4" style={{ color: colorPalette.primary }}>
                                    ¿Cuentas con alguna prueba? *
                                </legend>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {['SÍ', 'NO', 'PARCIALMENTE'].map((option) => (
                                        <motion.button
                                            key={option}
                                            type="button"
                                            aria-pressed={formData.tienePruebas === option}
                                            onClick={() => handleInputChange('tienePruebas', option)}
                                            className={`p-4 rounded-lg border-2 text-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6441C]/40 ${formData.tienePruebas === option
                                                ? 'border-[#C6441C] bg-[#D4741C]/10 text-[#561A16]'
                                                : 'border-gray-200 hover:border-gray-300 bg-white text-gray-600'
                                                }`}
                                            whileTap={{ scale: 0.97 }}
                                        >
                                            <span className="font-medium">{option}</span>
                                        </motion.button>
                                    ))}
                                </div>
                            </motion.fieldset>

                            {formData.tienePruebas && formData.tienePruebas !== 'NO' && (
                                <motion.div variants={itemVariants} className="space-y-3">
                                    <label htmlFor="etic-descripcionPruebas" className="block text-sm font-semibold" style={{ color: colorPalette.primary }}>
                                        Describe las pruebas que tienes
                                    </label>
                                    <textarea
                                        id="etic-descripcionPruebas"
                                        name="descripcionPruebas"
                                        value={formData.descripcionPruebas}
                                        onChange={(e) => handleInputChange('descripcionPruebas', e.target.value)}
                                        rows={4}
                                        className={`w-full px-4 py-3 border-2 border-gray-200 rounded-xl ${INPUT_FOCUS} transition-[border-color,box-shadow] duration-150 resize-none`}
                                        placeholder="Describe qué tipo de evidencias tienes..."
                                    />
                                </motion.div>
                            )}
                        </motion.div>
                    </motion.div>
                );

            case 4:
                return (
                    <motion.div
                        key="step-4"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-6"
                    >
                        <motion.div variants={itemVariants} className="text-center mb-8">
                            <Lightbulb className="w-12 h-12 mx-auto mb-4" style={{ color: colorPalette.primary }} />
                            <h3 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: colorPalette.primary }}>
                                Sugerencias
                            </h3>
                            <p className="text-lg" style={{ color: colorPalette.muted }}>
                                Ayúdanos a mejorar nuestros procesos
                            </p>
                        </motion.div>

                        <motion.div variants={containerVariants} className="space-y-6">
                            <motion.div variants={itemVariants} className="space-y-3">
                                <label htmlFor="etic-sugerenciaPrevencion" className="block text-sm font-semibold" style={{ color: colorPalette.primary }}>
                                    Sugerencias para la prevención
                                </label>
                                <textarea
                                    id="etic-sugerenciaPrevencion"
                                    name="sugerenciaPrevencion"
                                    value={formData.sugerenciaPrevencion}
                                    onChange={(e) => handleInputChange('sugerenciaPrevencion', e.target.value)}
                                    rows={4}
                                    className={`w-full px-4 py-3 border-2 border-gray-200 rounded-xl ${INPUT_FOCUS} transition-[border-color,box-shadow] duration-150 resize-none`}
                                    placeholder="Propón medidas preventivas..."
                                />
                            </motion.div>

                            <motion.div variants={itemVariants} className="space-y-3">
                                <label htmlFor="etic-sugerenciaCorreccion" className="block text-sm font-semibold" style={{ color: colorPalette.primary }}>
                                    Sugerencias para la corrección
                                </label>
                                <textarea
                                    id="etic-sugerenciaCorreccion"
                                    name="sugerenciaCorreccion"
                                    value={formData.sugerenciaCorreccion}
                                    onChange={(e) => handleInputChange('sugerenciaCorreccion', e.target.value)}
                                    rows={4}
                                    className={`w-full px-4 py-3 border-2 border-gray-200 rounded-xl ${INPUT_FOCUS} transition-[border-color,box-shadow] duration-150 resize-none`}
                                    placeholder="Sugiere mejoras en los procedimientos..."
                                />
                            </motion.div>
                        </motion.div>
                    </motion.div>
                );

            case 5:
                return (
                    <motion.div
                        key="step-5"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="space-y-6"
                    >
                        <motion.div variants={itemVariants} className="text-center mb-8">
                            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                            <h3 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: colorPalette.primary }}>
                                Confirmar Envío
                            </h3>
                            <p className="text-lg" style={{ color: colorPalette.muted }}>
                                Revisa tu reporte antes de enviarlo
                            </p>
                        </motion.div>

                        <motion.div variants={itemVariants} className="bg-gray-50 rounded-lg p-6 space-y-4">
                            <div className="flex items-center space-x-3">
                                <div>
                                    <h4 className="font-semibold" style={{ color: colorPalette.primary }}>Tipo de reporte:</h4>
                                    <p className="text-gray-600">{formData.tipoReporte}</p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <h4 className="font-semibold" style={{ color: colorPalette.primary }}>Modalidad:</h4>
                                <span className={`px-3 py-1 rounded-full text-sm ${formData.esAnonimo ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                                    }`}>
                                    {formData.esAnonimo ? 'ANÓNIMO' : 'IDENTIFICADO'}
                                </span>
                            </div>

                            <div className="pt-4 border-t border-gray-200">
                                <h4 className="font-semibold mb-2" style={{ color: colorPalette.primary }}>Resumen del reporte:</h4>
                                <p className="text-gray-600 text-sm bg-white p-3 rounded border">
                                    {formData.relacionHechos}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                );

            case 6:
                return (
                    <motion.div
                        key="step-6"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, type: "spring" }}
                        className="text-center py-12"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring" }}
                            className="p-4 rounded-full bg-green-100 inline-flex mb-4"
                        >
                            <CheckCircle className="w-16 h-16 md:w-20 md:h-20 text-green-500" />
                        </motion.div>
                        <motion.h3
                            initial={{ y: 8, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.12, duration: 0.25, ease: EASE_OUT }}
                            className="text-3xl font-bold mb-4"
                            style={{ color: colorPalette.primary }}
                        >
                            ¡Reporte Enviado Exitosamente!
                        </motion.h3>
                        <motion.p
                            initial={{ y: 8, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.16, duration: 0.25, ease: EASE_OUT }}
                            className="text-xl mb-8 max-w-2xl mx-auto"
                            style={{ color: colorPalette.muted }}
                        >
                            Hemos recibido tu {formData.tipoReporte.toLowerCase()}. El Comité de Convivencia Laboral evaluará tu caso.
                        </motion.p>
                        <motion.div
                            initial={{ y: 8, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.25, ease: EASE_OUT }}
                            className="bg-white rounded-2xl p-6 shadow-lg max-w-md mx-auto"
                        >
                            <h4 className="font-semibold mb-4 text-lg" style={{ color: colorPalette.primary }}>
                                Número de radicado
                            </h4>
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.6, type: "spring" }}
                                className="text-2xl font-mono font-bold py-3 px-6 rounded-lg border-2"
                                style={{
                                    borderColor: colorPalette.secondary,
                                    color: colorPalette.primary
                                }}
                            >
                                {numberLE}
                            </motion.div>
                            <p className="text-sm mt-4" style={{ color: colorPalette.muted }}>
                                Guarda este número para hacer seguimiento
                            </p>
                        </motion.div>
                    </motion.div>
                );

            default:
                return <div>Error: Paso no válido</div>;
        }
    };

    if (currentStep === 6) {
        return (
            <div className="max-w-2xl mx-auto p-4">
                <div className="bg-white rounded-2xl shadow-xl p-8 min-h-[500px] flex items-center justify-center">
                    {renderStepContent()}
                </div>
            </div>
        );
    }

    // REST OF THE CODE IDÉNTICO al PQRS...
    // (Progress bar, navigation buttons, etc.)

    return (
        <div className="max-w-4xl mx-auto p-4">
            {/* Progress bar IDÉNTICA al PQRS */}
            <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className="mb-8"
            >
                <div className="flex items-center justify-between mb-4">
                    {steps.map((step, index) => (
                        <React.Fragment key={index}>
                            <div
                                className="flex flex-col items-center text-center"
                                aria-current={index === currentStep ? 'step' : undefined}
                            >
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-[background-color,color,box-shadow] duration-200 ${index <= currentStep
                                        ? 'bg-[#C6441C] text-white shadow-lg'
                                        : 'bg-gray-200 text-gray-500'
                                        } ${index === currentStep ? 'ring-4 ring-[#C6441C]/20' : ''}`}
                                >
                                    {index + 1}
                                </div>
                                <div className="mt-2 hidden md:block">
                                    <p className={`font-medium text-sm transition-colors ${index <= currentStep ? 'text-gray-900' : 'text-gray-500'
                                        }`}>
                                        {step.title}
                                    </p>
                                    <p className="text-xs text-gray-500">{step.subtitle}</p>
                                </div>
                            </div>
                            {index < steps.length - 1 && (
                                <motion.div
                                    className={`flex-1 h-1 mx-4 rounded-full transition-colors duration-200 ${index < currentStep ? 'bg-[#D4741C]' : 'bg-gray-200'}`}
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ delay: index * 0.04, duration: 0.25, ease: EASE_OUT }}
                                ></motion.div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </motion.div>

            {/* Step content IDÉNTICO al PQRS */}
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 min-h-[500px] mb-6 overflow-hidden">
                <AnimatePresence mode="wait" custom={slideDirection}>
                    <motion.div
                        key={currentStep}
                        custom={slideDirection}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="h-full"
                    >
                        {renderStepContent()}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation buttons IDÉNTICOS al PQRS */}
            <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.25, ease: EASE_OUT }}
                className="flex justify-between"
            >
                <motion.button
                    type="button"
                    onClick={() => navigateStep(-1)}
                    disabled={currentStep === 0}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6441C]/40 ${currentStep === 0
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    whileTap={currentStep !== 0 ? { scale: 0.97 } : {}}
                >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Anterior</span>
                </motion.button>
                {currentStep === steps.length - 1 ? (
                    <motion.button
                        type="button"
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-[box-shadow,opacity] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6441C]/40 focus-visible:ring-offset-2 ${isSubmitting
                                ? 'bg-gray-400 text-white cursor-not-allowed'
                                : 'bg-gradient-to-r from-[#C6441C] to-[#561A16] text-white hover:shadow-lg'
                            }`}
                        whileTap={!isSubmitting ? { scale: 0.97 } : {}}
                    >
                        {isSubmitting ? (
                            <>
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                    className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                                />
                                <span>Enviando...</span>
                            </>
                        ) : (
                            <>
                                <Send className="w-4 h-4" />
                                <span>Enviar Reporte</span>
                            </>
                        )}
                    </motion.button>
                ) : (
                    <motion.button
                        type="button"
                        onClick={() => navigateStep(1)}
                        disabled={!canProceed()}
                        className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-[box-shadow,opacity] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6441C]/40 focus-visible:ring-offset-2 ${canProceed()
                            ? 'bg-gradient-to-r from-[#C6441C] to-[#561A16] text-white hover:shadow-lg'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            }`}
                        whileTap={canProceed() ? { scale: 0.97 } : {}}
                    >
                        <span>Siguiente</span>
                        <ChevronRight className="w-4 h-4" />
                    </motion.button>
                )}
            </motion.div>
        </div>
    );
};

export default LineaEticaForm;