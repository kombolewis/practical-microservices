import express from 'express';
import { join } from 'path';
import attachLocals from '../../../attach-locals';
import lastResortErrorHandler from '../../../last-resort-error-handler';
import primeRequestContext from './middleware/prime-request-context';

const mountMiddleware = (app, env) => {
    app.use(lastResortErrorHandler);
    app.use(primeRequestContext);
    app.use(attachLocals);
    app.use(
        express.static(join(__dirname, '..', 'public'), { maxAge: 86400000 }),
    );
};
