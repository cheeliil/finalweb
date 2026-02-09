const Order = require("../models/Order");

function calcTotal(items) {
    return items.reduce((sum, it) => sum + it.price * it.quantity, 0);
}

exports.createOrder = async (req, res) => {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ message: "items must be a non-empty array" });
    }

    for (const it of items) {
        if (
            !it.productName ||
            typeof it.price !== "number" ||
            typeof it.quantity !== "number"
        ) {
            return res.status(400).json({ message: "Each item must have productName, price(number), quantity(number)" });
        }
    }

    const totalPrice = items.reduce(
        (sum, it) => sum + it.price * it.quantity,
        0
    );

    const order = await Order.create({
        user: req.user?.id || null,
        items,
        totalPrice
    });

    return res.status(201).json(order);
};


exports.getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order
            .find({ user: req.user.id })
            .sort({ createdAt: -1 });

        return res.json(orders);

    } catch (err) {
        next(err);
    }
};

exports.getOrderById = async (req, res, next) => {
    try {
        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        return res.json(order);

    } catch (err) {
        next(err);
    }
};

exports.updateOrder = async (req, res, next) => {
    try {
        const { status } = req.body;

        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        if (status && !["pending", "paid", "cancelled"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        if (status) {
            order.status = status;
        }

        await order.save();
        return res.json(order);

    } catch (err) {
        next(err);
    }
};

exports.deleteOrder = async (req, res, next) => {
    try {
        const order = await Order.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        return res.json({ message: "Order deleted" });

    } catch (err) {
        next(err);
    }
};
