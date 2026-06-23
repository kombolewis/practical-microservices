const lastResortErrorHandler = (err, req,res,next) => {
    const traceId = req.context ? req.context.traceId : 'none'
    console.error(traceId, err)
}

export default lastResortErrorHandler