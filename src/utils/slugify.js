const slugify = (text) => {
  return text.toLowerCase().trim().split(" ").join("-");
};

export default slugify;