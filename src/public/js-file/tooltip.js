export async function tooltipGetter(productId) {
    try {
        const res = await fetch(`http://localhost:3000/tooltip/${productId}`);
        if (!res.ok) return null;
        return await res.json();
    } catch (e) {
        console.error(e);
        return null;
    }
}