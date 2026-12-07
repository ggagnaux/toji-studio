module.exports = {
    apps: [
        {
            name: "toji-server",
            cwd: "/home/toji/htdocs/www.toji.studio",
            script: "npm",
            args: "start",
            autorestart: true,
            restart_delay: 5000,
            time: true,
            env: {
                NODE_ENV: "production"
            }
        }
    ]
};