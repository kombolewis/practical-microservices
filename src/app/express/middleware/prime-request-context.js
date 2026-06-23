import uuid from 'uuid/v4'

const primeRequestContext = (req, res, next) => {
    req.context = {
        traceId: uuid()
    }
    next()
}

export default primeRequestContext