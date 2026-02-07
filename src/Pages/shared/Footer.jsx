const Footer = () => {
    return (
        <footer className="bg-neutral text-neutral-content">
            <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

                <div>
                    <h3 className="text-xl font-semibold">Bistro Boss</h3>
                    <p className="mt-2 text-sm text-neutral-content/70">
                        Serving delicious food with love and care.
                        Fresh ingredients, cozy atmosphere.
                    </p>
                </div>

                <div>
                    <h4 className="font-medium mb-2">Quick Links</h4>
                    <ul className="space-y-1 text-sm text-neutral-content/70">
                        <li>Home</li>
                        <li>Menu</li>
                        <li>About Us</li>
                        <li>Contact</li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-medium mb-2">Contact</h4>
                    <p className="text-sm text-neutral-content/70">
                        Email: info@bistroboss.com
                        <br />
                        Phone: +880 1234 567890
                    </p>
                </div>

            </div>

            <div className="border-t border-neutral-content/10 text-center py-4 text-sm text-neutral-content/60">
                © {new Date().getFullYear()} Bistro Boss. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
