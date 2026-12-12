import mongoose from 'mongoose'

export const LISTING_TYPES = ['Sell', 'Rent', 'Lend', 'Giveaway']
export const CATEGORIES = [
  'Books',
  'Stationery',
  'Electronics',
  'Hostel Essentials',
  'Clothing',
  'Sports',
  'Other',
]
export const CONDITIONS = ['Like new', 'Excellent', 'Good', 'Fair']
export const STATUSES = ['Available', 'Reserved', 'Closed']

const listingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, trim: true, maxlength: 1000, default: '' },
    category: { type: String, required: true, enum: CATEGORIES },
    type: { type: String, required: true, enum: LISTING_TYPES },
    price: { type: Number, default: 0, min: 0 },
    condition: { type: String, required: true, enum: CONDITIONS },
    location: { type: String, required: true, trim: true, maxlength: 100 },
    images: { type: [String], default: [] },
    status: { type: String, enum: STATUSES, default: 'Available' },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  { timestamps: true }
)

listingSchema.pre('validate', function () {
  const paid = this.type === 'Sell' || this.type === 'Rent'

  if (paid && !(this.price > 0)) {
    this.invalidate('price', 'Price must be greater than 0 for Sell and Rent')
  }
  if (!paid && this.price !== 0) {
    this.invalidate('price', 'Lend and Giveaway listings must be free (price 0)')
  }
})

const Listing = mongoose.model('Listing', listingSchema)

export default Listing