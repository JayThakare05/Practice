// getting-started.js
const mongoose = require('mongoose');
const { Schema } = mongoose;
main()
.then(()=> console.log("connection Established"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/dbrel');
  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}



// Order Schema
const orderSchema = new Schema({
  item: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
});

// Customer Schema
const customerSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  orders: [
    {
      type: Schema.Types.ObjectId,
      ref: "Order",
    },
  ],
});
customerSchema.post('findOneAndDelete',async(customer)=>{
    if(customer.orders.length){
        await Order.deleteMany({_id:{$in:customer.orders}})
    }
})
// Models
const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

// Function to find customers with populated orders
const findCustomer = async () => {
  const result = await Customer.find({}).populate("orders");
  console.log(result);
};

const addCustomerWithOrders = async () => {
  // 1️⃣ Create orders
  const order1 = await Order.create({ item: "Dhokla", price: 250 });
  const order2 = await Order.create({ item: "vadapav", price: 100 });

  // 2️⃣ Create customer and attach order IDs
  const customer = new Customer({
    name: "Jay2",
    orders: [order1._id, order2._id],
  });

  await customer.save();
  console.log("Customer added:", customer);
};


const delcust= async()=>{
    let data =await Customer.findByIdAndDelete("697347f8b786725a8626de23")
}
delcust()