<script>
	import { onMount } from 'svelte';
	import { apiGet, apiPost, getVendor, setToken, setVendor } from '$lib/api';
	import { goto } from '$app/navigation';

	let vendor = null;

	let items = [];
	let orders = [];
	let loading = true;
	let error = '';

	let name = '';
	let price = 0;
	let stock = 0;

	function logout() {
		setToken('');
		setVendor(null);
		goto('/vendedor/login');
	}

	async function loadAll() {
		loading = true;
		error = '';
		try {
			items = await apiGet('/api/vendor/items', true);
			orders = await apiGet('/api/vendor/orders', true);
		} catch (e) {
			error = e.message || String(e);
			if (String(error).toLowerCase().includes('token') || String(error).toLowerCase().includes('autentic')) {
				goto('/vendedor/login');
			}
		} finally {
			loading = false;
		}
	}

	async function createItem() {
		error = '';
		try {
			await apiPost('/api/items', { name, price: Number(price), stock: Number(stock) }, true);
			name = '';
			price = 0;
			stock = 0;
			await loadAll();
		} catch (e) {
			error = e.message || String(e);
		}
	}

	onMount(() => {
		vendor = getVendor();
		if (!vendor) {
			goto('/vendedor/login');
			return;
		}
		loadAll();
	});
</script>

<div style="display:flex; align-items:flex-end; justify-content:space-between; gap: 12px; flex-wrap: wrap;">
	<div>
		<h1 class="pageTitle" style="margin-bottom: 6px;">Panel del Vendedor</h1>
		<p class="muted" style="margin: 0;">
			{#if vendor}
				Conectado como <span class="pill">{vendor.username}</span>
			{/if}
		</p>
	</div>

	{#if vendor}
		<button class="btn btnDanger" on:click={logout}>Cerrar sesión</button>
	{/if}
</div>

{#if error}
	<div class="alert alertBad" style="margin-top: 12px;">
		<b>Error:</b> {error}
	</div>
{/if}

<div class="grid2" style="margin-top: 12px;">
	<div class="card">
		<div class="cardHeader">
			<div class="cardTitle">Crear artículo</div>
			<span class="pill">Tu catálogo</span>
		</div>

		<div class="field">
			<div class="label">Nombre</div>
			<input bind:value={name} placeholder="Ej: Cuaderno" />
		</div>

		<div class="grid2" style="margin-top: 10px;">
			<div class="field">
				<div class="label">Precio</div>
				<input type="number" min="0" step="0.01" bind:value={price} />
			</div>
			<div class="field">
				<div class="label">Stock</div>
				<input type="number" min="0" step="1" bind:value={stock} />
			</div>
		</div>

		<button class="btn btnPrimary" style="margin-top: 12px; width: 100%;" on:click={createItem} disabled={!name}>
			Guardar artículo
		</button>

		<p class="muted" style="margin-top: 10px; font-size: 12px;">
			Solo tú verás los pedidos de tus artículos.
		</p>
	</div>

	<div class="card">
		<div class="cardHeader">
			<div class="cardTitle">Mis artículos</div>
			<span class="pill">{items.length}</span>
		</div>

		{#if loading}
			<p class="muted">Cargando…</p>
		{:else if items.length === 0}
			<p class="muted">Aún no has creado artículos.</p>
		{:else}
			<div class="tableWrap">
				<table>
					<thead>
						<tr>
							<th>ID</th>
							<th>Artículo</th>
							<th>Precio</th>
							<th>Stock</th>
						</tr>
					</thead>
					<tbody>
						{#each items as it}
							<tr>
								<td>{it.id}</td>
								<td>{it.name}</td>
								<td>${Number(it.price).toFixed(2)}</td>
								<td>{it.stock}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}
	</div>
</div>

<div class="card" style="margin-top: 12px;">
	<div class="cardHeader">
		<div class="cardTitle">Pedidos recibidos</div>
		<span class="pill">{orders.length}</span>
	</div>

	{#if loading}
		<p class="muted">Cargando…</p>
	{:else if orders.length === 0}
		<p class="muted">Aún no tienes pedidos.</p>
	{:else}
		<div class="tableWrap">
			<table>
				<thead>
					<tr>
						<th>Fecha</th>
						<th>Artículo</th>
						<th>Cant.</th>
						<th>Cliente</th>
						<th>Dirección</th>
						<th>Teléfono</th>
					</tr>
				</thead>
				<tbody>
					{#each orders as o}
						<tr>
							<td>{o.created_at}</td>
							<td>{o.item_name}</td>
							<td>{o.quantity}</td>
							<td>{o.customer_name}</td>
							<td>{o.customer_address}</td>
							<td>{o.customer_phone}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</div>
