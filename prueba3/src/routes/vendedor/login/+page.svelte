<script>
	import { apiPost, setToken, setVendor } from '$lib/api';
	import { goto } from '$app/navigation';

	let username = '';
	let password = '';
	let error = '';

	async function login() {
		error = '';
		try {
			const data = await apiPost('/api/auth/login', { username, password });
			setToken(data.token);
			setVendor(data.vendor);
			goto('/vendedor');
		} catch (e) {
			error = e.message || String(e);
		}
	}
</script>

<h1 class="pageTitle">Login Vendedor</h1>
<p class="muted">Inicia sesión para gestionar tus productos y pedidos.</p>

<div class="card" style="margin-top: 12px; max-width: 520px;">
	{#if error}
		<div class="alert alertBad" style="margin-bottom: 12px;">
			<b>Error:</b> {error}
		</div>
	{/if}

	<div class="field">
		<div class="label">Usuario</div>
		<input bind:value={username} placeholder="usuario" />
	</div>

	<div class="field" style="margin-top: 10px;">
		<div class="label">Contraseña</div>
		<input type="password" bind:value={password} placeholder="••••••••" />
	</div>

	<button class="btn btnPrimary" style="margin-top: 14px; width: 100%;" on:click={login} disabled={!username || !password}>
		Iniciar sesión
	</button>

	<p class="muted" style="margin-top: 12px; font-size: 12px;">
		¿No tienes cuenta? <a href="/vendedor/registro" style="text-decoration: underline;">Regístrate</a>
	</p>
</div>
