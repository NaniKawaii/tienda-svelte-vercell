<script>
	import { apiPost } from '$lib/api';
	import { goto } from '$app/navigation';

	let username = '';
	let password = '';
	let error = '';
	let ok = '';

	async function register() {
		error = '';
		ok = '';
		try {
			await apiPost('/api/auth/register', { username, password });
			ok = 'Cuenta creada ✅ Redirigiendo a login…';
			setTimeout(() => goto('/vendedor/login'), 700);
		} catch (e) {
			error = e.message || String(e);
		}
	}
</script>

<h1 class="pageTitle">Registro Vendedor</h1>
<p class="muted">Crea tu cuenta para administrar tus artículos.</p>

<div class="card" style="margin-top: 12px; max-width: 520px;">
	{#if ok}
		<div class="alert alertOk" style="margin-bottom: 12px;">
			{ok}
		</div>
	{/if}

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
		<div class="label">Contraseña (mínimo 6)</div>
		<input type="password" bind:value={password} placeholder="mín. 6 caracteres" />
	</div>

	<button class="btn btnPrimary" style="margin-top: 14px; width: 100%;" on:click={register} disabled={!username || password.length < 6}>
		Crear cuenta
	</button>

	<p class="muted" style="margin-top: 12px; font-size: 12px;">
		¿Ya tienes cuenta? <a href="/vendedor/login" style="text-decoration: underline;">Inicia sesión</a>
	</p>
</div>
