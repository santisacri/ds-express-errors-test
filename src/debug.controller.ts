import { asyncHandler, Errors } from "ds-express-errors"

export class DebugController {

  static explode = asyncHandler(async () => {
    throw new Error('Unexpected failure inside asyncHandler')
  })

  static explodeSync = () => {
    throw new Error('Unexpected synchronous failure')
  }

  static forbidden = asyncHandler(async (req, res, next) => {
    return next(Errors.Forbidden('This action is not allowed for this resource'))
  })
}