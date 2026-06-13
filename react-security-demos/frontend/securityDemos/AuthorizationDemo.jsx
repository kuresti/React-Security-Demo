/*********************************
 * Security Demo - Authorization
 *********************************/

import { useState } from "react";
import LoginDemo from "./LoginDemo";

function AuthorizationDemo() {
    const [currentUser, setCurrentUser] = useState(null);

    const [products, setProducts] = useState([
        { id: 1, name: "Silicone Spatula" },
        { id: 2, name: "Wooden Spoon" },
        { id: 3, name: "Mixing Bowl" },
    ]);

    async function deleteProduct(productId) {
        if (!currentUser) {
            alert("You must be logged in first.");
            return;
        }

        const response = await fetch(`http://localhost:5000/api/products/${productId}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${currentUser.token}`,
            },
        });
      
        const data = await response.json();

        if (response.status === 401) {
            alert(data.message);
            return;
        }

        if (response.status === 403) {
            alert(data.message);
            return;
        }

        if (!response.ok) {
            alert("Something went wrong.");
            return;
        }

        setProducts(products.filter((product) => product.id !== productId));
        alert(data.message);
    }

    return (
        <div>
            <h1>Authorization Security Demo</h1>

            {!currentUser ? (
                <LoginDemo setCurrentUser={setCurrentUser} />
            ) : (
                <div>
                    <p>
                        Logged in as <strong>{currentUser.username}</strong> with role{" "}
                        <strong>{currentUser.role}</strong>
                    </p>

                    <button onClick={() => setCurrentUser(null)}>Log Out</button>
                </div>
            )}
            
            <h2>Products</h2>

            {products.map((product) => (
                <div key={product.id}>
                    <span>{product.name}</span>{" "}

                    {currentUser?.role === "admin" && (
                        <button onClick={() => deleteProduct(product.id)}>
                            Delete Product
                        </button>
                    )}
                </div>
            ))}

            <hr />

            <h3><strong>What This Demonstrates</strong></h3>

            <p>
                The Delete Product button is only visible to users with the admin role.
                This example demonstrates role-based authorization in React.
            </p>

            <p>
                However, this frontend-only authorization is not enough. Best practice is
                that the backend must also verify that the user is allowed to delete products.
            </p>
        </div>
    );
}

export default AuthorizationDemo;