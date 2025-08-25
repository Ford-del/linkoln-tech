"use client"

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

   const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Transportation", href: "#transport" },
    { name: "Smart Home", href: "#smart-home" },
    { name: "Contact", href: "#contact" },
  ]

  const services = [
    { name: "Car Rental", href: "#" },
    { name: "VIP Movement", href: "#" },
    { name: "Security Cars", href: "#" },
    { name: "Smart Automation", href: "#" },
  ]

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-accent">Linkoln</span> Technology
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Premium transportation and security services in Lagos. Providing reliable, professional, and secure
              vehicle solutions for individuals and businesses.
            </p>
            <div className="space-y-2 text-gray-300">
              <div>Email: Linkolntech@gmail.com</div>
              <div>Social: @linkolntech</div>
              <div>Website: www.linkolntechnology.com</div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-accent">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-primary-foreground/80 hover:text-secondary transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-accent">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <a href={service.href} className="text-primary-foreground/80 hover:text-secondary transition-colors">
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">© 2025 Linkoln Technology. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
