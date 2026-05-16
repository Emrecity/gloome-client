import { useNavigate } from "react-router-dom";

const BackButton = () => {
  const navigate = useNavigate();
  return (
    <svg
      width="30px"
      height="30px"
      viewBox="0 0 1024 1024"
      xmlns="http://www.w3.org/2000/svg"
      className="mb-5 hover:cursor-pointer hover:animate-ping"
      onClick={() => navigate(-1)}
    >
      <path
        fill="#FF0000"
        d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64z"
      />
      <path
        fill="#FF0000"
        d="m237.248 512 265.408 265.344a32 32 0 0 1-45.312 45.312l-288-288a32 32 0 0 1 0-45.312l288-288a32 32 0 1 1 45.312 45.312L237.248 512z"
      />
    </svg>
  );
};

export default BackButton;
