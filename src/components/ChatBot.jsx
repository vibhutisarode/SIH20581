import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const dummyQA = [
	{
		q: 'How many trains are ready for service?',
		a: 'Currently, 10 trainsets are ready for service.',
	},
	{
		q: 'What is the most common maintenance issue?',
		a: 'Brake Check is the most frequent maintenance activity this month.',
	},
	{
		q: 'How do I schedule a deep cleaning?',
		a: 'Go to the Maintenance page and select the trainset, then choose "Deep Cleaning" from the maintenance type.',
	},
	{
		q: 'Who can approve job cards?',
		a: 'Only users with the Supervisor or Admin role can approve job cards.',
	},
];

function getBotReply(userMsg) {
	const found = dummyQA.find((qa) =>
		userMsg.toLowerCase().includes(qa.q.toLowerCase().split(' ')[0])
	);
	return found
		? found.a
		: "I'm a demo bot! Please ask about train status, maintenance, or admin actions.";
}

const ChatBot = () => {
	const [open, setOpen] = useState(false);
	const [messages, setMessages] = useState([
		{
			from: 'bot',
			text: 'Hi! I am MetroBot. Ask me anything about train status, maintenance, or admin.',
		},
	]);
	const [input, setInput] = useState('');
	const chatEndRef = useRef(null);

	useEffect(() => {
		if (open && chatEndRef.current)
			chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
	}, [messages, open]);

	const send = () => {
		if (!input.trim()) return;
		setMessages((msgs) => [...msgs, { from: 'user', text: input }]);
		setTimeout(() => {
			setMessages((msgs) => [...msgs, { from: 'bot', text: getBotReply(input) }]);
		}, 700);
		setInput('');
	};

	return (
		<div className="fixed bottom-6 right-6 z-50">
			{!open && (
				<button
					onClick={() => setOpen(true)}
					className="rounded-full bg-indigo-600 text-white shadow-lg p-4 animate-bounce"
				>
					<span role="img" aria-label="chat">
						💬
					</span>
				</button>
			)}
			<AnimatePresence>
				{open && (
					<motion.div
						initial={{ opacity: 0, y: 40 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: 40 }}
						transition={{ type: 'spring', stiffness: 300, damping: 30 }}
						className="w-80 max-w-full p-0 shadow-2xl animate-fade-in bg-white rounded-xl border border-indigo-200"
					>
						<div className="bg-indigo-700 text-white px-4 py-3 rounded-t-xl flex justify-between items-center">
							<span className="font-bold">MetroBot</span>
							<button
								onClick={() => setOpen(false)}
								className="text-white text-xl"
							>
								×
							</button>
						</div>
						<div className="bg-white h-72 overflow-y-auto px-4 py-2 flex flex-col gap-2">
							{messages.map((m, i) => (
								<div
									key={i}
									className={`flex ${
										m.from === 'user' ? 'justify-end' : 'justify-start'
									}`}
								>
									<motion.div
										initial={{ scale: 0.9, opacity: 0 }}
										animate={{ scale: 1, opacity: 1 }}
										transition={{ duration: 0.2 }}
										className={`rounded-lg px-3 py-2 max-w-[80%] ${
											m.from === 'user'
												? 'bg-indigo-100 text-indigo-900'
												: 'bg-indigo-50 text-indigo-700'
										}`}
									>
										{m.text}
									</motion.div>
								</div>
							))}
							<div ref={chatEndRef} />
						</div>
						<div className="flex border-t border-indigo-100">
							<input
								className="flex-1 px-3 py-2 rounded-bl-xl focus:outline-none"
								placeholder="Type your question..."
								value={input}
								onChange={(e) => setInput(e.target.value)}
								onKeyDown={(e) => e.key === 'Enter' && send()}
							/>
							<button
								onClick={send}
								className="px-4 py-2 bg-indigo-600 text-white rounded-br-xl font-bold hover:bg-indigo-700 transition"
							>
								Send
							</button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default ChatBot;

// rd /s /q node_modules
// del package-lock.json
// npm install
