import { motion } from 'framer-motion';
import { Terminal, Code, Database, Settings2 } from 'lucide-react';
import TerminalGraphic from '../ui/TerminalGraphic';

export default function About({ onNavigate }) {
    return (
        <div className='w-full'>
            <section className="mb-8">

                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className='mb-8 flex flex-col sm:flex-row items-center gap-4 sm:gap-6'
                >
                    <div className="relative shrink-0 w-20 h-20 sm:w-24 sm:h-24">
                        <div className="w-full h-full rounded-full overflow-hidden border-2 border-arch-blue/50 p-1">
                            <div className="w-full h-full rounded-full overflow-hidden bg-slate-200 dark:bg-[#161b22]">
                                <img
                                    src="/pfp.jpeg"
                                    alt="Ayush Singh"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 w-full mt-2 sm:mt-0">
                        <h2 className='text-2xl font-bold flex items-center justify-center sm:justify-start gap-3 w-full'>
                            <span className='text-arch-blue'>About Me</span>
                            <div className="h-px bg-arch-blue/20 flex-1 ml-4 hidden sm:block" />
                        </h2>
                    </div>
                </motion.div>

                {/* CONTENT */}
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:items-start items-center'>

                    <div className='space-y-6 text-muted leading-relaxed font-normal'>

                        {/* PARA 1 */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="flex gap-4"
                        >
                            <Code className="w-6 h-6 shrink-0 text-arch-blue/70 mt-1" />
                            <span>
                                Full-stack developer and B.Tech Computer Science student at LPU specializing in
                                <span className='text-arch-blue font-medium'> Android development with Kotlin</span>,
                                <span className='text-arch-blue font-medium'> AI-powered chatbots</span>, and
                                <span className='text-arch-blue font-medium'> secure authentication systems</span>. Proven track record of delivering production-grade applications with 95% security improvements and 40% efficiency gains.
                            </span>
                        </motion.p>

                        {/* PARA 2 */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="flex gap-4"
                        >
                            <Database className="w-6 h-6 shrink-0 text-purple-400/70 mt-1" />
                            <span>
                                Expert in
                                <span className='text-purple-400 font-medium'> Firebase & Firestore</span> backend development,
                                <span className='text-purple-400 font-medium'> ML model integration</span> (Scikit-Learn, EfficientNet),
                                <span className='text-purple-400 font-medium'> REST API design</span>, and
                                <span className='text-purple-400 font-medium'> real-time data synchronization</span>. Experienced with Flask backend and modern development tools for scalable solutions.
                            </span>
                        </motion.p>

                        {/* PARA 3 */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex gap-4"
                        >
                            <Terminal className="w-6 h-6 shrink-0 text-emerald-400/70 mt-1" />
                            <span>
                                Proficient in
                                <span className='text-emerald-400 font-medium'> Kotlin programming</span> for Android app development,
                                <span className='text-emerald-400 font-medium'> face authentication implementation</span> with 95% accuracy,
                                <span className='text-emerald-400 font-medium'> multilingual AI systems</span>, and
                                <span className='text-emerald-400 font-medium'> data analysis with Python</span>. Team player with strong problem-solving skills and adaptability across technologies.
                            </span>
                        </motion.p>

                        {/* CURRENT FOCUS */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className='pt-4'
                        >
                            <div className='p-5 rounded-xl bg-bg-secondary/80 dark:bg-dark-bg-secondary/80 border border-arch-blue/10 shadow-lg shadow-arch-blue/5'>
                                <div className='flex items-center gap-2 mb-3'>
                                    <Settings2 className="w-4 h-4 text-arch-blue" />
                                    <h3 className='text-xs font-mono uppercase tracking-widest text-arch-blue'>
                                        Current Focus
                                    </h3>
                                </div>

                                <p className='text-sm text-muted/90 leading-relaxed'>
                                    Currently building <b>enterprise-grade Android applications</b>, exploring <b>ML model optimization</b> and <b>cloud deployment</b>, and seeking opportunities in <b>full-stack</b> or <b>Android developer</b> roles with innovative teams.
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* RIGHT SIDE GRAPHIC */}
                    <div className="flex justify-center lg:justify-end lg:items-start items-center col-span-1 py-8 lg:py-0">
                        <TerminalGraphic onCommand={onNavigate} />
                    </div>
                </div>
            </section>
        </div>
    );
}