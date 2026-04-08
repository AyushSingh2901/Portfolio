import { motion } from 'framer-motion';
import {
    Code2,
    Database,
    Globe,
    Terminal as TerminalIcon,
    Server,
    Cpu,
    Code
} from 'lucide-react';
import {
    SiPython,
    SiCplusplus,
    SiC,
    SiJavascript,
    SiNodedotjs,
    SiExpress,
    SiReact,
    SiTailwindcss,
    SiMongodb,
    SiFirebase,
    SiGit,
    SiGithub,
    SiDocker,
    SiHtml5,
    SiCss,
    SiPostman
} from 'react-icons/si';

const SKILL_ICONS = {
    'Java': Code,
    'Kotlin': Code,
    'Python': SiPython,
    'C++': SiCplusplus,
    'C': SiC,
    'JavaScript': SiJavascript,
    'SQL': Database,
    'Node.js': SiNodedotjs,
    'Express.js': SiExpress,
    'React.js': SiReact,
    'Tailwind CSS': SiTailwindcss,
    'MongoDB': SiMongodb,
    'Firebase': SiFirebase,
    'Git': SiGit,
    'GitHub': SiGithub,
    'Docker': SiDocker,
    'Pandas': Database,
    'NumPy': Database,
    'Scikit-Learn': Database,
    'Android': Cpu,
    'HTML5': SiHtml5,
    'CSS3': SiCss,
    'Postman': SiPostman,
    'Flask': Code,
    'Bootstrap': SiCss,
    'REST APIs': Server,
    'Firestore': SiFirebase,
    'XML': Code,
    'Seaborn': Database,
    'PowerBI': Database,
    'EfficientNet': Database,
    'Gemini API': Code,
    'Face Authentication': Cpu,
    'Real-time Databases': Database,
    'VS Code': Code
};

const SKILL_GROUPS = [
    {
        title: 'Languages',
        icon: Code2,
        skills: ['Java', 'Kotlin', 'C/C++', 'HTML5', 'CSS3', 'SQL'],
        color: 'text-arch-blue'
    },
    {
        title: 'Frameworks & Backend',
        icon: Globe,
        skills: ['Flask', 'Bootstrap', 'REST APIs', 'Firebase', 'Android'],
        color: 'text-purple-400'
    },
    {
        title: 'ML & Data Analysis',
        icon: Database,
        skills: ['Scikit-Learn', 'Pandas', 'NumPy', 'Seaborn', 'PowerBI', 'EfficientNet'],
        color: 'text-yellow-400'
    },
    {
        title: 'Development Tools',
        icon: TerminalIcon,
        skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Jupyter Notebook'],
        color: 'text-red-400'
    },
    {
        title: 'Specialized Skills',
        icon: Cpu,
        skills: ['Face Authentication', 'Real-time Databases', 'Firebase/Firestore', 'XML', 'Gemini API'],
        color: 'text-emerald-400'
    },
    {
        title: 'Soft Skills',
        icon: Server,
        skills: ['Problem Solving', 'Team Player', 'Adaptability', 'Communication', 'Leadership'],
        color: 'text-pink-400'
    }
];

export default function Skills() {
    return (
        <div className='space-y-8 max-w-5xl mx-auto'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {SKILL_GROUPS.map((group, i) => (
                    <motion.div
                        key={group.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className='p-6 bg-black/5 dark:bg-white/5 border border-border dark:border-dark-border rounded-xl hover:border-arch-blue/50 transition-all group hover:shadow-lg hover:shadow-arch-blue/5'
                    >
                        <div className='flex items-center gap-3 mb-4'>
                            <div className={`p-2 bg-arch-blue/10 rounded-lg ${group.color} group-hover:bg-arch-blue group-hover:text-black transition-all`}>
                                <group.icon size={20} />
                            </div>
                            <h3 className='text-lg font-bold'>{group.title}</h3>
                        </div>
                        <div className='flex flex-wrap gap-2'>
                            {group.skills.map(skill => {
                                const Icon = SKILL_ICONS[skill];
                                return (
                                    <span
                                        key={skill}
                                        className='px-3 py-1.5 bg-black/5 dark:bg-black/40 border border-border dark:border-dark-border rounded-full text-xs font-mono text-muted hover:text-arch-blue hover:border-arch-blue transition-all flex items-center gap-2 group/skill'
                                    >
                                        {Icon && <Icon size={14} className='opacity-70 group-hover/skill:opacity-100 transition-opacity' />}
                                        {skill}
                                    </span>
                                );
                            })}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Achievement Highlights */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className='mt-12 p-6 bg-arch-blue/5 border border-arch-blue/20 rounded-xl'
            >
                <h3 className='text-sm font-bold text-arch-blue mb-4 uppercase tracking-wider'>Achievements</h3>
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
                    <div className='space-y-1'>
                        <p className='text-lg font-bold text-arch-blue'>Pandas Badge</p>
                        <p className='text-xs text-muted'>LeetCode</p>
                    </div>
                    <div className='space-y-1'>
                        <p className='text-2xl font-bold text-arch-blue'>5★ Gold Rating in C++</p>
                        <p className='text-xs text-muted'>HackerRank</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}