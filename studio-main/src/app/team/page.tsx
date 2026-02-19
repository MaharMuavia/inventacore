
import { Metadata } from 'next';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Github, Linkedin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Meet the Team | InventaCore',
  description:
    'Meet the dedicated team of AI engineers, data scientists, and technology professionals behind InventaCore, building intelligent and scalable solutions.',
};

const founder = {
  name: 'Muhammad Muavia',
  title: 'Founder & Lead AI Engineer',
  bio: 'Muhammad Muavia is the Founder of InventaCore and leads the company’s AI and Data Science initiatives. With expertise in Machine Learning, Data Analysis, and LLM-based systems, he focuses on building practical, scalable, and research-driven AI solutions for students, startups, and businesses.',
  skills: [
    'Data Science',
    'Machine Learning',
    'AI / LLM Systems',
    'Python',
    'System Architecture',
  ],
  image: PlaceHolderImages.find(i => i.id === 'team-muhammad-muavia'),
  linkedin: 'https://www.linkedin.com/in/maharmuavia',
  github: 'https://github.com/MaharMuavia',
};

const teamMembers = [
  {
    name: 'Mr. Imran Shah Kazmi',
    role: 'Senior Data Scientist',
    bio: 'Imran Shah Kazmi specializes in advanced data analysis and predictive modeling. He focuses on transforming complex datasets into actionable insights and high-performance machine learning systems.',
    skills: ['Data Analytics', 'Predictive Modeling', 'Feature Engineering', 'Statistical Analysis'],
    image: PlaceHolderImages.find(i => i.id === 'team-imran-shah-kazmi'),
  },
  {
    name: 'Ms. Tayyaba Shehezad',
    role: 'Machine Learning Engineer',
    bio: 'Tayyaba Shehezad works on designing and optimizing machine learning models, ensuring accuracy, scalability, and real-world impact across multiple industry use cases.',
    skills: ['Model Optimization', 'Classification & Regression', 'Deep Learning', 'Scikit-learn'],
    image: PlaceHolderImages.find(i => i.id === 'team-tayyaba-shehezad'),
  },
  {
    name: 'Hasnain Ali',
    role: 'AI Systems Engineer',
    bio: 'Hasnain Ali focuses on AI integrations, LLM-based systems, and intelligent automation workflows. He helps bridge AI technologies with scalable deployment solutions.',
    skills: ['LLM Integration', 'API Development', 'FastAPI', 'AI Automation'],
    image: PlaceHolderImages.find(i => i.id === 'team-hasnain-ali'),
  },
  {
    name: 'M. Shahan Subhani',
    role: 'Full Stack & AI Solutions Developer',
    bio: 'Shahan Subhani contributes to both frontend and backend AI systems, ensuring seamless user experience and robust infrastructure for data-driven applications.',
    skills: ['Frontend Development', 'Backend APIs', 'Cloud Deployment', 'System Integration'],
    image: PlaceHolderImages.find(i => i.id === 'team-m-shahan-subhani'),
  },
];

const expertiseBadges = [
  'AI & Machine Learning',
  'Data Analysis',
  'LLM-Based Systems',
  'Cloud Deployment',
  'Research-Driven Solutions',
];

export default function TeamPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 z-[-1]">
          <div className="absolute inset-0 bg-background" />
          <div
            className="absolute bottom-0 left-1/2 top-0 w-full max-w-[100vw] -translate-x-1/2 animate-pulse-gradient rounded-full"
            style={{
              background:
                'radial-gradient(circle at center, hsl(var(--primary) / 0.1), transparent 40%)',
            }}
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Meet the Team Behind InventaCore
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            A dedicated team of AI engineers, data scientists, and technology professionals building intelligent and scalable solutions.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl rounded-xl border-2 border-primary/50 bg-card/50 p-6 shadow-2xl shadow-primary/10 md:p-8">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3">
              <div className="md:col-span-1 flex justify-center">
                {founder.image && (
                  <Image
                    src={founder.image.imageUrl}
                    alt={founder.name}
                    width={200}
                    height={200}
                    className="rounded-full object-cover border-4 border-primary"
                    data-ai-hint={founder.image.imageHint}
                  />
                )}
              </div>
              <div className="md:col-span-2">
                <h2 className="text-3xl font-bold font-headline">{founder.name}</h2>
                <p className="mt-1 text-lg font-medium text-primary">{founder.title}</p>
                <p className="mt-4 text-muted-foreground">{founder.bio}</p>
                <div className="mt-6">
                  <h4 className="font-semibold text-foreground">Core Skills:</h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {founder.skills.map(skill => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex space-x-4">
                  <Link href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin className="h-6 w-6" />
                  </Link>
                  <Link href={founder.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <Github className="h-6 w-6" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Team Members Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map(member => (
              <div key={member.name} className="flex h-full flex-col rounded-lg border bg-card p-6 text-center shadow-md transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10">
                <div className="mb-4">
                    {member.image && (
                        <Image
                            src={member.image.imageUrl}
                            alt={member.name}
                            width={128}
                            height={128}
                            className="mx-auto rounded-full object-cover border-2 border-border"
                            data-ai-hint={member.image.imageHint}
                        />
                    )}
                </div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-md text-primary">{member.role}</p>
                <p className="mt-3 flex-grow text-sm text-muted-foreground">{member.bio}</p>
                <div className="mt-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Core Skills</h4>
                  <div className="mt-2 flex flex-wrap justify-center gap-2">
                    {member.skills.map(skill => (
                      <Badge key={skill} variant="outline" className="text-xs">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collective Expertise Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">Our Collective Expertise</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            InventaCore brings together expertise in data analysis, machine learning, AI systems, and scalable technology solutions. Our collaborative approach ensures innovative, reliable, and efficient outcomes for every project.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {expertiseBadges.map(expertise => (
              <Badge key={expertise} variant="secondary" className="px-4 py-2 text-md">
                {expertise}
              </Badge>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            Ready to Build Intelligent Solutions with Our Team?
          </h2>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/free-consultation">Get Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
