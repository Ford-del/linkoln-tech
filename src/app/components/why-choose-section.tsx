import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Users, Shield, Zap, Award, Clock } from "lucide-react"

export function WhyChooseSection() {
  const transportFeatures = [
    {
      icon: CheckCircle,
      title: "Trusted Service",
      description: "5+ years of reliable transportation services in Lagos",
    },
    {
      icon: Users,
      title: "Professional Drivers",
      description: "Experienced, licensed, and courteous drivers",
    },
    {
      icon: Shield,
      title: "Flexible Packages",
      description: "Customizable rental options for any duration",
    },
  ]

  const smartHomeFeatures = [
    {
      icon: Zap,
      title: "Innovation",
      description: "Latest smart home technology and IoT solutions",
    },
    {
      icon: Award,
      title: "Reliability",
      description: "Quality installations with ongoing support",
    },
    {
      icon: Clock,
      title: "Security",
      description: "Advanced security systems for peace of mind",
    },
  ]

  return (
    <section className="py-20 bg-muted/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Why Choose Linkoln Technology?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We combine expertise, innovation, and reliability to deliver exceptional services
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Transportation Benefits */}
          <div>
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-8 text-center">
              Transportation Services
            </h3>
            <div className="space-y-6">
              {transportFeatures.map((feature, index) => (
                <Card key={index} className="border-l-4 border-l-secondary">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center">
                        <feature.icon className="h-4 w-4 text-secondary" />
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Smart Home Benefits */}
          <div>
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-8 text-center">Smart Home Solutions</h3>
            <div className="space-y-6">
              {smartHomeFeatures.map((feature, index) => (
                <Card key={index} className="border-l-4 border-l-secondary">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center">
                        <feature.icon className="h-4 w-4 text-secondary" />
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
