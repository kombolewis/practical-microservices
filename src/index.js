import createExpressApp from './app/express';
import createConfig from './config';
import env from './env';

const config = createConfig({ env });
const app = createExpressApp({ config, env });

const start = () => {
    app.listen(env.port, signalAppStart);
};

const signalAppStart = () => {
    console.log(`${env.appName} started`);
    console.table([
        ['port', env.port],
        ['Environment', env.env],
    ]);
};

export default { app, config, start };
