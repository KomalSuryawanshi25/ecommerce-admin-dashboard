import { useEffect, useState } from "react";
import axios from "axios";
import * as bootstrap from "bootstrap";

export default function Products({
  search = "",
  notifications = [],
  setNotifications = () => {},
  setTotalProducts
}) {

  // PRODUCTS

  const [products, setProducts] = useState([]);

  // FORM STATES

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  // EDIT

  const [editId, setEditId] = useState(null);

  // CATEGORY FILTER

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  // FETCH PRODUCTS

  useEffect(() => {
    fetchProducts();
  }, []);

  const saveProducts = (list) => {

    setProducts(list);

    localStorage.setItem("products", JSON.stringify(list));

    if (setTotalProducts) {
      setTotalProducts(list.length);
    }

  };

  const fetchProducts = async () => {

    try {

      const saved = localStorage.getItem("products");

      if (saved) {
        saveProducts(JSON.parse(saved));
        return;
      }

      const res = await axios.get("/db.json");

      saveProducts(res.data.products);

    } catch (error) {

      console.log(error);

    }

  };

  // ADD PRODUCT

  const addProduct = () => {

    const newProduct = {
      id: Date.now().toString(),
      name,
      price,
      category,
      image
    };

    saveProducts([...products, newProduct]);

    // NOTIFICATION

    setNotifications([
      ...notifications,
      `${name} product added`
    ]);

    clearForm();
  };

  // DELETE PRODUCT

  const deleteProduct = (id) => {

    saveProducts(products.filter((product) => product.id !== id));

    // NOTIFICATION

    setNotifications([
      ...notifications,
      "Product deleted"
    ]);
  };

  // EDIT PRODUCT

  const handleEdit = (product) => {

    setEditId(product.id);

    setName(product.name);
    setPrice(product.price);
    setCategory(product.category);
    setImage(product.image);

    const modal = new bootstrap.Modal(
      document.getElementById("productModal")
    );

    modal.show();
  };

  // UPDATE PRODUCT

  const updateProduct = () => {

    saveProducts(
      products.map((product) =>
        product.id === editId
          ? { id: editId, name, price, category, image }
          : product
      )
    );

    // NOTIFICATION

    setNotifications([
      ...notifications,
      `${name} product updated`
    ]);

    clearForm();
  };

  // CLEAR FORM

  const clearForm = () => {

    setName("");
    setPrice("");
    setCategory("");
    setImage("");

    setEditId(null);
  };

  // FILTER PRODUCTS

  const filteredProducts = products.filter(
    (product) => {

      const matchesSearch =

        product.name
          ?.toLowerCase()
          .includes(search?.toLowerCase())

        ||

        product.category
          ?.toLowerCase()
          .includes(search?.toLowerCase());

      const matchesCategory =

        selectedCategory === "All"

        ||

        product.category === selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );

    }
  );

  return (

    <div>

      {/* HEADER */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h3 className="fw-bold mb-1">
            Products
          </h3>

          <p className="text-muted mb-0">
            Manage your ecommerce products
          </p>

        </div>

        <button
          className="btn btn-primary px-4"
          data-bs-toggle="modal"
          data-bs-target="#productModal"
          onClick={clearForm}
        >
          Add Product
        </button>

      </div>

      {/* CATEGORY FILTER */}

      <div className="d-flex gap-2 flex-wrap mb-4">

        <button
          className={`btn ${
            selectedCategory === "All"
              ? "btn-primary"
              : "btn-light"
          }`}
          onClick={() =>
            setSelectedCategory("All")
          }
        >
          All
        </button>

        <button
          className={`btn ${
            selectedCategory === "Electronics"
              ? "btn-primary"
              : "btn-light"
          }`}
          onClick={() =>
            setSelectedCategory("Electronics")
          }
        >
          Electronics
        </button>

        <button
          className={`btn ${
            selectedCategory === "Fashion"
              ? "btn-primary"
              : "btn-light"
          }`}
          onClick={() =>
            setSelectedCategory("Fashion")
          }
        >
          Fashion
        </button>

        <button
          className={`btn ${
            selectedCategory === "Shoes"
              ? "btn-primary"
              : "btn-light"
          }`}
          onClick={() =>
            setSelectedCategory("Shoes")
          }
        >
          Shoes
        </button>

        <button
          className={`btn ${
            selectedCategory === "Accessories"
              ? "btn-primary"
              : "btn-light"
          }`}
          onClick={() =>
            setSelectedCategory("Accessories")
          }
        >
          Accessories
        </button>

      </div>

      {/* PRODUCTS */}

      <div className="row g-4">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => (

            <div
              className="col-md-6 col-lg-4 col-xl-3"
              key={product.id}
            >

              <div className="product-card">

                {/* IMAGE */}

                <div className="product-image">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="img-fluid"
                  />

                </div>

                {/* BODY */}

                <div className="product-body">

                  <span className="badge bg-light text-dark mb-2">

                    {product.category}

                  </span>

                  <h5 className="fw-bold">
                    {product.name}
                  </h5>

                  <h4 className="text-primary fw-bold mt-3">

                    {product.price}

                  </h4>

                  {/* BUTTONS */}

                  <div className="d-flex gap-2 mt-4">

                    <button
                      className="btn btn-outline-dark w-50"
                      onClick={() =>
                        handleEdit(product)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger w-50"
                      onClick={() =>
                        deleteProduct(product.id)
                      }
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))

        ) : (

          <div className="text-center py-5">

            <h4 className="text-muted">
              No products found
            </h4>

          </div>

        )}

      </div>

      {/* MODAL */}

      <div
        className="modal fade"
        id="productModal"
        tabIndex="-1"
      >

        <div className="modal-dialog modal-dialog-centered">

          <div className="modal-content rounded-4 border-0">

            {/* HEADER */}

            <div className="modal-header border-0">

              <h4 className="fw-bold">

                {editId
                  ? "Update Product"
                  : "Add Product"}

              </h4>

              <button
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>

            </div>

            {/* BODY */}

            <div className="modal-body">

              <input
                type="text"
                placeholder="Product Name"
                className="form-control mb-3"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
              />

              <input
                type="text"
                placeholder="Price"
                className="form-control mb-3"
                value={price}
                onChange={(e) =>
                  setPrice(e.target.value)
                }
              />

              <input
                type="text"
                placeholder="Category"
                className="form-control mb-3"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
              />

              <input
                type="text"
                placeholder="Image URL"
                className="form-control"
                value={image}
                onChange={(e) =>
                  setImage(e.target.value)
                }
              />

            </div>

            {/* FOOTER */}

            <div className="modal-footer border-0">

              <button
                className="btn btn-light"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>

              {editId ? (

                <button
                  className="btn btn-warning"
                  onClick={updateProduct}
                  data-bs-dismiss="modal"
                >
                  Update
                </button>

              ) : (

                <button
                  className="btn btn-primary"
                  onClick={addProduct}
                  data-bs-dismiss="modal"
                >
                  Add Product
                </button>

              )}

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}