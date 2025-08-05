import { Stethoscope, MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";

const socialLinks = [
  { name: "Facebook", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "Twitter", href: "#" },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-muted py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Stethoscope className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">SmilePro</span>
            </Link>
            <p className="text-muted-foreground">
              Your trusted partner for a healthier, brighter smile.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact Us</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-1 shrink-0" />
                <span>Woodberry Down, London N4 2TG</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0" />
                <a href="tel:1234567890" className="hover:text-primary">1234 567 890</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0" />
                <a href="mailto:test@test.com" className="hover:text-primary">test@test.com</a>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Connect With Us</h3>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-muted-foreground hover:text-primary">
                  {link.name}
                  <span className="sr-only">{link.name}</span>
                </a>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">website.com</p>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} SmilePro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
