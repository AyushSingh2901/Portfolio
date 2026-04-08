import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function TerminalGraphic({ onCommand }) {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState([
        { type: 'output', content: "Welcome to Ayush Singh's Developer Portfolio" },
        { type: 'output', content: 'Type "help" to see available commands.' }
    ]);
    const inputRef = useRef(null);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (inputRef.current) inputRef.current.focus();
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history]);

    const COMMANDS = ['about', 'skills', 'projects', 'learning', 'training', 'certificates', 'education', 'cv', 'contact', 'help', 'clear'];

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const cmd = input.trim().toLowerCase();
            const newHistory = [...history, { type: 'input', content: input }];

            if (cmd === 'clear') {
                setHistory([]);
            } else if (cmd === 'help') {
                setHistory([...newHistory, { type: 'output', content: 'Available commands: ' + COMMANDS.join(', ') }]);
            } else if (COMMANDS.includes(cmd)) {
                setHistory([...newHistory, { type: 'output', content: `Executing ${cmd}...` }]);
                setInput('');
                // Call onCommand after state update
                setTimeout(() => {
                    onCommand(cmd);
                }, 0);
                return;
            } else if (cmd !== '') {
                setHistory([...newHistory, { type: 'output', content: `bash: command not found: ${cmd}` }]);
            } else {
                setHistory(newHistory);
            }

            setInput('');
            return;
        }
    };
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-xl overflow-hidden border border-arch-blue/20 bg-bg-secondary dark:bg-[#0d1117] w-full max-w-lg mx-auto shadow-xl dark:shadow-none flex flex-col h-80"
        >
            {/* HEADER */}
            <div className="flex items-center px-4 py-2.5 bg-black/5 dark:bg-[#161b22] border-b border-arch-blue/10">
                <Terminal className="w-4 h-4 text-arch-blue/70 mr-2" />
                <span className="text-xs text-muted font-mono">~/ayush.dev</span>
            </div>

            {/* TERMINAL BODY */}
            <div
                ref={scrollRef}
                className="flex-1 p-3 font-mono text-xs overflow-y-auto custom-scrollbar space-y-1"
            >
                {history.map((line, i) => (
                    <div key={i}>
                        {line.type === 'input' ? (
                            <div className='flex gap-2'>
                                <span className='text-arch-blue'>~</span>
                                <span className='text-green-500'>$</span>
                                <span className='text-text-primary dark:text-white'>{line.content}</span>
                            </div>
                        ) : (
                            <pre className='text-text-primary/90 dark:text-white/90 whitespace-pre-wrap break-words'>{line.content}</pre>
                        )}
                    </div>
                ))}

                {/* Current input line */}
                <div className='flex gap-2'>
                    <span className='text-arch-blue'>~</span>
                    <span className='text-green-500'>$</span>
                    <input
                        ref={inputRef}
                        type='text'
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleCommand}
                        className='flex-1 bg-transparent border-none outline-none text-text-primary dark:text-white'
                        spellCheck='false'
                        autoComplete='off'
                    />
                </div>
            </div>

            {/* FOOTER */}
            <div className='bg-arch-blue text-black px-4 py-0.5 text-[9px] font-bold uppercase flex justify-between'>
                <span>terminal V0.21.0</span>
                <span>UTF-8 | BASH</span>
            </div>
        </motion.div>
    );
}