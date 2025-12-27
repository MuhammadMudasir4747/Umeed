function renderCategory(category) {
  console.log(category.name);
  category.subCategories.forEach(renderCategory);
}
export default renderCategory;