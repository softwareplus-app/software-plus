import React, { useEffect } from 'react';

// Privacy policy for the Inbox Rail Chrome extension (linked from its Chrome Web Store listing).
export default function InboxRailPrivacy() {
    useEffect(() => {
        const previous = document.title;
        document.title = 'Inbox Rail Privacy Policy | SoftwarePlus';
        return () => { document.title = previous; };
    }, []);
    return (
        <div className="min-h-screen bg-background">
            <main className="max-w-3xl mx-auto px-6 py-16">
                <a href="/inbox-rail" className="text-sm underline opacity-70 hover:opacity-100">&larr; Back to Inbox Rail</a>
                <h1 className="text-3xl font-bold mt-6 mb-2">Inbox Rail Privacy Policy</h1>
                <p className="text-sm opacity-60 mb-8">Last updated December 25, 2026</p>
                <div className="space-y-5 leading-relaxed">
                    <p>Inbox Rail is a Chrome extension by SOFTWAREPLUS TECH INC. that shows your signed-in
                    Gmail&trade; accounts in a sidebar. It reads only what it needs to show that sidebar, saves it
                    in Chrome, and never sends it to us or to anyone else.</p>

                    <h2 className="text-xl font-semibold pt-4">What the extension reads</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>The email address of each Gmail account you are signed into in Chrome.</li>
                        <li>The number of unread emails in each account's inbox, and in any labels you choose to add to the sidebar.</li>
                        <li>The web address of each account's profile picture, so the sidebar can show it.</li>
                        <li>The names and colors of each account's labels, so you can pick which ones to show.</li>
                    </ul>
                    <p>It gets these from Gmail's own unread feed (mail.google.com/mail/u/N/feed/atom), using the
                    sign-in you already have. Gmail's feed also includes the subject lines of recent unread emails;
                    Inbox Rail ignores them and never stores or shows them. It does not read the content of your
                    emails, your contacts or your password.</p>
                    <p>To find the profile pictures and label names, Inbox Rail loads each account's Gmail page in the
                    background, normally once, and again when you open its settings (at most every 10 minutes). If it
                    can't find a picture, it tries again about once a day. From
                    that page it takes only the picture's address and the label names and colors, and ignores
                    everything else. The pictures themselves load from Google, the same way they do in Gmail. You can
                    turn pictures off in the settings.</p>

                    <h2 className="text-xl font-semibold pt-4">Where it is kept</h2>
                    <p>The account list, unread counts, picture addresses, label names and colors, and your sidebar
                    settings (order, colors, display names, chosen labels and folders, hidden accounts and width) are saved in Chrome's extension storage on your device.</p>
                    <p>If you use Chrome sync, your sidebar settings may sync to your other computers through your
                    Google account, like any other Chrome extension setting. Those settings include the email
                    addresses of the accounts they apply to and the names of the labels you chose to show. Unread
                    counts, picture addresses and the full list of your labels are not synced.</p>

                    <h2 className="text-xl font-semibold pt-4">What is shared</h2>
                    <p><strong>Nothing.</strong> Inbox Rail has no server, no analytics and no advertising. It does
                    not sell, share or transfer any data to anyone, and does not use data for any purpose other than
                    showing the sidebar.</p>

                    <h2 className="text-xl font-semibold pt-4">Permissions</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Access to mail.google.com:</strong> to show the sidebar inside Gmail and read each account's unread count, profile picture and labels.</li>
                        <li><strong>Storage:</strong> to remember your settings and the last unread counts.</li>
                        <li><strong>Alarms:</strong> to refresh the unread counts about once a minute while Gmail is open.</li>
                    </ul>

                    <h2 className="text-xl font-semibold pt-4">Removing your data</h2>
                    <p>Uninstall the extension from chrome://extensions. Chrome deletes everything it stored.</p>

                    <h2 className="text-xl font-semibold pt-4">Contact</h2>
                    <p>Questions about this policy:&nbsp;
                    <a className="underline" href="mailto:info@softwareplus.app">info@softwareplus.app</a>.</p>

                    <p className="text-sm opacity-60 pt-4">Gmail is a trademark of Google LLC. Inbox Rail is an
                    independent project and is not affiliated with or endorsed by Google.</p>
                    <p className="text-sm opacity-60">SOFTWAREPLUS TECH INC. · 400 Rella Blvd, Ste 207-69, Suffern, NY 10901</p>
                </div>
            </main>
        </div>
    );
}
