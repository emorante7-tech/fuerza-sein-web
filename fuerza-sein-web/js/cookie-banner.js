// js/cookie-banner.js

(function() {
    // Crear el banner de cookies
    const banner = document.createElement('div');
    banner.id = 'cookie-banner';
    banner.innerHTML = `
        <div style="position: fixed; bottom: 0; left: 0; right: 0; background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(20px); border-top: 2px solid #fbbf24; padding: 20px; z-index: 9999; box-shadow: 0 -10px 30px rgba(0,0,0,0.5);">
            <div style="max-width: 1200px; margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px;">
                <div style="flex: 1; min-width: 300px;">
                    <p style="color: #e2e8f0; margin: 0 0 10px 0; font-size: 14px; line-height: 1.6;">
                        🍪 Utilizamos cookies para mejorar su experiencia. Al continuar navegando, usted acepta nuestra política de cookies conforme a la LOPDP de Ecuador.
                        <a href="cookies.html" style="color: #fbbf24; text-decoration: underline; margin-left: 5px;">Más información</a>
                    </p>
                </div>
                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    <button id="cookie-reject" style="background: transparent; border: 2px solid #64748b; color: #94a3b8; padding: 10px 20px; border-radius: 25px; cursor: pointer; font-weight: 600; transition: all 0.3s;">
                        Rechazar
                    </button>
                    <button id="cookie-accept" style="background: linear-gradient(135deg, #fbbf24, #f59e0b); border: none; color: #0f172a; padding: 10px 20px; border-radius: 25px; cursor: pointer; font-weight: 700; transition: all 0.3s; box-shadow: 0 4px 15px rgba(251, 191, 36, 0.3);">
                        Aceptar Todo
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Añadir el banner al body
    document.body.appendChild(banner);
    
    // Funciones de manejo de cookies
    function setCookie(name, value, days) {
        const d = new Date();
        d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
        const expires = "expires=" + d.toUTCString();
        document.cookie = name + "=" + value + ";" + expires + ";path=/;SameSite=Lax";
    }
    
    function getCookie(name) {
        const cname = name + "=";
        const decodedCookie = decodeURIComponent(document.cookie);
        const ca = decodedCookie.split(';');
        for(let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') {
                c = c.substring(1);
            }
            if (c.indexOf(cname) === 0) {
                return c.substring(cname.length, c.length);
            }
        }
        return "";
    }
    
    // Verificar si ya aceptó las cookies
    if (!getCookie('cookies_accepted')) {
        banner.style.display = 'block';
    } else {
        banner.style.display = 'none';
    }
    
    // Evento: Aceptar cookies
    document.getElementById('cookie-accept').addEventListener('click', function() {
        setCookie('cookies_accepted', 'true', 365);
        banner.style.display = 'none';
    });
    
    // Evento: Rechazar cookies
    document.getElementById('cookie-reject').addEventListener('click', function() {
        setCookie('cookies_accepted', 'false', 365);
        banner.style.display = 'none';
    });
})();