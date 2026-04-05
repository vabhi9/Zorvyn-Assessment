import mongoose, { Mongoose } from "mongoose";

const financeSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    amount:{
        type: Number,
        required: true,
        min: [0, "Amount must be Positive"]
    },
    type:{
        type: String,
        required: true,
        enum: ["income", "expense"]
    },

    category:{
        type: String,
        required: true
    },

    date: {
        type: Date,
        default: Date.now()
    },

    notes:{
        type: String,
        maxLength: [100, "You Exceed the Limit, Number of Characters are more than 100"]
    },

    isDeleted: {
        type: Boolean,
        default: false
    }
})

export const Finance = mongoose.model("Finance", financeSchema);