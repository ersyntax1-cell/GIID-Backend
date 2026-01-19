export async function tooltipGetter(productId) {
    try {
      const token = await getToken();
      if (!token) return null;
  
      const res = await fetch(`http://localhost:3000/tooltip/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
  
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      console.error("Failed to fetch tooltip:", e);
      return null;
    }
  }
  

  async function getToken() {
    if (!chrome || !chrome.storage) return null;
    return new Promise((resolve, reject) => {
      chrome.storage?.local.get("token", (result) => {
        if (chrome?.runtime?.lastError) return resolve(null);
        resolve(result.token);
      });
    });
  }
  