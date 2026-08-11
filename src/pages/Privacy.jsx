import React from 'react';
import { Link } from 'react-router-dom';

// Privacy Policy — required for A2P/10DLC business-texting verification (the reviewer
// checks for the "not shared with third parties" wording and STOP/HELP disclosures).
export default function Privacy() {
    return (
        <div className="min-h-screen bg-background">
            <main className="max-w-3xl mx-auto px-6 py-16">
                <Link to="/" className="text-sm underline opacity-70 hover:opacity-100">&larr; Back to Software Plus</Link>
                <h1 className="text-3xl font-bold mt-6 mb-8">Privacy Policy</h1>
                <div className="space-y-5 leading-relaxed">
                    <p><strong>SOFTWAREPLUS TECH INC.</strong> ("Software Plus", "we") collects only the
                    personal information you provide to us — such as your name, phone number, and email
                    address — in order to deliver and support our products and respond to your inquiries.</p>
                    <p><strong>Any personal information that we collect will not be shared with third
                    parties.</strong> Mobile opt-in data and consent are never sold or shared with third
                    parties for marketing purposes.</p>
                    <p>If you have consented to receive text messages from us, message and data rates may
                    apply and message frequency varies. You can stop receiving messages at any time by
                    replying <strong>STOP</strong>, and get assistance by replying <strong>HELP</strong>.</p>
                    <p>We retain your information only as long as needed to provide our services or as
                    required by law. Questions about this policy or your data:&nbsp;
                    <a className="underline" href="mailto:info@softwareplus.app">info@softwareplus.app</a>.</p>
                    <p className="text-sm opacity-60">SOFTWAREPLUS TECH INC. · 400 Rella Blvd, Ste 207-69, Suffern, NY 10901</p>
                </div>
            </main>
        </div>
    );
}
