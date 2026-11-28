import { Mail, Linkedin, Github, Code2, ExternalLink } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import { PORTFOLIO_DATA } from '@/data/portfolio-data';
import { motion } from 'framer-motion';

export function Contact() {
  const { identity } = PORTFOLIO_DATA;

  const socialLinks = [
    {
      label: 'LinkedIn',
      value: 'Connect with me on LinkedIn',
      href: identity.linkedin,
      icon: <Linkedin className="w-7 h-7" />,
      color: 'text-sky-400',
      bg: 'bg-sky-400/10',
    },
    {
      label: 'GitHub',
      value: 'Explore my projects and code',
      href: identity.github,
      icon: <Github className="w-7 h-7" />,
      color: 'text-foreground',
      bg: 'bg-foreground/10',
    },
    {
      label: 'LeetCode',
      value: 'View my coding profile',
      href: `https://leetcode.com/${identity.leetcodeUsername}`,
      icon: <Code2 className="w-7 h-7" />,
      color: 'text-orange-400',
      bg: 'bg-orange-400/10',
    },
  ];

  return (
    <AnimatedSection id="contact" className="py-24 bg-secondary-bg/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Contact <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
          <p className="mt-6 text-muted-foreground max-w-xl mx-auto text-lg">
            Open to software development and AI/ML internship opportunities, and meaningful project collaborations.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-10">
          <motion.a
            href={`mailto:${identity.email}`}
            className="group flex flex-col sm:flex-row items-center justify-center gap-4 glass p-7 rounded-2xl border border-border hover:border-accent/50 transition-all"
            whileHover={{ y: -3 }}
            aria-label={`Send an email to ${identity.email}`}
          >
            <span className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
              <Mail className="w-7 h-7" />
            </span>
            <span className="text-center sm:text-left min-w-0">
              <span className="block text-xs text-muted-foreground uppercase tracking-wider mb-1">Email me directly</span>
              <span className="block text-lg sm:text-xl font-semibold break-all group-hover:text-accent transition-colors">{identity.email}</span>
              <span className="block text-sm text-muted-foreground mt-1">Opens your default email app</span>
            </span>
            <ExternalLink className="w-5 h-5 text-muted-foreground hidden sm:block" />
          </motion.a>
        </div>

        <div className="flex flex-wrap justify-center gap-5">
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open my ${link.label} profile`}
              className="group flex items-center gap-4 glass p-5 rounded-2xl border border-border hover:border-accent/40 transition-all min-w-[220px]"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <span className={`w-12 h-12 rounded-xl ${link.bg} ${link.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                {link.icon}
              </span>
              <span>
                <span className="block font-semibold">{link.label}</span>
                <span className="block text-xs text-muted-foreground mt-1">{link.value}</span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
