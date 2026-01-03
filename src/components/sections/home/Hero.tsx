'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Shield, TrendingUp, Zap } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Intelligent Finance Solutions for Modern Businesses',
  subtitle:
    'Streamline your finances with intelligent, modern solutions for every business need. Trusted by companies worldwide for secure, scalable financial management.',
  ctaText: 'Get Started Today',
  ctaHref: '/signup',
  secondaryCtaText: 'Learn More',
  secondaryCtaHref: '/about',
  features: [
    {
      title: 'Intelligent Automation',
      description:
        'Simplify complex financial processes with smart automation that adapts to your business needs.',
    },
    {
      title: 'Trusted Security',
      description:
        'Enterprise-grade security and compliance for complete peace of mind with your financial data.',
    },
    {
      title: 'Scalable Growth',
      description:
        'Solutions that grow with your business, from startup to enterprise scale operations.',
    },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="hero" className="bg-background text-foreground py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="mb-6">
              <Image
                src="https://pub-60de11c8c43b49ea9bd786eb6273aa91.r2.dev/2440269eac31f538ac3e603a83e662af.svg"
                alt="Company Logo"
                width={120}
                height={48}
                className="h-12 md:h-16 w-auto object-contain mx-auto lg:mx-0 mb-8"
              />
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span data-editable="title">{config.title}</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Right Content - Features Grid */}
          <div className="flex-1 w-full max-w-lg">
            <div className="grid gap-6">
              {config.features.map((feature, idx) => (
                <Card
                  key={idx}
                  className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 text-primary">
                        {idx === 0 && <Zap className="h-6 w-6" />}
                        {idx === 1 && <Shield className="h-6 w-6" />}
                        {idx === 2 && <TrendingUp className="h-6 w-6" />}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">
                          <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                        </h3>
                        <p className="text-muted-foreground">
                          <span data-editable={`features[${idx}].description`}>
                            {feature.description}
                          </span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
