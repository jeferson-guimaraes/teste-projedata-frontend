import ProductForm from '../../components/forms/ProductForm';

export default function Create() {
  return (
    <div className="my-10 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
        <ProductForm />
      </div>
    </div>
  );
}