
const Footer = () => {
    return (
        <footer className="w-full border-1 bg-background py-4 text-center text-sm text-muted-foreground">
            <p>
                ©{new Date().getFullYear()} StudEase. Developed{" "}
                <span className="font-semibold text-primary">DevMichael</span>
            </p>
        </footer>
    );
};

export default Footer;