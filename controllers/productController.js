exports.getProductById = (req, res) => {
  const id = parseInt(req.params.id);
  const product = global.products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  res.json(product);
};
