// CORS Proxy Service for handling cross-origin requests
class CORSProxyService {
  constructor() {
    // List of reliable CORS proxy services
    this.proxyServices = [
      'https://api.allorigins.win/raw?url=',
      'https://cors-anywhere.herokuapp.com/',
      'https://thingproxy.freeboard.io/fetch/',
      'https://corsproxy.io/?'
    ];
    this.currentProxyIndex = 0;
  }

  // Get the current proxy URL
  getCurrentProxy() {
    return this.proxyServices[this.currentProxyIndex];
  }

  // Switch to next proxy if current one fails
  switchToNextProxy() {
    this.currentProxyIndex = (this.currentProxyIndex + 1) % this.proxyServices.length;
    console.log(`Switched to proxy: ${this.getCurrentProxy()}`);
  }

  // Make a request through CORS proxy with fallback
  async fetchWithProxy(url, options = {}) {
    const maxRetries = this.proxyServices.length;
    let lastError;

    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const proxyUrl = this.getCurrentProxy();
        const fullUrl = proxyUrl + encodeURIComponent(url);
        
        console.log(`Attempt ${attempt + 1}: Using proxy ${proxyUrl}`);
        
        const response = await fetch(fullUrl, {
          ...options,
          headers: {
            'Content-Type': 'application/json',
            ...options.headers
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        return response;
      } catch (error) {
        console.error(`Proxy attempt ${attempt + 1} failed:`, error);
        lastError = error;
        
        if (attempt < maxRetries - 1) {
          this.switchToNextProxy();
          // Add a small delay before retrying
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }
    }

    throw new Error(`All proxy services failed. Last error: ${lastError?.message}`);
  }

  // Specific method for Nominatim API requests
  async fetchNominatim(url) {
    try {
      // Try direct request first (in case CORS is fixed)
      const directResponse = await fetch(url, {
        headers: {
          'User-Agent': 'Dealistaan/1.0 (https://dealistan-frontend-dealistaans-projects.vercel.app)',
          'Accept': 'application/json'
        }
      });

      if (directResponse.ok) {
        console.log('Direct request successful');
        return directResponse;
      }
    } catch (error) {
      console.log('Direct request failed, using proxy:', error.message);
    }

    // Fallback to proxy
    return this.fetchWithProxy(url, {
      headers: {
        'User-Agent': 'Dealistaan/1.0 (https://dealistan-frontend-dealistaans-projects.vercel.app)',
        'Accept': 'application/json'
      }
    });
  }
}

export default new CORSProxyService();
