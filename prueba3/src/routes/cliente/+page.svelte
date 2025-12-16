<script>
	import { onMount } from 'svelte';
	import { apiGet, apiPost } from '$lib/api';

	let items = [];
	let loading = true;
	let error = '';

	let selectedId = '';
	let quantity = 1;

	let customer_name = '';
	let customer_address = '';
	let customer_phone = '';

	async function load() {
		loading = true;
		error = '';
		try {
			items = await apiGet('/api/items');
		} catch (e) {
			error = e.message || String(e);
		} finally {
			loading = false;
		}
	}

	async function placeOrder() {
		error = '';
		try {
			await apiPost('/api/orders', {
				item_id: Number(selectedId),
				quantity: Number(quantity),
				customer_name,
				customer_address,
				customer_phone
			});
			alert('Pedido registrado ✅');
			selectedId = '';
			quantity = 1;
			customer_name = '';
			customer_address = '';
			customer_phone = '';
			await load();
		} catch (e) {
			error = e.message || String(e);
		}
	}

	onMount(load);

	$: selectedItem = items.find((i) => String(i.id) === String(selectedId));
	$: tooMuch = selectedItem ? Number(quantity) > Number(selectedItem.stock) : false;
</script>

<h1 class="pageTitle">Cliente</h1>
<p class="muted">Escoge un artículo y registra tu pedido.</p>

{#if error}
	<div class="alert alertBad" style="margin-top: 12px;">
		<b>Error:</b> {error}
	</div>
{/if}

<div class="grid2" style="margin-top: 12px;">
	<div class="card">
		<div class="cardHeader">
			<div class="cardTitle">Artículos disponibles</div>
			<span class="pill">{items.length} items</span>
		</div>

		{#if loading}
			<p class="muted">Cargando…</p>
		{:else if items.length === 0}
			<p class="muted">Aún no hay artículos. Pídele al vendedor que cree algunos.</p>
		{:else}
			<div class="tableWrap">
				<table>
					<thead>
						<tr>
							<th>Artículo</th>
							<th>Precio</th>
							<th>Stock</th>
						</tr>
					</thead>
					<tbody>
						{#each items as it}
							<tr>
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

	<div class="card">
		<div class="cardHeader">
			<div class="cardTitle">Hacer pedido</div>
			<span class="pill">Datos obligatorios</span>
		</div>

		<div class="field">
			<div class="label">Artículo</div>
			<select bind:value={selectedId}>
				<option value="">-- Selecciona --</option>
				{#each items.filter((i) => i.stock > 0) as it}
					<option value={it.id}>{it.name} (stock {it.stock})</option>
				{/each}
			</select>
		</div>

		<div class="grid2" style="margin-top: 10px;">
			<div class="field">
				<div class="label">Cantidad</div>
				<input type="number" min="1" bind:value={quantity} />
			</div>
			<div class="field">
				<div class="label">Teléfono</div>
				<input bind:value={customer_phone} placeholder="Ej: 0999999999" />
			</div>
		</div>

		<div class="field" style="margin-top: 10px;">
			<div class="label">Nombre</div>
			<input bind:value={customer_name} placeholder="Tu nombre" />
		</div>

		<div class="field" style="margin-top: 10px;">
			<div class="label">Dirección</div>
			<input bind:value={customer_address} placeholder="Tu dirección" />
		</div>

		{#if tooMuch}
			<div class="alert alertBad" style="margin-top: 10px;">
				La cantidad supera el stock disponible.
			</div>
		{/if}

		<button
			class="btn btnPrimary"
			style="margin-top: 12px; width: 100%;"
			on:click={placeOrder}
			disabled={!selectedId || !customer_name || !customer_address || !customer_phone || tooMuch}
		>
			Registrar pedido
		</button>

		<p class="muted" style="margin-top: 10px; font-size: 12px;">
			Al registrar el pedido, el stock se descuenta automáticamente.
		</p>
	</div>
</div>
