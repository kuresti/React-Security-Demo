/**********************************
 * Authorization Demo Backend
 * vulnerable version
 * 
 * This version will allow any request
 * to delete a product.
 **********************************/
/*
import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let products = [
    { id: 1, name: "Silicone Spatula" },
    { id: 2, name: "Wooden Spoon" },
    { id: 3, name: "Mixing Bowl" },
];

app.get("/api/products", (req, res) => {
    res.json(products);
});

app.delete("/api/products/:id", (req, res) => {
    const productId = Number(req.params.id);

    products = products.filter((product) => product.id !== productId);

    res.json({
        message: `Product ${productId} deleted`,
        remainingProducts: products,
    });
});

app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});
*/


/*******************************
 * Authorization Demo Backend
 * Secure version
 *******************************/

import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let products = [
    { id: 1, name: "Silicone Spatula" },
    { id: 2, name: "Wooden Spoon" },
    { id: 3, name: "Mixing Bowl" },
];

function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Authorization required. No token was provided.",
        });
    }

    const token = authHeader.replace("Bearer ", "").trim();

    if (token === "admin-token") {
        req.user = {
            username: "admin",
            role: "admin",
        };
    } else if (token === "customer-token") {
        req.user = {
            username: "customer",
            role: "customer",
        };
    } else {
        return res.status(401).json({
            message: "Invalid token."
        });
   }

    next();
}

function requireAdmin(req, res, next) {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Forbidden: admin access required.",
        });
    }

    next();
}

app.get("/api/products", (req, res) => {
    res.json(products);
});

app.delete("/api/products/:id", requireAuth, requireAdmin, (req, res) => {
    const productId = Number(req.params.id);

    products = products.filter((product) => product.id !== product.Id);

    res.json({
        message: `Product ${productId} deleted by admin.`,
        remainingProducts: products,
    });
});

app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
}); 
