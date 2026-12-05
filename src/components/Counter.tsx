import { useState } from 'preact/hooks';

export default function Counter() {
	const [count, setCount] = useState(0);

	return (
		<div class="my-6 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
			<span class="text-sm font-medium text-slate-600">Preact + UnoCSS 已生效：</span>
			<button
				class="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white transition hover:bg-blue-700 active:scale-95"
				onClick={() => setCount(count + 1)}
			>
				点击次数 {count}
			</button>
			<button
				class="rounded-md bg-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-300"
				onClick={() => setCount(0)}
			>
				重置
			</button>
		</div>
	);
}
