interface ProductShowcaseProps {
  image_url: string;
}
const ProductShowcase = ({ image_url }: ProductShowcaseProps) => {
  return (
    <div className="mt-10">
      <img src={image_url} alt="" />
    </div>
  );
};

export default ProductShowcase;
