import React from 'react';
import { motion } from "framer-motion";

export default function HeroSection() {
    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToServices = () => {
        document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="relative pt-[120px] lg:pt-[155px] pb-20 overflow-hidden bg-[#F4F2FF]">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[90px]">
                <div className="flex items-center gap-12">
                    {/* Left side - Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="w-full lg:w-[620px] lg:flex-shrink-0"
                    >
                        <h1 className="font-black text-[40px] leading-[48px] sm:text-[52px] sm:leading-[62px] lg:text-[64px] lg:leading-[77px] text-black mb-6">
                            We Build{' '}
                            <span className="text-[#5A57FF]">Software</span>
                            <br />
                            That{' '}
                            <span className="text-[#5A57FF]">Works</span>
                        </h1>

                        <p className="font-medium text-[18px] leading-[22px] text-[#0F172A] mb-10 max-w-[533px]">
                            We design and build tailored software solutions for small businesses to automate processes,improve efficiency, and scale with confidence.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                            {/* Primary CTA */}
                            <button
                                onClick={scrollToContact}
                                className="flex items-center justify-center w-full sm:w-[210px] h-[48px] px-[10px] py-[10px] bg-[#5A57FF] hover:bg-[#7B79FF] rounded-[40px] transition-colors"
                            >
                                <span className="font-semibold text-[16px] leading-[19px] text-white">
                                    Start Your Project
                                </span>
                            </button>

                            {/* Secondary CTA */}
                            <button
                                onClick={scrollToServices}
                                className="flex items-center justify-center w-full sm:w-[210px] h-[48px] px-[10px] py-[10px] border border-[#7B79FF] rounded-[40px] hover:bg-[#5A57FF]/5 transition-colors"
                            >
                                <span className="font-semibold text-[16px] leading-[19px] text-[#5A57FF]">
                                    Explore Services
                                </span>
                            </button>
                        </div>
                    </motion.div>

                    {/* Right side - Illustration */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="hidden lg:block flex-shrink-0"
                        style={{ width: '685px', height: '457px' }}
                    >
                        <img
                            src="/hero-illustration.webp"
                            loading="lazy"
                            alt="Software development illustration"
                            className="w-full h-full object-contain"
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                            }}
                        />
                        <div className="w-full h-full bg-gradient-to-br from-[#F4F2FF] to-[#E8E5FF] rounded-3xl items-center justify-center hidden">
                            <div className="text-center text-[#5A57FF]/40">
                                <svg className="w-20 h-20 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                </svg>
                                <p className="text-sm font-medium">Hero Illustration</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
