import { IoIosAddCircle } from "react-icons/io";

interface AddButtonProp {
  onClick: () => void;
}

const AddButton = ({ onClick }: AddButtonProp) => {
  return (
    <button onClick={onClick}>
      <IoIosAddCircle className="w-full text-3xl text-green-500 hover:text-green-600 transition duration-200" />
    </button>
  );
};

export default AddButton;
