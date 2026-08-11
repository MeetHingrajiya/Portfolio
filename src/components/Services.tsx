import { motion, Variants } from 'framer-motion';
import { Code2, Figma, Rocket, Cpu, ArrowRight, CheckCircle } from 'lucide-react';

interface ServicesProps {
  onHireMeClick: () => void;
}

const SERVICES_DATA = [
  {
    icon: Code2,
    title: 'Full-Stack Development',
    description: 'Engineering scalable, secure, and blazing-fast web applications. From architectural design to database optimization and production deployment.',
    techs: ['React / Next.js', 'Node.js / Express', 'TypeScript', 'PostgreSQL / Prisma'],
    deliverables: ['Responsive web apps', 'Admin & CMS portals', 'Database schema design', 'SEO & performance tuning'],
    gradient: 'from-violet-500/20 to-fuchsia-500/5',
    iconColor: 'text-violet-400',
    borderColor: 'group-hover:border-violet-500/30',
  },
  {
    icon: Figma,
    title: 'UI/UX Product Design',
    description: 'Designing visually stunning, user-centric interfaces. Crafting consistent design systems and interactive wireframes that convert visitors into active users.',
    techs: ['Figma', 'Design Systems', 'Interactive Prototypes', 'Wireframing'],
    deliverables: ['High-fidelity UI mockups', 'Interactive prototypes', 'Custom design systems', 'Heuristic UX audits'],
    gradient: 'from-fuchsia-500/20 to-cyan-500/5',
    iconColor: 'text-fuchsia-400',
    borderColor: 'group-hover:border-fuchsia-500/30',
  },
  {
    icon: Rocket,
    title: 'SaaS MVP Development',
    description: 'Transforming napkin concepts into fully-functional, market-ready MVPs. Built with pre-integrated authentication, billing, and core SaaS features.',
    techs: ['Stripe Integration', 'Clerk / Supabase Auth', 'Serverless API', 'Analytics Dashboards'],
    deliverables: ['Launch-ready MVP', 'Subscription billing systems', 'Multi-tenant infrastructure', 'User onboarding flows'],
    gradient: 'from-cyan-500/20 to-violet-500/5',
    iconColor: 'text-cyan-400',
    borderColor: 'group-hover:border-cyan-500/30',
  },
  {
    icon: Cpu,
    title: 'Custom API Integrations',
    description: 'Connecting external services, building custom REST/GraphQL APIs, and automating background workflows with reliable, high-performance architecture.',
    techs: ['REST & GraphQL APIs', 'Stripe / PayPal SDKs', 'Webhooks & Sockets', 'AWS / Serverless'],
    deliverables: ['Custom API development', 'Payment gateway setups', 'Automated webhooks', 'Third-party integrations'],
    gradient: 'from-violet-600/20 to-cyan-500/5',
    iconColor: 'text-violet-500',
    borderColor: 'group-hover:border-violet-600/30',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
};

export const Services: React.FC<ServicesProps> = ({ onHireMeClick }) => {
  return (
    <section id="services" className="relative py-24 bg-[#0D0F12] overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold mb-4"
          >
            My Expertise
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4"
          >
            Interactive Services &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
              Freelance Capabilities
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-sm sm:text-base"
          >
            I build high-performance products tailored specifically to your business goals. Explore my specialized offerings designed for modern tech companies.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16"
        >
          {SERVICES_DATA.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative rounded-2xl bg-[#161920] border border-white/5 hover:border-white/15 p-6 lg:p-8 transition-all duration-300 shadow-xl overflow-hidden"
              >
                {/* Gradient Glow backdrop on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/1 rounded-full blur-2xl pointer-events-none" />

                {/* Card Top: Icon & Title */}
                <div className="flex items-start gap-4 mb-6">
                  <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${service.iconColor} group-hover:scale-110 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.02)]`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                      {service.title}
                    </h3>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {service.techs.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-semibold text-gray-400 group-hover:text-gray-300 group-hover:bg-white/10 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-400 leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                  {service.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-2.5 pt-4 border-t border-white/5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 group-hover:text-gray-400">
                    Key Deliverables
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.deliverables.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-400 group-hover:text-gray-300 transition-colors">
                        <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Arrow indicator bottom right */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300 text-cyan-400">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 rounded-2xl bg-gradient-to-r from-violet-900/20 via-[#161920]/80 to-cyan-900/20 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl backdrop-blur-md text-center md:text-left"
        >
          <div>
            <h3 className="text-lg font-bold text-white mb-1">
              Need a completely custom, bespoke solution?
            </h3>
            <p className="text-xs text-gray-400 max-w-xl">
              I partner with founders and agencies to design and build tailor-made systems that fit specific workflows, integrations, and branding requirements perfectly.
            </p>
          </div>
          <button
            onClick={onHireMeClick}
            className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 shadow-[0_4px_15px_rgba(139,92,246,0.3)] transition-all duration-300 shrink-0 hover:-translate-y-0.5"
          >
            Start Your Project
          </button>
        </motion.div>

      </div>
    </section>
  );
};
