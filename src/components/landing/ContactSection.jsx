import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import {
    Mail,
    MapPin,
    CheckCircle2
} from "lucide-react";

const contactInfo = [
    {
        icon: MapPin,
        label: "Location",
        value: "USA"
    },
    {
        icon: Mail,
        label: "Email us",
        value: "info@softwareplus.app",
        href: "mailto:info@softwareplus.app"
    }
];

export default function ContactSection() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
        smsConsent: false
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const hasPhone = formData.phone.trim() !== '';

    // Clearing the number retracts the consent it was given for.
    const handlePhoneChange = (value) => {
        setFormData((prev) => ({
            ...prev,
            phone: value,
            smsConsent: value.trim() === '' ? false : prev.smsConsent
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const subject = encodeURIComponent(
            `New inquiry from ${formData.name}${formData.company ? ` (${formData.company})` : ''}`
        );
        const phoneLine = hasPhone
            ? `Phone: ${formData.phone} (SMS consent given on web form)`
            : 'Phone: N/A';
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n${phoneLine}\nCompany: ${formData.company || 'N/A'}\n\n${formData.message}`
        );

        window.location.href = `mailto:info@softwareplus.app?subject=${subject}&body=${body}`;
        setIsSubmitted(true);
        setFormData({ name: '', email: '', phone: '', company: '', message: '', smsConsent: false });
    };

    return (
        <section id="contact" className="py-20 md:py-28 bg-[#F4F2FF] overflow-x-clip">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[100px]">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-10 lg:mb-14"
                >
                    <span className="font-bold text-[20px] leading-[24px] text-[#5A57FF] mb-3 block">
                        GET IN TOUCH
                    </span>
                    <h2 className="font-extrabold text-[32px] leading-[40px] sm:text-[40px] sm:leading-[48px] lg:text-[48px] lg:leading-[58px] text-[#0F172A] mb-4">
                        Let's Build Something{' '}
                        <span className="text-[#5A57FF]">Amazing</span>
                    </h2>
                    <p className="text-[16px] leading-[19px] text-[#818181] max-w-[510px] mx-auto">
                        Tell us about your project and we'll get back to you within 24 hours.
                    </p>
                </motion.div>

                <div className="grid xl:grid-cols-[715px_1fr] gap-10 items-start">
                    {/* Left side - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="bg-[#F5F3FF] border border-[#C2C0FF] rounded-[20px] p-5 sm:p-8">
                            {isSubmitted ? (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle2 className="w-8 h-8 text-green-600" />
                                    </div>
                                    <h3 className="text-2xl font-semibold text-[#0F172A] mb-2">
                                        Message Sent!
                                    </h3>
                                    <p className="text-[#818181]">
                                        We'll get back to you within 24 hours.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block font-medium text-[20px] leading-[24px] text-[#0F172A] mb-2">
                                                Your Name
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="John Smith"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                required
                                                className="w-full h-[60px] bg-white border border-[#C2C0FF] rounded-[20px] px-[25px] text-[16px] leading-[19px] text-[#0F172A] placeholder-[#8F8F8F] focus:border-[#5A57FF] focus:outline-none transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block font-medium text-[20px] leading-[24px] text-[#0F172A] mb-2">
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                placeholder="john@company.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                required
                                                className="w-full h-[60px] bg-white border border-[#C2C0FF] rounded-[20px] px-[25px] text-[16px] leading-[19px] text-[#0F172A] placeholder-[#8F8F8F] focus:border-[#5A57FF] focus:outline-none transition-colors"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block font-medium text-[20px] leading-[24px] text-[#0F172A] mb-2">
                                                Company / Organization
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Your company name"
                                                value={formData.company}
                                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                                className="w-full h-[60px] bg-white border border-[#C2C0FF] rounded-[20px] px-[25px] text-[16px] leading-[19px] text-[#0F172A] placeholder-[#8F8F8F] focus:border-[#5A57FF] focus:outline-none transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block font-medium text-[20px] leading-[24px] text-[#0F172A] mb-2">
                                                Cell Phone (optional)
                                            </label>
                                            <input
                                                type="tel"
                                                placeholder="(845) 555-1234"
                                                value={formData.phone}
                                                onChange={(e) => handlePhoneChange(e.target.value)}
                                                className="w-full h-[60px] bg-white border border-[#C2C0FF] rounded-[20px] px-[25px] text-[16px] leading-[19px] text-[#0F172A] placeholder-[#8F8F8F] focus:border-[#5A57FF] focus:outline-none transition-colors"
                                            />
                                        </div>
                                    </div>

                                    <AnimatePresence initial={false}>
                                        {hasPhone && (
                                            <motion.div
                                                key="sms-consent"
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.25 }}
                                                className="overflow-hidden"
                                            >
                                                <label className="flex gap-3 items-start bg-white border border-[#C2C0FF] rounded-[20px] p-5 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        required
                                                        checked={formData.smsConsent}
                                                        onChange={(e) => setFormData({ ...formData, smsConsent: e.target.checked })}
                                                        className="mt-[3px] w-[18px] h-[18px] shrink-0 accent-[#5A57FF] cursor-pointer"
                                                    />
                                                    <span className="text-[14px] leading-[22px] text-[#4A4A5A]">
                                                        <span className="font-medium text-[#0F172A]">Text me about my inquiry.</span>{' '}
                                                        I agree to receive SMS messages from SOFTWAREPLUS TECH INC. at the
                                                        number above. Message &amp; data rates may apply; message frequency
                                                        varies. Reply STOP to opt out, HELP for help. Consent is not a
                                                        condition of purchase. See our{' '}
                                                        <a href="/privacy" className="underline text-[#5A57FF]">Privacy Policy</a>.
                                                    </span>
                                                </label>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <div>
                                        <label className="block font-medium text-[20px] leading-[24px] text-[#0F172A] mb-2">
                                            Tell us about your project
                                        </label>
                                        <textarea
                                            placeholder="Describe your project, Goals, and any specific requirements..."
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            required
                                            rows={5}
                                            className="w-full bg-white border border-[#C2C0FF] rounded-[20px] px-[25px] py-[15px] text-[16px] leading-[19px] text-[#0F172A] placeholder-[#8F8F8F] focus:border-[#5A57FF] focus:outline-none transition-colors resize-none"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full h-[48px] bg-[#5A57FF] hover:bg-[#7B79FF] text-white rounded-[40px] font-semibold text-[16px] leading-[19px] transition-colors"
                                    >
                                        Send Message
                                    </button>
                                    <p className="text-[13px] leading-[20px] text-[#6B6B7B] mt-4">
                                        By submitting this form, you agree that SOFTWAREPLUS TECH INC. may reply
                                        to you by email about your inquiry. If you provide a cell phone number
                                        and check the consent box, you also agree to receive SMS messages from
                                        us. Message and data rates may apply; message frequency varies. Reply
                                        STOP to opt out, HELP for help. We never sell or share your
                                        information. See our{' '}
                                        <a href="/privacy" className="underline">Privacy Policy</a>.
                                    </p>
</form>
                            )}
                        </div>
                    </motion.div>

                    {/* Right side - Contact Info Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-5 pt-4"
                    >
                        {contactInfo.map((info, index) => (
                            <div
                                key={index}
                                className="bg-white border border-[#C2C0FF] rounded-[20px] px-6 py-4"
                                style={{ height: '76px' }}
                            >
                                <div className="flex items-center gap-4 h-full">
                                    <info.icon className="w-[22.5px] h-[22.5px] text-[#5A57FF] flex-shrink-0" strokeWidth={2} />
                                    <div>
                                        <div className="font-medium text-[16px] leading-[19px] text-[#818181]">{info.label}</div>
                                        {info.href ? (
                                            <a
                                                href={info.href}
                                                className="font-medium text-[20px] leading-[24px] text-[#0F172A] hover:text-[#5A57FF] transition-colors"
                                            >
                                                {info.value}
                                            </a>
                                        ) : (
                                            <div className="font-medium text-[20px] leading-[24px] text-[#0F172A]">{info.value}</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
