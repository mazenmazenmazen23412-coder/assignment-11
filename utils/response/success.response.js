export const successResponse = ({
    res,
    statuscode=200,
    message="done",
    data={}
}) => {
    return res.status(statuscode).json({
        message,data
    })
}