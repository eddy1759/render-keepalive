export const config = {
  runtime: "edge",
};

export default async function handler() {
  try {
    await fetch("https://coraltalk.onrender.com/api/chat/health", {
      cache: "no-store",
      headers: { "User-Agent": "keepalive-cron" }
    });

    return new Response("pong", { status: 200 });
  } catch (err) {
    return new Response("error", { status: 500 });
  }
}
