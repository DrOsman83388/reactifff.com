export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.toLowerCase();

    // 1. Блокируем сканеры уязвимостей и записываем их в лог
    const badPaths = ["/.env", "/.git", "/wp-admin", "/wp-login.php", "/phpmyadmin", "/config"];
    if (badPaths.some(bad => path.startsWith(bad))) {
      console.warn(JSON.stringify({
        type: "BLOCKED_SCANNER",
        ip: request.headers.get("cf-connecting-ip"),
        country: request.cf?.country,
        path: url.pathname,
        ua: request.headers.get("user-agent")
      }));
      return new Response("Access Denied", { status: 403 });
    }

    // 2. Логируем заходы на страницы (игнорируем картинки, стили и шрифты, чтобы не тратить лимит)
    const isAsset = /\.(css|js|png|jpg|jpeg|gif|svg|ico|woff2?|ttf|webp|txt|xml)$/i.test(path);
    if (!isAsset) {
      console.log(JSON.stringify({
        type: "PAGE_VISIT",
        ip: request.headers.get("cf-connecting-ip"),
        country: request.cf?.country,
        method: request.method,
        path: url.pathname,
        ua: request.headers.get("user-agent"),
        referer: request.headers.get("referer")
      }));
    }

    // 3. Отдаём статический файл вашего сайта
    return env.ASSETS.fetch(request);
  }
};
