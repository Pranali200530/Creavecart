import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://CreaveCart:pranali67@cluster0.4vrrsv1.mongodb.net/CreaveCartappName=Cluster0').then(()=>console.log("DB Connected"));
}