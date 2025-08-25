import { Shield, Zap, Users, Award } from "lucide-react"

export function AboutSection() {
  const values = [
    {
      icon: Shield,
      title: "Security",
      description: "Professional drivers and secure smart home systems",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Cutting-edge technology and modern solutions",
    },
    {
      icon: Users,
      title: "Convenience",
      description: "Flexible services tailored to your needs",
    },
    {
      icon: Award,
      title: "Reliability",
      description: "Trusted by individuals and businesses across Lagos",
    },
  ]

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">About Linkoln Technology</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Based in Lagos, Linkoln Technology is your trusted partner for premium transportation services and
            innovative smart home solutions. We combine years of experience with cutting-edge technology to deliver
            exceptional services that meet the evolving needs of our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 transition-colors">
                <value.icon className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
