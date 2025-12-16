<svelte:head>
	<title>Tienda de Artículos</title>
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</svelte:head>

<div class="app">
	<header class="topbar">
		<div class="brand">
			<div class="logo">🛒</div>
			<div>
				<div class="title">Tienda de Artículos</div>
				<div class="subtitle">Vendedor / Cliente</div>
			</div>
		</div>

		<nav class="nav">
			<a class="navlink" href="/">Inicio</a>
			<a class="navlink" href="/cliente">Cliente</a>
			<a class="navlink" href="/vendedor/login">Vendedor</a>
		</nav>
	</header>

	<main class="container">
		<slot />
	</main>

	<footer class="footer">
		<span>Frontend SvelteKit + Backend Express (localhost)</span>
	</footer>
</div>

<style>
	:global(:root) {
		--bg: #0b1220;
		--panel: rgba(255, 255, 255, 0.06);
		--panel-2: rgba(255, 255, 255, 0.08);
		--text: rgba(255, 255, 255, 0.92);
		--muted: rgba(255, 255, 255, 0.65);
		--border: rgba(255, 255, 255, 0.12);
		--shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
		--radius: 16px;

		--primary: #7c3aed;
		--primary-2: #6d28d9;
		--ok: #22c55e;
		--warn: #f59e0b;
		--bad: #ef4444;
	}

	:global(body) {
		margin: 0;
		background: radial-gradient(1000px 600px at 20% 10%, rgba(124, 58, 237, 0.35), transparent 60%),
			radial-gradient(900px 500px at 80% 0%, rgba(59, 130, 246, 0.22), transparent 60%),
			var(--bg);
		color: var(--text);
		font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
	}

	:global(a) {
		color: inherit;
		text-decoration: none;
	}

	.app {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.topbar {
		position: sticky;
		top: 0;
		z-index: 5;
		backdrop-filter: blur(12px);
		background: rgba(11, 18, 32, 0.55);
		border-bottom: 1px solid var(--border);
		padding: 14px 18px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.logo {
		width: 42px;
		height: 42px;
		border-radius: 14px;
		display: grid;
		place-items: center;
		background: linear-gradient(135deg, rgba(124, 58, 237, 0.75), rgba(59, 130, 246, 0.35));
		border: 1px solid var(--border);
		box-shadow: var(--shadow);
	}

	.title {
		font-weight: 800;
		letter-spacing: 0.2px;
	}

	.subtitle {
		color: var(--muted);
		font-size: 12px;
		margin-top: 2px;
	}

	.nav {
		display: flex;
		gap: 10px;
		flex-wrap: wrap;
		justify-content: flex-end;
	}

	.navlink {
		padding: 10px 12px;
		border-radius: 12px;
		border: 1px solid transparent;
		color: var(--muted);
		transition: 0.15s ease;
	}
	.navlink:hover {
		color: var(--text);
		background: var(--panel);
		border-color: var(--border);
	}

	.container {
		width: min(980px, calc(100% - 24px));
		margin: 18px auto 0 auto;
		padding-bottom: 18px;
	}

	.footer {
		margin-top: auto;
		padding: 14px 18px;
		border-top: 1px solid var(--border);
		color: var(--muted);
		font-size: 12px;
		background: rgba(11, 18, 32, 0.35);
	}

	/* UI components (reusables via class) */
	:global(.pageTitle) {
		font-size: 26px;
		margin: 14px 0 10px 0;
		letter-spacing: 0.2px;
	}
	:global(.muted) {
		color: var(--muted);
	}
	:global(.card) {
		background: linear-gradient(180deg, var(--panel), rgba(255, 255, 255, 0.04));
		border: 1px solid var(--border);
		border-radius: var(--radius);
		box-shadow: var(--shadow);
		padding: 16px;
	}
	:global(.cardHeader) {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		margin-bottom: 12px;
	}
	:global(.cardTitle) {
		font-weight: 750;
		font-size: 15px;
		letter-spacing: 0.2px;
	}

	:global(.grid2) {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
	}
	@media (max-width: 760px) {
		:global(.grid2) {
			grid-template-columns: 1fr;
		}
	}

	:global(.field) {
		display: grid;
		gap: 6px;
	}
	:global(.label) {
		font-size: 12px;
		color: var(--muted);
	}
	:global(input),
	:global(select) {
		background: rgba(255, 255, 255, 0.06);
		color: var(--text);
		border: 1px solid var(--border);
		border-radius: 12px;
		padding: 10px 12px;
		outline: none;
		transition: 0.15s ease;
	}
	:global(input:focus),
	:global(select:focus) {
		border-color: rgba(124, 58, 237, 0.55);
		box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.18);
	}
	
	:global(select option) {
		background-color: #0b1220;   /* fondo oscuro */
		color: #ffffff;             /* texto blanco */
	}

	:global(select option:hover),
	:global(select option:checked) {
		background-color: #7c3aed;  /* morado (primary) */
		color: #ffffff;
	}

	:global(select) {
		appearance: none;
		background-image:
			linear-gradient(45deg, transparent 50%, white 50%),
			linear-gradient(135deg, white 50%, transparent 50%);
		background-position:
			calc(100% - 18px) calc(50% - 3px),
			calc(100% - 12px) calc(50% - 3px);
		background-size: 6px 6px, 6px 6px;
		background-repeat: no-repeat;
	}


	:global(.btn) {
		border: 1px solid var(--border);
		background: rgba(255, 255, 255, 0.06);
		color: var(--text);
		border-radius: 12px;
		padding: 10px 12px;
		cursor: pointer;
		transition: 0.15s ease;
	}
	:global(.btn:hover) {
		background: rgba(255, 255, 255, 0.1);
	}
	:global(.btnPrimary) {
		background: linear-gradient(180deg, var(--primary), var(--primary-2));
		border-color: rgba(255, 255, 255, 0.14);
	}
	:global(.btnPrimary:hover) {
		filter: brightness(1.05);
	}
	:global(.btnDanger) {
		background: rgba(239, 68, 68, 0.15);
		border-color: rgba(239, 68, 68, 0.35);
	}
	:global(.btnDanger:hover) {
		background: rgba(239, 68, 68, 0.22);
	}

	:global(.pill) {
		font-size: 12px;
		padding: 6px 10px;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: rgba(255, 255, 255, 0.06);
		color: var(--muted);
	}

	:global(.alert) {
		border: 1px solid var(--border);
		background: rgba(255, 255, 255, 0.06);
		border-radius: 14px;
		padding: 12px 12px;
	}
	:global(.alertBad) {
		border-color: rgba(239, 68, 68, 0.35);
		background: rgba(239, 68, 68, 0.12);
	}
	:global(.alertOk) {
		border-color: rgba(34, 197, 94, 0.35);
		background: rgba(34, 197, 94, 0.12);
	}

	:global(.tableWrap) {
		border: 1px solid var(--border);
		border-radius: 14px;
		overflow: hidden;
		background: rgba(255, 255, 255, 0.04);
	}
	:global(table) {
		width: 100%;
		border-collapse: collapse;
	}
	:global(th),
	:global(td) {
		padding: 10px 12px;
		border-bottom: 1px solid rgba(255, 255, 255, 0.08);
		text-align: left;
		font-size: 13px;
	}
	:global(th) {
		background: rgba(255, 255, 255, 0.06);
		color: rgba(255, 255, 255, 0.78);
		font-weight: 700;
	}
	:global(tr:hover td) {
		background: rgba(255, 255, 255, 0.04);
	}
</style>
