import mongoose from 'mongoose'

export const REQUEST_STATUSES = [
  'Pending',
  'Approved',
  'Rejected',
  'Cancelled',
]

const requestSchema = new mongoose.Schema(
    {
        listing: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Listing',
            required: true,
            index: true,
        },
        requester: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        status: { type: String, enum: REQUEST_STATUSES, default: 'Pending' },
        message: { type: String, trim: true, maxlength: 300, default: '' },
        dueDate: { type: Date },
    },
    { timestamps: true }
)

requestSchema.index(
    { listing: 1, requestor: 1 },
    { unique: true, partialFilterExpression: { status: 'Pending' } }
)

const Request = mongoose.model('Request', requestSchema)

export default Request