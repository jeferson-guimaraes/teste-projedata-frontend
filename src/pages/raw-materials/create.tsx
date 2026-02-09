import { RawMaterialForm } from '../../components/forms/RawMaterialForm';

export function CreateRawMaterial() {
  return (
    <div className="mt-10 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
        <RawMaterialForm />
      </div>
    </div>
  );
}
